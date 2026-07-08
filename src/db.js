import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

// Initialize local database JSON store
function initDB() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  
  if (!fs.existsSync(LEADS_FILE)) {
    const mockLeads = [
      {
        lead_id: "L1001",
        full_name: "Rajesh Kumar",
        company_name: "Adani Logistics Ltd",
        mobile: "+91 9876543210",
        email: "rajesh.k@adani.com",
        location: { city: "Mundra", state: "Gujarat" },
        product_interest: "Glass Fused Steel (GFS) Tanks",
        brochure_id: "royal-water-project-brochure.pdf",
        source_url: "/products/glass-fused-steel-tanks",
        industry: "ETP & STP Wastewater",
        status: "Converted",
        notes: "Highly interested in Wastewater clarifiers. Sizing confirmed for 1200 KL system.",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        lead_id: "L1002",
        full_name: "Amit Shah",
        company_name: "Reliance Refinery",
        mobile: "+91 9911882233",
        email: "amit.shah@ril.com",
        location: { city: "Jamnagar", state: "Gujarat" },
        product_interest: "Fusion Bonded Epoxy (FBE) Tanks",
        brochure_id: "royal-water-project-brochure.pdf",
        source_url: "/products/fusion-bonded-epoxy-tanks",
        industry: "Chemical & Processing",
        status: "Contacted",
        notes: "Requested quotation for double-wall FBE tanks. Sent structural calculations.",
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        lead_id: "L1003",
        full_name: "Sanjay Dutta",
        company_name: "Delhi Water Board",
        mobile: "+91 8800551122",
        email: "sanjay.dutta@delhi.gov.in",
        location: { city: "Dwarka", state: "Delhi" },
        product_interest: "Zincalume Corrugated Tanks",
        brochure_id: "royal-water-project-brochure.pdf",
        source_url: "/resources",
        industry: "Municipal & Government",
        status: "New",
        notes: "Downloaded Zincalume brochure from downloads list.",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        lead_id: "L1004",
        full_name: "Dr. Vikram Sarabhai",
        company_name: "Gujarat Seed Farms",
        mobile: "+91 7766554433",
        email: "vikram@seedfarms.in",
        location: { city: "Anand", state: "Gujarat" },
        product_interest: "Grain Silos & Systems",
        brochure_id: "royal-water-project-brochure.pdf",
        source_url: "/products/grain-storage-tanks",
        industry: "Agricultural & Farms",
        status: "Qualified",
        notes: "Looking for 5000 MT agro silos complex aeration specification.",
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
      },
      {
        lead_id: "L1005",
        full_name: "Preeti Sharma",
        company_name: "DLF CyberCity Utilities",
        mobile: "+91 9999000011",
        email: "preeti@dlf.in",
        location: { city: "Gurugram", state: "Haryana" },
        product_interest: "FRP Storage Tanks",
        brochure_id: "royal-water-project-brochure.pdf",
        source_url: "/products/frp-tanks",
        industry: "Fire Water Protection",
        status: "New",
        notes: "Inquired about basement firefighting reserves.",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    fs.writeFileSync(LEADS_FILE, JSON.stringify(mockLeads, null, 2), 'utf8');
  }
}

// Read leads array
function readLeads() {
  initDB();
  try {
    const data = fs.readFileSync(LEADS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading leads file:', err);
    return [];
  }
}

// Write leads array
function writeLeads(leads) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing leads file:', err);
    return false;
  }
}

