# Lumina Archive - Quick Start (5 Minutes)

## TL;DR Setup

### 1. Get Your Google Credentials (2 minutes)

1. Go to https://console.cloud.google.com/
2. Create a new project called "Lumina Archive"
3. Go to APIs & Services > Library
4. Enable: **Google Drive API**
5. Enable: **Google Sign-In API**
6. Go to APIs & Services > Credentials
7. Create OAuth 2.0 Client ID (Web application)
   - Add redirect URI: `http://localhost:3000`
   - Copy your **Client ID**
8. Create API Key
   - Copy your **API Key**

### 2. Configure Your Project (1 minute)

```bash
cd lumina-archive
npm install
```

Create `.env.local`:
```
NEXT_PUBLIC_GOOGLE_CLIENT_ID=paste_your_client_id_here
NEXT_PUBLIC_GOOGLE_PICKER_API_KEY=paste_your_api_key_here
```

### 3. Run It (2 minutes)

```bash
npm run dev
```

Open http://localhost:3000 in your browser and click "Sign In with Google"

## File Reference Quick Guide

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main dashboard - where everything ties together |
| `hooks/useGoogleAuth.ts` | Handles Google Sign-In |
| `hooks/useGoogleDrive.ts` | Fetches files from Google Drive |
| `components/Hero.tsx` | Landing page with sign-in button |
| `components/Navigation.tsx` | Top nav bar with search and filters |
| `components/DocumentCard.tsx` | Individual file card |
| `components/FAB.tsx` | Floating action button (+ button) |
| `app/globals.css` | Glassmorphic animations and styles |

## Key Features Implemented

✅ **Google Sign-In** - `useGoogleAuth.ts` handles authentication  
✅ **Google Drive Integration** - `useGoogleDrive.ts` fetches files  
✅ **Beautiful UI** - Glassmorphic design with Tailwind CSS  
✅ **Search** - Live filter in Navigation component  
✅ **Categories** - Filter by Handouts, Projects, Journals  
✅ **Sync Status** - Shows which files are synced  
✅ **Download** - Direct download from Drive  
✅ **Responsive** - Mobile-friendly design  

## Common Tasks

### Add a New File Category
1. Edit `Navigation.tsx` - add a new button
2. Edit `hooks/useGoogleDrive.ts` - update `categorizeFile()` function
3. Done! The grid will automatically show the new category

### Change Colors
Edit `tailwind.config.ts`:
```ts
colors: {
  accent: {
    blue: '#00d4ff',      // Your color here
    purple: '#a78bfa',    // Your color here
  },
}
```

### Deploy to Vercel
1. Push code to GitHub
2. Go to vercel.com and import your repo
3. Add environment variables from step 2
4. Done! It's live

### Add More Files to Test
Upload files to Google Drive with these names:
- `My Handout.pdf` - appears in Handouts
- `Math Project.xlsx` - appears in Projects  
- `Science Journal.doc` - appears in Journals

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Sign-in button not showing | Clear browser cache and reload |
| No files appearing | Click "Refresh Documents" button |
| Can't sign in | Check that Client ID is correct in `.env.local` |
| Files won't download | Check browser console for CORS errors |

## Next Steps

1. ✅ You've built an amazing academic dashboard!
2. Deploy to Vercel or Netlify (see SETUP_GUIDE.md)
3. Customize colors and categories
4. Share with your classmates
5. Consider adding more features (see README.md for ideas)

## Need More Help?

- **Full Setup Guide**: Read `SETUP_GUIDE.md` for detailed steps
- **Full Documentation**: Read `README.md` for complete feature list
- **Google Drive API Docs**: https://developers.google.com/drive/api
- **Google Sign-In Docs**: https://developers.google.com/identity/gsi/web

---

**You're all set!** Your academic dashboard is ready to use. 🎉