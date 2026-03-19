import type { Matter, User, Client, DashboardStats, Activity } from '../types';
import dayjs from 'dayjs';
import {
  generateThaboNkosiActivities,
  generateSiphoDlaminiActivities,
  generateZaneleKhumaloActivities,
  generateGenericActivities,
} from './activityGenerator';

// Mock Users - Updated with demo attorneys
export const mockUsers: User[] = [
  {
    _id: 'u1',
    name: 'Garth Armstrong',
    email: 'garth@venters.co.za',
    role: 'director',
    office: 'Cape Town',
  },
  {
    _id: 'u2',
    name: 'Linda Matthews',
    email: 'linda@venters.co.za',
    role: 'attorney',
    office: 'Cape Town',
  },
  {
    _id: 'u3',
    name: 'Armand Venter',
    email: 'armand@venters.co.za',
    role: 'attorney',
    office: 'Cape Town',
  },
  {
    _id: 'u4',
    name: 'Emil Petersen',
    email: 'emil@venters.co.za',
    role: 'attorney',
    office: 'Bloemfontein',
  },
  {
    _id: 'u5',
    name: 'Nate Williams',
    email: 'nate@venters.co.za',
    role: 'attorney',
    office: 'Pietermaritzburg',
  },
];

// Mock Clients - Expanded with realistic South African names
export const mockClients: Client[] = [
  // Critical demo case client
  { _id: 'c1', fullName: 'Thabo Nkosi', idNumber: '8501155800087', primaryPhone: '+27 82 123 4567', createdAt: '2023-01-01T10:00:00Z' },
  // Demo case clients
  { _id: 'c2', fullName: 'Sipho Dlamini', idNumber: '9006126788012', primaryPhone: '+27 83 234 5678', createdAt: '2023-04-10T14:15:00Z' },
  { _id: 'c3', fullName: 'Zanele Khumalo', idNumber: '8709085900067', primaryPhone: '+27 71 345 6789', createdAt: '2024-01-15T09:00:00Z' },

  // Additional diverse SA names
  { _id: 'c4', fullName: 'Nomsa Mkhize', idNumber: '9112037655045', primaryPhone: '+27 84 456 7890', email: 'nomsa.m@example.com', createdAt: '2023-05-20T11:20:00Z' },
  { _id: 'c5', fullName: 'Bongani Zulu', idNumber: '8803145600099', primaryPhone: '+27 76 567 8901', createdAt: '2023-06-12T13:45:00Z' },
  { _id: 'c6', fullName: 'Mary Johnson', idNumber: '8701225800084', primaryPhone: '+27 82 678 9012', email: 'mary.j@example.com', createdAt: '2023-07-03T08:30:00Z' },
  { _id: 'c7', fullName: 'Pieter Botha', idNumber: '8508285800081', primaryPhone: '+27 83 789 0123', createdAt: '2023-08-15T10:15:00Z' },
  { _id: 'c8', fullName: 'Linda van der Merwe', idNumber: '9205136788018', primaryPhone: '+27 71 890 1234', email: 'linda.vdm@example.com', createdAt: '2023-09-22T14:00:00Z' },
  { _id: 'c9', fullName: 'Johan Kruger', idNumber: '8612095800086', primaryPhone: '+27 84 901 2345', createdAt: '2023-10-10T09:45:00Z' },
  { _id: 'c10', fullName: 'Fatima Patel', idNumber: '9107146788015', primaryPhone: '+27 76 012 3456', email: 'fatima.p@example.com', createdAt: '2023-11-05T11:30:00Z' },
  { _id: 'c11', fullName: 'Ravi Naidoo', idNumber: '8804225800083', primaryPhone: '+27 82 123 5679', createdAt: '2023-12-01T13:20:00Z' },
  { _id: 'c12', fullName: 'Ahmed Khan', idNumber: '9308086788019', primaryPhone: '+27 83 234 6780', email: 'ahmed.k@example.com', createdAt: '2024-01-10T15:10:00Z' },
  { _id: 'c13', fullName: 'Lerato Mokoena', idNumber: '8906155800082', primaryPhone: '+27 71 345 7891', createdAt: '2024-02-14T08:45:00Z' },
  { _id: 'c14', fullName: 'Thandi Mthembu', idNumber: '9010196788016', primaryPhone: '+27 84 456 8902', email: 'thandi.m@example.com', createdAt: '2024-03-05T10:30:00Z' },
  { _id: 'c15', fullName: 'Mandla Nxumalo', idNumber: '8711075800085', primaryPhone: '+27 76 567 9013', createdAt: '2024-03-20T12:00:00Z' },
  { _id: 'c16', fullName: 'Sarah Jacobs', idNumber: '9209226788017', primaryPhone: '+27 82 678 0124', email: 'sarah.j@example.com', createdAt: '2024-04-12T14:25:00Z' },
  { _id: 'c17', fullName: 'Mpho Molefe', idNumber: '8605085800088', primaryPhone: '+27 83 789 1235', createdAt: '2024-04-28T09:50:00Z' },
  { _id: 'c18', fullName: 'David Brown', idNumber: '9103146788014', primaryPhone: '+27 71 890 2346', email: 'david.b@example.com', createdAt: '2024-05-15T11:15:00Z' },
  { _id: 'c19', fullName: 'Susan Williams', idNumber: '8809175800080', primaryPhone: '+27 84 901 3457', createdAt: '2024-06-02T13:40:00Z' },
  { _id: 'c20', fullName: 'Peter Johnson', idNumber: '9402126788013', primaryPhone: '+27 76 012 4568', email: 'peter.j@example.com', createdAt: '2024-06-18T08:20:00Z' },
  { _id: 'c21', fullName: 'Xolani Ngcobo', idNumber: '8708195800089', primaryPhone: '+27 82 123 6780', createdAt: '2024-07-05T10:05:00Z' },
  { _id: 'c22', fullName: 'Precious Dube', idNumber: '9305086788012', primaryPhone: '+27 83 234 7891', email: 'precious.d@example.com', createdAt: '2024-07-22T12:30:00Z' },
  { _id: 'c23', fullName: 'William Steyn', idNumber: '8510165800087', primaryPhone: '+27 71 345 8902', createdAt: '2024-08-08T14:55:00Z' },
  { _id: 'c24', fullName: 'Busisiwe Ndaba', idNumber: '9001206788011', primaryPhone: '+27 84 456 9013', email: 'busi.n@example.com', createdAt: '2024-08-25T09:10:00Z' },
  { _id: 'c25', fullName: 'Michael de Wet', idNumber: '8806145800086', primaryPhone: '+27 76 567 0124', createdAt: '2024-09-10T11:35:00Z' },
  { _id: 'c26', fullName: 'Zinhle Sithole', idNumber: '9208166788010', primaryPhone: '+27 82 678 1235', email: 'zinhle.s@example.com', createdAt: '2024-09-27T13:00:00Z' },
  { _id: 'c27', fullName: 'Andries Ferreira', idNumber: '8604105800085', primaryPhone: '+27 83 789 2346', createdAt: '2024-10-12T15:20:00Z' },
  { _id: 'c28', fullName: 'Nokuthula Zwane', idNumber: '9110186788009', primaryPhone: '+27 71 890 3457', email: 'noku.z@example.com', createdAt: '2024-10-30T08:45:00Z' },
  { _id: 'c29', fullName: 'Daniel Olivier', idNumber: '8907125800084', primaryPhone: '+27 84 901 4568', createdAt: '2024-11-15T10:25:00Z' },
  { _id: 'c30', fullName: 'Thembi Mahlangu', idNumber: '9306196788008', primaryPhone: '+27 76 012 5679', email: 'thembi.m@example.com', createdAt: '2024-12-01T12:15:00Z' },
];

