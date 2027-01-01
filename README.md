# Task 4: Embeddable Departures Widget

> **For your certificate you only need the steps in START-HERE.md.** This file describes the full version. It is optional.

**Field:** Web Development · **Level:** Capstone · **Time:** about 33 hours
**Organisation:** Nadipaar Ferry Co-operative (fictional), Bhuvanghat

> Data notice: all data is synthetic and created for Torodo. Nadipaar Ferry Co-operative, its jetties, feeds, alerts and partner organisations (Sonmati Residency, Chandrachar Upper Primary School, Nayabazar Haat Samiti) are made up.

---

## The situation

Nadipaar Ferry Co-operative (fictional) now publishes a small JSON feed for each jetty: the next departures, delays, cancellations and alerts. Local partners want to show these live times on their own websites: a guest house, a village school, and the market committee (whose page uses very large type). They are small organisations with simple websites. Each one will paste **one script tag and one HTML element** and nothing else.

That sounds easy, but the partner pages are not friendly:

- one sets `html { font-size: 62.5% }`, uses Georgia at 18 px with `line-height: 2` and light text on a dark background;
- one has a 220 px sidebar, `white-space: nowrap` and `text-align: center` on `body`, and its own `.row`, `.status` and `.header` classes;
- one uses 20 px type with `line-height: 3`, so it needs the short labels, and it wants the widget in its own green colour.

The feeds are not friendly either. The server is halfway through moving from feed **version 1** to **version 2**, so both are live. Version 2 sends times in UTC. Feeds arrive out of order, include boats that have already left, and sometimes break.

Your job: build **one custom element, `<nadipaar-departures>`**, in a single JavaScript file under 30 KB. It must look the same on every partner page, read both feed versions, always show Indian Standard Time, never run feed text as HTML, and clean up after itself. The office has written the rules (`spec/widget-spec.md`, W1 to W15), the feed format, the exact labels (full and short), and a designer's mockup. A test bench with **27 automatic checks** tells you how far you are. At the start, 23 of the 27 checks fail.

## What is in this kit

Copy everything inside `starter/` into a new GitHub repository. That is your project.

| File | What it is |
| --- | --- |
| `starter/nadipaar-departures.js` | The widget skeleton: the labels from `strings.json`, a guard against loading twice, and empty lifecycle methods with `TODO` notes. You write the rest here. |
| `starter/spec/widget-spec.md` | What the widget must do, W1 to W15: delivery, attributes, isolation, theming, feed reading, filtering and sorting, rows, states, header, alerts, security, accessibility, timers, layout and the render event. Read it fully first. |
| `starter/spec/feed-schema.md` | The two feed versions, field by field, and what changed between them. |
| `starter/spec/strings.json` | Every label, full and short, with `{n}`, `{time}`, `{jetty}`, `{place}` and `{pier}` placeholders. Use the wording exactly. |
| `starter/design/board-mockup.svg` | The designer's mockup: the Bhuvanghat board at 07:42 with five boats. |
| `starter/design/design-notes.md` | Colours, spacing, type sizes, status chip colours (with contrast ratios) and how each state should look. |
| `starter/feeds/` | 9 feed files that copy real situations: Bhuvanghat, Chandrachar and Nayabazar Ghat on a normal morning, Majhi Tapu with an old (stale) feed, Chandrachar late in the evening, Kaithi Ghat in version 2, a Nayabazar feed with unsafe text in it, a broken file and an unknown version. A tenth scenario uses a file that does not exist on purpose. |
| `starter/hosts/sonmati-residency.html` | Partner page 1: a guest house with dark, serif, root-font-size styles. Add the widget to its sidebar. |
| `starter/hosts/chandrachar-school.html` | Partner page 2: a school notice board with a 220 px sidebar and global styles that leak by inheritance. |
| `starter/hosts/haat-samiti.html` | Partner page 3: the market committee's page. Add two widgets with short labels and the committee's theme. |
| `starter/scenarios.html` | A page for every state of the widget. It lists the 10 scenarios you must show; the grid is empty. |
| `starter/bench/index.html`, `bench.js`, `expected.json` | The test bench. Open `/bench/` from a local server or GitHub Pages. It mounts your widget again and again, checks it, and shows PASS or FAIL for each of the 27 checks with the reason. |

**Do not edit anything in `bench/`, `feeds/`, `spec/` or `design/`.** The reviewer uses those exact files. Do not change the partners' CSS in `hosts/`: add only the script tag and the widget elements where the comments say.

