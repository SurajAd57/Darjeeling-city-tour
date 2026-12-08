# Discover Darjeeling

A responsive static travel guide to Darjeeling, West Bengal. Browse local attractions, get a flexible starter itinerary, save places, and read practical visitor tips.

## Run locally

Open `city.html` in a browser, or serve this folder with a local web server. An internet connection is needed for Bootstrap, Bootstrap Icons, and the embedded Google Map.

## Features

- Search and filter attractions by name or interest
- Save favourite places in the current browser
- Build a one-, two-, or three-day starter itinerary
- Switch the page between English, Hindi, Bengali, and Nepali
- Responsive layout, photo previews, accessibility support, and map directions
- GitHub Actions workflow for publishing to GitHub Pages

Saved places and language preference use browser storage on the device; they are not sent to a server. If browser storage is blocked, the page reports that saved places cannot be persisted.

## Enquiry form

The form starts in demo mode and does not send or store submissions. To connect it to a service such as Formspree:

1. Create a form with your chosen provider and obtain its public HTTPS submission endpoint.
2. Set `FORM_ENDPOINT` near the top of `script.js` to that endpoint.
3. Test a submission and review the provider's privacy and retention settings before collecting visitor information.

Do not put private API keys or secrets in this static site. The configured endpoint is public.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` prepares `city.html` as the site entry page and deploys the page and its local assets whenever changes are pushed to `main`.

To enable deployment, open the repository's **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. The workflow run will publish the site and show its URL when deployment succeeds.

## Project files

- `city.html` — page structure and content
- `styles.css` — styling and responsive layout
- `script.js` — language switching, filters, saved places, itinerary builder, and form behavior
- `.github/workflows/pages.yml` — static GitHub Pages deployment
- Image files (`*.png` and `train2.jpg`) — local page imagery

Attraction access, transport schedules, weather, and event dates can change. Confirm current details with local operators before travelling.