// Calculate days until prescription from accident date
const calculatePrescription = (accidentDate: string) => {
  const prescriptionDeadline = dayjs(accidentDate).add(3, 'years');
  const daysUntil = prescriptionDeadline.diff(dayjs(), 'days');

  let alertLevel: 'green' | 'yellow' | 'orange' | 'red' | 'critical';
  if (daysUntil < 0 || daysUntil <= 30) alertLevel = 'critical';
  else if (daysUntil <= 90) alertLevel = 'red';
  else if (daysUntil <= 180) alertLevel = 'orange';
  else if (daysUntil <= 365) alertLevel = 'yellow';
  else alertLevel = 'green';

  return { prescriptionDeadline: prescriptionDeadline.toISOString(), daysUntil, alertLevel };
};

// Mock Matters - 35 realistic cases
export const mockMatters: Matter[] = [
  // CRITICAL DEMO CASE #1: Thabo Nkosi - 48 days until prescription (for Act 3 demo)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(48, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-001',
      referenceNumber: 'XYZ-2023-001',
      client: mockClients[0], // Thabo Nkosi
      responsibleAttorney: mockUsers[0], // Garth
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'N2 Highway near Somerset West',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(2, 'months').toISOString(),
      updatedAt: dayjs().subtract(2, 'days').toISOString(),
    };
  })(),

  // CRITICAL DEMO CASE #2: Sipho Dlamini - Overdue plea filing (for Act 4 demo)
  (() => {
    const accident = '2023-04-15';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-045',
      referenceNumber: 'XYZ-2023-045',
      client: mockClients[1], // Sipho Dlamini
      responsibleAttorney: mockUsers[0], // Garth
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'M5 Highway, Muizenberg',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: '2023-06-20T10:30:00Z',
      updatedAt: dayjs().subtract(1, 'day').toISOString(),
    };
  })(),

  // CRITICAL DEMO CASE #3: Zanele Khumalo - Multiple docs, 8 follow-ups (for Act 2B demo)
  (() => {
    const accident = '2024-01-20';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2024-089',
      referenceNumber: 'XYZ-2024-089',
      client: mockClients[2], // Zanele Khumalo
      responsibleAttorney: mockUsers[0], // Garth
      office: 'Cape Town',
      status: 'submission_to_raf' as const,
      accidentDate: accident,
      accidentLocation: 'Voortrekker Road, Parow',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: '2024-03-10T09:00:00Z',
      updatedAt: dayjs().subtract(3, 'hours').toISOString(),
    };
  })(),

  // Case 4 - Critical (20 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(20, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2022-134',
      referenceNumber: 'XYZ-2022-134',
      client: mockClients[3], // Nomsa Mkhize
      responsibleAttorney: mockUsers[3], // Emil
      office: 'Bloemfontein',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'R64 near Bloemfontein',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'yellow' as const, reason: 'Awaiting final expert report' },
      createdAt: dayjs(accident).add(3, 'months').toISOString(),
      updatedAt: dayjs().subtract(5, 'days').toISOString(),
    };
  })(),

  // Case 5 - Critical (15 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(15, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2022-087',
      referenceNumber: 'XYZ-2022-087',
      client: mockClients[4], // Bongani Zulu
      responsibleAttorney: mockUsers[1], // Linda
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'R300, Blue Downs',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(2, 'months').toISOString(),
      updatedAt: dayjs().subtract(1, 'day').toISOString(),
    };
  })(),

  // Case 6 - Red (55 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(55, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2022-234',
      referenceNumber: 'XYZ-2022-234',
      client: mockClients[5], // Mary Johnson
      responsibleAttorney: mockUsers[2], // Armand
      office: 'Cape Town',
      status: 'trial_settlement' as const,
      accidentDate: accident,
      accidentLocation: 'N1 Highway, Paarl',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(3, 'months').toISOString(),
      updatedAt: dayjs().subtract(4, 'days').toISOString(),
    };
  })(),

  // Case 7 - Red (72 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(72, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2022-156',
      referenceNumber: 'XYZ-2022-156',
      client: mockClients[6], // Pieter Botha
      responsibleAttorney: mockUsers[1], // Linda
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'Main Road, Wynberg',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(2, 'months').toISOString(),
      updatedAt: dayjs().subtract(2, 'days').toISOString(),
    };
  })(),

  // Case 8 - Red (85 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(85, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2022-178',
      referenceNumber: 'XYZ-2022-178',
      client: mockClients[7], // Linda van der Merwe
      responsibleAttorney: mockUsers[2], // Armand
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'N7 Highway, Malmesbury',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(4, 'months').toISOString(),
      updatedAt: dayjs().subtract(6, 'days').toISOString(),
    };
  })(),

  // Case 9 - Orange (125 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(125, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-012',
      referenceNumber: 'XYZ-2023-012',
      client: mockClients[8], // Johan Kruger
      responsibleAttorney: mockUsers[0], // Garth
      office: 'Cape Town',
      status: 'submission_to_raf' as const,
      accidentDate: accident,
      accidentLocation: 'R44, Gordon\'s Bay',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'yellow' as const, reason: 'Client was passenger' },
      createdAt: dayjs(accident).add(1, 'month').toISOString(),
      updatedAt: dayjs().subtract(10, 'days').toISOString(),
    };
  })(),

  // Case 10 - Orange (145 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(145, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-056',
      referenceNumber: 'XYZ-2023-056',
      client: mockClients[9], // Fatima Patel
      responsibleAttorney: mockUsers[3], // Emil
      office: 'Bloemfontein',
      status: 'investigation' as const,
      accidentDate: accident,
      accidentLocation: 'N1 near Bloemfontein',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(2, 'months').toISOString(),
      updatedAt: dayjs().subtract(8, 'days').toISOString(),
    };
  })(),

  // Case 11 - Orange (168 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(168, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-078',
      referenceNumber: 'XYZ-2023-078',
      client: mockClients[10], // Ravi Naidoo
      responsibleAttorney: mockUsers[1], // Linda
      office: 'Cape Town',
      status: 'submission_to_raf' as const,
      accidentDate: accident,
      accidentLocation: 'Jan Smuts Avenue, Durbanville',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(3, 'months').toISOString(),
      updatedAt: dayjs().subtract(12, 'days').toISOString(),
    };
  })(),

  // Case 12 - Yellow (220 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(220, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-123',
      referenceNumber: 'XYZ-2023-123',
      client: mockClients[11], // Ahmed Khan
      responsibleAttorney: mockUsers[2], // Armand
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'M3 Highway, Claremont',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(2, 'months').toISOString(),
      updatedAt: dayjs().subtract(5, 'days').toISOString(),
    };
  })(),

  // Case 13 - Yellow (255 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(255, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-189',
      referenceNumber: 'XYZ-2023-189',
      client: mockClients[12], // Lerato Mokoena
      responsibleAttorney: mockUsers[4], // Nate
      office: 'Pietermaritzburg',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'N3 near Pietermaritzburg',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(3, 'months').toISOString(),
      updatedAt: dayjs().subtract(7, 'days').toISOString(),
    };
  })(),

  // Case 14 - Yellow (295 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(295, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-210',
      referenceNumber: 'XYZ-2023-210',
      client: mockClients[13], // Thandi Mthembu
      responsibleAttorney: mockUsers[0], // Garth
      office: 'Cape Town',
      status: 'investigation' as const,
      accidentDate: accident,
      accidentLocation: 'Durban Road, Bellville',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(1, 'month').toISOString(),
      updatedAt: dayjs().subtract(3, 'days').toISOString(),
    };
  })(),

  // Case 15 - Yellow (340 days)
  (() => {
    const accident = dayjs().subtract(3, 'years').add(340, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'XYZ-2023-267',
      referenceNumber: 'XYZ-2023-267',
      client: mockClients[14], // Mandla Nxumalo
      responsibleAttorney: mockUsers[1], // Linda
      office: 'Cape Town',
      status: 'submission_to_raf' as const,
      accidentDate: accident,
      accidentLocation: 'N2, Strand',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(4, 'months').toISOString(),
      updatedAt: dayjs().subtract(9, 'days').toISOString(),
    };
  })(),

  // Remaining cases (16-35) - Green status (400-900 days)
  ...Array.from({ length: 20 }, (_, i) => {
    const daysToAdd = 400 + (i * 25); // Spread from 400 to 875 days
    const accident = dayjs().subtract(3, 'years').add(daysToAdd, 'days').format('YYYY-MM-DD');
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    const clientIndex = (15 + i) % mockClients.length;
    const attorneyIndex = (i % 5);
    const stages: Array<'investigation' | 'submission_to_raf' | 'litigation' | 'trial_settlement'> =
      ['investigation', 'submission_to_raf', 'litigation', 'trial_settlement'];
    const stageIndex = i % stages.length;

    return {
      _id: `XYZ-2024-${String(100 + i).padStart(3, '0')}`,
      referenceNumber: `XYZ-2024-${String(100 + i).padStart(3, '0')}`,
      client: mockClients[clientIndex],
      responsibleAttorney: mockUsers[attorneyIndex],
      office: attorneyIndex === 3 ? 'Bloemfontein' : attorneyIndex === 4 ? 'Pietermaritzburg' : 'Cape Town',
      status: stages[stageIndex],
      accidentDate: accident,
      accidentLocation: [
        'N1 Highway, Cape Town',
        'M5 Highway, Fish Hoek',
        'R44, Strand',
        'N2 near George',
        'N7 near Malmesbury',
        'Main Road, Bellville',
        'Voortrekker Road, Goodwood',
        'Jan Smuts Avenue, Rondebosch',
        'R300, Mitchells Plain',
        'N3 near Durban',
      ][i % 10],
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs(accident).add(2, 'months').toISOString(),
      updatedAt: dayjs().subtract(Math.floor(Math.random() * 20), 'days').toISOString(),
    };
  }),

  // RED FLAG TEST CASES - For demonstrating Red Flags Widget

  // Test Case 1: Inactive case (no activity in 45 days)
  (() => {
    const accident = '2023-08-15';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'TEST-INACTIVE-001',
      referenceNumber: 'TEST-INACTIVE-001',
      client: mockClients[20], // Xolani Ngcobo
      responsibleAttorney: mockUsers[2], // Armand
      office: 'Cape Town',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'R102, KwaMashu',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs().subtract(5, 'months').toISOString(),
      updatedAt: dayjs().subtract(45, 'days').toISOString(), // 45 days inactive
    };
  })(),

  // Test Case 2: Investigation stuck (created 90 days ago, still in investigation)
  (() => {
    const accident = '2023-09-20';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'TEST-INVESTIGATION-002',
      referenceNumber: 'TEST-INVESTIGATION-002',
      client: mockClients[21], // Precious Dube
      responsibleAttorney: mockUsers[1], // Linda
      office: 'Cape Town',
      status: 'investigation' as const,
      accidentDate: accident,
      accidentLocation: 'M13, Pinetown',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'yellow' as const, reason: 'Awaiting hospital records' },
      createdAt: dayjs().subtract(90, 'days').toISOString(), // Stuck for 90 days
      updatedAt: dayjs().subtract(10, 'days').toISOString(),
    };
  })(),

  // Test Case 3: RAF response overdue (in submission_to_raf for 50 days)
  (() => {
    const accident = '2023-10-10';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'TEST-RAF-OVERDUE-003',
      referenceNumber: 'TEST-RAF-OVERDUE-003',
      client: mockClients[22], // William Steyn
      responsibleAttorney: mockUsers[0], // Garth
      office: 'Cape Town',
      status: 'submission_to_raf' as const,
      accidentDate: accident,
      accidentLocation: 'N2, George',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs().subtract(4, 'months').toISOString(),
      updatedAt: dayjs().subtract(50, 'days').toISOString(), // RAF pending for 50 days
    };
  })(),

  // Test Case 4: EXTREME inactive case (70 days)
  (() => {
    const accident = '2023-07-05';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'TEST-INACTIVE-004',
      referenceNumber: 'TEST-INACTIVE-004',
      client: mockClients[23], // Busisiwe Ndaba
      responsibleAttorney: mockUsers[3], // Emil
      office: 'Bloemfontein',
      status: 'litigation' as const,
      accidentDate: accident,
      accidentLocation: 'N8, Bloemfontein',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'green' as const },
      createdAt: dayjs().subtract(6, 'months').toISOString(),
      updatedAt: dayjs().subtract(70, 'days').toISOString(), // 70 days inactive - HIGH severity
    };
  })(),

  // Test Case 5: Investigation stuck LONG (120 days)
  (() => {
    const accident = '2023-06-15';
    const { prescriptionDeadline, daysUntil, alertLevel } = calculatePrescription(accident);
    return {
      _id: 'TEST-INVESTIGATION-005',
      referenceNumber: 'TEST-INVESTIGATION-005',
      client: mockClients[24], // Michael de Wet
      responsibleAttorney: mockUsers[4], // Nate
      office: 'Pietermaritzburg',
      status: 'investigation' as const,
      accidentDate: accident,
      accidentLocation: 'N3, Pietermaritzburg',
      prescriptionDeadline,
      prescriptionAlertLevel: alertLevel,
      daysUntilPrescription: daysUntil,
      meritAssessment: { flag: 'red' as const, reason: 'Cannot locate client' },
      createdAt: dayjs().subtract(120, 'days').toISOString(), // Stuck for 120 days - HIGH severity
      updatedAt: dayjs().subtract(35, 'days').toISOString(),
    };
  })(),
];

