
import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'tv';
type FileType = 'png' | 'jpeg' | 'webp';

interface RequestBody {
  url: string;
  device: DeviceType;
  fullPage: boolean;
  fileType: FileType;
}

const VIEWPORTS = {
  mobile: { width: 375, height: 812, isMobile: true },
  tablet: { width: 768, height: 1024, isMobile: true },
  desktop: { width: 1920, height: 1080, isMobile: false },
  tv: { width: 3840, height: 2160, isMobile: false },
};

export async function POST(req: Request) {
  try {
    const body: RequestBody = await req.json();
    const { url, device = 'desktop', fullPage = false, fileType = 'png' } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    let isValidUrl = false;
    try {
      new URL(url);
      isValidUrl = true;
    } catch {
      isValidUrl = false;
    }

    if (!isValidUrl) {
      return NextResponse.json({ error: 'Invalid URL provided' }, { status: 400 });
    }

    // Launch browser
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
      const page = await browser.newPage();

      // Set viewport
      const viewport = VIEWPORTS[device] || VIEWPORTS.desktop;
      await page.setViewport(viewport);

      // Navigate
      await page.goto(url, {
        waitUntil: 'networkidle0',
        timeout: 60000,
      });

      // Helper to auto-scroll to bottom to trigger lazy loading
      await page.evaluate(async () => {
        await new Promise<void>((resolve) => {
          let totalHeight = 0;
          const distance = 100;
          const timer = setInterval(() => {
            const scrollHeight = document.body.scrollHeight;
            window.scrollBy(0, distance);
            totalHeight += distance;

            if (totalHeight >= scrollHeight) {
              clearInterval(timer);
              window.scrollTo(0, 0); // Scroll back up
              resolve();
            }
          }, 100);
        });
      });

      // Wait a bit for animations/media to settle after scroll
      await new Promise(r => setTimeout(r, 2000));

      const buffer = await page.screenshot({
        fullPage: fullPage,
        type: fileType,
        encoding: 'binary',
      });

      const contentType = `image/${fileType}`;

      // Return image
      // @ts-ignore
      const urlObj = new URL(url);
      const hostname = urlObj.hostname.replace(/[^a-z0-9]/gi, '-');
      const filename = `${hostname}-${device}-${fullPage ? 'full' : 'viewport'}-${Date.now()}.${fileType}`;

      return new NextResponse(buffer as any, {
        headers: {
          'Content-Type': contentType,
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });

    } catch (pageError) {
      console.error('Page error:', pageError);
      return NextResponse.json(
        { error: 'Failed to capture. Check URL or try again.' },
        { status: 500 }
      );
    } finally {
      await browser.close();
    }

  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
