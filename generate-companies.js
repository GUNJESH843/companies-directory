// Script to generate 500 companies
import fs from 'fs';

const industries = [
  'Software', 'Data Science', 'Artificial Intelligence', 'Machine Learning',
  'FinTech', 'Blockchain', 'Insurance', 'Banking',
  'Healthcare', 'Pharmaceuticals', 'Biotech', 'Medical Devices',
  'EdTech', 'E-learning', 'Online Education',
  'Media', 'Entertainment', 'Gaming', 'Streaming',
  'E-commerce', 'Retail Tech', 'Fashion', 'Food Delivery',
  'Renewable Energy', 'Solar Energy', 'Environmental', 'CleanTech',
  'Manufacturing', 'Automotive', 'Robotics', 'Industrial Automation',
  'Real Estate', 'Construction', 'PropTech',
  'Agriculture', 'AgriTech', 'Textiles', 'Food Processing',
  'Aerospace', 'Drones', 'Aviation',
  'Cybersecurity', 'Cloud Computing', 'SaaS', 'DevOps',
  'Design', 'Advertising', 'Marketing Tech', 'Digital Marketing',
  'Consulting', 'HR Tech', 'Recruitment',
  'Logistics', 'Supply Chain', 'Transportation', 'Warehousing',
  'Travel & Tourism', 'Hospitality', 'Event Management',
  'Telecommunications', 'IoT', 'Electronics', '5G Technology',
  'Legal Tech', 'Compliance', 'RegTech',
  'Fitness & Wellness', 'Sports Tech', 'HealthTech',
  'Voice Technology', 'AR/VR', 'Metaverse', 'Web3',
  'Nanotechnology', 'Quantum Computing', 'Semiconductors',
  'Animation', 'Film Production', 'Music Technology',
  'Veterinary', 'Pet Tech', 'Animal Care',
  'Water Technology', 'Waste Management', 'Recycling',
  'Smart Home', 'Security Systems', 'Surveillance'
];

const cities = [
  'Bengaluru, India', 'Mumbai, India', 'Delhi, India', 'Hyderabad, India',
  'Pune, India', 'Chennai, India', 'Kolkata, India', 'Gurugram, India',
  'Noida, India', 'Ahmedabad, India', 'Jaipur, India', 'Chandigarh, India',
  'Kochi, India', 'Thiruvananthapuram, India', 'Indore, India', 'Surat, India',
  'Visakhapatnam, India', 'Coimbatore, India', 'Lucknow, India', 'Nagpur, India',
  'Goa, India', 'Vadodara, India', 'Mysuru, India', 'Bhopal, India',
  'Mangaluru, India', 'Bhubaneswar, India', 'Guwahati, India', 'Dehradun, India'
];

const prefixes = [
  'Tech', 'Smart', 'Next', 'Future', 'Quantum', 'Digital', 'Cyber', 'Cloud',
  'Global', 'Prime', 'Elite', 'Pro', 'Mega', 'Ultra', 'Super', 'Hyper',
  'Nova', 'Apex', 'Peak', 'Summit', 'Vertex', 'Zenith', 'Alpha', 'Beta',
  'Gamma', 'Delta', 'Omega', 'Infinite', 'Vision', 'Innovate', 'Create',
  'Build', 'Make', 'Craft', 'Design', 'Code', 'Data', 'Info', 'Net',
  'Web', 'App', 'Soft', 'Hard', 'Quick', 'Fast', 'Swift', 'Rapid',
  'Instant', 'Direct', 'Pure', 'True', 'Real', 'Core', 'Base', 'Root'
];

const suffixes = [
  'Solutions', 'Systems', 'Technologies', 'Labs', 'Works', 'Studio', 'Hub',
  'Corp', 'Group', 'Ventures', 'Innovations', 'Dynamics', 'Analytics',
  'Services', 'Enterprises', 'Industries', 'Associates', 'Partners',
  'Consulting', 'Digital', 'Online', 'Platform', 'Network', 'Connect',
  'Link', 'Bridge', 'Path', 'Way', 'Gate', 'Portal', 'Sphere', 'Zone',
  'Space', 'Place', 'Point', 'Center', 'Core', 'Base', 'Foundation'
];

const adjectives = [
  'Smart', 'Bright', 'Bold', 'Swift', 'Quick', 'Rapid', 'Fast', 'Agile',
  'Prime', 'Elite', 'Expert', 'Pro', 'Plus', 'Max', 'Ultra', 'Super',
  'Mega', 'Hyper', 'Great', 'Grand', 'Royal', 'Noble', 'Pure', 'True',
  'Real', 'Perfect', 'Ideal', 'Best', 'Top', 'Peak', 'Supreme', 'Ultimate'
];

function generateCompanyName() {
  const patterns = [
    () => `${prefixes[Math.floor(Math.random() * prefixes.length)]}${suffixes[Math.floor(Math.random() * suffixes.length)]}`,
    () => `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`,
    () => `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${industries[Math.floor(Math.random() * industries.length)].split(' ')[0]}`,
    () => `${industries[Math.floor(Math.random() * industries.length)].split(' ')[0]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`
  ];
  
  return patterns[Math.floor(Math.random() * patterns.length)]();
}

function generateEmployees() {
  const ranges = [
    () => Math.floor(Math.random() * 70) + 20,        // 20-90
    () => Math.floor(Math.random() * 200) + 100,      // 100-300
    () => Math.floor(Math.random() * 400) + 300,      // 300-700
    () => Math.floor(Math.random() * 500) + 700,      // 700-1200
    () => Math.floor(Math.random() * 1000) + 1200     // 1200-2200
  ];
  
  return ranges[Math.floor(Math.random() * ranges.length)]();
}

function generateYear() {
  return Math.floor(Math.random() * 20) + 2005; // 2005-2024
}

const companies = [];
const usedNames = new Set();

for (let i = 1; i <= 500; i++) {
  let name;
  do {
    name = generateCompanyName();
  } while (usedNames.has(name));
  
  usedNames.add(name);
  
  companies.push({
    id: i,
    name: name,
    industry: industries[Math.floor(Math.random() * industries.length)],
    location: cities[Math.floor(Math.random() * cities.length)],
    employees: generateEmployees(),
    founded: generateYear()
  });
}

fs.writeFileSync(
  './public/companies.json',
  JSON.stringify(companies, null, 2)
);

console.log('Generated 500 companies successfully!');
