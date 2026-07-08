import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut, Filter, Download, UserPlus, Percent, Globe, Search, X, Check, Save, Settings, Users, FileText, Calendar } from 'lucide-react'

interface Lead {
  lead_id: string;
  full_name: string;
  company_name: string;
  mobile: string;
  email: string;
  location: { city: string; state: string };
  product_interest: string;
  industry: string;
  brochure_id: string;
  source_url: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Converted';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

interface ProductMapping {
  id: string;
  title: string;
  tag: string;
  brochure: string;
}

interface Analytics {
  totalLeads: number;
  totalClicks: number;
  conversionRate: string;
  statusCounts: Record<string, number>;
  productCounts: Record<string, number>;
  geographicalCounts: Record<string, number>;
}

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<'leads' | 'brochures'>('leads');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [products, setProducts] = useState<ProductMapping[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  
  // Filters State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [productFilter, setProductFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');

  // Selected Lead Drawer State
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [drawerStatus, setDrawerStatus] = useState<'New' | 'Contacted' | 'Qualified' | 'Converted'>('New');
  const [drawerNotes, setDrawerNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  // Edit Product Brochure state
  const [editingProduct, setEditingProduct] = useState<ProductMapping | null>(null);
  const [editBrochureVal, setEditBrochureVal] = useState('');
  const [savingBrochure, setSavingBrochure] = useState(false);

  const navigate = useNavigate();

  // 1. Verify Session & Fetch Data
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const res = await fetch('/api/admin/check-auth');
        const data = await res.json();
        if (res.ok && data.authenticated) {
          setAuthenticated(true);
          fetchDashboardData();
          fetchProductsList();
        } else {
          setAuthenticated(false);
          navigate('/admin/login');
        }
      } catch (err) {
        console.error('Session verify failed:', err);
        navigate('/admin/login');
      }
    };
    verifyAuth();
  }, [navigate]);

  // Refetch leads when filters change
  useEffect(() => {
    if (authenticated) {
      fetchLeads();
    }
  }, [search, statusFilter, productFilter, stateFilter, authenticated]);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch('/api/admin/analytics');
      const data = await res.json();
      if (res.ok && data.success) {
        setAnalytics(data.analytics);
      }
      fetchLeads();
    } catch (err) {
      console.error('Dashboard data fetch error:', err);
    }
  };

  const fetchLeads = async () => {
    try {
      const url = `/api/admin/leads?status=${statusFilter}&product=${productFilter}&state=${stateFilter}&query=${encodeURIComponent(search)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data.success) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error('Leads fetch error:', err);
    }
  };

  const fetchProductsList = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (res.ok && data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error('Products fetch error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/admin/logout');
      if (res.ok) {
        navigate('/admin/login');
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleExport = () => {
    const url = `/api/admin/leads/export?status=${statusFilter}&product=${productFilter}&state=${stateFilter}&query=${encodeURIComponent(search)}`;
    window.location.href = url;
  };

  const openDrawer = (lead: Lead) => {
    setSelectedLead(lead);
    setDrawerStatus(lead.status);
    setDrawerNotes(lead.notes || '');
  };

  const closeDrawer = () => {
    setSelectedLead(null);
  };

  const saveLeadChanges = async () => {
    if (!selectedLead) return;
    setSavingNotes(true);

    try {
      const res = await fetch(`/api/admin/leads/${selectedLead.lead_id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: drawerStatus,
          notes: drawerNotes
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        alert('Lead updated successfully.');
        closeDrawer();
        fetchDashboardData(); // refresh table & widgets
      } else {
        alert(data.error || 'Failed to update lead.');
      }
    } catch (err) {
      console.error('Update lead details error:', err);
      alert('An error occurred.');
    } finally {
      setSavingNotes(false);
    }
  };

  const saveBrochureMapping = async () => {
    if (!editingProduct) return;
    setSavingBrochure(true);
    try {
      const res = await fetch(`/api/admin/products/${editingProduct.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          brochure: editBrochureVal.trim()
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        alert(`Brochure assignment for ${editingProduct.title} updated.`);
        setEditingProduct(null);
        fetchProductsList();
      } else {
        alert(data.error || 'Failed to update mapping.');
      }
    } catch (err) {
      console.error('Error saving product brochure mapping:', err);
      alert('An error occurred.');
    } finally {
      setSavingBrochure(false);
    }
  };

  const getBadgeClass = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Contacted': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Qualified': return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Converted': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center text-text-muted">
        Loading session configurations...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      
      {/* Side Menu */}
      <aside className="w-full lg:w-60 bg-[#091D37] text-white/80 p-6 flex flex-col justify-between shrink-0 shadow-lg border-r border-white/5">
        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center font-bold text-white shadow-lg text-base">
              R
            </div>
            <span className="font-display font-extrabold text-lg text-white">RWP Dashboard</span>
          </div>

          <nav className="flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('leads')}
              className={`flex items-center gap-3 p-3 rounded-lg text-sm font-semibold w-full text-left transition-colors ${
                activeTab === 'leads' ? 'bg-white/10 text-white' : 'hover:bg-white/5'
              }`}
            >
              <Users size={16} /> Brochure Leads
            </button>
            
            <button 
              onClick={() => setActiveTab('brochures')}
              className={`flex items-center gap-3 p-3 rounded-lg text-sm font-semibold w-full text-left transition-colors ${
                activeTab === 'brochures' ? 'bg-white/10 text-white' : 'hover:bg-white/5'
              }`}
            >
              <Settings size={16} /> Brochure Mapping
            </button>

            <Link to="/" className="flex items-center gap-3 hover:bg-white/5 p-3 rounded-lg text-sm font-semibold w-full text-left">
              <Globe size={16} /> Main Website
            </Link>
          </nav>
        </div>

        <div className="border-t border-white/10 pt-6 mt-8">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 hover:text-red-300 font-bold text-sm tracking-wide transition-colors"
          >
            <LogOut size={16} /> Log Out Staff
          </button>
        </div>
      </aside>

      {/* Main Contents */}
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-6">
            <div>
              <h2 className="text-3xl font-extrabold font-display text-primary-dark">
                {activeTab === 'leads' ? 'Brochure Leads Module' : 'Brochure Mapping Settings'}
              </h2>
              <p className="text-xs text-text-muted mt-1">
                {activeTab === 'leads' 
                  ? 'Review downloaded brochures, target industries, and manage prospective customers.'
                  : 'Manage product brochure configurations. Assign brochures to specific products.'}
              </p>
            </div>
            {activeTab === 'leads' && (
              <button 
                onClick={handleExport}
                className="bg-primary hover:bg-primary-dark text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg flex items-center gap-1.5 shadow-lg btn-hover-effect"
              >
                <Download size={14} /> Export CSV Report
              </button>
            )}
          </div>

          {activeTab === 'leads' ? (
            <>
              {/* Widgets Grid */}
              {analytics && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-border shadow-premium flex items-center justify-between">
                    <div>
                      <h6 className="text-[10px] uppercase font-bold tracking-widest text-text-muted mb-1">Total Submissions</h6>
                      <div className="text-3xl font-extrabold text-primary-dark font-display">{analytics.totalLeads}</div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-primary flex items-center justify-center">
                      <UserPlus size={20} />
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-border shadow-premium flex items-center justify-between">
                    <div>
                      <h6 className="text-[10px] uppercase font-bold tracking-widest text-text-muted mb-1">Brochure Clicks</h6>
                      <div className="text-3xl font-extrabold text-primary-dark font-display">{analytics.totalClicks}</div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                      <Download size={20} />
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-border shadow-premium flex items-center justify-between">
                    <div>
                      <h6 className="text-[10px] uppercase font-bold tracking-widest text-text-muted mb-1">Conversion Ratio</h6>
                      <div className="text-3xl font-extrabold text-primary-dark font-display">{analytics.conversionRate}%</div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                      <Percent size={20} />
                    </div>
                  </div>
                </div>
              )}

              {/* Product Distribution Chart Block */}
              {analytics && (
                <div className="bg-white p-6 rounded-2xl border border-border shadow-premium">
                  <h5 className="font-bold text-sm text-primary-dark tracking-wider mb-6 border-b border-border pb-2 uppercase">
                    Downloads by Product category
                  </h5>
                  <div className="flex flex-col gap-4">
                    {Object.entries(analytics.productCounts).map(([prod, count]) => {
                      const maxVal = Math.max(...Object.values(analytics.productCounts), 1);
                      const percentage = ((count / maxVal) * 100).toFixed(0);
                      return (
                        <div key={prod} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-primary-dark">{prod}</span>
                            <span className="font-bold">{count} ({((count / analytics.totalLeads) * 100).toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                            <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Filters card */}
              <div className="bg-white p-6 rounded-2xl border border-border shadow-premium">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary-dark">Search Prospect</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Search name, company, email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border border-border rounded-lg py-2 pl-8 pr-3 text-xs focus:outline-none focus:border-primary"
                      />
                      <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-muted" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary-dark">Status Filter</label>
                    <select 
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full border border-border rounded-lg p-2 text-xs bg-white focus:outline-none focus:border-primary"
                    >
                      <option value="All">All Statuses</option>
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Converted">Converted</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary-dark">Product Filter</label>
                    <select 
                      value={productFilter}
                      onChange={(e) => setProductFilter(e.target.value)}
                      className="w-full border border-border rounded-lg p-2 text-xs bg-white focus:outline-none focus:border-primary"
                    >
                      <option value="All">All Products</option>
                      <option value="FRP Storage Tanks">FRP Tanks</option>
                      <option value="Zincalume Corrugated Storage Tanks">Zincalume Corrugated Tanks</option>
                      <option value="Glass Fused Steel Tanks">Glass Fused Steel (GFS)</option>
                      <option value="Fusion Bonded Epoxy Tanks">Fusion Bonded Epoxy (FBE)</option>
                      <option value="Grain Storage Tanks">Grain Storage Silos</option>
                      <option value="Custom Solutions">Custom Solutions</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary-dark">State Filter</label>
                    <select 
                      value={stateFilter}
                      onChange={(e) => setStateFilter(e.target.value)}
                      className="w-full border border-border rounded-lg p-2 text-xs bg-white focus:outline-none focus:border-primary"
                    >
                      <option value="All">All States</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Jharkhand">Jharkhand</option>
                      <option value="Goa">Goa</option>
                      <option value="Delhi">Delhi</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Table Container */}
              <div className="bg-white rounded-2xl shadow-premium border border-border overflow-hidden">
                <div className="overflow-x-auto w-full">
                  <table className="w-full border-collapse text-left text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-border text-[10px] uppercase font-bold tracking-wider text-text-muted">
                        <th className="p-4 w-20">ID</th>
                        <th className="p-4">Lead Details</th>
                        <th className="p-4">Industry Focus</th>
                        <th className="p-4">Contact info</th>
                        <th className="p-4">Location</th>
                        <th className="p-4">Interested In</th>
                        <th className="p-4 w-28">Status</th>
                        <th className="p-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {leads.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="text-center text-text-muted p-12">
                            No brochure requests found matching current filter query configurations.
                          </td>
                        </tr>
                      ) : (
                        leads.map(lead => (
                          <tr 
                            key={lead.lead_id}
                            onClick={() => openDrawer(lead)}
                            className="hover:bg-slate-50 cursor-pointer transition-colors"
                          >
                            <td className="p-4 font-bold text-primary">{lead.lead_id}</td>
                            <td className="p-4">
                              <div className="font-semibold text-primary-dark">{lead.full_name}</div>
                              <div className="text-[10px] text-text-muted">{lead.company_name}</div>
                            </td>
                            <td className="p-4 font-semibold text-primary-dark text-xs">{lead.industry || 'Other'}</td>
                            <td className="p-4">
                              <div>{lead.email}</div>
                              <div className="text-[10px] text-text-muted">{lead.mobile}</div>
                            </td>
                            <td className="p-4">{lead.location?.city}, {lead.location?.state}</td>
                            <td className="p-4 font-medium text-xs">{lead.product_interest}</td>
                            <td className="p-4">
                              <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getBadgeClass(lead.status)}`}>
                                {lead.status}
                              </span>
                            </td>
                            <td className="p-4 text-xs text-text-muted">
                              {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short'
                              })}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            /* Brochure Mappings Configuration Manager Tab */
            <div className="bg-white rounded-2xl shadow-premium border border-border overflow-hidden p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-border pb-4">
                <h4 className="text-lg font-bold text-primary-dark">Product brochure Mapping Settings</h4>
                <div className="text-xs text-text-muted">Configure brochure files downloaded by site visitors.</div>
              </div>

              <div className="overflow-x-auto w-full">
                <table className="w-full text-left text-xs md:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-border text-[10px] uppercase font-bold tracking-wider text-text-muted">
                      <th className="p-4">Product Name</th>
                      <th className="p-4">Type Tag</th>
                      <th className="p-4">Assigned Brochure Filename</th>
                      <th className="p-4 text-center">Settings</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-center text-text-muted p-8">
                          No products found. Run server.js mapping seeding first.
                        </td>
                      </tr>
                    ) : (
                      products.map(prod => (
                        <tr key={prod.id} className="hover:bg-slate-50/50">
                          <td className="p-4 font-bold text-primary-dark">{prod.title}</td>
                          <td className="p-4 text-xs text-text-muted">{prod.tag}</td>
                          <td className="p-4 font-mono text-xs text-primary">{prod.brochure}</td>
                          <td className="p-4 text-center">
                            <button 
                              onClick={() => {
                                setEditingProduct(prod);
                                setEditBrochureVal(prod.brochure);
                              }}
                              className="border border-primary/20 hover:border-primary/50 text-xs font-bold text-primary px-3 py-1 rounded transition-colors"
                            >
                              Assign Brochure
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="text-[10px] text-text-muted border-t border-border pt-4">
                💡 <strong>Dynamic Fallback:</strong> All products are defaulted to <code>royal-water-project-brochure.pdf</code>. To assign a dedicated manual, upload the PDF to <code>public/brochures/</code> and update its assigned filename above. No code compilation is required.
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Leads Drawer Side Panel */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeDrawer} />
          
          <div className="bg-white w-full max-w-md h-full shadow-2xl relative z-10 p-6 flex flex-col justify-between border-l border-border animate-fade-in-right overflow-y-auto">
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-border pb-4">
                <h3 className="text-xl font-bold font-display text-primary-dark">Lead details {selectedLead.lead_id}</h3>
                <button onClick={closeDrawer} className="text-text-muted hover:text-primary transition-colors"><X size={20} /></button>
              </div>

              <div className="space-y-4 text-sm divide-y divide-border/60">
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Full Name</span>
                  <span className="font-semibold text-primary-dark">{selectedLead.full_name}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Company Name</span>
                  <span className="font-semibold text-primary-dark">{selectedLead.company_name}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Target Industry</span>
                  <span className="font-semibold text-primary-dark text-xs">{selectedLead.industry || 'Other'}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Mobile Number</span>
                  <span>{selectedLead.mobile}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Email Address</span>
                  <span>{selectedLead.email}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Location</span>
                  <span>{selectedLead.location?.city}, {selectedLead.location?.state}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Product Interest</span>
                  <span>{selectedLead.product_interest}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Brochure Downloaded</span>
                  <span className="font-mono text-xs text-primary">{selectedLead.brochure_id}</span>
                </div>
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase block">Page Source</span>
                  <span className="text-xs font-mono">{selectedLead.source_url}</span>
                </div>
              </div>

              <hr className="border-border" />

              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-primary-dark">Lifecycle Status</label>
                  <select 
                    value={drawerStatus}
                    onChange={(e) => setDrawerStatus(e.target.value as any)}
                    className="border border-border rounded-lg p-2 text-sm bg-white focus:outline-none focus:border-primary w-full"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Converted">Converted</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-primary-dark">Internal Follow-Up Notes</label>
                  <textarea 
                    value={drawerNotes}
                    onChange={(e) => setDrawerNotes(e.target.value)}
                    placeholder="Write detailed call records, capacity specifications, or scheduling details here..."
                    className="border border-border rounded-lg p-2 text-sm focus:outline-none focus:border-primary min-h-[100px] resize-y w-full"
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={saveLeadChanges}
              disabled={savingNotes}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 uppercase text-xs tracking-wider shadow-lg btn-hover-effect mt-8"
            >
              <Save size={14} /> {savingNotes ? 'Saving updates...' : 'Save Lead Changes'}
            </button>
          </div>
        </div>
      )}

      {/* Edit Brochure Assignment Modal Overlay */}
      {editingProduct && (
        <div className="fixed inset-0 bg-[#091D37]/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-border animate-fade-in-up relative">
            <button 
              onClick={() => setEditingProduct(null)}
              className="absolute right-4 top-4 text-white hover:text-accent transition-colors z-10"
            >
              <X size={20} />
            </button>
            <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
              <h4 className="text-lg font-bold font-display">Assign Product Brochure</h4>
              <p className="text-xs text-white/80 mt-1">{editingProduct.title}</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-primary-dark">Brochure Filename *</label>
                <input 
                  type="text" 
                  value={editBrochureVal}
                  onChange={(e) => setEditBrochureVal(e.target.value)}
                  placeholder="E.g., zincalume-specs.pdf"
                  className="w-full border border-border rounded-lg p-2.5 text-sm focus:outline-none focus:border-primary font-mono text-xs"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-center font-bold text-xs uppercase tracking-wider py-2.5 rounded-lg border border-border"
                >
                  Cancel
                </button>
                <button 
                  onClick={saveBrochureMapping}
                  disabled={savingBrochure}
                  className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-lg shadow-md flex items-center justify-center gap-1"
                >
                  <Save size={12} /> {savingBrochure ? 'Saving...' : 'Save Mapping'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
