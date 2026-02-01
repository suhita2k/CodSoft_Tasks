import { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle2, File, Download, Trash2, Eye } from 'lucide-react';

interface ResumeData {
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  url?: string;
}

interface ResumeUploadProps {
  currentResume?: ResumeData | null;
  onUpload: (resume: ResumeData) => void;
  onDelete?: () => void;
  compact?: boolean;
}

export function ResumeUpload({ currentResume, onUpload, onDelete, compact = false }: ResumeUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  const maxFileSize = 5 * 1024 * 1024; // 5MB

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileExtension = (filename: string): string => {
    return filename.split('.').pop()?.toUpperCase() || 'FILE';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    setError(null);

    // Validate file type
    if (!allowedTypes.includes(file.type)) {
      setError('Please upload a PDF or Word document (.pdf, .doc, .docx)');
      return;
    }

    // Validate file size
    if (file.size > maxFileSize) {
      setError('File size must be less than 5MB');
      return;
    }

    // Simulate upload
    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          
          // Create resume data object
          const resumeData: ResumeData = {
            name: file.name,
            size: formatFileSize(file.size),
            type: getFileExtension(file.name),
            uploadedAt: new Date().toISOString(),
            url: URL.createObjectURL(file)
          };
          
          onUpload(resumeData);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
  };

  if (compact && currentResume) {
    return (
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
            <FileText size={20} className="text-teal-600 dark:text-teal-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{currentResume.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{currentResume.size} • {currentResume.type}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleClick}
            className="text-sm text-teal-600 dark:text-teal-400 hover:underline"
          >
            Replace
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      {!currentResume && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-teal-400 hover:bg-gray-50 dark:hover:bg-gray-700/50'
          } ${isUploading ? 'pointer-events-none' : ''}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />

          {isUploading ? (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center">
                <Upload size={28} className="text-teal-600 dark:text-teal-400 animate-pulse" />
              </div>
              <div>
                <p className="text-gray-900 dark:text-white font-medium">Uploading...</p>
                <div className="mt-3 max-w-xs mx-auto">
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-teal-500 transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{uploadProgress}%</p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <Upload size={28} className="text-gray-400" />
              </div>
              <div>
                <p className="text-gray-900 dark:text-white font-medium mb-1">
                  {isDragging ? 'Drop your resume here' : 'Upload your resume'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Drag and drop or click to browse
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Supported formats: PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center space-x-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
          <X size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Uploaded Resume */}
      {currentResume && !isUploading && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <File size={24} className="text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{currentResume.name}</h4>
                <div className="flex items-center space-x-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
                  <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs font-medium">
                    {currentResume.type}
                  </span>
                  <span>{currentResume.size}</span>
                  <span>Uploaded {new Date(currentResume.uploadedAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1 mt-2 text-green-600 dark:text-green-400 text-sm">
                  <CheckCircle2 size={14} />
                  <span>Resume uploaded successfully</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
            {currentResume.url && (
              <a
                href={currentResume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition text-sm font-medium"
              >
                <Eye size={16} />
                <span>Preview</span>
              </a>
            )}
            <a
              href={currentResume.url || '#'}
              download={currentResume.name}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition text-sm font-medium"
            >
              <Download size={16} />
              <span>Download</span>
            </a>
            <button
              onClick={handleClick}
              className="flex items-center space-x-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition text-sm font-medium"
            >
              <Upload size={16} />
              <span>Replace</span>
            </button>
            <button
              onClick={handleDelete}
              className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition text-sm font-medium"
            >
              <Trash2 size={16} />
              <span>Delete</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>
      )}
    </div>
  );
}
