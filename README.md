# REST API Client

A small web app that fetches user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) and renders it as user cards — built with vanilla JavaScript, no frameworks or build step.

**Live demo:** https://yadavshruti6.github.io/Real-api-client/

![Screenshot](docs/screenshots/Real-api-client-screenshot.png)

## What it does

Click **Fetch Users** and the app calls the JSONPlaceholder `/users` endpoint, then renders each user as a card (name, username, email, phone, website, company, city). It shows loading, success and error states, and **Clear Data** resets the view.

## Features

- Fetches user data from a live REST API endpoint on demand
- Dynamic user cards: name, username, email, phone, website, company, city
- Loading, success, and error states with status messages
- "Clear Data" resets the view
- HTML escaping on rendered API data
- Responsive layout

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+, Fetch API, async/await)
- JSONPlaceholder (free test REST API)

## Run locally

No build step or installation needed. Serve it locally (recommended, so `fetch` runs over HTTP):

```bash
git clone https://github.com/yadavshruti6/Real-api-client.git
cd Real-api-client
# Using Python 3
python -m http.server 8000
# Using Node.js
npx http-server
```

Then open http://localhost:8000 and click **Fetch Users**. An internet connection is required — the data comes from the live JSONPlaceholder API.

## Project structure

```text
Real-api-client/
├── index.html   # Page markup
├── style.css    # Styling (CSS custom properties, responsive)
├── script.js    # Fetch logic, rendering, state handling
└── README.md
```

## Status

Learning/demo project, deployed on GitHub Pages.

## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
