// ── MOCK USERS ──
export const mockUsers = [
  { id: 'u1', type: 'patient', name: 'Amara Nakato', email: 'amara@email.com', password: '1234', phone: '0771234567', location: { lat: -1.2499, lng: 29.9899, address: 'Kabale Town, Uganda' } },
  { id: 'u2', type: 'doctor', name: 'Dr. Joseph Mugisha', email: 'doctor@email.com', password: '1234', phone: '0782345678', specialty: 'General Practitioner', experience: 8, umdpc: 'UMDPC-2024-7821', verified: true, subscriptionPlan: 'monthly', subscriptionExpiry: '2025-03-01', rating: 4.8, patientsServed: 342, location: 'Kabale Town', bio: 'Experienced GP with 8 years in rural health delivery across South Western Uganda.' },
  { id: 'u3', type: 'clinic', name: 'Kigezi Medical Centre', email: 'clinic@email.com', password: '1234', phone: '0753456789', mohLicense: 'MOH-KBL-00321', verified: true, subscriptionPlan: 'monthly', subscriptionExpiry: '2025-03-15', rating: 4.6, patientsServed: 1240, location: 'Kabale Town, near Post Office', description: 'Full diagnostic services including blood work, urinalysis, imaging and home sample collection.', testsOffered: ['Malaria RDT', 'HIV Test', 'Blood Sugar', 'Full Blood Count', 'Typhoid', 'Pregnancy Test', 'Liver Function', 'Renal Panel', 'COVID-19 PCR'] },
  { id: 'u4', type: 'doctor', name: 'Dr. Grace Tumusiime', email: 'grace@email.com', password: '1234', verified: false, subscriptionPlan: 'free', phone: '0764567890', specialty: 'Pediatrician', experience: 5, umdpc: 'UMDPC-2024-9034' },
  { id: 'u5', type: 'admin', name: 'Admin', email: 'admin@homelab.ug', password: 'admin123' },
];

// ── MOCK DOCTORS ──
export const mockDoctors = [
  { id: 'd1', name: 'Dr. Joseph Mugisha', specialty: 'General Practitioner', experience: 8, rating: 4.8, reviews: 127, patientsServed: 342, location: 'Kabale Town', verified: true, available: true, bio: 'Experienced GP with 8 years in rural health delivery across South Western Uganda. Specializes in infectious disease and preventive care.', phone: '0782345678', email: 'mugisha@homelab.ug', languages: ['English', 'Rukiga', 'Swahili'], services: ['Home Consultation', 'Lab Sample Collection', 'Chronic Disease Management', 'Vaccination'], education: 'MBChB – Makerere University (2016)', subscriptionPlan: 'monthly' },
  { id: 'd2', name: 'Dr. Grace Tumusiime', specialty: 'Pediatrician', experience: 5, rating: 4.5, reviews: 89, patientsServed: 210, location: 'Kabale Municipality', verified: true, available: true, bio: 'Child health specialist focused on under-5 care, nutrition, and immunization programs in the Kigezi sub-region.', phone: '0764567890', email: 'tumusiime@homelab.ug', languages: ['English', 'Rukiga'], services: ['Child Wellness Checks', 'Immunization', 'Nutrition Counseling', 'Home Visits'], education: 'MBChB – Mbarara University (2019)', subscriptionPlan: 'weekly' },
  { id: 'd3', name: 'Dr. Patrick Byamukama', specialty: 'Internal Medicine', experience: 12, rating: 4.9, reviews: 203, patientsServed: 589, location: 'Kabale Town', verified: true, available: false, bio: 'Senior internist with expertise in diabetes, hypertension, and cardiovascular disease management.', phone: '0755678901', email: 'byamukama@homelab.ug', languages: ['English', 'Rukiga', 'Luganda'], services: ['Chronic Disease Management', 'Cardiac Screening', 'Diabetes Management', 'Home Consultation'], education: 'MBChB, MMed Internal Medicine – Makerere (2013)', subscriptionPlan: 'monthly' },
  { id: 'd4', name: 'Nurse Christine Akello', specialty: 'Registered Nurse', experience: 6, rating: 4.7, reviews: 156, patientsServed: 478, location: 'Kabale South', verified: true, available: true, bio: 'Certified lab technician nurse. Expert in home sample collection, wound care, and maternal health.', phone: '0776789012', email: 'akello@homelab.ug', languages: ['English', 'Rukiga'], services: ['Home Sample Collection', 'Blood Draw', 'Wound Care', 'Antenatal Care'], education: 'BNSc – Kabale University (2018)', subscriptionPlan: 'monthly' },
];

