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
        { text: "Initiating capture bot...", duration: 800 },
        { text: "Connecting to remote browser...", duration: 1500 },
        { text: `Configuring ${device} view...`, duration: 1200 },
        { text: "Analyzing page structure...", duration: 1000 },
        { text: fullPage ? "Scrolling to capture full content..." : "Framing visible area...", duration: 2500 },
        { text: "Waiting for network idle...", duration: 2000 },
        { text: "Rendering high-res pixels...", duration: 1500 },
        { text: "Processing image...", duration: 1500 },
        { text: "Almost ready...", duration: null } // null duration means stay on this message
    ];

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const runSequence = (index: number) => {
            if (index >= messages.length) return;

            const currentDuration = messages[index].duration;

            // If duration is null, we stop here (this is the final persistent state)
            if (currentDuration === null) return;

            timeoutId = setTimeout(() => {
                setMessageIndex((prev) => {
                    const next = prev + 1;
                    return next < messages.length ? next : prev;
                });
                runSequence(index + 1);
            }, currentDuration);
        };

        runSequence(0);

        return () => clearTimeout(timeoutId);
    }, [fullPage, device]); // Removed messages dependency to avoid re-triggering on object recreation

    const currentMessage = messages[messageIndex];



    return (
        <span className="flex items-center justify-center gap-3 min-w-[300px]">
            <span className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin shrink-0" />
            <span key={currentMessage.text} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                {currentMessage.text}
            </span>
        </span>
    );
}
