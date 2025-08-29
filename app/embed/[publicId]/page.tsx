'use client';

import { useEffect, useRef } from 'react';

// Define the Cloudinary Video Player interface on the window object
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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Function to initialize the player once the script is loaded
    const initPlayer = () => {
      if (window.cld && videoRef.current) {
        const player = window.cld.videoPlayer(videoRef.current, {
          cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
          controls: true,
          fluid: true, // This makes the player responsive to its container size
        });
        // Set the source of the player to the publicId from the URL
        player.source(params.publicId);
      }
    };

    // Check if the Cloudinary player script is already on the page
    if (
      !document.querySelector(
        'script[src="https://player.cloudinary.com/v1.0/cloudinary-player.min.js"]'
      )
    ) {
      // If not, create and append the script and stylesheet
      const script = document.createElement('script');
      script.src =
        'https://player.cloudinary.com/v1.0/cloudinary-player.min.js';
      script.async = true;
      script.onload = initPlayer; // Initialize the player only after the script has loaded
      document.body.appendChild(script);

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href =
        'https://player.cloudinary.com/v1.0/cloudinary-player.min.css';
      document.head.appendChild(link);
    } else {
      // If the script is already there, just initialize the player
      initPlayer();
    }
  }, [params.publicId]); // Re-run the effect if the video ID changes

  return (
    // This div ensures the player takes up the full space of the iframe
    <div
      style={{
        width: '100%',
        height: '100vh',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        backgroundColor: '#000',
      }}
    >
      <video
        ref={videoRef}
        className='cld-video-player'
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