The bench and the demo freeze the clock with the `now` attribute (`2027-01-15T07:42:00+05:30`, a Friday), so the static feeds always make sense.

## What you need (all free)

- Two browsers with different engines, for example Chrome or Edge **and** Firefox, with their developer tools.
- A code editor such as VS Code.
- A local server, because `fetch()` does not work from `file://`: `python -m http.server 8000` in the project folder, or the VS Code **Live Server** extension.
- Git and a free GitHub account, with GitHub Pages.
- Optional: the free NVDA screen reader on Windows, or TalkBack on an Android phone.

No frameworks, no npm packages, no build step and no CDNs. One plain JavaScript file.

### Developer tools you will use

- **Elements**: expand `#shadow-root (open)` to see inside your widget. **Computed** shows which values were inherited from the partner page.
- **Network**: check that changing `labels` or `limit` does not fetch again, and that a removed widget stops fetching.
- **Sensors** (three-dot menu, More tools, Sensors): under Location choose "Other..." and type the time zone id `America/New_York` (or pick the Tokyo preset) to check that the times stay in IST.
- **Accessibility** pane in Elements: check the region's name and the live region.
- **Device toolbar** (Ctrl+Shift+M): check narrow widths.

## Steps

1. **Set up.** Create a public GitHub repository, copy in the contents of `starter/` and make your first commit ("Kit from the co-operative"). Turn on GitHub Pages (Settings, Pages, deploy from the `main` branch, root folder). Serve the folder locally and open `http://localhost:8000/bench/`. Note which checks fail.
2. **Read and work one board by hand.** Read `widget-spec.md`, `feed-schema.md` and `design-notes.md`. Open `feeds/BHG.json` and work out on paper what the board must show at 07:42 with `limit="8"`: which boats are dropped, the expected time of each, the order, the status and the countdown. Write your table in `TESTING.md`. Compare the first five rows with the mockup.
3. **Build the frame.** Attach an open shadow root. Make one wrapper element that sets every inherited property you need (font, size in `px`, line height, colour, alignment, white space, letter spacing) from the `--nadipaar-*` custom properties. Read and clean the attributes (W2) in one `settings()` function. Set the `state` attribute.
4. **Read the feeds.** Write one `normalise(feed)` function that turns version 1 and version 2 into the same internal shape, or returns an error for anything W5 lists. Draw only from that shape.
5. **Choose and format the rows.** Write `visibleRows(data, now)` for W6. Format every time as `HH:MM` in `Asia/Kolkata` with `Intl.DateTimeFormat`, whatever the device's time zone. Work out the countdown and the status label exactly as W7 says.
6. **Draw safely.** Build the DOM with `createElement` and `textContent` only (W11). Add the parts, `data-trip` and `data-status` on each row, a `<time datetime>` in each row, the named region and one polite live region that does not contain the rows (W12). Dispatch the render event after every draw (W15).
7. **Style it like the mockup.** Follow `design-notes.md` for the header, alerts, rows, chips and states. Use a container query so the widget stacks below 300 px. Check every text colour against its background.
8. **Make it live.** Handle attribute changes (W2), the 30-second countdown, the feed refresh, the stale and error states, recovery after an error, and full clean-up in `disconnectedCallback` with `AbortController` (W13). With `now` set there must be no timers at all.
9. **Embed and show every state.** Add the widget to the three partner pages (only the script tag and the elements). Fill `scenarios.html` with the 10 scenarios listed in it, each in a `<figure>` with a caption that says what it shows.
10. **Test like a partner.** Get the bench to ALL 27 CHECKS PASSED in both browsers. Then test what the bench cannot:
    - the time zone test: Sensors time zone id set to `America/New_York`, reload `scenarios.html`, the times do not move;
    - the narrow test: the school sidebar at 220 px, and the widget at 640 px;
    - keyboard and screen reader: what is announced when the state changes, and that countdowns are not announced;
    - the live test: copy `feeds/BHG.json` into a new folder `live-test/`, change its times to the next hour of today, and open a widget **without** `now`. Watch the countdowns change every 30 seconds and the feed reload in the Network panel. Remove the element in the Elements panel and check that the requests stop.
11. **Document it.** Write `EMBED.md` for partners and `TESTING.md` for the office (see Deliverables). Put the live links in `README.md`.

## Deliverables

A public GitHub repository, published with GitHub Pages, that contains:

