# A5 — Daytrip: Smart Escape Planner

## Authors
Names: Sana Kimiagar (individual submission)

Emails: skimiaga@uci.edu

## Project Basics

1. **What framework(s) did you use?**

Angular 19 with TypeScript, standalone components, Angular Router, and template-driven forms. The interface uses custom HTML, CSS and SVG illustrations and charts. The app uses the Open-Meteo forecast and geocoding APIs and browser localStorage.

2. **How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.**

Extract the project ZIP and open a terminal in the project root (the folder containing package.json). Node.js 22 LTS (22.12 or later) is recommended.

```sh
npm install
npm start
```

Open http://localhost:4200 in a browser. To generate the production build, run `npm run build`. The project does not require API keys, a backend or an account. Internet access is needed for live forecasts, city search and Google Fonts. The footer also offers an explicitly labeled sample forecast mode for offline demonstrations; city search still requires internet access. Data is saved locally to the browser and origin.

3. **How long, in hours, did it take you to complete this assignment?**

5 hours

4. **What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.**

Starter GitHub repository, course instructions and documentation/links provided on Canvas:

- https://github.com/travislindenreid/a5
- https://canvas.eee.uci.edu/courses/85916/pages/resources
- https://angular.dev/
- https://nodejs.org/en/
- https://open-meteo.com/en/docs
- https://open-meteo.com/en/docs/geocoding-api
- https://github.com/open-meteo/open-meteo
- https://fonts.google.com/specimen/DM+Sans
- https://fonts.google.com/specimen/Playfair+Display
- https://developer.chrome.com/docs/devtools/device-mode

I used the course instructions, starter code, and ChatGPT for implementation assistance, debugging, interface design, and documentation. AI coding assistance included drafting the initial Angular implementation and subsequent feature updates. I reviewed and tested the application locally. 

Examples of my requests to ChatGPT (paraphrased and separated by topic for clarity):

- Can you help me come up with a creative Angular project that meets the assignment requirements?
- Can you help me set up the project and connect it to my GitHub repository?
- Can you review these screenshots and suggest ways to improve the interface?
- Can we make the destination illustrations different for beaches, mountains, deserts, and cities?
- Can you help add an interactive chart for the seven-day weather forecast?
- How can we make the weather recommendations more useful for different outdoor activities?
- Can we add a packing checklist that uses the weather forecast and saves the checked items?
- Can you help improve the app's error handling when a weather forecast fails to load?
- Does this terminal output show that the Angular production build completed successfully?
- Can you check the README against the assignment instructions and help me complete the required answers?

5. **What classmates or other individuals did you consult as part of this assignment? What did you discuss?**

I completed this assignment individually and did not consult classmates or other individuals. I used AI assistance as described above.

## Requirements
### Overall

6. **How many assignment points do you believe you completed?**

12/10 (including the two rubric bonus points, excluding the competitive top-10% bonus).

- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

I believe Daytrip goes beyond the minimum requirements because the live forecasts, personalized activity scores, interactive temperature visualization and persistent trip and packing tools work together as a complete planning experience. The competitive top-10% bonus is determined by course staff.

### Part 1: Styling

7. **In a couple of sentences, describe what styling you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.**

Daytrip uses Playfair Display for editorial headings and DM Sans for interface copy, along with a cream, sage and forest-green color scheme and warm gold accents. Custom CSS Grid layouts, rounded panels, consistent spacing, subtle shadows, custom button states, and original SVG mountain, coastal, desert and city illustrations give the site a cohesive outdoor-travel identity rather than a default framework appearance.

### Part 2: Basic features

8. **Describe your reusable components.**

HeaderComponent is shared across all three routed pages, providing navigation, the trip count and persistent display controls. DestinationCard is reused for six curated locations and receives place and forecast data as inputs, with an event emitted when the forecast is opened. WeatherChart encapsulates the interactive seven-day temperature visualization. The shared Store and WeatherApi services centralize persistent state and API requests.

9. **Describe your pages.**

