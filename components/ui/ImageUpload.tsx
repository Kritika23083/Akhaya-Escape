"use client";

import { CldUploadWidget } from "next-cloudinary";
import { X, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useCallback } from "react";

interface ImageUploadProps {
  onChange: (value: string[]) => void;
  onRemove: (value: string) => void;
  value: string[];
  maxFiles?: number;
}

export function ImageUpload({
  onChange,
  onRemove,
  value,
  maxFiles = 10
}: ImageUploadProps) {
  const handleUpload = useCallback((result: any) => {
    if (value.length < maxFiles) {
      onChange([...value, result.info.secure_url]);
    }
  }, [onChange, value, maxFiles]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-4">
        {value.map((url, index) => (
          <div key={url} className="relative w-40 h-40 rounded-xl overflow-hidden border border-neutral/10 group">
            <div className="z-10 absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => onRemove(url)}
                className="bg-red-500/90 text-white p-1.5 rounded-full shadow-sm hover:bg-red-600 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {index === 0 && (
              <div className="absolute top-2 left-2 z-10 bg-primary/90 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md shadow-sm">
                Cover
              </div>
            )}
            <Image
              fill
              className="object-cover"
              alt="Uploaded image"
              src={url}
              sizes="(max-width: 768px) 100vw, 160px"
            />
          </div>
        ))}
      </div>

      <CldUploadWidget 
        onSuccess={handleUpload} 
        uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "akhaya_escapes"}
        options={{
          maxFiles: maxFiles - value.length,
          clientAllowedFormats: ["jpg", "png", "jpeg", "webp"],
          folder: "akhaya-escapes"
        }}
      >
        {({ open }) => {
          const onClick = () => {
            if (value.length >= maxFiles) return;
            open();
          };

          return (
            <button 
              type="button" 
              disabled={value.length >= maxFiles}
              onClick={onClick}
              className={`
                flex flex-col items-center justify-center w-full h-32 
                border-2 border-dashed rounded-xl transition
                ${value.length >= maxFiles 
                  ? "bg-neutral/5 border-neutral/10 cursor-not-allowed opacity-50" 
                  : "bg-neutral/5 border-neutral/20 hover:border-primary/50 hover:bg-primary/5 cursor-pointer"}
              `}
            >
              <UploadCloud className="h-8 w-8 text-neutral/40 mb-2" />
              <div className="font-medium text-neutral/70">
                Click to upload images
              </div>
              <div className="text-xs text-neutral/50 mt-1">
                {value.length} / {maxFiles} images added
              </div>
            </button>
          );
        }}
      </CldUploadWidget>
    </div>
  );
}
