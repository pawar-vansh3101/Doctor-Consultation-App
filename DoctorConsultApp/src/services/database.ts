// Web-compatible mock database (SQLite doesn't work on web)

export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  rating: number;
  experience: string;
  about: string;
  availableSlots: string;
  imageUrl?: string;
}

export interface Appointment {
  id: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  specialization: string;
  appointmentDate: string;
  appointmentTime: string;
  createdAt: string;
}

const DOCTORS_DATA: Doctor[] = [
  { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Cardiology', rating: 4.8, experience: '15 years', about: 'Specializes in heart disease diagnosis and treatment.', availableSlots: '09:00 AM,10:00 AM,11:00 AM,02:00 PM,03:00 PM' },
  { id: 2, name: 'Dr. Michael Chen', specialization: 'Dermatology', rating: 4.6, experience: '12 years', about: 'Expert in skin conditions and cosmetic treatments.', availableSlots: '09:30 AM,10:30 AM,01:00 PM,04:00 PM' },
  { id: 3, name: 'Dr. Emily Rodriguez', specialization: 'Pediatrics', rating: 4.9, experience: '18 years', about: 'Dedicated to children\'s health and wellness.', availableSlots: '08:00 AM,09:00 AM,10:00 AM,11:00 AM' },
  { id: 4, name: 'Dr. James Wilson', specialization: 'Orthopedics', rating: 4.7, experience: '14 years', about: 'Specializes in bone, joint, and muscle disorders.', availableSlots: '10:00 AM,11:30 AM,02:00 PM,03:30 PM' },
  { id: 5, name: 'Dr. Priya Patel', specialization: 'Neurology', rating: 4.5, experience: '10 years', about: 'Expert in nervous system disorders and treatments.', availableSlots: '09:00 AM,10:00 AM,02:00 PM,04:00 PM' },
  { id: 6, name: 'Dr. Robert Kim', specialization: 'Ophthalmology', rating: 4.4, experience: '11 years', about: 'Specializes in eye care and vision correction.', availableSlots: '08:30 AM,09:30 AM,11:00 AM,01:00 PM' },
  { id: 7, name: 'Dr. Lisa Thompson', specialization: 'Psychiatry', rating: 4.7, experience: '13 years', about: 'Provides mental health counseling and treatment.', availableSlots: '10:00 AM,11:00 AM,02:00 PM,03:00 PM' },
  { id: 8, name: 'Dr. David Martinez', specialization: 'Dentistry', rating: 4.3, experience: '9 years', about: 'Comprehensive dental care and oral health.', availableSlots: '09:00 AM,10:30 AM,12:00 PM,03:00 PM' },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let appointments: Appointment[] = [];

export async function getDoctors(): Promise<Doctor[]> {
  await delay(300);
  return [...DOCTORS_DATA];
}

export async function getDoctorById(id: number): Promise<Doctor | null> {
  await delay(200);
  return DOCTORS_DATA.find((d) => d.id === id) || null;
}

export async function bookAppointment(data: {
  patientName: string;
  doctorId: number;
  date: string;
  time: string;
}): Promise<Appointment> {
  await delay(500);
  const doctor = DOCTORS_DATA.find((d) => d.id === data.doctorId);
  if (!doctor) throw new Error('Doctor not found');

  const appointment: Appointment = {
    id: appointments.length + 1,
    patientName: data.patientName.trim(),
    doctorId: data.doctorId,
    doctorName: doctor.name,
    specialization: doctor.specialization,
    appointmentDate: data.date,
    appointmentTime: data.time,
    createdAt: new Date().toISOString(),
  };
  appointments.push(appointment);
  return appointment;
}
