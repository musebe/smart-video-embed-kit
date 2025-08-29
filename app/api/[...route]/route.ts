import { Hono } from 'hono';
import { handle } from 'hono/vercel';
import { cloudinary } from '@/lib/cloudinary/server';

// By removing 'export const runtime = 'edge'', Next.js will default to the Node.js runtime.
// This is exactly what we need for the Cloudinary SDK to work.

const app = new Hono().basePath('/api');

app.get('/videos', async (c) => {
  try {
    const results = await cloudinary.search
      .expression('resource_type:video AND folder=Smart-video-embed-demo')
      .sort_by('created_at', 'desc')
      .max_results(30)
      .execute();

    return c.json(results.resources);
  } catch (error) {
    console.error('Error fetching videos:', error);
    return c.json({ message: 'Failed to fetch videos' }, 500);
  }
});

// These lines make your Hono app work with Next.js for all HTTP methods
export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);

