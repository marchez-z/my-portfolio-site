// Runs in <head> before first paint: enables reveal animations and applies
// the saved theme so there is no flash of the wrong color scheme.
document.documentElement.classList.add('js');
try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
} catch (e) {}
