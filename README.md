# BLR Pincode Explorer

A minimalist web app to look up Bangalore area names and pincodes instantly. Type an area name or pincode and get matching results in real time.

## Tech Stack

| Layer    | Technology             |
| -------- | ---------------------- |
| Frontend | React 19, Vite 8       |
| Backend  | Node.js, Express 4     |
| Data     | Static JSON (8 areas)  |
| Styling  | Vanilla CSS (Inter font) |

## Project Structure

```
Banglore-Pincode-Explorer/
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx       # Main search UI component
│   │   ├── App.css       # Component styles
│   │   ├── index.css     # Global reset & design tokens
│   │   └── main.jsx      # React entry point
│   ├── index.html
│   └── package.json
└── server/               # Express API
    ├── server.js          # Search endpoint
    ├── data.json          # Bangalore pincode dataset
    └── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

### Installation

```bash
# Clone the repo
git clone https://github.com/Sharkyyyx28/Banglore-Pincode-Explorer.git
cd Banglore-Pincode-Explorer

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Running Locally

You need **two terminals** — one for the server, one for the client.

**Terminal 1 — Start the API server:**

```bash
cd server
npm start
# → Server running on port 5000
```

**Terminal 2 — Start the frontend dev server:**

```bash
cd client
npm run dev
# → http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API

### `GET /api/search?q=<query>`

Returns an array of matching areas. The query is matched against both area names and pincodes (case-insensitive substring match).

**Example:**

```
GET /api/search?q=hsr
```

```json
[
  { "area": "HSR Layout", "pincode": "560102" }
]
```

## Features

- **Live search** — Results update as you type (250 ms debounce)
- **Minimalist UI** — Clean light theme with smooth entrance animations
- **Responsive** — Works on mobile and desktop
- **Accessible** — Semantic HTML, ARIA live region for status updates

## License

MIT
