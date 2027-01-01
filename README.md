# Task 4: Embeddable Departures Widget

**Live page 1:** https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/hosts/sonmati-residency.html  
**Live page 2:** https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/hosts/chandrachar-school.html

A framework-free `<nadipaar-departures>` custom element that displays ferry departures inside partner websites. It uses an open Shadow DOM so partner page CSS does not style the widget, loads JSON with `fetch`, and builds visible content using `createElement` and `textContent` so feed text is never interpreted as HTML. It supports full/short labels, departure limits, delays, boarding and cancellation states, empty feeds and friendly error messages.

## Embed it

Copy the JavaScript file into your website (or host it at the URL below), then add the script and element:

```html
<script src="https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/nadipaar-departures.js" defer></script>
<nadipaar-departures src="https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY/feeds/BHG.json" limit="5"></nadipaar-departures>
```

The `src` attribute points to a JSON feed. `limit` controls the number of departures and `labels="short"` selects compact labels. `now` is included in the demo pages to freeze the example clock; remove it for a live clock.

## Project structure

- `nadipaar-departures.js` — custom element and isolated styles.
- `feeds/` — supplied fictional JSON fixtures (unchanged).
- `hosts/` — two partner pages with the widget embedded.
- `design/`, `spec/`, `bench/` — supplied task reference material (unchanged).

## Run locally

From this folder run `python -m http.server 8000`, then open `http://localhost:8000/hosts/sonmati-residency.html` or `http://localhost:8000/hosts/chandrachar-school.html`.

## How it works

The browser registers the custom element once and attaches an open shadow root when it is created. On connection, the widget fetches its JSON feed and normalises the feed fields into a common shape. It filters out departures that have already left, sorts the remaining departures by expected departure time and applies the requested limit. Dates are displayed in Indian Standard Time. The widget creates each row with DOM methods and assigns all feed-provided strings through `textContent`, preventing them from becoming executable markup. Delays, boarding and cancellations are shown with readable text labels, while empty and broken feeds receive friendly messages.
