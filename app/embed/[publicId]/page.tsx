'use client';

import { useState, useEffect } from 'react';
import Script from 'next/script'; // Import the Next.js Script component
import { useSearchParams } from 'next/navigation';

// Define the Cloudinary interface once for type safety
declare global {
  interface Window {
    cld: any;
  }
}

export default function EmbedPage({
  params,
}: {
  params: { publicId: string };
}) {
  const searchParams = useSearchParams();

  // State to track when the Cloudinary script is fully loaded and ready
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  const decodedPublicId = decodeURIComponent(params.publicId);
  const accentColor = searchParams.get('color') || '#4f46e5';

  // This useEffect hook will ONLY run after isScriptLoaded becomes true
  useEffect(() => {
    // If the script isn't loaded yet, do nothing.
    if (!isScriptLoaded) return;

    // Now we can be 100% certain that window.cld exists.
    const player = window.cld.videoPlayer('cld-video-player', {
      cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
      controls: true,
      fluid: true,
      colors: {
        accent: accentColor,
      },
    });

    player.source(decodedPublicId);

    // It's good practice to dispose of the player when the component unmounts
    return () => {
      player.dispose();
    };
  }, [isScriptLoaded, decodedPublicId, accentColor]); // Re-run if the video ID or color changes

  return (
    <>
      {/* The Next.js Script component handles loading.
        - strategy="afterInteractive": Loads the script after the page is usable.
        - onLoad: This function is GUARANTEED to run only after the script is loaded.
      */}
      <Script
        src='https://player.cloudinary.com/v1.0/cloudinary-player.min.js'
        strategy='afterInteractive'
        onLoad={() => {
          setIsScriptLoaded(true);
        }}
      />

      {/* We also need the stylesheet for the player */}
      <link
        rel='stylesheet'
        href='https://player.cloudinary.com/v1.0/cloudinary-player.min.css'
      />

      <div
        style={{
          width: '100vw',
          height: '100vh',
          margin: 0,
          padding: 0,
          overflow: 'hidden',
          backgroundColor: '#000',
        }}
      >
        {/* The video tag now has a simple, static ID. 
          The player will find and attach to this element.
        */}
        <video
          id='cld-video-player'
          className='cld-video-player'
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </>
  );
}
