# Smart Video Embed-as-a-Service

A full-stack application for uploading, managing, and embedding customized, secure Cloudinary video players. This platform provides a drop-in `<iframe>` or `<script>` widget that renders an adaptive Cloudinary player, powered by a Hono edge API and a Next.js dashboard.

## ✨ Core Features

* Modern Dashboard: A polished, responsive dashboard built with Shadcn/UI and Tailwind CSS, featuring a table view of the video library and light/dark mode.
* Seamless Uploads: Powered by the Cloudinary Upload Widget for easy and robust video uploads directly from the client.
* Player Customization: A dedicated settings page to modify player appearance (accent color, border) and dimensions (width, height).
* Real-Time Preview: An interactive `<iframe>` preview on the settings page that reflects customizations instantly by leveraging Cloudinary's native embeddable player.
* Multi-Format Embed Codes: Generates three types of production-ready embed codes (URL, Iframe, and Javascript) in a clean, tabbed interface for maximum flexibility.
* Edge API: A fast and scalable API built with Hono, running on Vercel's Edge Network to fetch video library data.

## 🛠️ Tech Stack

* Framework: Next.js (App Router)
* API: Hono
* Video Platform: Cloudinary
* UI Components: Shadcn/UI
* Styling: Tailwind CSS
* Deployment: Vercel

## 🚀 Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

Node.js (v18 or later recommended)
A free Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/smart-video-service.git
cd smart-video-service
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Cloudinary

* Log in to your Cloudinary account dashboard.
* Navigate to Settings (⚙️) > Upload.
* Scroll down to Upload Presets and click Add upload preset.
* Change the Signing Mode to Unsigned.
* Give it a memorable name (e.g., smart-video-uploads).
* Save the preset and copy its name.

### 4. Configure Environment Variables

Create a new file named `.env.local` in the root of your project.
Copy the contents of `.env.example` (if present) or add the following variables, replacing the placeholders with your credentials.

```bash
# Get these from your Cloudinary Dashboard homepage
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# The name of the unsigned upload preset you created in the previous step
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="smart-video-uploads"
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🏗️ Project Structure

A brief overview of the key files and directories:

```text
/app
├── /api/[[...route]]/   # Hono API endpoint for fetching videos
├── /video/[publicId]/    # Dynamic route for the video settings/customization page
├── components/           # Reusable UI components (e.g., Upload Button)
├── layout.tsx            # Main dashboard layout
└── page.tsx              # The main dashboard page with the video library table
```

## 🌐 How It Works

This application follows a modern serverless architecture:

* Frontend: The dashboard and settings pages are built as client-side rendered components in Next.js.
* Video Upload: The client directly and securely uploads videos to Cloudinary using an unsigned upload preset, which avoids exposing sensitive API keys.
* API Layer: A lightweight Hono API route is used to securely communicate with the Cloudinary Admin API from the server-side to fetch the list of uploaded videos.
* Embedding: All embed codes and the live preview `<iframe>` use Cloudinary's native player URL (player.cloudinary.com/embed/), passing customization settings as URL search parameters. This offloads all video playback and delivery to Cloudinary's robust infrastructure.

## 📜 License

This project is licensed under the MIT License - see the LICENSE.md file for details.
