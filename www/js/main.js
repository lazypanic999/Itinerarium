/* Startup: routes are matched in order; the last one is the fallback. */
document.documentElement.lang = APP_LANG;

Router.add((parts) => parts[0] === 'trip' && parts[1], (parts) => Trip.render(parts[1], parts[2]));
Router.add(() => true, () => Home.render());

Router.render();
Premium.init();
