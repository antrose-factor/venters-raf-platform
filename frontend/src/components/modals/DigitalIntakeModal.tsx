import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Check, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '../common/Button';
import { validateSAId } from '../../utils/saIdValidation';
import { useApp } from '../../context/AppContext';
import dayjs from 'dayjs';

// Zod validation schema
const intakeSchema = z.object({
  // Client Information
  fullName: z.string().min(2, 'Full name is required'),
  idNumber: z.string().length(13, 'SA ID must be 13 digits').regex(/^\d{13}$/, 'ID must contain only digits'),
  gender: z.enum(['male', 'female', 'other']),
  primaryPhone: z.string().min(10, 'Phone number is required'),
  whatsappPhone: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  physicalAddress: z.string().min(5, 'Physical address is required'),
  city: z.string().min(2, 'City is required'),
  province: z.string().min(2, 'Province is required'),
  postalCode: z.string().optional(),
  preferredLanguage: z.string(),

  // Matter Information
  responsibleAttorney: z.string(),
  office: z.string(),
  accidentDate: z.string(),
  accidentLocation: z.string().min(3, 'Accident location is required'),
  policeStation: z.string().optional(),
  policeCaseNumber: z.string().optional(),
  hospitalName: z.string().optional(),
  accidentDescription: z.string().min(10, 'Please provide accident details'),
  injuriesSummary: z.string().min(5, 'Please describe injuries'),
  employmentStatus: z.string(),

  // Pre-Screening
  whoWasAtFault: z.enum(['client', 'other_party', 'unclear']),
  clientRole: z.enum(['driver', 'passenger', 'pedestrian', 'cyclist']),
  policeAttended: z.enum(['yes', 'no', 'unknown']),
});

type IntakeFormData = z.infer<typeof intakeSchema>;

