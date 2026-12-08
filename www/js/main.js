/* Startup: routes are matched in order; the last one is the fallback. */
document.documentElement.lang = APP_LANG;

Router.add((parts) => parts[0] === 'trip' && parts[1] && parts[2] === 'team', (parts) => Team.render(parts[1]));
Router.add((parts) => parts[0] === 'trip' && parts[1], (parts) => { Trip.render(parts[1], parts[2]); });
Router.add((parts) => parts[0] === 'profile', () => { Sync.viewing(null); Profile.render(); });
// Invite links (#/join/ABCD2345) open the join form with the code filled in.
Router.add((parts) => parts[0] === 'join', (parts) => { history.replaceState(null, '', '#/'); Home.render(); Sync.openJoin((parts[1] || '').toUpperCase()); });
Router.add(() => true, () => { Sync.viewing(null); Home.render(); });

Auth.init();
Router.render();
Premium.init();
Badges.check(true);