// ── MOCK CLINICS ──
export const mockClinics = [
  { id: 'c1', name: 'Kigezi Medical Centre', rating: 4.6, reviews: 312, patientsServed: 1240, location: 'Kabale Town, near Post Office', verified: true, available: true, description: 'Full diagnostic services including blood work, urinalysis, imaging and home sample collection. Serving Kabale for over 10 years.', phone: '0753456789', email: 'kigezi@homelab.ug', hours: 'Mon–Sat: 7:30am – 6:00pm | Sun: 9:00am – 2:00pm', testsOffered: ['Malaria RDT', 'HIV Test', 'Blood Sugar', 'Full Blood Count', 'Typhoid', 'Pregnancy Test', 'Liver Function', 'Renal Panel', 'COVID-19 PCR', 'Urinalysis', 'Stool Analysis'], homeCollection: true, subscriptionPlan: 'monthly', credits: 98 },
  { id: 'c2', name: 'Lake View Diagnostic Lab', rating: 4.4, reviews: 178, patientsServed: 890, location: 'Kabale Municipality, Rwengwe Road', verified: true, available: true, description: 'Modern diagnostic laboratory with digital results. Specializes in blood tests, cultures, and specialized panels.', phone: '0762345678', email: 'lakeview@homelab.ug', hours: 'Mon–Fri: 8:00am – 5:00pm | Sat: 8:00am – 1:00pm', testsOffered: ['Full Blood Count', 'Liver Function', 'Renal Panel', 'Thyroid Panel', 'HbA1c', 'HIV Test', 'Hepatitis B & C', 'Culture & Sensitivity'], homeCollection: true, subscriptionPlan: 'monthly', credits: 76 },
  { id: 'c3', name: 'Kabale Health Plus Clinic', rating: 4.2, reviews: 95, patientsServed: 430, location: 'Kabale South, Butobero Zone', verified: true, available: false, description: 'Community health clinic with general practice, maternal health, and basic diagnostic services.', phone: '0741234567', email: 'healthplus@homelab.ug', hours: 'Mon–Fri: 8:00am – 4:30pm', testsOffered: ['Malaria RDT', 'HIV Test', 'Blood Sugar', 'Pregnancy Test', 'Urinalysis', 'Typhoid'], homeCollection: false, subscriptionPlan: 'weekly', credits: 42 },
];

// ── MOCK REQUESTS (for doctor/clinic dashboards) ──
export const mockRequests = [
  { id: 'r1', patient: 'Amara Nakato', age: 28, test: 'Malaria RDT + Full Blood Count', location: 'Kabale Town, Makanga Zone', distance: '1.2 km', time: '10 mins ago', status: 'pending', phone: '0771234567', notes: 'Fever for 3 days, feeling weak.' },
  { id: 'r2', patient: 'John Rusigarira', age: 45, test: 'Blood Sugar (HbA1c)', location: 'Kabale Municipality, Hill View', distance: '2.8 km', time: '35 mins ago', status: 'pending', phone: '0752345678', notes: 'Diabetic, quarterly check.' },
  { id: 'r3', patient: 'Mary Birungi', age: 32, test: 'Pregnancy Test + Antenatal Panel', location: 'Kabale South, Rutooma', distance: '4.1 km', time: '1 hour ago', status: 'confirmed', phone: '0763456789', notes: 'First antenatal visit.' },
  { id: 'r4', patient: 'David Twinomugisha', age: 60, test: 'Liver Function + Renal Panel', location: 'Kabale Town, Mparo Road', distance: '0.8 km', time: '2 hours ago', status: 'completed', phone: '0774567890', notes: 'Follow-up for chronic condition.' },
];

