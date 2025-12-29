import React, { useCallback, useState } from 'react';
import { UploadCloud, FileVideo, Image as ImageIcon, X } from 'lucide-react';
import { FileUploadState } from '../types';

interface FileUploadProps {
  onFileSelect: (fileState: FileUploadState) => void;
  disabled?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, disabled }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<FileUploadState | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const processFile = useCallback((file: File) => {
    if (!file) return;
    
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');

    if (!isVideo && !isImage) {
      alert("Please upload a valid image or video file.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    const newState: FileUploadState = {
      file,
      previewUrl,
      type: isVideo ? 'video' : 'image'
    };

    setPreview(newState);
    onFileSelect(newState);
  }, [onFileSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [processFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  }, [processFile]);

  const clearFile = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onFileSelect({ file: null, previewUrl: null, type: null });
  }, [onFileSelect]);

  if (preview && preview.previewUrl) {
    return (
      <div className="relative w-full max-w-2xl mx-auto h-64 bg-zinc-900 rounded-xl overflow-hidden border border-zinc-700 shadow-2xl group">
        <button 
          onClick={clearFile}
          className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm transition-all"
        >
          <X className="w-5 h-5" />
        </button>
        
        {preview.type === 'video' ? (
          <video 
            src={preview.previewUrl} 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
            controls 
            muted
          />
        ) : (
          <img 
            src={preview.previewUrl} 
            alt="Preview" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
          />
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-white text-sm font-medium truncate">{preview.file?.name}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <label 
        className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 ease-in-out
          ${dragActive 
            ? 'border-purple-500 bg-purple-500/10' 
            : 'border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-500'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
          <div className="bg-zinc-800 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
             <UploadCloud className={`w-8 h-8 ${dragActive ? 'text-purple-400' : 'text-zinc-400'}`} />
          </div>
          <p className="mb-2 text-lg font-medium text-zinc-200">
            Click to upload or drag and drop
          </p>
          <p className="text-sm text-zinc-500">
            MP4, MOV (Video) or JPG, PNG (Images)
          </p>
        </div>
        <input 
          type="file" 
          className="hidden" 
          onChange={handleChange} 
          accept="image/*,video/*"
          disabled={disabled}
        />
      </label>
    </div>
  );
};

export default FileUpload;
