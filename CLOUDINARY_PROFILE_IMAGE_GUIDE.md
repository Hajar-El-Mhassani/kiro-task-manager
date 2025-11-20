# Profile Image Upload with Cloudinary - Implementation Guide

## Overview
This guide covers adding profile image upload functionality using Cloudinary.

## Step 1: Get Cloudinary Credentials

1. Go to https://cloudinary.com and create a free account
2. From your dashboard, get:
   - Cloud Name
   - API Key
   - API Secret
   - Upload Preset (create an unsigned preset)

## Step 2: Create Upload Preset

1. In Cloudinary Dashboard → Settings → Upload
2. Scroll to "Upload presets"
3. Click "Add upload preset"
4. Set:
   - Signing Mode: **Unsigned**
   - Preset name: `taskflow_profiles`
   - Folder: `taskflow/profiles`
   - Format: Auto
   - Transformation: Limit to 500x500px
5. Save

## Step 3: Add Environment Variables

### Backend (.env)
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=taskflow_profiles
```

## Step 4: Install Cloudinary Widget

Add to `frontend/public/index.html` or use the script in the component:
```html
<script src="https://upload-widget.cloudinary.com/global/all.js"></script>
```

## Files to Create/Update

### Backend Files:
1. `backend/src/types/auth.ts` - Add profileImage field
2. `backend/src/services/authService.ts` - Handle profileImage in updates
3. `backend/src/routes/authRoutes.ts` - Add profileImage to responses

### Frontend Files:
1. `frontend/src/components/ImageUpload.tsx` - Upload widget component
2. `frontend/src/app/app/profile/page.tsx` - Add image upload
3. `frontend/src/lib/authApi.ts` - Update profile with image

## Implementation Status

✅ Feature cards padding reduced
✅ About page updated with menu and images
⏳ Backend profile image field (needs Cloudinary credentials)
⏳ Frontend upload component (needs Cloudinary credentials)
⏳ Profile page image display (needs Cloudinary credentials)

## Next Steps

1. Get your Cloudinary credentials
2. Add them to .env files
3. I'll implement the upload functionality
4. Test image upload and display

## Security Notes

- Use unsigned upload presets for client-side uploads
- Set folder restrictions in Cloudinary
- Limit file size (max 2MB recommended)
- Only allow image formats (jpg, png, webp)
- Use transformations to resize images
