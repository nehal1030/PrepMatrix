export const companies = [
  // ===== FAANG =====
  { id: 'amazon', name: 'Amazon', type: 'E-COMMERCE • CLOUD COMPUTING', category: 'FAANG', progress: 45, color: '#FF9900', initial: 'A' },
  { id: 'google', name: 'Google', type: 'SEARCH • AI • CLOUD', category: 'FAANG', progress: 70, color: '#4285F4', initial: 'G' },
  { id: 'meta', name: 'Meta', type: 'SOCIAL MEDIA • METAVERSE', category: 'FAANG', progress: 12, color: '#0668E1', initial: 'M' },
  { id: 'microsoft', name: 'Microsoft', type: 'SOFTWARE • HARDWARE • CLOUD', category: 'FAANG', progress: 85, color: '#00A4EF', initial: 'M' },
  { id: 'netflix', name: 'Netflix', type: 'STREAMING • ENTERTAINMENT', category: 'FAANG', progress: 5, color: '#E50914', initial: 'N' },
  { id: 'apple', name: 'Apple', type: 'HARDWARE • OS • RETAIL', category: 'FAANG', progress: 20, color: '#A2AAAD', initial: 'A' },

  // ===== Product Based =====
  { id: 'airbnb', name: 'Airbnb', type: 'HOSPITALITY • MARKETPLACE', category: 'Product Based', progress: 0, color: '#FF5A5F', initial: 'A' },
  { id: 'stripe', name: 'Stripe', type: 'FINTECH • PAYMENTS', category: 'Product Based', progress: 33, color: '#635BFF', initial: 'S' },
  { id: 'flipkart', name: 'Flipkart', type: 'E-COMMERCE', category: 'Product Based', progress: 0, color: '#2874F0', initial: 'F' },
  { id: 'adobe', name: 'Adobe', type: 'SOFTWARE', category: 'Product Based', progress: 0, color: '#FF0000', initial: 'A' },

  // ===== Service Based =====
  { id: 'tcs', name: 'TCS', type: 'IT SERVICES', category: 'Service Based', progress: 0, color: '#0070C0', initial: 'T' },
  { id: 'infosys', name: 'Infosys', type: 'IT SERVICES', category: 'Service Based', progress: 0, color: '#007CC3', initial: 'I' },
  { id: 'wipro', name: 'Wipro', type: 'IT SERVICES', category: 'Service Based', progress: 0, color: '#6F2DA8', initial: 'W' },

  // ===== Startups =====
  { id: 'zomato', name: 'Zomato', type: 'FOOD DELIVERY', category: 'Startups', progress: 0, color: '#E23744', initial: 'Z' },
  { id: 'razorpay', name: 'Razorpay', type: 'FINTECH', category: 'Startups', progress: 0, color: '#2B6CB0', initial: 'R' },

  // ===== Mass Recruiters =====
  { id: 'deloitte', name: 'Deloitte', type: 'CONSULTING', category: 'Mass Recruiters', progress: 0, color: '#86BC25', initial: 'D' },
  { id: 'capgemini', name: 'Capgemini', type: 'IT SERVICES', category: 'Mass Recruiters', progress: 0, color: '#009CDE', initial: 'C' },
];

export const filterTabs = [
  'All Companies',
  'FAANG',
  'Product Based',
  'Service Based',
  'Startups',
  'Mass Recruiters'
];