// Mock Dashboard Statistics - Updated based on actual data
export const mockDashboardStats: DashboardStats = {
  totalActiveCases: mockMatters.length,
  casesRequiringAttention: mockMatters.filter(m =>
    m.prescriptionAlertLevel === 'critical' || m.prescriptionAlertLevel === 'red'
  ).length,
  prescriptionWatchlist: mockMatters.filter(m => m.daysUntilPrescription <= 180).length,
  casesByStage: {
    investigation: mockMatters.filter(m => m.status === 'investigation').length,
    submission_to_raf: mockMatters.filter(m => m.status === 'submission_to_raf').length,
    litigation: mockMatters.filter(m => m.status === 'litigation').length,
    trial_settlement: mockMatters.filter(m => m.status === 'trial_settlement').length,
  },
  casesByAlertLevel: {
    green: mockMatters.filter(m => m.prescriptionAlertLevel === 'green').length,
    yellow: mockMatters.filter(m => m.prescriptionAlertLevel === 'yellow').length,
    orange: mockMatters.filter(m => m.prescriptionAlertLevel === 'orange').length,
    red: mockMatters.filter(m => m.prescriptionAlertLevel === 'red').length,
    critical: mockMatters.filter(m => m.prescriptionAlertLevel === 'critical').length,
  },
};

