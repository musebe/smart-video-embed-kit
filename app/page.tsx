'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Copy,
  Package2,
  PanelLeft,
  Search,
  Settings,
  Video,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { ThemeToggle } from './components/layout/theme-toggle';
import { UploadButton } from './components/upload-button';

interface CloudinaryResource {
  asset_id: string;
  public_id: string;
  format: string;
  created_at: string;
  bytes: number;
  original_filename: string;
}

export default function DashboardPage() {
  const [videos, setVideos] = useState<CloudinaryResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState('');

  // State for all three embed code types
  const [currentEmbedUrl, setCurrentEmbedUrl] = useState('');
  const [currentIframeCode, setCurrentIframeCode] = useState('');
  const [currentJsCode, setCurrentJsCode] = useState('');

  // Default accent color for thumbnail borders
  const accentColor = '#4f46e5';

  useEffect(() => {
    async function fetchVideos() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/videos');
        if (!res.ok) throw new Error(`API call failed: ${res.status}`);
        const data = await res.json();
        setVideos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch videos:', error);
        setVideos([]);
      } finally {
        setIsLoading(false);
      }
    }
    fetchVideos();
  }, []);

  const handleUploadSuccess = (result: CloudinaryResource) => {
    setVideos((prevVideos) => [result, ...prevVideos]);
  };

  const copyToClipboard = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    });
  };

  // Generates all 3 embed codes for the selected video
  const generateEmbedCodes = (video: CloudinaryResource) => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const url = new URL('https://player.cloudinary.com/embed/');
    url.searchParams.set('cloud_name', cloudName || '');
    url.searchParams.set('public_id', video.public_id);
    url.searchParams.set('player[colors][accent]', accentColor);

    const fullUrl = url.toString();
    setCurrentEmbedUrl(fullUrl);

    setCurrentIframeCode(
      `<iframe\n  src="${fullUrl}"\n  width="640"\n  height="360"\n  allow="autoplay; fullscreen; encrypted-media; picture-in-picture"\n  allowfullscreen\n  frameborder="0">\n</iframe>`
    );

    setCurrentJsCode(
      `// Add a div with id='player' to your HTML\nconst player = cloudinary.player('player', {\n  cloudName: '${cloudName}',\n  publicId: '${video.public_id}',\n  colors: {\n    accent: '${accentColor}'\n  }\n});`
    );
  };

  const renderVideoGrid = () => {
    if (isLoading) {
      return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className='flex flex-col space-y-3'>
              <Skeleton className='h-[150px] w-full rounded-xl' />
              <div className='space-y-2 p-4'>
                <Skeleton className='h-4 w-4/5' />
                <Skeleton className='h-4 w-1/2' />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (videos.length === 0) {
      return (
        <div className='flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm py-12'>
          <div className='flex flex-col items-center gap-1 text-center'>
            <h3 className='text-2xl font-bold tracking-tight'>
              You have no videos yet
            </h3>
            <p className='text-sm text-muted-foreground'>
              Start by uploading your first video.
            </p>
            <div className='mt-4'>
              <UploadButton onUploadSuccess={handleUploadSuccess} />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {videos.map((video) => (
          <Card
            key={video.asset_id}
            className='overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-shadow'
          >
            <CardContent className='p-0 flex-grow'>
              <Link href={`/video/${encodeURIComponent(video.public_id)}`}>
                {/* --- VISUAL FIX: ACCENT BORDER APPLIED HERE --- */}
                <div
                  className='relative aspect-video group p-1'
                  style={{ backgroundColor: accentColor }}
                >
                  <div className='absolute inset-1 bg-black/40 group-hover:bg-black/20 transition-colors z-10' />
                  <img
                    src={`https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload/w_400,h_250,c_fill,q_auto,f_auto/${video.public_id}.jpg`}
                    alt={`Thumbnail for ${video.original_filename}`}
                    className='object-cover w-full h-full'
                    onError={(e) => {
                      e.currentTarget.src = `https://placehold.co/400x250/000000/FFFFFF?text=Processing`;
                    }}
                  />
                </div>
                <div className='p-4'>
                  <h3
                    className='text-sm font-medium truncate'
                    title={video.original_filename}
                  >
                    {video.original_filename}
                  </h3>
                  <p className='text-xs text-muted-foreground'>
                    {Math.round(video.bytes / 1024 / 1024)} MB
                  </p>
                </div>
              </Link>
            </CardContent>
            <CardFooter className='p-4 pt-0 grid grid-cols-2 gap-2'>
              <DialogTrigger asChild>
                <Button
                  variant='outline'
                  className='w-full'
                  onClick={() => generateEmbedCodes(video)}
                >
                  Embed
                </Button>
              </DialogTrigger>
              <Button variant='secondary' className='w-full' asChild>
                <Link href={`/video/${encodeURIComponent(video.public_id)}`}>
                  Manage
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <Dialog onOpenChange={() => setCopySuccess('')}>
      <div className='flex min-h-screen w-full flex-col bg-muted/40'>
        <aside className='fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex'>
          {/* ... sidebar nav ... */}
          <nav className='flex flex-col items-center gap-4 px-2 sm:py-5'>
            <Link
              href='#'
              className='group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base'
            >
              <Package2 className='h-4 w-4 transition-all group-hover:scale-110' />
              <span className='sr-only'>Smart Video</span>
            </Link>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href='#'
                    className='flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
                  >
                    <Video className='h-5 w-5' />
                    <span className='sr-only'>Videos</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side='right'>Videos</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </nav>
          <nav className='mt-auto flex flex-col items-center gap-4 px-2 sm:py-5'>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href='#'
                    className='flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
                  >
                    <Settings className='h-5 w-5' />
                    <span className='sr-only'>Settings</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side='right'>Settings</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </nav>
        </aside>
        <div className='flex flex-col sm:gap-4 sm:py-4 sm:pl-14'>
          <header className='sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6'>
            {/* ... header content ... */}
            <Sheet>
              <SheetTrigger asChild>
                <Button size='icon' variant='outline' className='sm:hidden'>
                  <PanelLeft className='h-5 w-5' />
                  <span className='sr-only'>Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side='left' className='sm:max-w-xs'>
                <nav className='grid gap-6 text-lg font-medium'>
                  <Link
                    href='#'
                    className='group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base'
                  >
                    <Package2 className='h-5 w-5 transition-all group-hover:scale-110' />
                    <span className='sr-only'>Smart Video</span>
                  </Link>
                  <Link
                    href='#'
                    className='flex items-center gap-4 px-2.5 text-foreground'
                  >
                    <Video className='h-5 w-5' /> Videos
                  </Link>
                  <Link
                    href='#'
                    className='flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground'
                  >
                    <Settings className='h-5 w-5' /> Settings
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
            <div className='relative ml-auto flex-1 md:grow-0'>
              <Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
              <Input
                type='search'
                placeholder='Search...'
                className='w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]'
              />
            </div>
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant='outline'
                  size='icon'
                  className='overflow-hidden rounded-full'
                >
                  <img
                    src='https://placehold.co/36x36/E2E8F0/475569?text=U'
                    width={36}
                    height={36}
                    alt='Avatar'
                  />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
          <main className='grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8'>
            <div className='flex items-center'>
              <h1 className='text-lg font-semibold md:text-2xl'>Your Videos</h1>
              <div className='ml-auto flex items-center gap-2'>
                <UploadButton onUploadSuccess={handleUploadSuccess} />
              </div>
            </div>
            <Card x-chunk='dashboard-06-chunk-0'>
              <CardHeader>
                <CardTitle>Video Library</CardTitle>
                <CardDescription>
                  Manage your videos and get embed codes.
                </CardDescription>
              </CardHeader>
              <CardContent>{renderVideoGrid()}</CardContent>
              <CardFooter>
                <div className='text-xs text-muted-foreground'>
                  Showing <strong>{videos.length}</strong> of{' '}
                  <strong>{videos.length}</strong> videos.
                </div>
              </CardFooter>
            </Card>
          </main>
        </div>

        {/* --- UPGRADED DIALOG WITH TABS --- */}
        <DialogContent className='sm:max-w-lg'>
          <DialogHeader>
            <DialogTitle>Quick Embed Code</DialogTitle>
            <DialogDescription>
              Choose your preferred method and copy the code.
            </DialogDescription>
          </DialogHeader>
          <div className='py-4'>
            <Tabs defaultValue='iframe'>
              <TabsList className='grid w-full grid-cols-3'>
                <TabsTrigger value='iframe'>Iframe</TabsTrigger>
                <TabsTrigger value='url'>URL</TabsTrigger>
                <TabsTrigger value='js'>Javascript</TabsTrigger>
              </TabsList>
              <TabsContent value='iframe' className='mt-4'>
                <Label htmlFor='iframe-code' className='sr-only'>
                  Iframe Code
                </Label>
                <Textarea
                  id='iframe-code'
                  readOnly
                  value={currentIframeCode}
                  rows={7}
                  className='font-mono text-sm'
                />
                <Button
                  onClick={() => copyToClipboard(currentIframeCode)}
                  className='mt-4'
                >
                  <Copy className='mr-2 h-4 w-4' />{' '}
                  {copySuccess || 'Copy Iframe'}
                </Button>
              </TabsContent>
              <TabsContent value='url' className='mt-4'>
                <Label htmlFor='url-code' className='sr-only'>
                  URL
                </Label>
                <Textarea
                  id='url-code'
                  readOnly
                  value={currentEmbedUrl}
                  rows={4}
                  className='font-mono text-sm'
                />
                <Button
                  onClick={() => copyToClipboard(currentEmbedUrl)}
                  className='mt-4'
                >
                  <Copy className='mr-2 h-4 w-4' /> {copySuccess || 'Copy URL'}
                </Button>
              </TabsContent>
              <TabsContent value='js' className='mt-4'>
                <Label htmlFor='js-code' className='sr-only'>
                  Javascript Code
                </Label>
                <Textarea
                  id='js-code'
                  readOnly
                  value={currentJsCode}
                  rows={8}
                  className='font-mono text-sm'
                />
                <Button
                  onClick={() => copyToClipboard(currentJsCode)}
                  className='mt-4'
                >
                  <Copy className='mr-2 h-4 w-4' /> {copySuccess || 'Copy JS'}
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </div>
    </Dialog>
  );
}
