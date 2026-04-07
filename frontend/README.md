# Restaurant Frontend

Vanilla HTML/CSS/JS frontend for the Restaurant API backend.

## Tech rules implemented

- Vanilla HTML/CSS/JS only
- Modular JavaScript in `src/`
- Object-oriented JavaScript classes
- No inline JavaScript in HTML files
- Node.js scripts for build and local serving
- Food ordering frontend flow (`order.html`) with cart + checkout via `POST /orders`

## Local setup

1. Install dependencies (none required, but keeps workflow standard):

```bash
npm install
```

2. Build app into `public/`:

```bash
npm run build
```

3. Run local server:

```bash
npm run dev
```

Default local frontend URL:

```text
http://localhost:5173
```

## Backend base URL

Default API base is:

```text
http://localhost/restaurant/backend/public/api/v1
```

You can override it in browser DevTools:

```js
localStorage.setItem('restaurant_api_base_url', 'http://your-host/restaurant/backend/public/api/v1');
```
