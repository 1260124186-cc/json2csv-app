# JSON2CSV Converter

A simple and user-friendly web application that converts JSON data to CSV format.

## Features

- **Real-time JSON to CSV conversion**
- **Download CSV file** functionality
- **Error handling** for invalid JSON input
- **Responsive design** that works on desktop and mobile devices
- **Clean and intuitive user interface**
- **Well-structured code** with Playwright tests

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Playwright** - End-to-end testing

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Production Build

```bash
npm run build
```

Builds the application for production in the `dist` directory.

## Testing

```bash
npx playwright test
```

Runs the Playwright end-to-end tests.

## Usage

1. Paste your JSON data in the left textarea
2. Click **Convert to CSV** button
3. View the converted CSV in the right textarea
4. Click **Download CSV** to save the file to your computer

## Example Input

```json
[
  {"name": "John Doe", "age": 30, "email": "john@example.com"},
  {"name": "Jane Smith", "age": 25, "email": "jane@example.com"}
]
```

## Example Output

```csv
name,age,email
John Doe,30,john@example.com
Jane Smith,25,jane@example.com
```