// ── MOCK CHAT MESSAGES ──
export const mockMessages = {
  'd1': [
    { id: 1, sender: 'doctor', text: 'Hello! How can I help you today?', time: '9:00 AM' },
    { id: 2, sender: 'patient', text: 'Good morning Doctor. I have had a fever for 3 days now and feel very weak.', time: '9:02 AM' },
    { id: 3, sender: 'doctor', text: 'I am sorry to hear that. Have you experienced any chills, headache, or body aches along with the fever?', time: '9:03 AM' },
    { id: 4, sender: 'patient', text: 'Yes, all of those. Especially the chills at night.', time: '9:05 AM' },
    { id: 5, sender: 'doctor', text: 'Those are classic symptoms we need to investigate. I recommend a Malaria RDT and Full Blood Count. I can send a nurse to collect your sample at home today. Does that work for you?', time: '9:06 AM' },
  ],
  'c1': [
    { id: 1, sender: 'clinic', text: 'Welcome to Kigezi Medical Centre. How can we assist you?', time: '8:30 AM' },
    { id: 2, sender: 'patient', text: 'Hello. I would like to book a blood sugar test. Can someone come to my home?', time: '8:32 AM' },
    { id: 3, sender: 'clinic', text: 'Absolutely. We offer home sample collection. Please confirm your location and preferred time and we will assign a nurse right away.', time: '8:33 AM' },
  ],
};

// ── MOCK PENDING VERIFICATIONS ──
export const mockPendingVerifications = [
  { id: 'p1', type: 'doctor', name: 'Dr. Sarah Kemigisha', specialty: 'Dermatologist', email: 'kemigisha@email.com', phone: '0781234567', umdpc: 'UMDPC-2024-1122', submittedAt: '2025-01-28', documents: ['National ID', 'UMDPC Certificate', 'Degree Certificate'] },
  { id: 'p2', type: 'clinic', name: 'Bunyonyi Health Clinic', email: 'bunyonyi@email.com', phone: '0752222333', mohLicense: 'MOH-KBL-00445', submittedAt: '2025-01-29', documents: ['MOH License', 'Facility Certificate', 'Director ID'] },
  { id: 'p3', type: 'doctor', name: 'Dr. Emmanuel Nsubuga', specialty: 'Surgeon', email: 'nsubuga@email.com', phone: '0764444555', umdpc: 'UMDPC-2024-3344', submittedAt: '2025-01-30', documents: ['National ID', 'UMDPC Certificate', 'Specialist Certificate'] },
];

// ── AVAILABLE TESTS ──
export const availableTests = [
  { id: 't1', name: 'Malaria RDT', price: 15000, duration: '30 mins', category: 'Infectious Disease' },
  { id: 't2', name: 'HIV Test', price: 20000, duration: '45 mins', category: 'Infectious Disease' },
  { id: 't3', name: 'Blood Sugar (Fasting)', price: 12000, duration: '20 mins', category: 'Metabolic' },
  { id: 't4', name: 'Full Blood Count (FBC)', price: 35000, duration: '2 hours', category: 'Haematology' },
  { id: 't5', name: 'Typhoid Test (Widal)', price: 18000, duration: '1 hour', category: 'Infectious Disease' },
  { id: 't6', name: 'Pregnancy Test', price: 10000, duration: '15 mins', category: 'Reproductive Health' },
  { id: 't7', name: 'Liver Function Tests', price: 55000, duration: '3 hours', category: 'Metabolic' },
  { id: 't8', name: 'Renal Panel', price: 50000, duration: '3 hours', category: 'Metabolic' },
  { id: 't9', name: 'COVID-19 PCR', price: 80000, duration: '24 hours', category: 'Infectious Disease' },
  { id: 't10', name: 'Urinalysis', price: 15000, duration: '1 hour', category: 'Urological' },
  { id: 't11', name: 'HbA1c (Diabetes)', price: 45000, duration: '2 hours', category: 'Metabolic' },
  { id: 't12', name: 'Thyroid Panel', price: 65000, duration: '4 hours', category: 'Endocrine' },
];