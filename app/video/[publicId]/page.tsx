'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function VideoSettingsPage({
  params,
}: {
  params: { publicId: string };
}) {
  const decodedPublicId = decodeURIComponent(params.publicId);

  const [accentColor, setAccentColor] = useState('#4f46e5');
  const [width, setWidth] = useState(640);
  const [height, setHeight] = useState(360);
  const [copySuccess, setCopySuccess] = useState('');

  const [embedUrl, setEmbedUrl] = useState('');
  const [iframeCode, setIframeCode] = useState('');
  const [jsCode, setJsCode] = useState('');

  useEffect(() => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const url = new URL('https://player.cloudinary.com/embed/');
    url.searchParams.set('cloud_name', cloudName || '');
    url.searchParams.set('public_id', decodedPublicId);
    // The player's internal accent color is still set
    url.searchParams.set('player[colors][accent]', accentColor);
    setEmbedUrl(url.toString());

    // --- FIX #1: REMOVED the style attribute for a cleaner embed code ---
    setIframeCode(
      `<iframe\n  src="${url.toString()}"\n  width="${width}"\n  height="${height}"\n  allow="autoplay; fullscreen; encrypted-media; picture-in-picture"\n  allowfullscreen\n  frameborder="0">\n</iframe>`
    );

    setJsCode(
      `// Add a div with id='player' to your HTML\nconst player = cloudinary.player('player', {\n  cloudName: '${cloudName}',\n  publicId: '${decodedPublicId}',\n  colors: {\n    accent: '${accentColor}'\n  }\n});`
    );
  }, [decodedPublicId, accentColor, width, height]);

  const copyToClipboard = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(
      () => {
        setCopySuccess('Copied!');
        setTimeout(() => setCopySuccess(''), 2000);
      },
      () => {
        setCopySuccess('Failed to copy');
      }
    );
  };

  return (
    <div className='bg-background'>
      <div className='mx-auto grid max-w-screen-2xl gap-4 p-4 sm:p-6 md:gap-8 min-h-screen'>
        <div className='flex items-center gap-4'>
          <Button variant='outline' size='icon' className='h-8 w-8' asChild>
            <Link href='/'>
              <ChevronLeft className='h-4 w-4' />
              <span className='sr-only'>Back</span>
            </Link>
          </Button>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              Customize Player & Embed
            </h1>
            <p className='text-muted-foreground'>
              Adjust settings and copy the code to embed your video.
            </p>
          </div>
        </div>

        <div className='grid gap-8 lg:grid-cols-12 items-start'>
          <div className='grid auto-rows-max items-start gap-8 lg:col-span-7'>
            <Card className='shadow-sm'>
              <CardHeader>
                <CardTitle>Player Settings</CardTitle>
                <CardDescription>
                  Modify the appearance and dimensions of your player.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-8'>
                <div className='grid grid-cols-2 gap-6'>
                  <div className='grid gap-3'>
                    <Label htmlFor='color'>Accent Color / Border</Label>
                    <Input
                      type='color'
                      id='color'
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className='w-16 h-10 p-1'
                    />
                  </div>
                </div>
                <Separator />
                <div className='grid grid-cols-2 gap-6'>
                  <div className='grid gap-3'>
                    <Label htmlFor='width'>Width (px)</Label>
                    <Input
                      id='width'
                      type='number'
                      value={width}
                      onChange={(e) => setWidth(parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className='grid gap-3'>
                    <Label htmlFor='height'>Height (px)</Label>
                    <Input
                      id='height'
                      type='number'
                      value={height}
                      onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className='shadow-sm'>
              <CardHeader>
                <CardTitle>Embed Code</CardTitle>
                <CardDescription>
                  Choose your preferred embed method.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue='iframe'>
                  <TabsList className='grid w-full grid-cols-3'>
                    <TabsTrigger value='iframe'>Iframe</TabsTrigger>
                    <TabsTrigger value='url'>URL</TabsTrigger>
                    <TabsTrigger value='js'>Javascript</TabsTrigger>
                  </TabsList>
                  <TabsContent value='iframe' className='mt-4'>
                    <Textarea
                      readOnly
                      value={iframeCode}
                      rows={7}
                      className='font-mono text-sm'
                    />
                    <Button
                      onClick={() => copyToClipboard(iframeCode)}
                      className='mt-4'
                    >
                      <Copy className='mr-2 h-4 w-4' />{' '}
                      {copySuccess || 'Copy Iframe Code'}
                    </Button>
                  </TabsContent>
                  <TabsContent value='url' className='mt-4'>
                    <Textarea
                      readOnly
                      value={embedUrl}
                      rows={4}
                      className='font-mono text-sm'
                    />
                    <Button
                      onClick={() => copyToClipboard(embedUrl)}
                      className='mt-4'
                    >
                      <Copy className='mr-2 h-4 w-4' />{' '}
                      {copySuccess || 'Copy URL'}
                    </Button>
                  </TabsContent>
                  <TabsContent value='js' className='mt-4'>
                    <Textarea
                      readOnly
                      value={jsCode}
                      rows={8}
                      className='font-mono text-sm'
                    />
                    <Button
                      onClick={() => copyToClipboard(jsCode)}
                      className='mt-4'
                    >
                      <Copy className='mr-2 h-4 w-4' />{' '}
                      {copySuccess || 'Copy JS Code'}
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className='lg:col-span-5'>
            <div className='sticky top-6'>
              <div className='max-w-xl mx-auto'>
                <Card className='shadow-lg'>
                  <CardHeader>
                    <CardTitle>Live Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {/* --- FIX #2: The accentColor now controls a visible border --- */}
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: `${width} / ${height}`,
                        border: `4px solid ${accentColor}`,
                        transition: 'border-color 0.3s',
                      }}
                      className='rounded-lg bg-slate-900 overflow-hidden'
                    >
                      <iframe
                        key={embedUrl}
                        src={embedUrl}
                        className='w-full h-full'
                        frameBorder='0'
                        allow='autoplay; fullscreen; encrypted-media; picture-in-picture'
                        allowFullScreen
                      ></iframe>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
