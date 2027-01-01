/*!
 * <nadipaar-departures>: the next boats from one jetty, for partner websites.
 * Nadipaar Ferry Co-operative (fictional). Torodo Web Development Task 4 starter.
 *
 * Read spec/widget-spec.md (W1 to W15) and spec/feed-schema.md before you write code.
 * One file, no dependencies, no build step, under 30 KB.
 */
(function () {
  'use strict';
  if (window.customElements.get('nadipaar-departures')) return; // W1: safe to load twice

  // Labels from spec/strings.json (W7). Keep the wording exactly; the bench checks it.
  var STRINGS = {
    "full": {
      "title": "Next boats",
      "region": "Next boats from {jetty}",
      "now": "Now",
      "to": "to {place}",
      "pier": "Pier {pier}",
      "on_time": "On time",
      "delayed": "Delayed {n} min",
      "boarding": "Boarding",
      "cancelled": "Cancelled",
      "due": "Due",
      "in_min": "in {n} min",
      "warning": "Warning",
      "loading": "Loading departures...",
      "stale": "Times may be out of date. Last updated {time}.",
      "empty": "No more boats today.",
      "first_tomorrow": "First boat tomorrow: {time}",
      "error": "Departures are not available right now. Please check the notice board at the jetty."
    },
    "short": {
      "title": "Boats",
      "region": "Boats from {jetty}",
      "now": "Now",
      "to": "{place}",
      "pier": "P{pier}",
      "on_time": "On time",
      "delayed": "+{n} min",
      "boarding": "Board now",
      "cancelled": "No boat",
      "due": "Leaving",
      "in_min": "{n} min",
      "warning": "Warning",
      "loading": "Loading...",
      "stale": "Old times from {time}.",
      "empty": "No more boats.",
      "first_tomorrow": "Tomorrow: {time}",
      "error": "No times right now. See the board at the jetty."
    }
  };

  class NadipaarDepartures extends HTMLElement {
    static get observedAttributes() {
      return ['src', 'limit', 'labels', 'now', 'refresh'];
    }

    constructor() {
      super();
      // TODO W3: attach an OPEN shadow root and build the markup and styles that never change.
    }

    connectedCallback() {
      // TODO W8: set the "state" attribute to "loading", then load the feed.
      // TODO W13: if "now" is not set, start the countdown and refresh timers.
    }

    disconnectedCallback() {
      // TODO W13: clear every timer and abort any fetch that is still running.
    }

    attributeChangedCallback(name, oldValue, newValue) {
      // TODO W2: "src" or "now" changed -> load again. "limit" or "labels" changed -> draw again.
    }

    // Suggested helpers (your own design is fine):
    //   settings()            read and clean the attributes (W2)
    //   load()                fetch the feed, then normalise() it (W5)
    //   normalise(feed)       version 1 or 2 -> one internal shape, or null for an error
    //   visibleRows(data, now) filter, sort and limit (W6)
    //   draw()                build the DOM with createElement/textContent only (W7 to W11)
  }

  window.customElements.define('nadipaar-departures', NadipaarDepartures);
})();