// Mock Activities - Generated comprehensive histories for demo cases
export const mockActivities: Activity[] = [
  // Comprehensive histories for the 3 main demo cases
  ...generateThaboNkosiActivities('XYZ-2023-001', mockUsers), // ~35 activities
  ...generateSiphoDlaminiActivities('XYZ-2023-045', mockUsers), // ~16 activities
  ...generateZaneleKhumaloActivities('XYZ-2024-089', mockUsers), // ~21 activities

  // Generic activities for other demo cases (10 activities each for key cases)
  ...generateGenericActivities('XYZ-2022-134', 'XYZ-2022-134', 'litigation', mockUsers, 12),
  ...generateGenericActivities('XYZ-2022-087', 'XYZ-2022-087', 'litigation', mockUsers, 12),
  ...generateGenericActivities('XYZ-2022-234', 'XYZ-2022-234', 'trial_settlement', mockUsers, 10),
  ...generateGenericActivities('XYZ-2022-156', 'XYZ-2022-156', 'litigation', mockUsers, 10),

  // Generic activities for test cases (red flag cases)
  ...generateGenericActivities('TEST-INACTIVE-001', 'TEST-INACTIVE-001', 'litigation', mockUsers, 8),
  ...generateGenericActivities('TEST-INVESTIGATION-002', 'TEST-INVESTIGATION-002', 'investigation', mockUsers, 8),
  ...generateGenericActivities('TEST-RAF-OVERDUE-003', 'TEST-RAF-OVERDUE-003', 'submission_to_raf', mockUsers, 8),
  ...generateGenericActivities('TEST-INACTIVE-004', 'TEST-INACTIVE-004', 'litigation', mockUsers, 6),
  ...generateGenericActivities('TEST-INVESTIGATION-005', 'TEST-INVESTIGATION-005', 'investigation', mockUsers, 6),

  // Add a few generic activities for other cases
  ...mockMatters
    .filter(m => !['XYZ-2023-001', 'XYZ-2023-045', 'XYZ-2024-089', 'XYZ-2022-134', 'XYZ-2022-087', 'XYZ-2022-234', 'XYZ-2022-156', 'TEST-INACTIVE-001', 'TEST-INVESTIGATION-002', 'TEST-RAF-OVERDUE-003', 'TEST-INACTIVE-004', 'TEST-INVESTIGATION-005'].includes(m._id))
    .slice(0, 10) // Only add activities for first 10 other cases to keep data manageable
    .flatMap(m => generateGenericActivities(m._id, m.referenceNumber, m.status, mockUsers, 5)),
].sort((a, b) => dayjs(b.timestamp).valueOf() - dayjs(a.timestamp).valueOf()); // Sort by most recent first

// Helper function to get cases by alert level
export const getCasesByAlertLevel = (level: string): Matter[] => {
  return mockMatters.filter(matter => matter.prescriptionAlertLevel === level);
};

// Helper function to get cases approaching prescription
export const getCasesApproachingPrescription = (): Matter[] => {
  return mockMatters
    .filter(matter => matter.daysUntilPrescription < 365)
    .sort((a, b) => a.daysUntilPrescription - b.daysUntilPrescription);
};
