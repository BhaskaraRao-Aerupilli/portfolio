'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, CheckCircle2, Film, Image as ImageIcon, Loader2, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import { formatBytes } from '@/lib/utils';
import { toast } from 'sonner';

interface MediaUploaderProps {
  value?: string;
  mediaType?: 'image' | 'video' | string;
  onChange: (url: string, type: 'image' | 'video') => void;
  label?: string;
  accept?: string;
}

export default function MediaUploader({
  value,
  mediaType = 'image',
  onChange,
  label = 'Upload Media (Image or Video)',
  accept = 'image/*,video/mp4,video/webm',
}: MediaUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    // Client-side validations
    const isVideo = file.type.startsWith('video/') || file.name.endsWith('.mp4') || file.name.endsWith('.webm');
    const isImage = file.type.startsWith('image/');

    if (isVideo && file.size > 50 * 1024 * 1024) {
      toast.error('Video file size exceeds the 50MB limit.');
      return;
    }

    if (isImage && file.size > 5 * 1024 * 1024) {
      toast.error('Image file size exceeds the 5MB limit.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);

    const formData = new FormData();
    formData.append('file', file);

    try {
      setUploadProgress(50);
      const res = await fetch('/api/media', {
        method: 'POST',
        body: formData,
      });

      setUploadProgress(90);

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Upload failed');
      }

      const media = await res.json();
      setUploadProgress(100);
      onChange(media.url, media.mediaType === 'video' ? 'video' : 'image');
      toast.success('Media uploaded successfully!');
    } catch (err: any) {
      toast.error(err.message || 'Failed to upload media.');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-mono text-neutral-400 uppercase tracking-wider">{label}</label>}

      {value ? (
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 group">
          {mediaType === 'video' ? (
            <video src={value} controls className="w-full h-full object-cover" />
          ) : (
            <div className="relative w-full h-full">
              <Image src={value} alt="Preview" fill className="object-cover" sizes="600px" />
            </div>
          )}

          {/* Remove / Replace Controls */}
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/90 text-white text-xs font-medium border border-white/20 backdrop-blur-md transition-all"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange('', 'image')}
              className="p-1.5 rounded-full bg-red-600/80 hover:bg-red-600 text-white text-xs transition-all shadow-md"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative w-full aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-blue-500 bg-blue-500/10'
              : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30'
          }`}
        >
          {isUploading ? (
            <div className="space-y-3 w-full max-w-xs flex flex-col items-center">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <span className="text-xs text-neutral-400 font-mono">Uploading & Optimizing...</span>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 mb-3 group-hover:scale-110 transition-transform">
                <Upload className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-sm font-semibold text-white mb-1">
                Drag & Drop or <span className="text-blue-400 underline">Browse</span>
              </p>
              <p className="text-xs text-neutral-400 max-w-xs">
                Supports JPG, PNG, WebP (max 5MB) and MP4, WebM (max 50MB)
              </p>
            </>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleUpload(e.target.files[0]);
          }
        }}
      />
    </div>
  );
}
