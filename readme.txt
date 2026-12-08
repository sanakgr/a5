# A5 — Daytrip: Smart Escape Planner

## Authors
Names: Sana Kimiagar [confirm whether working individually]

Emails: [Add your student email before submission]

## Project Basics
1. **What framework(s) did you use?**

Angular 19 with TypeScript, standalone components, Angular Router, and template-driven forms. Custom HTML and CSS provide the interface, including original SVG landscape illustrations. The application uses the Open-Meteo geocoding and forecast APIs and browser localStorage for persistent plans, saved destinations and display preferences.

2. **How can we run your app?**

Extract the archive and open a terminal in the project root (the folder containing `package.json`). Use Node.js 22 LTS (22.12 or later), then run:

```sh
npm install
npm start
```

Open http://localhost:4200. To build a production version, run `npm run build`. No API keys, backend, or accounts are required. An internet connection is needed for live city search, weather and Google Fonts. The footer contains an explicitly labeled sample forecast mode for offline testing; the search still requires internet. Return to live mode for the API portion of the demo. Browser storage is specific to the browser/origin, not cloud synchronization.

3. **How long, in hours, did it take you to complete this assignment?**

[Replace with your actual total time, including testing and revisions.]

4. **What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.**

- A5 starter and README template: https://github.com/travislindenreid/a5
- Open-Meteo forecast documentation: https://open-meteo.com/en/docs
- Open-Meteo geocoding documentation: https://open-meteo.com/en/docs/geocoding-api
- Open-Meteo project (API details and CORS): https://github.com/open-meteo/open-meteo
- Google Fonts used in the stylesheet: https://fonts.google.com/specimen/DM+Sans and https://fonts.google.com/specimen/Playfair+Display
- AI assistance: ChatGPT was used to propose the Daytrip concept, generate initial Angular source and CSS, and draft this README. Example prompt: the A5 assignment instructions followed by “I want build an amaaaazing amazing good peoject that I get the full credit”. [Add any later prompts, resources, and how you reviewed/modified the output. Follow the course's AI policy.]

5. **What classmates or other individuals did you consult as part of this assignment? What did you discuss?**

[Replace with your actual consultations, or state that you did not consult classmates or other individuals if true.]

## Requirements
### Overall
6. **How many assignment points do you believe you completed?**

Target self-assessment (verify after running and testing): 12/10, excluding the competitive top-10% bonus.
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

The final grade depends on course staff assessment; the competitive bonus is not guaranteed.

### Part 1: Styling
7. **Describe the styling you applied.**

Daytrip uses Playfair Display for editorial headings and DM Sans for interface copy, with Georgia and Arial fallbacks. Its cream, sage and forest-green palette evokes the outdoors, and warm gold accents distinguish weather icons and illustrations. I used rounded panels, custom button states, spacious CSS Grid layouts, subtle shadows, and original SVG landscapes instead of default Angular or Bootstrap styling. These choices form a consistent visual identity throughout all three pages; the repeated score strips and cards establish a predictable information hierarchy.

### Part 2: Basic features
8. **Describe your reusable components.**

`HeaderComponent` is shared across every routed page. It provides navigation, trip counts and persistent temperature/high-contrast controls. `DestinationCard` is rendered for each of six curated destinations, receives its place and forecast as inputs, and emits an event when a user opens its forecast. The shared `Store` and `WeatherApi` services centralize state and network access across pages.

9. **Describe your pages.**

Explore (`/explore`) provides worldwide city search, a seven-day interactive forecast, a recommended day, and curated Southern California destination cards. Compare (`/compare`) shows three locations on a selected date, compares weather metrics and highlights the highest comfort score. My Trips (`/planner`) supports building a personalized trip list with dates, activities, notes, completion state, editing and deletion, and also lists saved destinations. The shared navigation makes the pages reachable from one another.

10. **Describe your interactive features.**

Users can search for cities, choose search results, select a forecast day, sort destinations, save or unsave locations, change comparison destinations and date, and transfer a selected date into the trip form. The planner supports adding, editing, completing, filtering and deleting trips. Users can switch between Celsius and Fahrenheit and enable high-contrast mode. The application provides loading, empty and error states, and refresh controls rather than leaving users with blank screens during network failures.

### Part 3: Advanced feature
11. **What advanced feature did your app implement? How does it meaningfully impact the user experience?**

The primary advanced feature uses two live Open-Meteo APIs. The geocoding endpoint accepts a user-entered place name and returns matching cities with coordinates. The forecast endpoint then requests seven days of temperature highs and lows, precipitation probability, weather codes, wind speed, sunrise and sunset for a selected latitude/longitude in that destination's local timezone. The comparison page requests forecasts for multiple locations concurrently, and a five-minute in-memory cache avoids redundant requests. Daytrip transforms raw forecast data into a transparent outdoor comfort score: precipitation, temperatures far from 72°F, strong wind and selected adverse conditions lower the score. The score is a preference heuristic, not a safety rating. This helps users compare dates and locations, then convert a promising forecast into a concrete trip. Browser localStorage additionally preserves full JSON trip records, saved places, temperature units, and high-contrast settings across refreshes. Sample forecasts are explicitly labeled fictional and never presented as live data.

### Part 4: Design & accessibility
12. **Describe the design or accessibility principles, why they matter, and how they are demonstrated.**

**Responsive design:** Trip planning happens both at a desk and on a phone, so the interface adapts rather than shrinking a desktop layout. CSS Grid arranges destination cards in three columns on wide displays, two on tablets, and one on phones. The forecast panel, comparison controls, and trip form stack at smaller breakpoints; the navigation moves to its own row, and the forecast day selector wraps into multiple rows. This keeps important actions reachable without horizontal page scrolling and makes the site useful during travel as well as during planning.

**Accessibility:** Weather and planning information must be understandable to users who have low vision, use a keyboard, or rely on a screen reader. Daytrip includes a persistent high-contrast mode, visible focus indicators, a keyboard-accessible skip-to-content link, labeled form controls, accessible names for icon-only save buttons, aria-pressed states for selected forecast days and toggles, and live announcements when trips or saved destinations change. Weather conditions and rain chances are conveyed through text and numbers as well as icons or color; decorative illustrations are hidden from assistive technology. The CSS also honors reduced-motion preferences. These features offer alternative ways to use the same functions instead of making color, icons or a mouse mandatory. Test with keyboard navigation and a screen reader before submitting.

## Data and limitations
Weather data from Open-Meteo (https://open-meteo.com/). Forecasts are estimates and are not travel safety advice. No account is required; saved data is kept in localStorage and is not synchronized across devices. Sample mode is a development/demo convenience, not actual weather. The design includes original SVG artwork, not photographs of specific destinations.

## Demo
See `DEMO_GUIDE.txt` for a suggested walkthrough. Add your recorded demo video to this folder before creating the final Canvas ZIP. [Add actual video name and timestamps after recording.]

## Final polish updates

The destination cards now use different original SVG scenes for mountain, beach, desert and city destinations, with consistent heights and a clearer hero caption. The reusable `WeatherChart` component displays high and low temperature trends using SVG, labeled keyboard-accessible day buttons, a selected-date indicator and text values. Selecting a chart day updates the detailed forecast. Both Explore and Compare offer a persistent activity preference (general, hiking, beach, sightseeing or picnic), which changes temperature and wind targets used to rank forecasts. The planner automatically generates a smart packing checklist using the trip activity and the forecast on the actual trip date, with a clearly labeled general fallback when no matching forecast is available. Users can check off items, refresh suggestions and retain checked items that still apply; packing data is saved alongside each trip in localStorage. API requests now retry transient network/server failures, deduplicate simultaneous forecast requests and load curated locations in small batches. AI assistance also generated these improvements in response to the prompt “ok do it all” after the proposed upgrades; verify the functionality and update the README with actual testing and contributions before submission.
