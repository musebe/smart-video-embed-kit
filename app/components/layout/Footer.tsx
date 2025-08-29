import Link from 'next/link';
import React from 'react';

export function Footer() {
  return (
    <footer className='border-t py-6 md:px-8 md:py-0'>
      <div className='container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row'>
        <p className='text-balance text-center text-sm leading-loose text-muted-foreground md:text-left'>
          Built by You. Powered by Vercel, Hono, and Cloudinary.
        </p>
        <div className='flex items-center gap-4'>
          <Link
            href='#'
            className='text-sm text-muted-foreground hover:text-foreground'
          >
            Terms of Service
          </Link>
          <Link
            href='#'
            className='text-sm text-muted-foreground hover:text-foreground'
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
