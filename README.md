# REST API Client

A small web app that fetches user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) and renders it as user cards, built with vanilla JavaScript — no frameworks or build step.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+, Fetch API, async/await)
- JSONPlaceholder (free test REST API)

## Features

- Fetches user data from a live REST API endpoint on demand ("Fetch Users")
- Dynamic user cards: name, username, email, phone, website, company, city
- Loading, success, and error states with status messages
- "Clear Data" resets the view
- HTML escaping on rendered API data
- Responsive layout

## Project Structure

```
Real-api-client/
├── index.html   # Page markup
├── style.css    # Styling (CSS custom properties, responsive)
├── script.js    # Fetch logic, rendering, state handling
└── README.md
```

## How to Run

No build step or installation needed. Open `index.html` in a browser, or serve it locally (recommended, so `fetch` runs over HTTP):

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server
```

Then open http://localhost:8000 and click **Fetch Users**. An internet connection is required — the data comes from the live JSONPlaceholder API.

## Status

Learning/demo project. It is not deployed anywhere.

## Author

**Shruti Yadav** — B.Tech ECE, IIIT Kota (2027)

- GitHub: https://github.com/yadavshruti6
- LinkedIn: https://www.linkedin.com/in/shruti-yadav-57108a2a3/
- Email: shrutiyadav7861@gmail.com
