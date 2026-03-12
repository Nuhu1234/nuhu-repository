# Lumina Archive - Developer Checklist

## Pre-Launch Checklist

### ✅ Environment Setup
- [ ] Node.js 18+ installed
- [ ] npm/yarn/pnpm installed and working
- [ ] Text editor/IDE ready (VS Code recommended)
- [ ] Git installed (for pushing to GitHub later)

### ✅ Google Cloud Setup
- [ ] Google Cloud Project created
- [ ] Google Drive API enabled
- [ ] Google Sign-In API enabled
- [ ] OAuth 2.0 Client ID created
- [ ] Redirect URIs configured (http://localhost:3000)
- [ ] API Key generated for Google Picker

### ✅ Local Setup
- [ ] Project directory created and navigated to
- [ ] `.env.local` file created with credentials:
  ```
  NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_id
  NEXT_PUBLIC_GOOGLE_PICKER_API_KEY=your_key
  ```
- [ ] Dependencies installed (`npm install`)
- [ ] No error messages during installation

### ✅ Development Server
- [ ] `npm run dev` starts without errors
- [ ] Browser opens to http://localhost:3000
- [ ] Hero section displays correctly
- [ ] Sign-in button is visible
- [ ] Google Sign-In prompt works

### ✅ Authentication Flow
- [ ] Click "Sign In with Google" button
- [ ] Google account selector appears
- [ ] Select your Google account
- [ ] Grant permissions
- [ ] Dashboard loads after sign-in
- [ ] User profile shows in navigation
- [ ] Logout button works
- [ ] Can sign in again after logout

### ✅ Google Drive Integration
- [ ] Files appear in grid after sign-in
- [ ] File grid shows at least 3 columns on desktop
- [ ] File count displays at top
- [ ] Files sort by modification date (newest first)
- [ ] File icons display correctly
- [ ] Sync status indicators show (green dot or lightning)

### ✅ Search Functionality
- [ ] Search input field visible in navigation
- [ ] Type in search box filters results in real-time
- [ ] Files are filtered by name correctly
- [ ] Clear search shows all files again
- [ ] Search works on mobile (hamburger menu)

### ✅ Category Filtering
- [ ] "All" category selected by default
- [ ] "Handouts" filter shows files with "handout" in name
- [ ] "Projects" filter shows files with "project" in name
- [ ] "Journals" filter shows files with "journal" in name
- [ ] Category buttons highlight when selected
- [ ] Mobile menu shows all categories

### ✅ File Cards
- [ ] Each file shows with correct icon
- [ ] File name displays without truncation (with hover tooltip)
- [ ] File size shows correctly
- [ ] Modification date shows in relative format (e.g., "2d ago")
- [ ] Download button is present and clickable
- [ ] Open in Drive button is present and clickable
- [ ] Sync status indicator shows appropriate state
- [ ] Hover effects work smoothly

### ✅ Download Functionality
- [ ] Click download button on any card
- [ ] File downloads to browser's default download folder
- [ ] Downloaded file has correct name
- [ ] Downloaded file is not corrupted

### ✅ Open in Drive
- [ ] Click open button (external link icon)
- [ ] File opens in new tab in Google Drive
- [ ] User can view/edit in Google Drive

### ✅ Floating Action Button (FAB)
- [ ] FAB visible in bottom right corner
- [ ] FAB only shows when authenticated
- [ ] Click FAB to expand menu
- [ ] "Quick Upload" option appears
- [ ] "Sync Now" option appears
- [ ] Click outside menu to close
- [ ] FAB is not hidden on scroll

### ✅ Refresh Button
- [ ] "Refresh Documents" button visible at bottom
- [ ] Click button to refresh files
- [ ] Loading spinner shows during refresh
- [ ] New files from Drive appear after refresh

### ✅ Responsive Design
- [ ] **Desktop (1920px)**: 4-column grid
- [ ] **Laptop (1280px)**: 3-column grid
- [ ] **Tablet (768px)**: 2-column grid
- [ ] **Mobile (375px)**: 1-column grid
- [ ] Navigation fits without overflow
- [ ] Mobile menu works on small screens
- [ ] Search works on mobile
- [ ] All buttons are touch-friendly (min 44x44px)

### ✅ Performance
- [ ] Page loads in < 3 seconds
- [ ] No console errors
- [ ] No console warnings
- [ ] Animations are smooth (60 fps)
- [ ] No lag when scrolling
- [ ] No memory leaks (check DevTools)

### ✅ Accessibility
- [ ] Can tab through all interactive elements
- [ ] Focus indicators are visible
- [ ] Colors have sufficient contrast
- [ ] Images have alt text
- [ ] Buttons have descriptive text
- [ ] Form labels are associated with inputs

### ✅ Security
- [ ] Credentials not in source code
- [ ] `.env.local` not committed to git
- [ ] `.gitignore` includes sensitive files
- [ ] No API keys exposed in client code
- [ ] HTTPS ready for production
- [ ] CORS handled correctly

### ✅ Code Quality
- [ ] No `console.log` statements (except debug)
- [ ] No TODO comments left behind
- [ ] No unused imports
- [ ] No unused variables
- [ ] Consistent code formatting
- [ ] TypeScript no errors: `npx tsc --noEmit`
- [ ] ESLint no errors: `npm run lint`

### ✅ Build Process
- [ ] `npm run build` completes without errors
- [ ] `.next` folder created
- [ ] No build warnings
- [ ] Bundle size < 500KB
- [ ] Production build starts: `npm start`

### ✅ Documentation
- [ ] README.md is accurate
- [ ] SETUP_GUIDE.md has correct steps
- [ ] QUICK_START.md is clear
- [ ] Code comments explain complex logic
- [ ] All components have JSDoc comments
- [ ] All hooks have TSDoc comments

### ✅ Testing
- [ ] Test with Chrome
- [ ] Test with Firefox
- [ ] Test with Safari
- [ ] Test with Edge
- [ ] Test on iPhone
- [ ] Test on Android
- [ ] Test with slow network (DevTools throttle)
- [ ] Test with JavaScript disabled (graceful degradation)

## Customization Checklist

### ✅ Branding
- [ ] Logo/title changed (if desired)
- [ ] Colors customized in `tailwind.config.ts`
- [ ] Fonts customized in `tailwind.config.ts`
- [ ] Animations customized in `globals.css` (if desired)

### ✅ Features
- [ ] Added custom categories (if needed)
- [ ] Updated categorization logic
- [ ] Added custom file type icons (if needed)
- [ ] Extended filtering options (if needed)

### ✅ Optimizations
- [ ] Implemented pagination (for 1000+ files)
- [ ] Added caching strategy
- [ ] Optimized images/avatars
- [ ] Removed unused Tailwind utilities

## Deployment Checklist

### ✅ Pre-Deployment
- [ ] All tests passing
- [ ] Build successful
- [ ] No console errors
- [ ] All features working
- [ ] Responsive on all devices

### ✅ Vercel Deployment
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Environment variables added
- [ ] Build completed successfully
- [ ] Preview URL accessible
- [ ] Production URL configured
- [ ] Google Cloud redirect URIs updated
- [ ] Custom domain configured (if applicable)

### ✅ Netlify Deployment
- [ ] Code pushed to GitHub
- [ ] Netlify account created
- [ ] Site created and linked
- [ ] Build settings configured:
  - Build command: `npm run build`
  - Publish directory: `.next`
- [ ] Environment variables added
- [ ] Build completed successfully
- [ ] Deploy preview URL accessible
- [ ] Production URL configured
- [ ] Google Cloud redirect URIs updated

### ✅ Post-Deployment
- [ ] Test sign-in on production URL
- [ ] Test file operations on production
- [ ] Test on mobile on production
- [ ] Check Lighthouse scores
- [ ] Monitor error tracking
- [ ] Set up analytics

## Maintenance Checklist

### ✅ Weekly
- [ ] Check for new Google API announcements
- [ ] Review error logs (if using Sentry)
- [ ] Monitor uptime (if using Uptime Robot)

### ✅ Monthly
- [ ] Update dependencies: `npm update`
- [ ] Review security advisories: `npm audit`
- [ ] Check performance metrics
- [ ] Review user feedback

### ✅ Quarterly
- [ ] Major dependency updates
- [ ] Security audit
- [ ] Performance optimization review
- [ ] Feature planning

## Troubleshooting Checklist

### If Sign-In Not Working
- [ ] Check `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in `.env.local`
- [ ] Verify Google Sign-In API is enabled
- [ ] Check redirect URIs in Google Cloud
- [ ] Clear browser cookies
- [ ] Check browser console for errors
- [ ] Verify Google account permissions
- [ ] Try incognito mode
- [ ] Check CORS settings

### If Files Not Showing
- [ ] Check `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is correct
- [ ] Verify Google Drive API is enabled
- [ ] Verify Google account has files in Drive
- [ ] Click "Refresh Documents" button
- [ ] Check browser console for API errors
- [ ] Check network tab for failed requests
- [ ] Verify token is valid
- [ ] Try re-authenticating

### If Styling Issues
- [ ] Rebuild: `npm run build`
- [ ] Clear `.next` folder: `rm -rf .next`
- [ ] Check `tailwind.config.ts` for typos
- [ ] Check `globals.css` for syntax errors
- [ ] Run: `npm run dev` again
- [ ] Clear browser cache
- [ ] Check if Tailwind classes are correct

### If Performance Issues
- [ ] Check DevTools Lighthouse
- [ ] Profile with Chrome DevTools
- [ ] Check network waterfall
- [ ] Monitor bundle size
- [ ] Implement pagination for large lists
- [ ] Consider caching strategies
- [ ] Check API response times

## Launch Day Checklist

- [ ] All checklists above completed
- [ ] Demo prepared
- [ ] Documentation reviewed
- [ ] Users informed
- [ ] Monitoring set up
- [ ] Support plan ready
- [ ] Rollback plan ready

## Post-Launch Checklist

- [ ] Monitor for errors
- [ ] Collect user feedback
- [ ] Track analytics
- [ ] Plan improvements
- [ ] Schedule maintenance window (if needed)
- [ ] Thank users/stakeholders

---

**Status**: Use checkboxes to track your progress. Take your time and be thorough!

**Questions?** Check the documentation files:
- README.md - Full features
- SETUP_GUIDE.md - Detailed setup
- QUICK_START.md - Fast setup
- IMPLEMENTATION_SUMMARY.md - Technical details