'use client';

import { useState, useEffect } from 'react';

type DeviceType = 'mobile' | 'tablet' | 'desktop' | 'tv';

interface SmartLoadingProps {
    device: DeviceType;
    fullPage: boolean;
}

export default function SmartLoading({ device, fullPage }: SmartLoadingProps) {
    const [messageIndex, setMessageIndex] = useState(0);

    const messages = [
        "Initiating capture bot...",
        "Connecting to remote browser...",
        `Configuring ${device} view...`,
        fullPage ? "Scrolling to capture entire page..." : "Focusing on visible viewport...",
        "Waiting for network idle...",
        " rendering pixels...",
        "Processing image...",
        "Finalizing capture..."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 2000); // Change message every 2 seconds

        return () => clearInterval(interval);
    }, [messages.length]);

    const currentMessage = messages[Math.min(messageIndex, messages.length - 1)];

    return (
        <span className="flex items-center justify-center gap-3 min-w-[300px]">
            <span className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin shrink-0" />
            <span className="animate-in fade-in slide-in-from-bottom-2 duration-300 key={currentMessage}">
                {currentMessage}
            </span>
        </span>
    );
}
