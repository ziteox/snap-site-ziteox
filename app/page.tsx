
'use client';

import { useState } from 'react';
import Image from 'next/image';

type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'tv';

export default function Home() {
  const [url, setUrl] = useState('');
  const [device, setDevice] = useState<DeviceType>('desktop');
  const [fileType, setFileType] = useState<'png' | 'jpeg' | 'webp' | 'pdf'>('png');
  const [fullPage, setFullPage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setScreenshotUrl(null);

    // Format URL if needed
    let formattedUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      formattedUrl = `https://${url}`;
    }

    try {
      const response = await fetch('/api/screenshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: formattedUrl,
          device,
          fullPage,
          fileType,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to capture screenshot');
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setScreenshotUrl(imageUrl);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center p-4 md:p-12 font-sans selection:bg-indigo-500/30">
      <div className="w-full max-w-4xl space-y-12 animate-in fade-in zoom-in duration-500 slide-in-from-bottom-4">
        {/* Header */}
        <div className="text-center space-y-4 pt-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent pb-2">
            Capture Web
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl font-light max-w-lg mx-auto leading-relaxed">
            Generate high-resolution full-screen screenshots of any website across devices.
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl ring-1 ring-white/10">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* URL Input */}
            <div className="space-y-3">
              <label htmlFor="url" className="text-xs font-semibold uppercase tracking-widest text-neutral-500 ml-1">
                Website URL
              </label>
              <div className="relative group">
                <input
                  id="url"
                  type="text"
                  placeholder="apple.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-2xl px-6 py-5 text-xl placeholder:text-neutral-700 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/10 to-indigo-500/0 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </div>

            {/* Settings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Device Selector */}
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500 ml-1">Device</span>
                <div className="grid grid-cols-4 gap-2 bg-neutral-950 p-2 rounded-2xl border border-neutral-800">
                  {(['mobile', 'tablet', 'desktop', 'tv'] as DeviceType[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDevice(d)}
                      className={`relative py-3 rounded-xl text-sm font-medium transition-all duration-200 capitalize ${device === d
                        ? 'bg-neutral-800 text-white shadow-lg'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                        }`}
                    >
                      {d}
                      {device === d && (
                        <span className="absolute inset-0 rounded-xl border border-white/10" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mode */}
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500 ml-1">Mode</span>
                <div className="grid grid-cols-2 gap-2 bg-neutral-950 p-2 rounded-2xl border border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setFullPage(false)}
                    className={`py-3 rounded-xl text-sm font-medium transition-all duration-200 ${!fullPage
                      ? 'bg-neutral-800 text-white shadow-lg'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                      }`}
                  >
                    Viewport
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullPage(true)}
                    className={`py-3 rounded-xl text-sm font-medium transition-all duration-200 ${fullPage
                      ? 'bg-neutral-800 text-white shadow-lg'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                      }`}
                  >
                    Full Page
                  </button>
                </div>
              </div>
            </div>

            {/* Action Area */}
            <div className="flex flex-col md:flex-row items-end gap-4">
              {/* File Format */}
              <div className="w-full md:w-auto space-y-3 shrink-0">
                <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500 ml-1">Format</span>
                <div className="grid grid-cols-4 md:flex md:w-auto gap-1 bg-neutral-950 p-2 rounded-2xl border border-neutral-800">
                  {(['png', 'jpeg', 'webp', 'pdf'] as const).map((ft) => (
                    <button
                      key={ft}
                      type="button"
                      onClick={() => setFileType(ft)}
                      className={`py-3 px-4 rounded-xl text-xs font-medium transition-all duration-200 uppercase ${fileType === ft
                        ? 'bg-neutral-800 text-white shadow-lg'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                        }`}
                    >
                      {ft}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading || !url}
                className={`w-full py-5 rounded-2xl text-lg font-bold tracking-wide transition-all duration-300 transform active:scale-[0.99] ${loading || !url
                  ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-900/20 hover:shadow-indigo-900/40'
                  }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Capturing...
                  </span>
                ) : (
                  'Capture Screenshot'
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-sm text-center">
              {error}
            </div>
          )}
        </div>

        {/* Results Area */}
        {screenshotUrl && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-6 pb-20">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-semibold text-white">Result</h2>
              <a
                href={screenshotUrl}
                download={`${url ? (url.startsWith('http') ? new URL(url).hostname : url).replace(/[^a-z0-9]/gi, '-') : 'capture'}-${device}-${fullPage ? 'full' : 'viewport'}-${Date.now()}.${fileType}`}
                className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-neutral-200 transition-colors"
              >
                Download {fileType.toUpperCase()}
              </a>
            </div>
            <div className="relative group rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl bg-neutral-900">
              {/* Just display the image, Next/Image requires known dimensions or fill, trying standard img for dynamic blobs */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screenshotUrl}
                alt="Screenshot result"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        )}
      </div>

      <footer className="mt-16 text-center text-neutral-500 text-sm animate-in fade-in duration-700 delay-300">
        <p>
          A free tool provided by{' '}
          <a
            href="https://ziteox.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-300 hover:text-white transition-colors font-medium border-b border-neutral-700 hover:border-white pb-0.5"
          >
            Ziteox Web Agency
          </a>
        </p>
      </footer>
    </main>
  );
}
