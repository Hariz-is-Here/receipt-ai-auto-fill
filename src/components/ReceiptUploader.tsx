"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import Image from "next/image";

interface ReceiptUploaderProps {
  onUpload: (image: string, mimeType: string) => void;
  isExtracting: boolean;
}

export default function ReceiptUploader({ onUpload, isExtracting }: ReceiptUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreview(base64String);
        onUpload(base64String, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearFile = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      <div
        onClick={() => !isExtracting && fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all cursor-pointer
          ${preview ? "border-blue-400 bg-blue-50" : "border-slate-300 hover:border-blue-400 hover:bg-slate-50"}
          ${isExtracting ? "opacity-50 cursor-not-allowed" : ""}
        `}
      >
        <input
          type="file"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          disabled={isExtracting}
        />

        {preview ? (
          <div className="relative group">
            <div className="relative max-h-64 mx-auto overflow-hidden rounded-lg shadow-sm">
              <Image
                src={preview}
                alt="Receipt preview"
                width={500}
                height={500}
                className="w-full h-auto object-contain"
                unoptimized
              />
            </div>
            {!isExtracting && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  clearFile();
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg hover:bg-red-600 transition-colors"
              >
                <X size={16} />
              </button>
            )}
            {isExtracting && (
              <div className="absolute inset-0 bg-white/60 flex flex-col items-center justify-center rounded-lg">
                <Loader2 className="animate-spin text-blue-600 mb-2" size={32} />
                <p className="text-sm font-medium text-blue-800">Extracting details...</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="p-4 bg-blue-100 rounded-full text-blue-600">
              <Upload size={32} />
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-slate-700">Upload Receipt</p>
              <p className="text-sm text-slate-500">PNG, JPG or WEBP (Max 10MB)</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
