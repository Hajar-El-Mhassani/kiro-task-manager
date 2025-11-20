'use client';

import { useRef } from 'react';

interface ImageUploadProps {
  currentImage?: string;
  onImageUpload: (imageUrl: string) => void;
  onError?: (error: string) => void;
}

export default function ImageUpload({ currentImage, onImageUpload, onError }: ImageUploadProps) {
  const cloudinaryRef = useRef<any>(null);
  const widgetRef = useRef<any>(null);

  const openUploadWidget = () => {
    // Load Cloudinary widget script if not already loaded
    if (!cloudinaryRef.current) {
      const script = document.createElement('script');
      script.src = 'https://upload-widget.cloudinary.com/global/all.js';
      script.async = true;
      script.onload = () => {
        cloudinaryRef.current = (window as any).cloudinary;
        createWidget();
      };
      document.body.appendChild(script);
    } else {
      createWidget();
    }
  };

  const createWidget = () => {
    if (!cloudinaryRef.current) return;

    widgetRef.current = cloudinaryRef.current.createUploadWidget(
      {
        cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
        uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
        sources: ['local', 'camera'],
        multiple: false,
        maxFiles: 1,
        maxFileSize: 2000000, // 2MB
        clientAllowedFormats: ['jpg', 'jpeg', 'png', 'webp'],
        cropping: true,
        croppingAspectRatio: 1,
        croppingShowDimensions: true,
        folder: 'taskflow/profiles',
        resourceType: 'image',
        theme: 'minimal',
      },
      (error: any, result: any) => {
        if (error) {
          console.error('Upload error:', error);
          onError?.(error.message || 'Upload failed');
          return;
        }

        if (result.event === 'success') {
          const imageUrl = result.info.secure_url;
          onImageUpload(imageUrl);
        }
      }
    );

    widgetRef.current.open();
  };

  return (
    <div className="flex flex-col items-center">
      {/* Current Image Preview */}
      <div className="mb-4">
        {currentImage ? (
          <img
            src={currentImage}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-lg"
          />
        ) : (
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-300">
            <span className="text-4xl text-gray-400">👤</span>
          </div>
        )}
      </div>

      {/* Upload Button */}
      <button
        type="button"
        onClick={openUploadWidget}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-md"
      >
        {currentImage ? 'Change Photo' : 'Upload Photo'}
      </button>

      <p className="text-xs text-gray-500 mt-2">
        Max 2MB • JPG, PNG, WEBP
      </p>
    </div>
  );
}
