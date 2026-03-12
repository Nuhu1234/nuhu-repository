# Lumina Archive - Academic Dashboard

A beautiful, glassmorphic academic dashboard built with Next.js, React, and Tailwind CSS. Manage handouts, projects, and journals seamlessly from your browser or phone using Google Drive as your storage backend.

## Features

✨ **Glassmorphic Design** - Modern, beautiful UI with frosted glass effects and smooth animations

📱 **Mobile-First Responsive** - Works perfectly on desktop, tablet, and mobile devices

🔐 **Google Authentication** - Sign in securely with your Google account (no backend required)

☁️ **Google Drive Integration** - Direct integration with Google Drive API for file storage and management

📚 **Document Organization** - Filter documents by category: Handouts, Projects, and Journals

🔍 **Live Search** - Instantly filter documents as you type

📥 **Quick Upload** - Upload files directly to Google Drive from the browser

⚡ **Real-time Sync Status** - Visual indicators showing sync status of each file

## Quick Setup

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Google Cloud Project with Google Drive API and Google Sign-In enabled
- Google OAuth 2.0 Client ID

### Installation

1. Clone the repository and navigate to the project:

```bash
cd lumina-archive
```

2. Install dependencies:

```bash
npm install
```

3. Set up Google Cloud credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable the Google Drive API
   - Enable Google Sign-In API
   - Create OAuth 2.0 Client ID (Web application)
   - Copy your Client ID

4. Configure environment variables:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Google credentials:

```
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id_here
NEXT_PUBLIC_GOOGLE_PICKER_API_KEY=your_picker_api_key_here
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Architecture

### Frontend Stack
- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS with custom glassmorphic components
- **Icons**: Lucide React
- **State Management**: React Hooks

### External Services (No Backend Required)
- **Authentication**: Google Identity Services
- **Storage**: Google Drive API
- **File Picker**: Google Picker API
- **Hosting**: Vercel or Netlify

## Project Structure

```
lumina-archive/
├── app/
│   ├── layout.tsx          # Root layout with Google Sign-In script
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Hero.tsx            # Hero landing section
│   ├── Navigation.tsx       # Top navigation bar with categories
│   ├── DocumentCard.tsx     # Individual document card
│   ├── DocumentGrid.tsx     # Grid display of documents
│   └── FAB.tsx             # Floating Action Button
├── hooks/
│   ├── useGoogleAuth.ts    # Google authentication hook
│   └── useGoogleDrive.ts   # Google Drive API integration
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── postcss.config.mjs      # PostCSS configuration
```

## Usage

### Authentication Flow
1. User lands on the beautiful hero section
2. Clicks "Sign In with Google"
3. Google Sign-In popup appears
4. After successful authentication, dashboard loads
5. Files from Google Drive are automatically fetched

### Managing Documents
- **Search**: Use the search bar to filter documents
- **Filter by Category**: Navigate between Handouts, Projects, and Journals
- **Download**: Click download button on any card
- **View Online**: Click the external link button to open in Google Drive
- **Quick Upload**: Use the FAB to select files from your computer

### Sync Status Indicators
- 🟢 **Green dot**: File is synced
- ⚡ **Lightning bolt**: File is currently syncing
- Default: No indicator for local files

## Deployment

### Deploy to Vercel

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
   - `NEXT_PUBLIC_GOOGLE_PICKER_API_KEY`
5. Deploy

### Deploy to Netlify

1. Push your project to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Add the same environment variables
8. Deploy

## Customization

### Change Colors
Edit `tailwind.config.ts` to customize the color scheme:

```ts
colors: {
  accent: {
    blue: '#00d4ff',  // Change these values
    purple: '#a78bfa',
  },
}
```

### Add More Categories
Update the category filter in `Navigation.tsx` and add logic in `hooks/useGoogleDrive.ts` to categorize files.

### Modify Card Layout
Adjust the grid in `DocumentGrid.tsx`:

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
```

Change the column counts to adjust responsive behavior.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Files are fetched once on authentication
- Search and filtering happen client-side for instant results
- Images are lazy-loaded
- CSS animations use GPU acceleration
- Responsive design reduces mobile data usage

## Security

- No backend server means no database to compromise
- Google handles all authentication
- Google Drive handles all file storage
- All API calls use OAuth 2.0 tokens
- Environment variables are kept secret in deployment

## Troubleshooting

### "Google is not defined"
- Make sure the Google Sign-In script is loaded in `app/layout.tsx`
- Check your network tab for script loading errors

### "Failed to fetch files"
- Verify your Google Client ID is correct
- Ensure Google Drive API is enabled in Cloud Console
- Check that you're logged into Google

### Files not appearing
- Try refreshing the page
- Click the "Refresh Documents" button
- Verify the files exist in your Google Drive

## Future Enhancements

- File upload progress tracking
- Offline file caching
- File sharing functionality
- Collaborative document editing
- Dark/light mode toggle
- File tagging and custom categories
- Integration with other cloud providers

## License

MIT License - Feel free to use this project for personal or commercial use.

## Support

For issues or questions, please open an issue in the repository or contact the development team.

---

Built with ❤️ using Next.js, React, and Tailwind CSS