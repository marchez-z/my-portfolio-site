// Runs in <head> before first paint, so there is no flash of the wrong
// color scheme or of content that is about to animate in.
document.documentElement.classList.add('js');
try {
    var theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme);
} catch (e) {}
