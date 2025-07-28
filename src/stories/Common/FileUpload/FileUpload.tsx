import { FileText, X, Plus, Image as ImageIcon } from 'lucide-react';
import React, { useRef, useState, useEffect } from 'react';
import Button from '../Button';
import { InputField } from '../Input';
import Image from '../Image';

interface FileItem {
  id: string;
  file?: File;
  name: string;
  url?: string;
  type: string;
  isExisting?: boolean;
}

interface FileUploadProps {
  multiple?: boolean;
  handelSubmit: (files: FileItem[]) => void;
  accept?: string;
  NumberOfFileAllowed: number;
  noLimit?: boolean;
  className?: string;
  existingFiles?: FileItem[]; // Already uploaded files
  onFileRemove?: (fileId: string) => void; // Callback for removing existing files
  isSubmitting?:boolean
}

const fileICON = {
  PDF: (
    <FileText
      className="text-red-500 m-auto mt-5 opacity-50  min-h-[150px] min-w-[150px]"
      size={48}
    />
  ),
  DOC: (
    <FileText
      className="text-blue-500 m-auto mt-5 opacity-50  min-h-[150px] min-w-[150px]"
      size={48}
    />
  ),
};

const FileUpload: React.FC<FileUploadProps> = ({
  multiple = true,
  handelSubmit,
  accept = '*/*',
  className = '',
  NumberOfFileAllowed = 2,
  noLimit = true,
  existingFiles = [],
  onFileRemove,
  isSubmitting = false
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<FileItem[]>([]);
  const [error, setError] = useState<string>('');

  // Initialize with existing files
  useEffect(() => {
    if (existingFiles.length > 0) {
      setSelectedFiles(existingFiles);
    }
  }, [existingFiles]);

  const totalFiles = selectedFiles.length;
  const newFiles = selectedFiles.filter((f) => !f.isExisting);
  const existingFilesCount = selectedFiles.filter((f) => f.isExisting).length;

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    const currentNewFiles = newFiles.length;

    if (
      currentNewFiles + fileArray.length + existingFilesCount >
        NumberOfFileAllowed &&
      !noLimit
    ) {
      setError(`You can only upload ${NumberOfFileAllowed} files total.`);
      return;
    }

    setError('');

    const newFileItems: FileItem[] = fileArray.map((file) => ({
      id: `new-${Date.now()}-${Math.random()}`,
      file,
      name: file.name,
      type: file.type,
      isExisting: false,
    }));

    setSelectedFiles((prev) =>
      multiple ? [...prev, ...newFileItems] : [newFileItems[0]]
    );
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    handleFiles(e.dataTransfer.files);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = (fileId: string) => {
    const fileToRemove = selectedFiles.find((f) => f.id === fileId);

    if (fileToRemove?.isExisting && onFileRemove) {
      // Call the callback for existing files
      onFileRemove(fileId);
    }

    // Remove from local state
    setSelectedFiles((prev) => prev.filter((f) => f.id !== fileId));
    setError('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    const replaceId = e.target.getAttribute('data-replace-id');

    if (replaceId && files && files.length > 0) {
      // Replace mode
      const newFile = files[0];
      const newFileItem: FileItem = {
        id: `new-${Date.now()}-${Math.random()}`,
        file: newFile,
        name: newFile.name,
        type: newFile.type,
        isExisting: false,
      };

      setSelectedFiles((prev) =>
        prev.map((f) => (f.id === replaceId ? newFileItem : f))
      );

      // Clean up the replace attribute
      e.target.removeAttribute('data-replace-id');
    } else {
      // Normal upload mode
      handleFiles(files);
    }

    // Reset input
    e.target.value = '';
  };

  const getFilePreview = (fileItem: FileItem) => {
    if (fileItem.type.includes('image')) {
      const imageUrl =
        fileItem.url ||
        (fileItem.file ? URL.createObjectURL(fileItem.file) : '');
      console.log(fileItem.type.includes('image'), imageUrl);
      return (
        <Image
          imgPath={imageUrl}
          alt={fileItem.name}
          className="object-cover min-h-[150px] min-w-[150px]"
        />
      );
    }

    return fileItem.type.includes('pdf') ? fileICON.PDF : fileICON.DOC;
  };

  const canAddMore = totalFiles < NumberOfFileAllowed || noLimit;

  return (
    <div className={`w-full h-full ${className}`}>
      {/* Header with Edit Toggle */}
      {!noLimit && selectedFiles.length > 0 && (
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">
            Files ({totalFiles}/{NumberOfFileAllowed})
          </h3>
        </div>
      )}

      {/* Upload Box - Show when no files or when we can add more */}
      {(selectedFiles.length === 0 || canAddMore) && (
        <div
          className="w-full border-dashed border-2 border-gray-300 rounded-lg flex justify-center items-center flex-col p-6 cursor-pointer hover:border-gray-400 transition-colors"
          onClick={handleClick}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <InputField
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            className="hidden"
            parentClassName="hidden"
            onChange={handleFileChange}
          />
          <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
            {selectedFiles.length === 0 ? (
              <ImageIcon size={24} className="text-gray-400" />
            ) : (
              <Plus size={24} className="text-gray-400" />
            )}
          </div>
          <p className="text-gray-600 text-sm text-center">
            {noLimit || selectedFiles.length === 0
              ? 'Drop files here or click to upload'
              : `Add more files (${NumberOfFileAllowed - totalFiles} remaining)`}
          </p>
          <p className="text-gray-400 text-xs mt-1">
            {accept === '*/*'
              ? 'All file types supported'
              : `Accepted: ${accept}`}
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-4">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* File List Preview */}
      {selectedFiles.length > 0 && (
        <div className="mt-4">
          <div className="flex  flex-wrap gap-4">
            {selectedFiles.map((fileItem) => (
              <div
                key={fileItem.id}
                className="relative max-h-[150px]  max-w-[150px] group border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                {/* File Preview */}
                <div className="aspect-square  w-full h-[100%] flex items-center justify-center">
                  {getFilePreview(fileItem)}
                </div>

                {/* File Info */}
                <div className="!absolute bottom-0 p-2 w-full">
                  <p
                    className="text-xs text-gray-600 !truncate"
                    title={fileItem.name}
                  >
                    {fileItem.name}
                  </p>
                </div>

                {fileItem.isExisting && (
                  <span className="!absolute top-1 left-1 inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1">
                    Uploaded
                  </span>
                )}

                {/* Action Buttons */}
                {!fileItem.isExisting && (
                  <div className="absolute top-2 right-2 flex gap-1">
                    <Button
                      variant="none"
                      icon={<X size={12} />}
                      onClick={() => handleRemove(fileItem.id)}
                      className="bg-red-500 text-white rounded-full !p-1 shadow hover:bg-red-600 transition-colors"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submit Button */}
      {selectedFiles.length > 0 && (
        <div className="flex justify-between items-center border-t border-gray-200 pt-4 mt-6">
          <div className="text-sm text-gray-600">
            {newFiles.length > 0 && (
              <span>
                {newFiles.length} new file{newFiles.length > 1 ? 's' : ''} ready
                to upload
              </span>
            )}
          </div>

          <Button
            variant="filled"
            title="Submit"
            className="rounded-10px w-30"
            type="submit"
            onClick={() => handelSubmit(selectedFiles)}
            isLoading={isSubmitting}
          />
        </div>
      )}
    </div>
  );
};

export default FileUpload;
