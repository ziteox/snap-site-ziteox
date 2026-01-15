# Capture Web

**Capture Web** is a premium, high-resolution website screenshot tool built with Next.js and Puppeteer. It allows users to capture full-page or customized viewport screenshots of any website across various device simulations.

*A free tool provided by [Ziteox Web Agency](https://ziteox.com/).*

## Features

- **📸 Multi-Format Capture**: Download screenshots in **PNG**, **JPG**, **WEBP**, or **PDF**.
- **📱 Device Emulation**: accurate viewports for:
  - Mobile (iPhone X)
  - Tablet (iPad Mini)
  - Desktop (1920x1080)
  - TV (4K)
- **📄 Smart PDF Generation**: Creates a single, continuous PDF file that fits the entire webpage height without awkward page breaks.
- **🖱️ Smart Scroll**: Automatically scrolls the page before capturing to ensure lazy-loaded images and animations are visible.
- **🌗 Premium UI**: Modern, dark-themed interface with glassmorphism effects.
- **⚡ Fast & Secure**: Server-side processing using headless Chromium.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Backend**: Puppeteer (Headless Chrome)
- **Language**: TypeScript

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** with your browser to see the result.

## Deployment

This application uses Puppeteer, which requires a Chromium binary.
- **Vercel/Serverless**: You will need to switch to `puppeteer-core` and `@sparticuz/chromium`.
- **VPS/Docker**: Standard `puppeteer` works out of the box (ensure system dependencies are installed).

## License

MIT
