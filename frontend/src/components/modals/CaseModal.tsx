import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { useTimeTracking } from '../../context/TimeTrackingContext';
import type { Matter, CaseStage } from '../../types';
import dayjs from 'dayjs';

interface CaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  matter?: Matter;
}

export function CaseModal({ isOpen, onClose, matter }: CaseModalProps) {
  const { addMatter, updateMatter, clients } = useApp();
  const { startTracking, stopTracking, isTracking } = useTimeTracking();

  const [formData, setFormData] = useState({
    clientId: '',
    accidentDate: '',
    accidentLocation: '',
    status: 'investigation' as CaseStage,
    office: 'Cape Town',
    responsibleAttorneyId: 'u1',
  });

  useEffect(() => {
    if (matter) {
      setFormData({
        clientId: matter.client._id,
        accidentDate: dayjs(matter.accidentDate).format('YYYY-MM-DD'),
        accidentLocation: matter.accidentLocation || '',
        status: matter.status,
        office: matter.office || 'Cape Town',
        responsibleAttorneyId: matter.responsibleAttorney._id,
      });
    } else {
      // Reset form for new case
      setFormData({
        clientId: '',
        accidentDate: '',
        accidentLocation: '',
        status: 'investigation',
        office: 'Cape Town',
        responsibleAttorneyId: 'u1',
      });
    }
  }, [matter, isOpen]);

  // Start time tracking when modal opens (for new cases)
  useEffect(() => {
    if (isOpen && !matter && !isTracking) {
      // Only track for new case creation, not edits
      startTracking(
        'Case Creation',
        'Case Management',
        undefined,
        undefined,
        undefined
      );
    }
  }, [isOpen, matter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedClient = clients.find((c) => c._id === formData.clientId);
    if (!selectedClient) return;

    // Calculate prescription deadline (3 years from accident)
    const prescriptionDeadline = dayjs(formData.accidentDate).add(3, 'years').toISOString();
    const daysUntilPrescription = dayjs(prescriptionDeadline).diff(dayjs(), 'days');

    // Calculate alert level
    let prescriptionAlertLevel: 'green' | 'yellow' | 'orange' | 'red' | 'critical';
    if (daysUntilPrescription < 0) prescriptionAlertLevel = 'critical';
    else if (daysUntilPrescription <= 30) prescriptionAlertLevel = 'critical';
    else if (daysUntilPrescription <= 90) prescriptionAlertLevel = 'red';
    else if (daysUntilPrescription <= 180) prescriptionAlertLevel = 'orange';
    else if (daysUntilPrescription <= 365) prescriptionAlertLevel = 'yellow';
    else prescriptionAlertLevel = 'green';

    if (matter) {
      // Update existing case
      updateMatter(matter._id, {
        accidentDate: new Date(formData.accidentDate).toISOString(),
        accidentLocation: formData.accidentLocation,
        status: formData.status,
        office: formData.office,
        prescriptionDeadline,
        daysUntilPrescription,
        prescriptionAlertLevel,
      });
    } else {
      // Create new case
      const caseNumber = `RAF/2024/${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;

      addMatter({
        referenceNumber: caseNumber,
        client: selectedClient,
        accidentDate: new Date(formData.accidentDate).toISOString(),
        accidentLocation: formData.accidentLocation,
        prescriptionDeadline,
        daysUntilPrescription,
        prescriptionAlertLevel,
        status: formData.status,
        office: formData.office,
        responsibleAttorney: {
          _id: 'u1',
          name: 'Garth Venters',
          email: 'garth@venters.co.za',
          role: 'attorney' as const,
        },
      });

      // Stop tracking after case creation
      if (isTracking) {
        stopTracking();
      }
    }

    onClose();
  };

  const handleClose = () => {
    // Stop tracking if modal closed without saving (only for new cases)
    if (!matter && isTracking) {
      stopTracking();
    }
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
        <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              {matter ? 'Edit Case' : 'Create New Case'}
            </h2>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Client Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client *
              </label>
              <select
                required
                value={formData.clientId}
                onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                disabled={!!matter}
              >
                <option value="">Select a client...</option>
                {clients.map((client) => (
                  <option key={client._id} value={client._id}>
                    {client.fullName} - {client.primaryPhone}
                  </option>
                ))}
              </select>
            </div>

            {/* Accident Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Accident Date *
              </label>
              <input
                type="date"
                required
                value={formData.accidentDate}
                onChange={(e) => setFormData({ ...formData, accidentDate: e.target.value })}
                max={dayjs().format('YYYY-MM-DD')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              {formData.accidentDate && (
                <p className="text-sm text-gray-600 mt-2">
                  Prescription Deadline: {dayjs(formData.accidentDate).add(3, 'years').format('DD MMM YYYY')}
                  ({dayjs(formData.accidentDate).add(3, 'years').diff(dayjs(), 'days')} days from now)
                </p>
              )}
            </div>

            {/* Accident Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Accident Location
              </label>
              <input
                type="text"
                value={formData.accidentLocation}
                onChange={(e) => setFormData({ ...formData, accidentLocation: e.target.value })}
                placeholder="e.g., N1 Highway, Cape Town"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Case Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Case Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as CaseStage })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="investigation">Investigation</option>
                <option value="submission_to_raf">Submission to RAF</option>
                <option value="litigation">Litigation</option>
                <option value="trial_settlement">Trial/Settlement</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            {/* Office */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Office
              </label>
              <select
                value={formData.office}
                onChange={(e) => setFormData({ ...formData, office: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="Cape Town">Cape Town</option>
                <option value="Johannesburg">Johannesburg</option>
                <option value="Durban">Durban</option>
                <option value="Port Elizabeth">Port Elizabeth</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button type="button" variant="secondary" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {matter ? 'Update Case' : 'Create Case'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