- `nadipaar-departures.js`: your widget, one file, at most 30,720 bytes.
- `scenarios.html`: the 10 scenarios, each with a caption.
- `hosts/sonmati-residency.html`, `hosts/chandrachar-school.html`, `hosts/haat-samiti.html`: with the widget added and the partners' CSS unchanged.
- `EMBED.md`: the guide a partner reads. A copy-paste snippet; every attribute with its default and limits; every CSS custom property and part with an example; what each state looks like; and a clear note that `now` is for demos and tests only.
- `TESTING.md`: the browsers and versions you used; a table with the result of every demo scenario; your hand-worked Bhuvanghat board from step 2; and the time zone, narrow, keyboard and screen reader, and live tests from step 10, each with what you saw.
- `README.md`: the first line is your GitHub Pages link; the second line is the link to `/bench/` on GitHub Pages. Then three to five sentences on how your widget is built and one thing you would do next.
- `bench/`, `feeds/`, `spec/` and `design/` exactly as in the kit. A `live-test/` folder is fine.

## Also part of this project: Internship report and slides

Write your internship report (1,200 to 1,800 words) and 6 to 8 slides about all your projects so far. Follow internship_report_guide.md: for each project say what was asked, what you did, the result with real numbers, what went wrong and what you learned. Practise the talk twice, and answer the five viva questions of the guide in writing. Many colleges grade an internship on these three things.

- **Hand in:** internship_report (PDF or .md), slides (PDF) and viva_answers.md, in the same place as the rest of your work
- **Your reviewer checks:** The internship report has a section for each project with real numbers and an honest account of what went wrong, the slides fit a five-minute talk, and the viva answers are in your own words.

## How to submit

Submit **one link**: your public GitHub repository, for example `https://github.com/your-name/nadipaar-departures`. The first two lines of its `README.md` must be your GitHub Pages link and your `/bench/` link. Open them in a private browser window to check they work without logging in. Do not upload files anywhere; Torodo only takes links.

## Acceptance criteria (what the reviewer checks)

1. The repository is public, GitHub Pages is live, and the README starts with the two links. `bench/`, `feeds/`, `spec/` and `design/` have not changed since the first commit.
2. The live `/bench/` page shows **ALL 27 CHECKS PASSED** in Chrome. The reviewer may also open it in Firefox.
3. On the live site, the three partner pages show working widgets that follow the mockup: readable and correctly sized on the dark guest-house page; wrapping inside the 220 px school sidebar while the school's own red notice keeps its colour; and two widgets with short labels in the committee's green with square corners. Each page's partner CSS is unchanged.
4. `scenarios.html` shows all 10 scenarios, each with a caption, each in the right state (ready, stale, empty or error), and the hostile text appears as plain text.
5. In `nadipaar-departures.js`: no feed text reaches `innerHTML`, `outerHTML` or `insertAdjacentHTML`; `fetch` uses `credentials: "omit"` and an `AbortController`; `disconnectedCallback` clears every timer; times are formatted for `Asia/Kolkata`.
6. `EMBED.md` lets a partner add the widget without asking anyone: snippet, every attribute, every custom property and part, and the warning about `now`.
7. `TESTING.md` names at least two browser engines and has a result for every demo scenario, the hand-worked board, and the time zone, narrow, keyboard and screen reader, and live tests.

## Rules and safety

- The feeds are local practice files. Point the widget only at files in your own repository. Do not fetch from other people's websites.
- `feeds/NYB-xss.json` contains harmless test text that tries to set a variable, to check that your widget never runs feed text. Do not test with real attack code, and never test on websites you do not own.
- Do not hard-code the expected rows or detect the bench. The reviewer reads your code.

## Check yourself before you submit

- The guest-house page sets `html { font-size: 62.5% }`. What size would your text be there if you had used `1rem`, and why does a `px` base on your wrapper avoid the problem?
- `R2-BHG-0840-WKD` is scheduled at 08:40 but appears after the 09:00 boat. Which rule in W6 makes that correct?
- Version 2 times end in `Z`. What does your widget show for `2027-01-15T03:15:00Z`, and does it still show that with Sensors set to `America/New_York`?
- At five past midnight, does your clock show `00:05` or `24:05` in both browsers? Which `Intl.DateTimeFormat` option makes sure?
- Delete a live widget in the Elements panel. Do the feed requests stop in the Network panel? Do they start again if you undo the delete?
- Why must the countdowns stay out of the `aria-live` region, and what does a screen reader announce when the feed goes stale?