Explore (/explore) provides worldwide city search, seven-day forecasts, activity-specific best-day recommendations, an interactive high/low temperature chart and six curated Southern California destination cards. Compare (/compare) lets users compare three locations on a selected date and highlights the highest activity-specific comfort score. My Trips (/planner) organizes trips, activities, dates, notes, saved destinations and smart packing checklists, with options to edit, complete, filter and delete trips. Shared navigation connects all three pages.

10. **Describe your interactive features.**

Users can search for cities, select a search result, choose a forecast day using either the day cards or the chart, sort destinations, save or unsave places, choose an activity preference and compare destinations and dates. The planner supports adding, editing, completing, filtering and deleting trips, and users can generate or refresh personalized packing suggestions, check off items and view packing progress. Users can also switch temperature units and enable high-contrast mode. Loading, empty and error states provide clear feedback during network requests and user actions.

### Part 3: Advanced feature

11. **What advanced feature did your app implement? In about a paragraph, describe the feature, making sure to justify how it meaningfully impacts the user experience.**

Daytrip combines two live public APIs with persistent, structured user data. Open-Meteo's geocoding endpoint accepts a city name and returns matching destinations with coordinates; its forecast endpoint uses latitude, longitude and multiple parameters to retrieve seven days of high and low temperatures, precipitation probability, weather codes, wind speed, sunrise and sunset in the destination's local timezone. The app requests multiple locations' forecasts, caches them for five minutes, deduplicates simultaneous requests and retries transient failures. Rather than simply displaying raw weather information, Daytrip calculates outdoor comfort scores using activity-specific temperature and wind preferences for hiking, beach days, sightseeing, picnics and general outdoor activities. The scores help users select a suitable destination and date; they are preference heuristics, not safety ratings. The planner then uses the activity and forecast for the actual trip date to generate practical packing suggestions, with a clearly labeled general fallback when a forecast is unavailable or the date lies outside the forecast window. Full JSON trip records, checked packing items, saved destinations, activity preferences, temperature units and contrast settings persist in browser localStorage across refreshes. These features connect discovery, decision-making and preparation in one workflow.

### Part 4: Design & accessibility

12. **In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both WHY that principle mattered to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.**

**Responsive design:** A travel planner should be useful both at a desk and on a phone while preparing for or taking a trip. CSS Grid arranges destination cards in three columns on wide displays, two on tablets and one on phones. Forecast panels, comparison controls and the trip form stack on smaller screens; navigation moves to its own row, forecast-day buttons wrap and packing checklist items switch to a single column. This preserves a readable hierarchy and makes important actions reachable without relying on a wide desktop screen.

**Accessibility:** Weather and trip information should not depend on color perception, fine visual detail or mouse interaction. Daytrip provides a persistent high-contrast mode, visible keyboard focus indicators, a skip-to-content link, labeled forms, accessible names for icon-only buttons, aria-pressed states for forecast and preference toggles, and live status announcements. The temperature chart includes keyboard-accessible date buttons with high and low temperatures in text, rather than requiring users to interpret colored lines. Weather conditions and scores are also displayed as text and numbers, decorative SVG illustrations are hidden from assistive technology, and reduced-motion preferences are respected. These features support users with low vision and people who navigate with a keyboard or assistive technology.

## Testing

I successfully ran the production build using `npm run build` and started the Angular development server. I personally tested live weather forecasts, destination comparison, trip creation, high-contrast mode, worldwide city search, the interactive temperature chart, activity preferences, the smart packing checklist, data persistence after refreshing, mobile responsiveness, keyboard accessibility, and editing and deleting trips.

## Data and limitations

Weather data is provided by Open-Meteo (https://open-meteo.com/). Forecasts are estimates, and outdoor comfort scores are not travel safety advice. Packing recommendations are general suggestions, not a comprehensive safety equipment list. Sample forecast mode is explicitly labeled fictional. Saved data remains in the current browser and is not synchronized across devices. The destination art is original SVG illustration rather than photographs.

## Demo

The demonstration covers the three pages, live weather search and comparison, activity-specific scoring, interactive temperature chart, trip creation, smart packing checklist, persistence after refresh, responsive layout and high-contrast accessibility. See DEMO_GUIDE.txt for the suggested walkthrough. The demo recording is to be included in the final Canvas submission ZIP.
