'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

// Define the Cloudinary interface
declare global {
  interface Window {
    cloudinary: any;
  }
}

// Define props for our component
interface UploadButtonProps {
  onUploadSuccess: (result: any) => void;
}

export function UploadButton({ onUploadSuccess }: UploadButtonProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Load the Cloudinary script
    const script = document.createElement('script');
    script.src = 'https://upload-widget.cloudinary.com/global/all.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleUpload = () => {
    if (!window.cloudinary) {
      console.error('Cloudinary script not loaded');
      return;
    }

    const myWidget = window.cloudinary.createUploadWidget(
      {
        cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
        uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
        sources: [
          'local',
          'url',
          'google_drive',
          'dropbox',
          'instagram',
          'facebook',
        ],
        folder: 'smart-video-uploads', // Optional: specify a folder
        clientAllowedFormats: ['video'], // Restrict to video files
        maxFileSize: 500000000, // 500 MB limit
      },
      (error: any, result: any) => {
        if (!error && result && result.event === 'success') {
          console.log('Done! Here is the video info: ', result.info);
          onUploadSuccess(result.info);
        }
      }
    );

    myWidget.open();
  };

  if (!isClient) {
    // Render a placeholder or nothing on the server
    return null;
  }

  return (
    <Button size='sm' className='h-8 gap-1' onClick={handleUpload}>
      <PlusCircle className='h-3.5 w-3.5' />
      <span className='sr-only sm:not-sr-only sm:whitespace-nowrap'>
        Upload Video
      </span>
    </Button>
  );
}
