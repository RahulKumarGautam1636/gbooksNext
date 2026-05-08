'use client';

export const clinics = [
  {
    id: 1,
    name: "XYZ Main Hospital & OPD",
    area: "Salt Lake City",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700091",
    address: "Sector 5, Salt Lake City, Kolkata, West Bengal 700091",
    phone: "+91 800 123 4567",
    timing: "Open 24/7",
    rating: 4.9,
    reviews: 1240,
    specialties: ["Cardiology", "Neurology", "Orthopedics", "Emergency"],
    isMain: true,
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "XYZ Care Clinic - New Town",
    area: "Action Area 1",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700156",
    address: "Action Area 1, New Town, Kolkata, West Bengal 700156",
    phone: "+91 800 111 2222",
    timing: "08:00 AM - 09:00 PM",
    rating: 4.7,
    reviews: 450,
    specialties: ["General Medicine", "Pediatrics", "Dentistry"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "XYZ Diagnostics & Wellness",
    area: "Park Street",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700016",
    address: "Park Street, Central Kolkata, West Bengal 700016",
    phone: "+91 800 333 4444",
    timing: "07:00 AM - 08:00 PM",
    rating: 4.8,
    reviews: 890,
    specialties: ["Pathology", "Radiology", "Health Checkups"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "XYZ Women & Child Center",
    area: "Ballygunge",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700019",
    address: "Ballygunge Circular Road, Kolkata, West Bengal 700019",
    phone: "+91 800 555 6666",
    timing: "09:00 AM - 08:00 PM",
    rating: 4.9,
    reviews: 620,
    specialties: ["Gynecology", "Pediatrics", "Vaccination"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Sunrise Family Clinic",
    area: "Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560038",
    address: "100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    phone: "+91 80 4001 1100",
    timing: "08:00 AM - 09:00 PM",
    rating: 4.6,
    reviews: 312,
    specialties: ["General Medicine", "Pediatrics", "Dermatology"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Northside Wellness Center",
    area: "Hebbal",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560024",
    address: "Outer Ring Road, Hebbal, Bengaluru, Karnataka 560024",
    phone: "+91 80 4001 2200",
    timing: "09:00 AM - 09:00 PM",
    rating: 4.7,
    reviews: 285,
    specialties: ["Internal Medicine", "Cardiology", "Diabetology"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "GreenLeaf Polyclinic",
    area: "Saraswathipuram",
    city: "Mysuru",
    state: "Karnataka",
    pincode: "570009",
    address: "Saraswathipuram, Mysuru, Karnataka 570009",
    phone: "+91 821 250 1100",
    timing: "08:00 AM - 08:00 PM",
    rating: 4.5,
    reviews: 178,
    specialties: ["General Medicine", "ENT", "Orthopedics"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Harbor Lane Medical",
    area: "Hampankatta",
    city: "Mangaluru",
    state: "Karnataka",
    pincode: "575001",
    address: "Hampankatta, Mangaluru, Karnataka 575001",
    phone: "+91 824 244 5500",
    timing: "08:00 AM - 09:00 PM",
    rating: 4.6,
    reviews: 142,
    specialties: ["General Medicine", "Pediatrics"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "Apex Cardiology Clinic",
    area: "Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400050",
    address: "Linking Road, Bandra West, Mumbai, Maharashtra 400050",
    phone: "+91 22 6677 1100",
    timing: "09:00 AM - 08:00 PM",
    rating: 4.9,
    reviews: 540,
    specialties: ["Cardiology", "Cardiac Surgery"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 10,
    name: "Skinscape Dermatology",
    area: "Koregaon Park",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411001",
    address: "North Main Road, Koregaon Park, Pune, Maharashtra 411001",
    phone: "+91 20 6677 2200",
    timing: "10:00 AM - 08:00 PM",
    rating: 4.8,
    reviews: 310,
    specialties: ["Dermatology", "Cosmetology"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 11,
    name: "Dr. Reddy's Family Practice",
    area: "Banjara Hills",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500034",
    address: "Road No. 12, Banjara Hills, Hyderabad, Telangana 500034",
    phone: "+91 40 2354 1100",
    timing: "09:00 AM - 09:00 PM",
    rating: 4.7,
    reviews: 220,
    specialties: ["General Medicine", "Family Medicine"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 12,
    name: "Lakeview Pediatrics",
    area: "Hitech City",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500081",
    address: "Madhapur, Hitech City, Hyderabad, Telangana 500081",
    phone: "+91 40 2354 2200",
    timing: "09:00 AM - 08:00 PM",
    rating: 4.8,
    reviews: 195,
    specialties: ["Pediatrics", "Vaccination"],
    isMain: false,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop",
  },
];

export function getClinicById(id) {
  const numeric = Number(id);
  return clinics.find((c) => c.id === numeric);
}

export function getClinicsByIds(ids = []) {
  const idSet = new Set(ids.map(Number));
  return clinics.filter((c) => idSet.has(c.id));
}


const agentsRaw = [
  {
    id: 'medibridge',
    type: 'company',
    name: 'MediBridge Partners',
    tagline: 'Connecting clinics to modern patient access',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=medibridge&backgroundColor=2563eb',
    location: 'Bengaluru, India',
    founded: 2019,
    website: 'https://medibridge.example.com',
    email: 'hello@medibridge.example.com',
    phone: '+91 80 4567 8900',
    about:
      'MediBridge Partners is a healthcare onboarding agency that helps independent clinics, polyclinics, and small hospital chains digitize their patient intake. We handle everything from listing setup to staff training so providers can focus on care.',
    work: [
      'Clinic onboarding and verification',
      'Doctor profile management and SEO',
      'Lab and diagnostic partner integrations',
      'Ongoing support and quarterly performance reviews',
    ],
    yearsActive: 6,
    activeDoctors: 38,
    // Each clinic relationship references a clinic by ID + the date joined.
    clinics: [
      { clinicId: 5, joinedOn: '2023-04-12' },
      { clinicId: 7, joinedOn: '2023-09-02' },
      { clinicId: 6, joinedOn: '2024-02-20' },
      { clinicId: 8, joinedOn: '2024-08-05' },
    ],
    employees: [
      {
        id: 'e-001',
        name: 'Ananya Rao',
        role: 'Senior Onboarding Specialist',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ananya',
        email: 'ananya@medibridge.example.com',
        phone: '+91 98450 11122',
        bio: 'Ananya leads clinic onboarding for South India. She has personally onboarded over 20 clinics across Karnataka.',
        clinics: [
          { clinicId: 5, joinedOn: '2023-04-12' },
          { clinicId: 6, joinedOn: '2024-02-20' },
        ],
      },
      {
        id: 'e-002',
        name: 'Rahul Mehta',
        role: 'Provider Success Manager',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahul',
        email: 'rahul@medibridge.example.com',
        phone: '+91 98450 22233',
        bio: 'Rahul works with onboarded clinics on growth strategy and patient experience improvements.',
        clinics: [{ clinicId: 7, joinedOn: '2023-09-02' }],
      },
      {
        id: 'e-003',
        name: 'Priya Sharma',
        role: 'Onboarding Specialist',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
        email: 'priya@medibridge.example.com',
        phone: '+91 98450 33344',
        bio: 'Priya focuses on coastal Karnataka and handles documentation, verification, and staff training.',
        clinics: [{ clinicId: 8, joinedOn: '2024-08-05' }],
      },
    ],
  },
  {
    id: 'wellnex',
    type: 'company',
    name: 'WellNex Health Network',
    tagline: 'A boutique provider network for premium clinics',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=wellnex&backgroundColor=059669',
    location: 'Mumbai, India',
    founded: 2021,
    website: 'https://wellnex.example.com',
    email: 'partners@wellnex.example.com',
    phone: '+91 22 6677 8899',
    about:
      'WellNex curates a tightly-vetted network of specialty clinics and diagnostic labs. We handle verification, listing optimization, and patient acquisition strategy.',
    work: [
      'Specialty clinic curation',
      'Lab and imaging center listings',
      'Premium provider branding',
    ],
    yearsActive: 4,
    activeDoctors: 14,
    clinics: [
      { clinicId: 9, joinedOn: '2023-11-18' },
      { clinicId: 10, joinedOn: '2024-05-09' },
    ],
    employees: [
      {
        id: 'e-101',
        name: 'Karan Desai',
        role: 'Founder & Lead Onboarder',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=karan',
        email: 'karan@wellnex.example.com',
        phone: '+91 98200 55566',
        bio: 'Karan founded WellNex after a decade in hospital administration. He personally vets every partner clinic.',
        clinics: [
          { clinicId: 9, joinedOn: '2023-11-18' },
          { clinicId: 10, joinedOn: '2024-05-09' },
        ],
      },
      {
        id: 'e-102',
        name: 'Neha Iyer',
        role: 'Operations Lead',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=neha',
        email: 'neha@wellnex.example.com',
        phone: '+91 98200 66677',
        bio: 'Neha runs day-to-day operations and quarterly performance reviews with partner clinics.',
        clinics: [],
      },
    ],
  },
  {
    id: 'sandeep-kulkarni',
    type: 'individual',
    name: 'Sandeep Kulkarni',
    tagline: 'Independent healthcare onboarding consultant',
    logo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sandeep',
    location: 'Hyderabad, India',
    founded: 2020,
    website: '',
    email: 'sandeep.k@example.com',
    phone: '+91 97000 12345',
    about:
      'Sandeep is an independent agent with 12+ years in clinic operations. He works one-on-one with single-doctor practices to bring them onto digital platforms.',
    work: [
      'Solo and small-practice onboarding',
      'Listing setup and verification',
      'Bookings workflow training',
    ],
    yearsActive: 5,
    activeDoctors: 5,
    clinics: [
      { clinicId: 11, joinedOn: '2024-01-22' },
      { clinicId: 12, joinedOn: '2024-06-14' },
    ],
    employees: [],
  },
];

// Hydrate clinic relationships into full clinic objects.
function hydrateClinicRefs(refs = []) {
  return refs
    .map((ref) => {
      const clinic = getClinicById(ref.clinicId);
      if (!clinic) return null;
      return { ...clinic, joinedOn: ref.joinedOn };
    })
    .filter(Boolean);
}

export const agents = agentsRaw.map((agent) => {
  const hydratedClinics = hydrateClinicRefs(agent.clinics);
  const hydratedEmployees = (agent.employees || []).map((emp) => ({
    ...emp,
    clinics: hydrateClinicRefs(emp.clinics),
  }));

  return {
    ...agent,
    clinics: hydratedClinics,
    employees: hydratedEmployees,
    stats: {
      clinicsOnboarded: hydratedClinics.length,
      activeDoctors: agent.activeDoctors,
      yearsActive: agent.yearsActive,
    },
  };
});

export function getAgentById(id) {
  return agents.find((a) => a.id === id);
}

export function getEmployee(agentId, empId) {
  const agent = getAgentById(agentId);
  if (!agent) return { agent: null, employee: null };
  const employee = agent.employees?.find((e) => e.id === empId) || null;
  return { agent, employee };
}

