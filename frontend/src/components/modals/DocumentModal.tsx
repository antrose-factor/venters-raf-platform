import { useState, useEffect } from 'react';
import { X, Upload, File } from 'lucide-react';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { useTimeTracking } from '../../context/TimeTrackingContext';

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  matterId: string;
  onSuccess?: () => void;
}

export function DocumentModal({ isOpen, onClose, matterId, onSuccess }: DocumentModalProps) {
  const { addDocument, matters } = useApp();
  const { startTracking, stopTracking, isTracking } = useTimeTracking();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState('');
  const [uploading, setUploading] = useState(false);

  // Find the matter for this document
  const matter = matters.find(m => m._id === matterId);

  // Start tracking when modal opens
  useEffect(() => {
    if (isOpen && !isTracking && matter) {
      startTracking(
        `Document Upload: ${matter.referenceNumber}`,
        'Document Preparation',
        matterId,
        matter.referenceNumber,
        matter.client.fullName
      );
    }
  }, [isOpen, matter]); // Only track on open, not on every render

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    setUploading(true);

    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    addDocument(matterId, {
      name: selectedFile.name,
      type: documentType || 'other',
      size: selectedFile.size,
    });

    // Stop tracking when upload completes
    if (isTracking) {
      stopTracking();
    }

    setUploading(false);
    setSelectedFile(null);
    setDocumentType('');
    onSuccess?.();
    onClose();
  };

  const handleClose = () => {
    // Stop tracking if modal is closed without uploading
    if (isTracking) {
      stopTracking();
    }
    setSelectedFile(null);
    setDocumentType('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={handleClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Upload Document</h2>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select File *
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors">
                <input
                  type="file"
                  id="file-upload"
                  onChange={handleFileSelect}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  {selectedFile ? (
                    <>
                      <File className="w-12 h-12 text-primary-600 mb-2" />
                      <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {(selectedFile.size / 1024).toFixed(2)} KB
                      </p>
                    </>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-gray-400 mb-2" />
                      <p className="text-sm font-medium text-gray-900">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        PDF, DOC, DOCX, JPG, PNG (max 10MB)
                      </p>
                    </>
                  )}
                </label>
              </div>
            </div>

            {/* Document Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Document Type *
              </label>
              <select
                required
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select type...</option>
                <option value="police_report">Police Report</option>
                <option value="medical_report">Medical Report</option>
                <option value="expert_report">Expert Report</option>
                <option value="hospital_records">Hospital Records</option>
                <option value="id_document">ID Document</option>
                <option value="raf1_form">RAF-1 Form</option>
                <option value="correspondence">Correspondence</option>
                <option value="court_filing">Court Filing</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button type="button" variant="secondary" onClick={handleClose} disabled={uploading}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={!selectedFile || uploading}>
                {uploading ? 'Uploading...' : 'Upload Document'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
