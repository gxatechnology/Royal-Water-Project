import express from 'express';
const router = express.Router();
import DB from './db.js';
import Mailer from './mailer.js';

// Middleware to check if user is admin
function isAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) {
    return next();
  }
  res.status(401).json({ success: false, error: 'Unauthorized administrative access.' });
}

// Check Authentication Status
router.get('/admin/check-auth', (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.json({ success: true, authenticated: true });
  }
  res.json({ success: true, authenticated: false });
});

// Admin Authentication Login
router.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASS || 'royalwater123';
  
  if (username === adminUser && password === adminPass) {
    req.session.isAdmin = true;
    res.json({ success: true, message: 'Logged in successfully.' });
  } else {
    res.status(400).json({ success: false, error: 'Invalid username or password' });
  }
});

// Admin Authentication Logout
router.get('/admin/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Failed to destroy session.' });
    }
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out successfully.' });
  });
});

// Post Lead Submission (brochure request)
router.post('/leads/brochure', async (req, res) => {
  try {
    const { full_name, company_name, mobile, email, city, state, product_interest, industry, message, source_url } = req.body;
    
    // Server-side validation
    if (!full_name || !company_name || !mobile || !email || !city || !state || !product_interest || !industry) {
      return res.status(400).json({ success: false, error: 'All required fields must be populated.' });
    }
    
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
    }
    
    // Mobile validation
    if (mobile.length < 8) {
      return res.status(400).json({ success: false, error: 'Please enter a valid mobile number.' });
    }
    
    // Check duplicates: check if this email already downloaded this product in the last 24h
    const existingLeads = DB.getLeads({ product: product_interest }, email);
    if (existingLeads.length > 0) {
      const lastDownload = new Date(existingLeads[0].createdAt).getTime();
      const oneDay = 24 * 60 * 60 * 1000;
      if (Date.now() - lastDownload < oneDay) {
        return res.status(400).json({ 
          success: false, 
          error: 'You have already requested a brochure for this product today. We will resend details to your email shortly.' 
        });
      }
    }

    // Resolve brochure path dynamically from products settings
    const products = DB.getProducts();
    const matched = products.find(p => 
      p.id.toLowerCase() === product_interest.toLowerCase() ||
      p.title.toLowerCase() === product_interest.toLowerCase()
    );
    const brochureFilename = matched ? matched.brochure : 'royal-water-project-brochure.pdf';

    const lead = DB.saveLead({
      full_name,
      company_name,
      mobile,
      email,
      city,
      state,
      product_interest,
      industry,
      brochure_id: brochureFilename,
      source_url,
      notes: message ? `User message: ${message}` : ''
    });
    
    // Send email notification to Admin in background
    Mailer.sendLeadNotification(lead).catch(err => console.error('Error sending lead mail notification:', err));
    
    res.status(201).json({ 
      success: true, 
      message: 'Lead registered successfully.', 
      lead_id: lead.lead_id,
      download_url: `/brochures/${lead.brochure_id}` 
    });
    
  } catch (err) {
    console.error('Error creating lead:', err);
    res.status(500).json({ success: false, error: 'Server error processing inquiry.' });
  }
});

// GET Public Products list (with brochure mappings)
router.get('/products', (req, res) => {
  const products = DB.getProducts();
  res.json({ success: true, products });
});

// GET Analytics Summary Metrics (for widgets)
router.get('/admin/analytics', isAdmin, (req, res) => {
  const analytics = DB.getAnalytics();
  res.json({ success: true, analytics });
});

// GET Leads list API (for admin table)
router.get('/admin/leads', isAdmin, (req, res) => {
  const { status, product, state, query } = req.query;
  const leads = DB.getLeads({ status, product, state }, query);
  res.json({ success: true, leads });
});

// PATCH Update Lead details (status and notes)
router.patch('/admin/leads/:id', isAdmin, (req, res) => {
  const leadId = req.params.id;
  const { status, notes } = req.body;
  
  const updatedLead = DB.updateLead(leadId, { status, notes });
  if (!updatedLead) {
    return res.status(404).json({ success: false, error: 'Lead not found.' });
  }
  
  res.json({ success: true, lead: updatedLead });
});

// PATCH Update Product Brochure mapping (admin settings)
router.patch('/admin/products/:id', isAdmin, (req, res) => {
  const productId = req.params.id;
  const { brochure } = req.body;
  
  if (!brochure) {
    return res.status(400).json({ success: false, error: 'Brochure filename is required.' });
  }
  
  const updatedProd = DB.updateProductBrochure(productId, brochure);
  if (!updatedProd) {
    return res.status(404).json({ success: false, error: 'Product profile not found.' });
  }
  
  res.json({ success: true, product: updatedProd });
});

// GET Export Leads to CSV
router.get('/admin/leads/export', isAdmin, (req, res) => {
  const { status, product, state, query } = req.query;
  const csvContent = DB.exportToCSV({ status, product, state }, query);
  
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename=RWP_BrochureLeads_${new Date().toISOString().split('T')[0]}.csv`);
  res.status(200).send(csvContent);
});

export default router;
