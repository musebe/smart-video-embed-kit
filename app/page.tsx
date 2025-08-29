'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Package2, PanelLeft, Search, Settings, Video } from 'lucide-react';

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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from './components/layout/theme-toggle';
import { UploadButton } from './components/upload-button';

interface CloudinaryResource {
  asset_id: string;
  public_id: string;
  format: string;
  version: number;
  resource_type: string;
  type: string;
  created_at: string;
  bytes: number;
  width: number;
  height: number;
  folder: string;
  url: string;
  secure_url: string;
  original_filename: string;
}

export default function DashboardPage() {
  const [videos, setVideos] = useState<CloudinaryResource[]>([]);
  const [isLoading, setIsLoading] = useState(true);

useEffect(() => {
  async function fetchVideos() {
    setIsLoading(true);
    try {
      const res = await fetch('/api/videos');

      // Check if the HTTP request was successful
      if (!res.ok) {
        throw new Error(`API call failed with status: ${res.status}`);
      }

      const data = await res.json();

      // CRUCIAL CHECK: Ensure the response is an array before setting state
      if (Array.isArray(data)) {
        setVideos(data);
      } else {
        // If it's not an array, it's likely our error object
        console.error('API did not return an array of videos:', data);
        // Set videos to an empty array to prevent the .map error
        setVideos([]);
      }
    } catch (error) {
      console.error('Failed to fetch videos:', error);
      setVideos([]); // Also clear videos on fetch failure
    } finally {
      setIsLoading(false);
    }
  }
  fetchVideos();
}, []);

  const handleUploadSuccess = (result: CloudinaryResource) => {
    setVideos((prevVideos) => [result, ...prevVideos]);
  };

  const renderVideoGrid = () => {
    if (isLoading) {
      return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className='flex flex-col space-y-3'>
              <Skeleton className='h-[125px] w-full rounded-xl' />
              <div className='space-y-2'>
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
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {videos.map((video) => (
          <Card key={video.asset_id} className='overflow-hidden'>
            <div className='relative aspect-video'>
              <img
                src={`https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload/w_400,h_250,c_fill,q_auto,f_auto/${video.public_id}.jpg`}
                alt={`Thumbnail for ${video.original_filename}`}
                className='object-cover w-full h-full'
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/400x250/000000/FFFFFF?text=Processing`;
                }}
              />
            </div>
            <CardHeader className='p-4'>
              <CardTitle
                className='text-sm font-medium truncate'
                title={video.original_filename}
              >
                {video.original_filename}
              </CardTitle>
              <CardDescription className='text-xs'>
                {Math.round(video.bytes / 1024 / 1024)} MB
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    );
  };

  return (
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
                  <Video className='h-5 w-5' />
                  Videos
                </Link>
                <Link
                  href='#'
                  className='flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground'
                >
                  <Settings className='h-5 w-5' />
                  Settings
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
                Manage your videos and generate embed codes.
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
    </div>
  );
}
