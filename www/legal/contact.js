/* The one place to set the contact e-mail shown in the legal pages, the app and the store listing. */
window.ITINERARIUM_CONTACT = 'iletisim@ornek.com';
window.ITINERARIUM_OWNER = 'Doğukan Sağlık';
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.contact-email').forEach(function (el) {
    el.textContent = window.ITINERARIUM_CONTACT;
    if (el.tagName === 'A') el.href = 'mailto:' + window.ITINERARIUM_CONTACT;
  });
});
