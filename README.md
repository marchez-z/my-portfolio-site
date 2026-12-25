# marchesinileonardo.com

My personal site: projects, background and contact details, in Italian and English.

**Live:** https://www.marchesinileonardo.com

Plain HTML, CSS and JavaScript, with no framework and no build step. It is hosted on GitHub Pages.

## Run it locally

```sh
python -m http.server 5500
```

Then open http://localhost:5500.

## Files

| File | Contents |
| --- | --- |
| `index.html` | The page, with the English text |
| `script.js` | Italian text, language and theme switches, scroll effects |
| `machine.js` | The canvas animation of a PC that assembles itself and runs a small convolutional network |
| `theme-init.js` | Sets the saved theme before the first paint, so the page doesn't flash |
| `styles.css` | Styles for both themes, phone layout and print |
