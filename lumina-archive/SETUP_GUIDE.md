# Lumina Archive - Complete Setup Guide

## Step 1: Google Cloud Project Setup

### 1.1 Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on "Select a Project" at the top
3. Click "NEW PROJECT"
4. Name it "Lumina Archive"
5. Click "CREATE"
6. Wait for the project to be created (this may take a minute)

### 1.2 Enable Required APIs

1. In the Cloud Console, go to "APIs & Services" > "Library"
2. Search for "Google Drive API"
   - Click on it
   - Click "ENABLE"
3. Search for "Google Sign-In API"
   - Click on it
   - Click "ENABLE"

### 1.3 Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. You might be prompted to configure the OAuth consent screen first:
   - Click "Configure Consent Screen"
   - Choose "External" for User Type
   - Click "CREATE"
   - Fill in the required fields:
     - App name: "Lumina Archive"
     - User support email: Your email
     - Developer contact: Your email
   - Click "SAVE AND CONTINUE"
   - Skip optional scopes, click "SAVE AND CONTINUE"
   - Click "BACK TO DASHBOARD"

4. Now create the OAuth Client ID:
   - Go back to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Application type: "Web application"
   - Name: "Lumina Archive Web"
   - Authorized redirect URIs:
     ```
     http://localhost:3000
     http://localhost:3000/
     https://your-domain.com
     https://your-domain.com/
     ```
     (Add your production domain when deploying)
   - Click "CREATE"
   - Copy your Client ID (you'll need this)

### 1.4 Set Up Google Picker API

1. The Google Picker API doesn't require separate enabling
2. You'll need an API key:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the API key (you'll need this for `NEXT_PUBLIC_GOOGLE_PICKER_API_KEY`)

## Step 2: Local Development Setup

### 2.1 Clone and Install

1. Navigate to the `lumina-archive` directory
2. Install dependencies:
   ```bash
   npm install
   ```

### 2.2 Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id_from_step_1.3
   NEXT_PUBLIC_GOOGLE_PICKER_API_KEY=your_api_key_from_step_1.4
   ```

### 2.3 Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Step 3: First Time Login

1. Click "Sign In with Google" on the hero section
2. Select your Google account
3. Grant permissions for:
   - Viewing your Google Drive files
   - Sign-in with Google
4. You should now see your Google Drive files in the dashboard

## Step 4: Production Deployment

### Using Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. In "Environment Variables", add:
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: Your client ID
   - `NEXT_PUBLIC_GOOGLE_PICKER_API_KEY`: Your API key
6. Click "Deploy"
7. Update your Google Cloud Console redirect URIs:
   - Add your Vercel URL (e.g., `https://lumina-archive.vercel.app`)
   - Add the production domain if you have one

### Using Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" > "Import an existing project"
4. Select GitHub and your repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Click "Deploy"
8. Go to Site settings > Build & deploy > Environment
9. Add the same environment variables
10. Redeploy
11. Update your Google Cloud Console redirect URIs with your Netlify URL

## Step 5: Test the Application

### Basic Features to Test

1. **Sign In**
   - Click "Sign In with Google"
   - Verify you can sign in with your account

2. **View Files**
   - Upload some test files to your Google Drive
   - Refresh the page or click "Refresh Documents"
   - Verify files appear in the grid

3. **Search**
   - Type in the search bar
   - Verify files are filtered in real-time

4. **Filter by Category**
   - Create files with "handout", "project", or "journal" in the name
   - Filter by each category
   - Verify correct files appear

5. **Download**
   - Click the download button on a file
   - Verify the file downloads to your computer

6. **Open in Drive**
   - Click the external link button on a file
   - Verify it opens in Google Drive

7. **Floating Action Button**
   - Click the "+" button in the bottom right
   - Verify the menu opens with "Quick Upload" and "Sync Now"

## Customization Options

### Change the Color Scheme

Edit `tailwind.config.ts`:

```ts
colors: {
  accent: {
    blue: '#00d4ff',      // Change accent blue
    purple: '#a78bfa',    // Change accent purple
  },
}
```

### Change the Dashboard Title

Edit `app/page.tsx` and modify the section headers.

### Add More File Categories

1. Update the categories in `Navigation.tsx`
2. Add categorization logic in `hooks/useGoogleDrive.ts` in the `categorizeFile` function

### Modify the Card Grid Layout

Edit `DocumentGrid.tsx` grid configuration:
```tsx
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
```
- `grid-cols-1`: 1 column on mobile
- `sm:grid-cols-2`: 2 columns on tablets
- `lg:grid-cols-3`: 3 columns on large screens
- `xl:grid-cols-4`: 4 columns on extra-large screens

## Troubleshooting

### Issue: "Google is not defined"
- **Solution**: Clear browser cache and reload
- Check that the Google Sign-In script loaded in the Network tab

### Issue: "Failed to fetch files"
- **Solution**: 
  - Verify your Client ID is correct in `.env.local`
  - Check that Google Drive API is enabled in Cloud Console
  - Ensure your Google account has files in Drive

### Issue: Sign-in button doesn't appear
- **Solution**: 
  - Check browser console for JavaScript errors
  - Verify `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set
  - Make sure localhost:3000 is in your redirect URIs

### Issue: Files don't download
- **Solution**:
  - Check browser console for CORS errors
  - Ensure your Google account has permission to download the file
  - Try downloading directly from Google Drive to verify file access

### Issue: Production deployment not working
- **Solution**:
  - Add production URL to Google Cloud redirect URIs
  - Verify environment variables are set on deployment platform
  - Check browser console for CORS or authentication errors

## Performance Tips

1. **Optimize Images**: Use smaller file thumbnails in Google Drive
2. **Pagination**: For large file counts, implement pagination in `useGoogleDrive.ts`
3. **Caching**: Store fetched files in localStorage for faster load times
4. **Code Splitting**: Next.js automatically code-splits components

## Security Checklist

- [ ] Environment variables are not committed to git
- [ ] Google OAuth consent screen is configured
- [ ] Redirect URIs are specific (not wildcards)
- [ ] No sensitive data stored in localStorage (except tokens)
- [ ] HTTPS is enforced in production
- [ ] Regular security updates for dependencies

## Support & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Google Drive API Reference](https://developers.google.com/drive/api/reference)
- [Google Sign-In Documentation](https://developers.google.com/identity/gsi/web)

## Next Steps

1. Customize the color scheme to match your brand
2. Add more file categories
3. Implement file uploading functionality
4. Add offline caching
5. Implement collaborative features
6. Deploy to production

---

For issues or questions, please check the troubleshooting section or open an issue in the repository.