# Creates the Google Play upload key for Itinerarium and stores it as GitHub secrets.
# Run once, in PowerShell, from the repository folder:
#   powershell -ExecutionPolicy Bypass -File scripts\make-upload-key.ps1
# Needs: keytool (comes with Android Studio or any JDK) and the GitHub CLI (gh), signed in.
# The keystore file is written OUTSIDE the repository. Back it up somewhere safe (a password manager or
# an encrypted drive); with Play App Signing a lost upload key can be reset, but it takes days.

$ErrorActionPreference = 'Stop'

function Find-Keytool {
  $cmd = Get-Command keytool -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $candidates = @(
    "$env:ProgramFiles\Android\Android Studio\jbr\bin\keytool.exe",
    "$env:LOCALAPPDATA\Programs\Android Studio\jbr\bin\keytool.exe",
    "$env:JAVA_HOME\bin\keytool.exe"
  )
  foreach ($c in $candidates) { if ($c -and (Test-Path $c)) { return $c } }
  throw 'keytool not found. Install Android Studio or a JDK, or add keytool to PATH.'
}

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw 'GitHub CLI (gh) not found: https://cli.github.com' }
gh auth status | Out-Null

$keytool = Find-Keytool
$dir = Join-Path $env:USERPROFILE '.itinerarium-signing'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$ks = Join-Path $dir 'itinerarium-upload.jks'
if (Test-Path $ks) { throw "A keystore already exists at $ks. Delete it first if you really want a new one." }

# A long random password; the same one is used for the store and the key (PKCS12 requires that).
$bytes = New-Object byte[] 24
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$pass = [Convert]::ToBase64String($bytes) -replace '[+/=]', 'x'
$alias = 'upload'

& $keytool -genkeypair -v -keystore $ks -storetype PKCS12 -alias $alias -keyalg RSA -keysize 4096 -validity 10000 `
  -storepass $pass -keypass $pass -dname "CN=Dogukan Saglik, O=Itinerarium, C=TR"

$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($ks))
$b64 | gh secret set ANDROID_KEYSTORE_BASE64
$pass | gh secret set ANDROID_KEYSTORE_PASSWORD
$pass | gh secret set ANDROID_KEY_PASSWORD
$alias | gh secret set ANDROID_KEY_ALIAS

# Keep the password next to the keystore for your backup, readable only by you.
$pwFile = Join-Path $dir 'itinerarium-upload-password.txt'
Set-Content -Path $pwFile -Value $pass -NoNewline
icacls $pwFile /inheritance:r /grant:r "$($env:USERNAME):(R,W)" | Out-Null

Write-Host ""
Write-Host "Done. Keystore: $ks"
Write-Host "Password file: $pwFile"
Write-Host "GitHub secrets set. Back up both files, then push a tag (e.g. git tag v1.0.0; git push origin v1.0.0)."
