// Runs in <head> before first paint, so there is no flash of the wrong
// color scheme or of content that is about to animate in.
(function () {
    var root = document.documentElement;
    var theme, motion;
    try {
        theme = localStorage.getItem('theme');
        motion = localStorage.getItem('motion');
    } catch (e) {}

    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);

    // Animations follow the system setting until the visitor picks one.
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motion ? motion === 'on' : !reduced) root.classList.add('motion');
})();
