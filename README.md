# Lumina Archive

A beautiful, glassmorphic academic dashboard for managing handouts, journals, and projects directly through Google Drive.

## Features

- **Google Authentication**: Secure login with Google Identity Services
- **Cloud Sync**: Direct integration with Google Drive API
- **Glassmorphic UI**: Modern, beautiful interface with blur effects
- **Smart Organization**: Filter documents by category (Handouts, Journals, Projects)
- **Live Search**: Instantly filter documents as you type
- **Quick Upload**: Floating action button for rapid document uploads
- **Status Indicators**: Visual indicators for sync status (synced vs. local)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Google Cloud Project with Google OAuth 2.0 credentials

### Setup

1. Clone the repository
2. Copy `.env.example` to `.env.local`
3. Add your Google Client ID to `.env.local`
4. Install dependencies: `npm install`
5. Start development server: `npm run dev`

### Environment Variables

Create a `.env.local` file with:

```
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here.apps.googleusercontent.com
```

### Building for Production

```bash
npm run build
```

Deploy to Vercel or Netlify by connecting your repository.

## Technology Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Authentication**: Google Identity Services
- **Storage**: Google Drive API
- **Hosting**: Vercel / Netlify

## Architecture

- `src/context/`: React Context for authentication and document management
- `src/components/`: Reusable UI components
- `index.html`: Entry point with Google Picker API script

## Key Components

- **AuthContext**: Manages Google authentication and JWT tokens
- **DriveContext**: Manages documents, categories, and search state
- **Dashboard**: Main dashboard with document grid and filters
- **DocumentCard**: Individual document card with actions
- **GoogleDrivePicker**: Upload modal with Drive and local file options

## Development

The application uses:
- Glassmorphic design patterns
- Smooth animations and transitions
- Responsive grid layouts
- Context API for state management

## License

MIT