// Read products config array
function readProducts() {
  try {
    if (fs.existsSync(PRODUCTS_FILE)) {
      const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading products file:', err);
  }
  return [];
}

// Write products config array
function writeProducts(products) {
  try {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing products file:', err);
    return false;
  }
}

const DB = {
  // Leads Database operations
  saveLead(leadData) {
    const leads = readLeads();
    
    // Generate new LID
    const nextId = leads.length > 0 
      ? 'L' + (parseInt(leads[0].lead_id.substring(1)) + leads.length + 1)
      : 'L1001';

    const newLead = {
      lead_id: nextId,
      full_name: leadData.full_name,
      company_name: leadData.company_name,
      mobile: leadData.mobile,
      email: leadData.email,
      location: {
        city: leadData.city,
        state: leadData.state
      },
      product_interest: leadData.product_interest,
      brochure_id: leadData.brochure_id || 'royal-water-project-brochure.pdf',
      source_url: leadData.source_url || '/',
      industry: leadData.industry || 'Other',
      status: 'New',
      notes: leadData.notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    leads.unshift(newLead); // insert at start
    writeLeads(leads);
    return newLead;
  },

  getLeads(filters = {}, query = '') {
    let leads = readLeads();

    // Filter by status
    if (filters.status && filters.status !== 'All') {
      leads = leads.filter(l => l.status === filters.status);
    }

    // Filter by product interest
    if (filters.product && filters.product !== 'All') {
      leads = leads.filter(l => l.product_interest.toLowerCase().includes(filters.product.toLowerCase()));
    }

    // Filter by state
    if (filters.state && filters.state !== 'All') {
      leads = leads.filter(l => l.location.state === filters.state);
    }

    // Search query matching
    if (query) {
      const q = query.toLowerCase();
      leads = leads.filter(l => 
        l.full_name.toLowerCase().includes(q) ||
        l.company_name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.mobile.includes(q) ||
        (l.location && l.location.city && l.location.city.toLowerCase().includes(q)) ||
        (l.industry && l.industry.toLowerCase().includes(q))
      );
    }

    return leads;
  },

  updateLead(leadId, updates = {}) {
    const leads = readLeads();
    const idx = leads.findIndex(l => l.lead_id === leadId);
    
    if (idx === -1) return null;

    leads[idx] = {
      ...leads[idx],
      status: updates.status || leads[idx].status,
      notes: updates.notes !== undefined ? updates.notes : leads[idx].notes,
      updatedAt: new Date().toISOString()
    };

    writeLeads(leads);
    return leads[idx];
  },

  getAnalytics() {
    const leads = readLeads();
    
    // Status counts
    const statusCounts = { New: 0, Contacted: 0, Qualified: 0, Converted: 0 };
    // Product distribution
    const productCounts = {};
    // State distribution
    const geographicalCounts = {};

    leads.forEach(l => {
      // status
      if (statusCounts[l.status] !== undefined) {
        statusCounts[l.status]++;
      }
      
      // product
      if (l.product_interest) {
        productCounts[l.product_interest] = (productCounts[l.product_interest] || 0) + 1;
      }

      // state
      if (l.location && l.location.state) {
        geographicalCounts[l.location.state] = (geographicalCounts[l.location.state] || 0) + 1;
      }
    });

    // Conversion rate: (Converted + Qualified) / Total Leads
    const totalLeads = leads.length;
    const qualifiedOrConverted = statusCounts.Qualified + statusCounts.Converted;
    const conversionRate = totalLeads > 0 
      ? ((qualifiedOrConverted / totalLeads) * 100).toFixed(1) 
      : '0.0';

    return {
      totalLeads,
      totalClicks: totalLeads, // Mock clicks = lead requests for this file-database
      conversionRate,
      statusCounts,
      productCounts,
      geographicalCounts
    };
  },

  exportToCSV(filters = {}, query = '') {
    const leads = this.getLeads(filters, query);
    const headers = ['Lead ID', 'Full Name', 'Company Name', 'Mobile', 'Email', 'City', 'State', 'Industry', 'Product Interest', 'Brochure ID', 'Status', 'Notes', 'Created At'];
    
    const rows = leads.map(l => [
      l.lead_id,
      `"${l.full_name.replace(/"/g, '""')}"`,
      `"${l.company_name.replace(/"/g, '""')}"`,
      l.mobile,
      l.email,
      l.location.city,
      l.location.state,
      `"${(l.industry || 'Other').replace(/"/g, '""')}"`,
      `"${l.product_interest.replace(/"/g, '""')}"`,
      l.brochure_id,
      l.status,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
      l.createdAt
    ]);

    return [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');
  },

  // Products Database operations
  getProducts() {
    return readProducts();
  },

  updateProductBrochure(productId, brochureFilename) {
    const products = readProducts();
    const idx = products.findIndex(p => p.id === productId);
    
    if (idx === -1) return null;
    
    products[idx].brochure = brochureFilename || 'royal-water-project-brochure.pdf';
    writeProducts(products);
    return products[idx];
  }
};

export default DB;