interface DigitalIntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function DigitalIntakeModal({ isOpen, onClose, onSuccess }: DigitalIntakeModalProps) {
  const { addClient, addMatter, users } = useApp();
  const [currentSection, setCurrentSection] = useState<'client' | 'matter' | 'prescreening'>('client');
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdCase, setCreatedCase] = useState<any>(null);
  const [idValidation, setIdValidation] = useState<{ isValid: boolean; dateOfBirth: string | null; gender: 'male' | 'female' | null } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<IntakeFormData>({
    resolver: zodResolver(intakeSchema),
    defaultValues: {
      gender: 'male',
      preferredLanguage: 'English',
      responsibleAttorney: 'u1',
      office: 'Cape Town',
      employmentStatus: 'employed',
      whoWasAtFault: 'other_party',
      clientRole: 'driver',
      policeAttended: 'yes',
    },
  });

  const watchedIdNumber = watch('idNumber');
  const watchedWhoWasAtFault = watch('whoWasAtFault');

  // Validate SA ID in real-time
  useEffect(() => {
    if (watchedIdNumber && watchedIdNumber.length === 13) {
      const validation = validateSAId(watchedIdNumber);
      setIdValidation(validation);

      if (validation.isValid && validation.dateOfBirth && validation.gender) {
        setValue('gender', validation.gender);
      }
    } else {
      setIdValidation(null);
    }
  }, [watchedIdNumber, setValue]);

  const attorneys = users.filter(u => u.role === 'attorney' || u.role === 'director');

  const onSubmit = async (data: IntakeFormData) => {
    setIsSubmitting(true);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate reference number
    const year = new Date().getFullYear();
    const randomNum = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    const referenceNumber = `XYZ-${year}-${randomNum}`;

    // Create client
    const clientId = `c_${Date.now()}`;
    const newClient = {
      _id: clientId,
      fullName: data.fullName,
      idNumber: data.idNumber,
      primaryPhone: data.primaryPhone,
      whatsappPhone: data.whatsappPhone,
      email: data.email || undefined,
      physicalAddress: data.physicalAddress,
      city: data.city,
      province: data.province,
      postalCode: data.postalCode,
      preferredLanguage: data.preferredLanguage,
      dateOfBirth: idValidation?.dateOfBirth || undefined,
      gender: data.gender,
      createdAt: new Date().toISOString(),
    };

    addClient(newClient);

    // Calculate prescription details
    const prescriptionDeadline = dayjs(data.accidentDate).add(3, 'years').toISOString();
    const daysUntilPrescription = dayjs(prescriptionDeadline).diff(dayjs(), 'days');

    let prescriptionAlertLevel: 'green' | 'yellow' | 'orange' | 'red' | 'critical';
    if (daysUntilPrescription < 0 || daysUntilPrescription <= 30) prescriptionAlertLevel = 'critical';
    else if (daysUntilPrescription <= 90) prescriptionAlertLevel = 'red';
    else if (daysUntilPrescription <= 180) prescriptionAlertLevel = 'orange';
    else if (daysUntilPrescription <= 365) prescriptionAlertLevel = 'yellow';
    else prescriptionAlertLevel = 'green';

    // Determine merit flag
    let meritFlag: 'green' | 'yellow' | 'red' = 'green';
    let meritReason = '';

    if (data.whoWasAtFault === 'client') {
      meritFlag = 'red';
      meritReason = 'Client may have admitted liability - requires director review';
    } else if (data.whoWasAtFault === 'unclear') {
      meritFlag = 'yellow';
      meritReason = 'Liability unclear - requires further investigation';
    }

    // Find selected attorney
    const selectedAttorney = attorneys.find(a => a._id === data.responsibleAttorney) || attorneys[0];

    // Create matter
    const newMatter = {
      _id: `m_${Date.now()}`,
      referenceNumber,
      client: newClient,
      responsibleAttorney: selectedAttorney,
      office: data.office,
      status: 'investigation' as const,
      accidentDate: data.accidentDate,
      accidentLocation: data.accidentLocation,
      policeStation: data.policeStation,
      policeCaseNumber: data.policeCaseNumber,
      hospitalName: data.hospitalName,
      accidentDescription: data.accidentDescription,
      injuriesSummary: data.injuriesSummary,
      employmentStatus: data.employmentStatus,
      prescriptionDeadline,
      prescriptionAlertLevel,
      daysUntilPrescription,
      meritAssessment: {
        flag: meritFlag,
        reason: meritReason || undefined,
        whoWasAtFault: data.whoWasAtFault,
        clientRole: data.clientRole,
        policeAttended: data.policeAttended,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addMatter(newMatter);

    setCreatedCase({
      referenceNumber,
      prescriptionDeadline: dayjs(prescriptionDeadline).format('DD MMMM YYYY'),
      daysUntilPrescription,
    });

    setIsSubmitting(false);
    setShowSuccess(true);
  };

  const handleClose = () => {
    reset();
    setCurrentSection('client');
    setShowSuccess(false);
    setCreatedCase(null);
    setIdValidation(null);
    onClose();
  };

  const handleSuccessClose = () => {
    if (onSuccess) onSuccess();
    handleClose();
  };

  if (!isOpen) return null;

  // Success Modal
  if (showSuccess && createdCase) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={handleSuccessClose} />

          <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full p-8">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-2">Case Created Successfully!</h2>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 my-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Case Reference:</span>
                  <span className="font-bold text-gray-900">{createdCase.referenceNumber}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Prescription Deadline:</span>
                  <span className="font-medium text-gray-900">{createdCase.prescriptionDeadline}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Days Until Prescription:</span>
                  <span className="font-bold text-primary-600">{createdCase.daysUntilPrescription} days</span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-6">
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  <span>NextCloud folder structure created</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  <span>Prescription alerts configured</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4 text-green-600" />
                  <span>Case timeline initialized</span>
                </div>
              </div>

              <Button variant="primary" onClick={handleSuccessClose} className="w-full">
                View Case
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Intake Form
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={handleClose} />

        <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">New Case - Digital Intake</h2>
              <p className="text-sm text-gray-600 mt-1">Complete all sections to create a new RAF case</p>
            </div>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Section Tabs */}
          <div className="border-b border-gray-200 bg-gray-50">
            <nav className="flex">
              <button
                onClick={() => setCurrentSection('client')}
                className={`flex-1 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  currentSection === 'client'
                    ? 'border-primary-500 text-primary-600 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                1. Client Information
              </button>
              <button
                onClick={() => setCurrentSection('matter')}
                className={`flex-1 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  currentSection === 'matter'
                    ? 'border-primary-500 text-primary-600 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                2. Matter Information
              </button>
              <button
                onClick={() => setCurrentSection('prescreening')}
                className={`flex-1 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                  currentSection === 'prescreening'
                    ? 'border-primary-500 text-primary-600 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                3. Liability Assessment
              </button>
            </nav>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto max-h-[calc(90vh-280px)]">
            {/* Debug: Show validation errors */}
            {Object.keys(errors).length > 0 && (
              <div className="p-4 mx-6 mt-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-semibold text-red-800 mb-2">Please fix the following errors:</p>
                <ul className="text-sm text-red-700 space-y-1">
                  {Object.entries(errors).map(([field, error]) => (
                    <li key={field}>• {field}: {error?.message as string}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="p-6 space-y-6">
              {/* CLIENT INFORMATION SECTION */}
              {currentSection === 'client' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Legal Name *
                      </label>
                      <input
                        {...register('fullName')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., Thabo Nkosi"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* ID Number with Validation */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        South African ID Number * <span className="text-xs text-gray-500">({watchedIdNumber?.length || 0}/13)</span>
                      </label>
                      <div className="relative">
                        <input
                          {...register('idNumber')}
                          type="text"
                          inputMode="numeric"
                          maxLength={13}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 pr-10"
                          placeholder="e.g., 8501155800087"
                        />
                        {idValidation !== null && (
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                            {idValidation.isValid ? (
                              <Check className="h-5 w-5 text-green-600" />
                            ) : (
                              <X className="h-5 w-5 text-red-600" />
                            )}
                          </div>
                        )}
                      </div>
                      {errors.idNumber && (
                        <p className="mt-1 text-sm text-red-600">{errors.idNumber.message}</p>
                      )}
                      {idValidation?.isValid && idValidation.dateOfBirth && (
                        <p className="mt-1 text-sm text-green-600">
                          ✓ Valid ID • DOB: {dayjs(idValidation.dateOfBirth).format('DD MMM YYYY')} • Gender: {idValidation.gender}
                        </p>
                      )}
                      {idValidation !== null && !idValidation.isValid && watchedIdNumber?.length === 13 && (
                        <p className="mt-1 text-sm text-red-600">Invalid SA ID number</p>
                      )}
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
                      <select
                        {...register('gender')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Primary Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Primary Phone *
                      </label>
                      <input
                        {...register('primaryPhone')}
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="+27 82 123 4567"
                      />
                      {errors.primaryPhone && (
                        <p className="mt-1 text-sm text-red-600">{errors.primaryPhone.message}</p>
                      )}
                    </div>

                    {/* WhatsApp Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        WhatsApp Number (Optional)
                      </label>
                      <input
                        {...register('whatsappPhone')}
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Same as primary or different"
                      />
                    </div>

                    {/* Email */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address (Optional)
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="client@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Physical Address */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Physical Address *
                      </label>
                      <input
                        {...register('physicalAddress')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Street address"
                      />
                      {errors.physicalAddress && (
                        <p className="mt-1 text-sm text-red-600">{errors.physicalAddress.message}</p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                      <input
                        {...register('city')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., Cape Town"
                      />
                      {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
                    </div>

                    {/* Province */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Province *</label>
                      <select
                        {...register('province')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="Western Cape">Western Cape</option>
                        <option value="Eastern Cape">Eastern Cape</option>
                        <option value="Northern Cape">Northern Cape</option>
                        <option value="Free State">Free State</option>
                        <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                        <option value="Gauteng">Gauteng</option>
                        <option value="Limpopo">Limpopo</option>
                        <option value="Mpumalanga">Mpumalanga</option>
                        <option value="North West">North West</option>
                      </select>
                    </div>

                    {/* Postal Code */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Postal Code (Optional)
                      </label>
                      <input
                        {...register('postalCode')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., 8001"
                      />
                    </div>

                    {/* Preferred Language */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Language *
                      </label>
                      <select
                        {...register('preferredLanguage')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="English">English</option>
                        <option value="Afrikaans">Afrikaans</option>
                        <option value="isiXhosa">isiXhosa</option>
                        <option value="isiZulu">isiZulu</option>
                        <option value="Sesotho">Sesotho</option>
                        <option value="Setswana">Setswana</option>
                        <option value="siSwati">siSwati</option>
                        <option value="Tshivenda">Tshivenda</option>
                        <option value="Xitsonga">Xitsonga</option>
                        <option value="isiNdebele">isiNdebele</option>
                        <option value="Sepedi">Sepedi</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* MATTER INFORMATION SECTION */}
              {currentSection === 'matter' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Responsible Attorney */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Responsible Attorney *
                      </label>
                      <select
                        {...register('responsibleAttorney')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        {attorneys.map((attorney) => (
                          <option key={attorney._id} value={attorney._id}>
                            {attorney.name} - {attorney.office}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Office */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Office/Branch *</label>
                      <select
                        {...register('office')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="Cape Town">Cape Town</option>
                        <option value="Bloemfontein">Bloemfontein</option>
                        <option value="Pietermaritzburg">Pietermaritzburg</option>
                      </select>
                    </div>

                    {/* Accident Date */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Accident Date *
                      </label>
                      <input
                        {...register('accidentDate')}
                        type="date"
                        max={dayjs().format('YYYY-MM-DD')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.accidentDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.accidentDate.message}</p>
                      )}
                    </div>

                    {/* Accident Location */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Accident Location *
                      </label>
                      <input
                        {...register('accidentLocation')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., N1 Highway near Somerset West"
                      />
                      {errors.accidentLocation && (
                        <p className="mt-1 text-sm text-red-600">{errors.accidentLocation.message}</p>
                      )}
                    </div>

                    {/* Police Station */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Police Station (Optional)
                      </label>
                      <input
                        {...register('policeStation')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., Somerset West SAPS"
                      />
                    </div>

                    {/* Police Case Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Police Case Number (Optional)
                      </label>
                      <input
                        {...register('policeCaseNumber')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., CAS 123/2024"
                      />
                    </div>

                    {/* Hospital Name */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Hospital/Medical Facility (Optional)
                      </label>
                      <input
                        {...register('hospitalName')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., Groote Schuur Hospital"
                      />
                    </div>

                    {/* Accident Description */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Accident Description *
                      </label>
                      <textarea
                        {...register('accidentDescription')}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Describe what happened during the accident..."
                      />
                      {errors.accidentDescription && (
                        <p className="mt-1 text-sm text-red-600">{errors.accidentDescription.message}</p>
                      )}
                    </div>

                    {/* Injuries Summary */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Injuries Summary *
                      </label>
                      <textarea
                        {...register('injuriesSummary')}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Describe the injuries sustained..."
                      />
                      {errors.injuriesSummary && (
                        <p className="mt-1 text-sm text-red-600">{errors.injuriesSummary.message}</p>
                      )}
                    </div>

                    {/* Employment Status */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Employment Status at Time of Accident *
                      </label>
                      <select
                        {...register('employmentStatus')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="employed">Employed</option>
                        <option value="self_employed">Self-Employed</option>
                        <option value="unemployed">Unemployed</option>
                        <option value="student">Student</option>
                        <option value="retired">Retired</option>
                        <option value="homemaker">Homemaker</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* PRE-SCREENING SECTION */}
              {currentSection === 'prescreening' && (
                <div className="space-y-6">
                  {/* Red Flag Warning */}
                  {watchedWhoWasAtFault === 'client' && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-red-900 text-lg">⚠️ POTENTIAL MERIT ISSUE</h4>
                          <p className="text-red-800 mt-1">
                            Requires director review. Client may have admitted liability. This could significantly
                            impact the case's viability.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Who Was at Fault */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Who Was at Fault? *
                      </label>
                      <select
                        {...register('whoWasAtFault')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="other_party">Other Party</option>
                        <option value="unclear">Unclear / Disputed</option>
                        <option value="client">Client</option>
                      </select>
                    </div>

                    {/* Client Role */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Were You the Driver or Passenger? *
                      </label>
                      <select
                        {...register('clientRole')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="driver">Driver</option>
                        <option value="passenger">Passenger</option>
                        <option value="pedestrian">Pedestrian</option>
                        <option value="cyclist">Cyclist</option>
                      </select>
                    </div>

                    {/* Police Attended */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Did Police Attend the Scene? *
                      </label>
                      <select
                        {...register('policeAttended')}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                        <option value="unknown">Unknown</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
              <div>
                {currentSection !== 'client' && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      if (currentSection === 'matter') setCurrentSection('client');
                      if (currentSection === 'prescreening') setCurrentSection('matter');
                    }}
                  >
                    ← Previous
                  </Button>
                )}
              </div>

              <div className="flex gap-3">
                <Button type="button" variant="secondary" onClick={handleClose}>
                  Cancel
                </Button>

                {currentSection !== 'prescreening' ? (
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => {
                      if (currentSection === 'client') setCurrentSection('matter');
                      if (currentSection === 'matter') setCurrentSection('prescreening');
                    }}
                  >
                    Next →
                  </Button>
                ) : (
                  <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating Case...
                      </>
                    ) : (
                      'Create Case'
                    )}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
