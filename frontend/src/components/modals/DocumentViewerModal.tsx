import { useEffect } from 'react';
import { X, FileText, Download } from 'lucide-react';
import { useTimeTracking } from '../../context/TimeTrackingContext';

interface DocumentViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: {
    name: string;
    type: string;
    size: number;
    url?: string;
  };
  caseReference: string;
  clientName: string;
  matterId: string;
}

export function DocumentViewerModal({
  isOpen,
  onClose,
  document,
  caseReference,
  clientName,
  matterId
}: DocumentViewerModalProps) {
  const { startTracking, stopTracking, isTracking } = useTimeTracking();

  // Start tracking when document viewer opens
  useEffect(() => {
    if (isOpen && !isTracking) {
      startTracking(
        `Document Review: ${document.name} - ${caseReference}`,
        'Document Preparation',
        matterId,
        caseReference,
        clientName
      );
    }
  }, [isOpen]);

  const handleClose = () => {
    // Stop tracking when viewer closes
    if (isTracking) {
      stopTracking();
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={handleClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] overflow-hidden">

            {/* Header */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{document.name}</h2>
                    <p className="text-sm text-gray-600">
                      {caseReference} - {clientName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      // In a real app, this would download the file
                      alert('Download functionality would trigger here');
                    }}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                    title="Download"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleClose}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>

            {/* Document Viewer Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {/* Demo: Show placeholder for document */}
              <div className="bg-gray-100 rounded-lg p-12 text-center min-h-[600px] flex flex-col items-center justify-center">
                <FileText className="w-24 h-24 text-gray-400 mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Document Viewer
                </h3>
                <p className="text-gray-600 mb-4">
                  In the production version, the document content would display here
                </p>
                <div className="bg-white rounded-lg p-6 max-w-md text-left">
                  <h4 className="font-medium text-gray-900 mb-3">Document Details:</h4>
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-gray-600">File Name:</dt>
                      <dd className="font-medium text-gray-900">{document.name}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">Type:</dt>
                      <dd className="font-medium text-gray-900">{document.type}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">Size:</dt>
                      <dd className="font-medium text-gray-900">
                        {(document.size / 1024).toFixed(2)} KB
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-gray-600">Case:</dt>
                      <dd className="font-medium text-gray-900">{caseReference}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-xs text-green-800">
                      ⏱️ <strong>Time is being tracked</strong> while you review this document
                    </p>
                  </div>
                </div>

                {/* Demo Content Sections */}
                <div className="mt-8 max-w-3xl space-y-6">
                  <div className="bg-white rounded-lg p-6 text-left">
                    <h5 className="font-semibold text-gray-900 mb-2">Sample Medical Report Content</h5>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      This is a demonstration of how a medical report might appear. In production,
                      this would display the actual PDF or document content using a document viewer
                      library like PDF.js or Google Docs Viewer.
                    </p>
                    <p className="text-sm text-gray-700 leading-relaxed mt-3">
                      While you spend time reviewing this document, the system automatically tracks
                      your work and calculates billable time at R2,000/hour.
                    </p>
                  </div>

                  <div className="bg-white rounded-lg p-6 text-left">
                    <h5 className="font-semibold text-gray-900 mb-2">Key Findings</h5>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• Patient sustained injuries in road traffic accident</li>
                      <li>• Multiple fractures requiring surgical intervention</li>
                      <li>• Ongoing physiotherapy recommended</li>
                      <li>• Estimated 6-month recovery period</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-lg p-6 text-left">
                    <h5 className="font-semibold text-gray-900 mb-2">Billable Time Demo</h5>
                    <p className="text-sm text-gray-700">
                      Try this: Keep this document open for 30-60 seconds, then close it.
                      Click "Review Work" in the dashboard to see the time captured!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 bg-gray-50 px-6 py-3">
              <div className="flex justify-between items-center text-sm">
                <p className="text-gray-600">
                  ⏱️ Time tracking active - Close when finished reviewing
                </p>
                <button
                  onClick={handleClose}
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                >
                  Done Reviewing
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
