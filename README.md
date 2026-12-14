# QR Code Generator

A lightweight web application for converting text or URLs into scannable QR codes. It is built with React and Vite and uses a public QR code image API to generate PNG images in the browser.

The project demonstrates practical frontend concepts such as React state management, controlled and uncontrolled form inputs, async loading states, REST API requests, browser downloads, and component styling with CSS.

## Live Demo

[View the live project on Netlify](https://your-project-name.netlify.app)

> Replace the example URL above with the final Netlify subdomain or custom domain after deployment.

## Screenshots

### QR Code Generator

![QR Code Generator preview](./public/qr-code-generator.png)

## About the Project

QR codes are useful for sharing website links, plain text, contact details, Wi-Fi information, and other short data that can be scanned using a mobile device. This application provides a simple interface for entering data, selecting an output size, generating the code, previewing it, and downloading it for later use.

### How It Works

1. The user enters the content to encode and a numeric image size.
2. React stores the input values in component state.
3. The application sends the values to `api.qrserver.com`, encoding the content safely with `encodeURIComponent`.
4. The generated image URL is rendered in an `<img>` element.
5. The download option fetches the image, converts it to a Blob, and creates a temporary browser download link.

## Features

- Generate QR codes from text or URLs
- Choose a custom output size
- Preview the generated QR code immediately
- Download the generated QR code as a PNG
- Loading feedback while a code is being generated
- Button states that prevent repeated generation requests while loading
- A simple, centered, responsive interface

## Project Structure

```text
my project 1/
├── public/
├── src/
│   ├── App.css           # Application styles
│   ├── App.jsx           # Root React component
│   ├── index.css         # Global CSS reset/base styles
│   ├── main.jsx          # React application entry point
│   └── qrCode.jsx        # QR code generator functionality
├── index.html
├── package.json
└── vite.config.js
```

## Built With

- [React 19](https://react.dev/) - User interface components and state
- [Vite](https://vite.dev/) - Development server and production bundler
- [CSS](https://developer.mozilla.org/docs/Web/CSS) - Layout and component styling
- [QR Server API](https://goqr.me/api/) - QR code image generation

## Requirements

- Node.js 18 or newer
- npm
- An internet connection for calling the QR code API
- A modern browser such as Chrome, Edge, Firefox, or Safari

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The production files will be created in the `dist` directory.

### Preview the Production Build

```bash
npm run preview
```

### Run the Linter

```bash
npm run lint
```

## Usage

1. Enter text or a URL in the **Data for QR Code** field.
2. Enter the required image size.
3. Click **Generate QR Code**.
4. Click **Download QR Code** to save the result as `qrcode.png`.

### Example

```text
Data: https://example.com
Size: 300
```

This creates a 300 x 300 pixel QR code for `https://example.com`.

## API and Data

The application uses the public [QR Server API](https://goqr.me/api/) to create the QR code image. The entered content is included in the API request URL, so:

- Do not enter passwords, secrets, private keys, or sensitive personal information.
- QR code data is visible to anyone who receives or scans the code.
- The public API requires an internet connection and is not controlled by this project.

For a production application that handles sensitive or unavailable-offline data, QR generation should be moved to a trusted backend or a local QR code library.

## Limitations

- Generated codes depend on the public QR Server API.
- A public internet connection is required.
- Larger or more complex input can produce denser codes that may require more size or a well-adjusted screen image to scan reliably.
- The current interface should be entered in valid text; API and input edge cases can be extended for stronger validation.

## Troubleshooting

- **The QR code is not generated:** Check your internet connection and confirm that the QR Server API is available.
- **The download button does nothing:** Generate a QR code first, then try the download again.
- **The generated code cannot be scanned:** Try a larger size and make sure the input and displayed image are clear.
- **Port 5173 is already in use:** Stop the existing Vite process or start Vite on another port with `npm run dev -- --port 5174`.

## Author

Havoc Sabari
