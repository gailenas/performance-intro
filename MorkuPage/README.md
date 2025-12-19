# Carrot Demo Server

A simple 2-page web application about carrots with REST API, designed for load testing demonstrations.

## Pages

1. **Home Page** (`/`) - Introduction to carrots (loads data from REST API)
2. **Facts Page** (`/facts`) - Interesting carrot facts (loads data from REST API)

## REST API Endpoints

All page data is dynamically loaded from REST API endpoints:

### GET `/api/home`
Returns home page content in JSON format.

**Response:**
```json
{
  "title": "Welcome to Carrot Central!",
  "sections": [
    {
      "heading": "What are Carrots?",
      "content": "..."
    }
  ]
}
```

### GET `/api/facts`
Returns carrot facts in JSON format.

**Response:**
```json
{
  "title": "Amazing Carrot Facts!",
  "facts": [
    "Carrot fact 1...",
    "Carrot fact 2..."
  ]
}
```

## How to Run

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start the Server

```bash
npm start
```

### Step 3: Access the Application

Open your browser and visit:
- **Home**: http://localhost:3000/
- **Facts**: http://localhost:3000/facts

The server runs on port **3000**.

## Files

- `server.js` - Express server with 2 routes
- `index.html` - Home page about carrots
- `facts.html` - Carrot facts page
- `package.json` - Dependencies and scripts

## For Load Testing

This server is ideal for load testing with tools like Artillery, Apache Bench, or k6.

You can test both the web pages and the API endpoints:

**Test web pages:**
```bash
artillery quick --count 10 --num 50 http://localhost:3000/
```

**Test API endpoints:**
```bash
artillery quick --count 10 --num 50 http://localhost:3000/api/home
artillery quick --count 10 --num 50 http://localhost:3000/api/facts
```

## Stopping the Server

Press `Ctrl+C` in the terminal to stop the server.
