import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Navigate, 
  Link, 
  useNavigate 
} from 'react-router-dom';
import { seedLocalStorage } from './data';
import { 
  ClipboardCheck, 
  Shield, 
  User, 
  LogOut, 
  Warehouse as WhIcon, 
  Apple, 
  PlusCircle, 
  FileSpreadsheet, 
  Users, 
  Lock, 
  Unlock, 
  AlertTriangle, 
  Edit3, 
  Trash2, 
  Smartphone,
  ChevronRight,
  TrendingDown,
  CheckCircle,
  Package,
  Layers,
  Search,
  CheckSquare
} from 'lucide-react';

// 1. SEED LOCAL STORAGE
seedLocalStorage();

// 2. AUTHENTICATION CONTEXT API
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fa_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const matched = users.find(u => u.username === username);
    if (!matched) throw new Error('User not found.');
    if (password !== '123456') throw new Error('Invalid password.');

    setUser(matched);
    localStorage.setItem('fa_current_user', JSON.stringify(matched));
    return matched;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fa_current_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

// 3. TOAST NOTIFICATION COMPONENT
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      backgroundColor: type === 'error' ? 'var(--danger-light)' : 'var(--primary-light)',
      border: `1px solid ${type === 'error' ? 'var(--danger)' : 'var(--primary)'}`,
      color: type === 'error' ? '#fca5a5' : '#a7f3d0',
      padding: '1rem 1.5rem',
      borderRadius: '8px',
      boxShadow: 'var(--shadow-lg)',
      zIndex: 2000,
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    }}>
      {type === 'error' ? <AlertTriangle size={18} /> : <CheckCircle size={18} />}
      <span>{message}</span>
    </div>
  );
}

// 4. MAIN APP LAYOUT SWITCHES AND ROUTES
function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={() => setToast(null)} 
          />
        )}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage showToast={showToast} />} />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard showToast={showToast} />
              </ProtectedRoute>
            } 
          />

          {/* Protected Auditor Routes */}
          <Route 
            path="/auditor/*" 
            element={
              <ProtectedRoute allowedRole="auditor">
                <AuditorDashboard showToast={showToast} />
              </ProtectedRoute>
            } 
          />

          {/* Catch-all Redirect */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

// 5. PROTECTED ROUTE CONTROLLER
function ProtectedRoute({ children, allowedRole }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== allowedRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/auditor'} replace />;
  }
  return children;
}

// 6. LANDING PAGE COMPONENT
function LandingPage() {
  const { user } = useAuth();
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.08), transparent 50%), radial-gradient(circle at 10% 80%, rgba(59, 130, 246, 0.08), transparent 50%)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      {/* Top Navbar */}
      <header style={{ position: 'static', background: 'transparent', padding: '1.5rem 3rem' }}>
        <div className="brand">
          <div className="logo-badge">FA</div>
          <div className="logo-text" style={{ fontSize: '1.4rem' }}>FreshAudit</div>
        </div>
        <div>
          {user ? (
            <Link to={user.role === 'admin' ? '/admin' : '/auditor'} className="btn-primary" style={{ textDecoration: 'none', padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
              Dashboard
            </Link>
          ) : (
            <Link to="/login" className="btn-primary" style={{ textDecoration: 'none', padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
              Access Portal
            </Link>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 3rem 4rem 3rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'center' }}>
          
          {/* Left Column Text */}
          <div>
            <span style={{ 
              color: 'var(--primary)', 
              fontWeight: 600, 
              fontSize: '0.85rem', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em',
              backgroundColor: 'var(--primary-light)',
              padding: '0.3rem 0.8rem',
              borderRadius: '9999px',
              display: 'inline-block',
              marginBottom: '1rem'
            }}>
              Logistics & Cold Storage Integrity
            </span>
            <h1 style={{ fontSize: '3.6rem', fontWeight: '800', lineHeight: '1.15', marginBottom: '1.25rem', letterSpacing: '-0.04em' }}>
              Zero-Bias <span style={{ background: 'linear-gradient(to right, #ffffff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Cycle Counting</span> for Regional Hubs
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: '1.7', marginBottom: '2.5rem' }}>
              Automate verification tasks, coordinate blind counts to prevent auditor bias, snapshot inventory states, and generate real-time shrinkage logs dynamically.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              {user ? (
                <Link to={user.role === 'admin' ? '/admin' : '/auditor'} className="btn-primary" style={{ textDecoration: 'none', padding: '0.9rem 2.5rem' }}>
                  Return to Dashboard
                </Link>
              ) : (
                <Link to="/login" className="btn-primary" style={{ textDecoration: 'none', padding: '0.9rem 2.5rem' }}>
                  Open Secure Portal
                </Link>
              )}
            </div>

            {/* Quick Metrics */}
            <div style={{ display: 'flex', gap: '3rem', marginTop: '3.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#fff' }}>99.9%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '0.15rem' }}>Audit Accuracy</div>
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#fff' }}>&lt; 3s</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '0.15rem' }}>Scan Verification</div>
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#fff' }}>Zero</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '0.15rem' }}>Auditor Bias</div>
              </div>
            </div>
          </div>

          {/* Right Column Graphic / Unsplash Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              top: '-10%',
              left: '-10%',
              right: '-10%',
              bottom: '-10%',
              background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
              zIndex: 0
            }} />
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" 
              alt="Automated Cold Storage Hub"
              style={{
                width: '100%',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-lg)',
                position: 'relative',
                zIndex: 1,
                transform: 'perspective(800px) rotateY(-10deg) rotateX(5deg)',
                transition: 'transform 0.5s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'perspective(800px) rotateY(-10deg) rotateX(5deg)'}
            />
          </div>

        </div>
      </main>

    </div>
  );
}

// 7. LOGIN PAGE COMPONENT
function LoginPage({ showToast }) {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/auditor', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    try {
      const loggedUser = login(username, password);
      showToast(`Welcome back, ${loggedUser.name}!`);
      navigate(loggedUser.role === 'admin' ? '/admin' : '/auditor', { replace: true });
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '420px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Portal Sign In</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          FreshAudit Verification Service
        </p>

        {error && (
          <div style={{ backgroundColor: 'var(--danger-light)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '0.75rem', borderRadius: '6px', marginBottom: '1.2rem', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input 
              type="text" 
              className="input-field" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. admin or auditor1"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              className="input-field" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem', width: '100%' }}>
            Authenticate credentials
          </button>
        </form>
      </div>
    </div>
  );
}

// 8. ADMIN DASHBOARD ROUTER AND COMPONENTS
function AdminDashboard({ showToast }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  // State loaded directly from target LocalStorage collections
  const [warehouses, setWarehouses] = useState(() => JSON.parse(localStorage.getItem('warehouses') || '[]'));
  const [inventory, setInventory] = useState(() => JSON.parse(localStorage.getItem('inventory') || '[]'));
  const [audits, setAudits] = useState(() => JSON.parse(localStorage.getItem('audits') || '[]'));
  const [snapshots, setSnapshots] = useState(() => JSON.parse(localStorage.getItem('auditSnapshots') || '[]'));
  const [results, setResults] = useState(() => JSON.parse(localStorage.getItem('auditResults') || '[]'));
  const [usersList] = useState(() => JSON.parse(localStorage.getItem('users') || '[]'));

  // Sync utilities back to localStorage
  useEffect(() => {
    localStorage.setItem('warehouses', JSON.stringify(warehouses));
  }, [warehouses]);

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('audits', JSON.stringify(audits));
  }, [audits]);

  useEffect(() => {
    localStorage.setItem('auditSnapshots', JSON.stringify(snapshots));
  }, [snapshots]);

  // Sidebar current panel
  const [activePanel, setActivePanel] = useState('stats'); // stats, warehouses, items, schedule, reports

  // Search filter inputs
  const [itemSearch, setItemSearch] = useState('');
  const [whSearch, setWhSearch] = useState('');

  // 8.1 WAREHOUSE MODAL FORM STATES
  const [showWhModal, setShowWhModal] = useState(false);
  const [whEditId, setWhEditId] = useState(null); // null if adding
  const [whFormId, setWhFormId] = useState('');
  const [whFormName, setWhFormName] = useState('');
  const [whFormLoc, setWhFormLoc] = useState('');

  // 8.2 INVENTORY MODAL FORM STATES
  const [showItemModal, setShowItemModal] = useState(false);
  const [itemEditSku, setItemEditSku] = useState(null);
  const [itemFormSku, setItemFormSku] = useState('');
  const [itemFormName, setItemFormName] = useState('');
  const [itemFormWarehouse, setItemFormWarehouse] = useState('');
  const [itemFormShelf, setItemFormShelf] = useState('');
  const [itemFormQty, setItemFormQty] = useState('');

  // 8.3 CREATE AUDIT SETUP STATES
  const [auditFormWh, setAuditFormWh] = useState('');
  const [auditFormAssigned, setAuditFormAssigned] = useState('');

  // WAREHOUSE CRUD HANDLERS
  const openAddWh = () => {
    setWhEditId(null);
    setWhFormId('');
    setWhFormName('');
    setWhFormLoc('');
    setShowWhModal(true);
  };

  const openEditWh = (wh) => {
    setWhEditId(wh.id);
    setWhFormId(wh.id);
    setWhFormName(wh.name);
    setWhFormLoc(wh.location || '');
    setShowWhModal(true);
  };

  const saveWarehouse = (e) => {
    e.preventDefault();
    if (!whFormId.trim() || !whFormName.trim()) {
      showToast('Please fill all required fields.', 'error');
      return;
    }

    if (!whEditId) {
      // Check duplicate ID
      if (warehouses.some(w => w.id.toUpperCase() === whFormId.toUpperCase())) {
        showToast('Warehouse ID already exists.', 'error');
        return;
      }
      const updated = [...warehouses, { id: whFormId.toUpperCase(), name: whFormName, location: whFormLoc }];
      setWarehouses(updated);
      showToast('Warehouse successfully registered.');
    } else {
      const updated = warehouses.map(w => w.id === whEditId ? { ...w, name: whFormName, location: whFormLoc } : w);
      setWarehouses(updated);
      showToast('Warehouse updated.');
    }
    setShowWhModal(false);
  };

  const deleteWarehouse = (id) => {
    if (confirm(`Are you sure you want to delete warehouse ${id}? All items assigned to it will remain but without hub mapping.`)) {
      const updated = warehouses.filter(w => w.id !== id);
      setWarehouses(updated);
      showToast('Warehouse removed.');
    }
  };

  // INVENTORY ITEM CRUD HANDLERS
  const openAddItem = () => {
    setItemEditSku(null);
    setItemFormSku('');
    setItemFormName('');
    setItemFormWarehouse(warehouses[0]?.id || '');
    setItemFormShelf('');
    setItemFormQty('');
    setShowItemModal(true);
  };

  const openEditItem = (item) => {
    setItemEditSku(item.sku);
    setItemFormSku(item.sku);
    setItemFormName(item.name);
    setItemFormWarehouse(item.warehouseId);
    setItemFormShelf(item.shelf);
    setItemFormQty(item.quantity.toString());
    setShowItemModal(true);
  };

  const saveItem = (e) => {
    e.preventDefault();
    if (!itemFormSku.trim() || !itemFormName.trim() || !itemFormShelf.trim() || !itemFormQty.trim()) {
      showToast('Please fill all required fields.', 'error');
      return;
    }

    const qtyVal = parseInt(itemFormQty, 10);
    if (isNaN(qtyVal) || qtyVal < 0) {
      showToast('Quantity must be a positive integer.', 'error');
      return;
    }

    if (!itemEditSku) {
      if (inventory.some(i => i.sku.toUpperCase() === itemFormSku.toUpperCase())) {
        showToast('SKU code already exists.', 'error');
        return;
      }
      const newItem = {
        sku: itemFormSku.toUpperCase(),
        name: itemFormName,
        warehouseId: itemFormWarehouse,
        shelf: itemFormShelf,
        quantity: qtyVal
      };
      setInventory([...inventory, newItem]);
      showToast('Inventory SKU registered.');
    } else {
      const updated = inventory.map(i => i.sku === itemEditSku ? {
        ...i,
        name: itemFormName,
        warehouseId: itemFormWarehouse,
        shelf: itemFormShelf,
        quantity: qtyVal
      } : i);
      setInventory(updated);
      showToast('Inventory item updated.');
    }
    setShowItemModal(false);
  };

  const deleteItem = (sku) => {
    if (confirm(`Delete inventory item ${sku}?`)) {
      setInventory(inventory.filter(i => i.sku !== sku));
      showToast('SKU code deleted from inventory.');
    }
  };

  // CREATE AUDIT SNAPSHOT HANDLER
  const handleCreateAudit = (e) => {
    e.preventDefault();
    const targetWh = auditFormWh || warehouses[0]?.id;
    const auditor = auditFormAssigned || usersList.filter(u => u.role === 'auditor')[0]?.username;

    if (!targetWh) {
      showToast('Please register a warehouse before launching audits.', 'error');
      return;
    }
    if (!auditor) {
      showToast('Please register an auditor account first.', 'error');
      return;
    }

    // Freeze Snapshot of targeted warehouse inventory
    const targetItems = inventory.filter(i => i.warehouseId === targetWh);
    if (targetItems.length === 0) {
      showToast('No items currently exist inside selected warehouse. Snapshot cannot be empty.', 'error');
      return;
    }

    const auditId = 'AUD-' + Date.now().toString().slice(-4);
    
    // 1. Create audit metadata record
    const newAudit = {
      id: auditId,
      warehouseId: targetWh,
      assignedTo: auditor,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // 2. Create corresponding snapshot record containing expected units
    const newSnapshot = {
      auditId: auditId,
      items: targetItems.map(item => ({
        sku: item.sku,
        name: item.name,
        shelf: item.shelf,
        expected: item.quantity
      }))
    };

    setAudits([newAudit, ...audits]);
    setSnapshots([newSnapshot, ...snapshots]);
    showToast(`Audit ${auditId} initialized. Snapshot locked.`);
    
    // Clear forms
    setAuditFormWh('');
    setAuditFormAssigned('');
  };

  // REPORT VARIANCE GENERATION HELPERS
  const calculateShrinkage = (expected, actual) => {
    if (expected === 0) return 0;
    return parseFloat((((expected - actual) / expected) * 100).toFixed(2));
  };

  const handleDownloadCSV = (auditId) => {
    const targetAudit = audits.find(a => a.id === auditId);
    const snap = snapshots.find(s => s.auditId === auditId);
    const auditedResults = results.filter(r => r.auditId === auditId);

    if (!targetAudit || !snap) return;

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Audit_ID,Warehouse_ID,Item_SKU,Item_Name,Shelf_Location,Expected_Snapshot_Quantity,Physical_Audited_Quantity,Shrinkage_Rate_Percent\n";

    snap.items.forEach(item => {
      const matchRes = auditedResults.find(r => r.sku === item.sku);
      const auditedVal = matchRes ? matchRes.counted : 0;
      const rate = calculateShrinkage(item.expected, auditedVal);
      csvContent += `"${auditId}","${targetAudit.warehouseId}","${item.sku}","${item.name}","${item.shelf}",${item.expected},${auditedVal},${rate}%\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `FreshAudit_Report_${auditId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`CSV report downloaded for ${auditId}`);
  };

  // Search filtering logic
  const filteredItems = inventory.filter(i => 
    i.sku.toLowerCase().includes(itemSearch.toLowerCase()) ||
    i.name.toLowerCase().includes(itemSearch.toLowerCase()) ||
    i.shelf.toLowerCase().includes(itemSearch.toLowerCase())
  );

  const filteredWh = warehouses.filter(w => 
    w.id.toLowerCase().includes(whSearch.toLowerCase()) ||
    w.name.toLowerCase().includes(whSearch.toLowerCase()) ||
    (w.location && w.location.toLowerCase().includes(whSearch.toLowerCase()))
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      
      {/* SIDEBAR NAVIGATION */}
      <aside style={{
        width: '280px',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <div className="logo-badge">FA</div>
          <span className="logo-text">FreshAudit Admin</span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <button 
            className={`tab-btn ${activePanel === 'stats' ? 'active' : ''}`}
            onClick={() => setActivePanel('stats')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <Layers size={18} /> Central Dashboard
          </button>

          <button 
            className={`tab-btn ${activePanel === 'warehouses' ? 'active' : ''}`}
            onClick={() => setActivePanel('warehouses')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <WhIcon size={18} /> Manage Warehouses
          </button>

          <button 
            className={`tab-btn ${activePanel === 'items' ? 'active' : ''}`}
            onClick={() => setActivePanel('items')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <Apple size={18} /> Manage Inventory Items
          </button>

          <button 
            className={`tab-btn ${activePanel === 'schedule' ? 'active' : ''}`}
            onClick={() => setActivePanel('schedule')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <PlusCircle size={18} /> Create & Assign Audit
          </button>

          <button 
            className={`tab-btn ${activePanel === 'reports' ? 'active' : ''}`}
            onClick={() => setActivePanel('reports')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <FileSpreadsheet size={18} /> View Reports
          </button>
        </nav>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            Logged in: <strong style={{ color: 'white' }}>{user.name}</strong>
          </div>
          <button onClick={logout} className="logout-btn" style={{ width: '100%', justifyContent: 'center' }}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* DASHBOARD CONTENT BODY */}
      <main style={{ flex: 1, padding: '2rem 3rem', overflowY: 'auto' }}>
        
        {/* PANEL 1: STATISTICS CARDS */}
        {activePanel === 'stats' && (
          <div>
            <h2>Central Dashboard Statistics</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Real-time audit statuses and logistical parameters.</p>
            
            <div className="stats-strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '2.5rem' }}>
              <div className="stat-widget">
                <div className="stat-value">{warehouses.length}</div>
                <div className="stat-label">Total Hubs</div>
              </div>
              <div className="stat-widget">
                <div className="stat-value">{inventory.length}</div>
                <div className="stat-label">SKUs Monitored</div>
              </div>
              <div className="stat-widget">
                <div className="stat-value">{audits.filter(a => a.status === 'pending').length}</div>
                <div className="stat-label">Pending Audits</div>
              </div>
              <div className="stat-widget">
                <div className="stat-value">{audits.filter(a => a.status === 'completed').length}</div>
                <div className="stat-label">Completed Audits</div>
              </div>
            </div>

            <div className="panel-card">
              <h3>Recent Assigned Audits</h3>
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Audit ID</th>
                      <th>Warehouse Hub</th>
                      <th>Assigned Auditor</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {audits.slice(0, 5).map(a => (
                      <tr key={a.id}>
                        <td style={{ fontWeight: 600 }}>{a.id}</td>
                        <td>{a.warehouseId}</td>
                        <td>{a.assignedTo}</td>
                        <td>
                          <span className={`status-indicator ${a.status}`}>
                            {a.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PANEL 2: MANAGE WAREHOUSES */}
        {activePanel === 'warehouses' && (
          <div className="panel-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Manage Warehouse Hubs</h3>
              <button onClick={openAddWh} className="btn-primary" style={{ width: 'auto', padding: '0.6rem 1.2rem' }}>
                <PlusCircle size={16} /> Add Warehouse
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="input-field" 
                  style={{ paddingLeft: '36px' }}
                  placeholder="Search warehouses by ID, name, or location..." 
                  value={whSearch}
                  onChange={(e) => setWhSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Hub ID</th>
                    <th>Warehouse Name</th>
                    <th>Location Details</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWh.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No warehouse hubs matched your search.</td>
                    </tr>
                  ) : (
                    filteredWh.map(w => (
                      <tr key={w.id}>
                        <td style={{ fontWeight: 600 }}>{w.id}</td>
                        <td>{w.name}</td>
                        <td>{w.location || <span style={{ color: 'var(--text-muted)' }}>N/A</span>}</td>
                        <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button onClick={() => openEditWh(w)} className="btn-secondary" style={{ padding: '0.4rem' }}>
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => deleteWarehouse(w.id)} className="btn-danger" style={{ padding: '0.4rem' }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PANEL 3: MANAGE INVENTORY ITEMS */}
        {activePanel === 'items' && (
          <div className="panel-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Warehouse SKUs & Stock</h3>
              <button onClick={openAddItem} className="btn-primary" style={{ width: 'auto', padding: '0.6rem 1.2rem' }}>
                <PlusCircle size={16} /> Register Stock SKU
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="input-field" 
                  style={{ paddingLeft: '36px' }}
                  placeholder="Search stock by SKU, product name, or shelf..." 
                  value={itemSearch}
                  onChange={(e) => setItemSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>SKU Code</th>
                    <th>Product Name</th>
                    <th>Warehouse Hub</th>
                    <th>Shelf Location</th>
                    <th>Theoretical Qty</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No inventory items matched your search query.</td>
                    </tr>
                  ) : (
                    filteredItems.map(item => (
                      <tr key={item.sku}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{item.sku}</td>
                        <td>{item.name}</td>
                        <td>{item.warehouseId}</td>
                        <td>{item.shelf}</td>
                        <td style={{ fontWeight: 600 }}>{item.quantity} units</td>
                        <td style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          <button onClick={() => openEditItem(item)} className="btn-secondary" style={{ padding: '0.4rem' }}>
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => deleteItem(item.sku)} className="btn-danger" style={{ padding: '0.4rem' }}>
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PANEL 4: CREATE & ASSIGN AUDIT */}
        {activePanel === 'schedule' && (
          <div className="panel-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
            <h3>Create Audit snapshot</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Freezes theoretical quantities for targeted warehouse items and maps counting responsibility to an auditor.
            </p>

            <form onSubmit={handleCreateAudit}>
              <div className="form-group">
                <label>Select Target Warehouse Hub</label>
                <select 
                  className="input-field"
                  value={auditFormWh}
                  onChange={(e) => setAuditFormWh(e.target.value)}
                >
                  {warehouses.map(w => (
                    <option key={w.id} value={w.id}>{w.name} ({w.id})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Assign to Hub Auditor</label>
                <select 
                  className="input-field"
                  value={auditFormAssigned}
                  onChange={(e) => setAuditFormAssigned(e.target.value)}
                >
                  {usersList.filter(u => u.role === 'auditor').map(u => (
                    <option key={u.username} value={u.username}>{u.name} ({u.username})</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem' }}>
                Freeze Snapshot & Dispatch Audit
              </button>
            </form>
          </div>
        )}

        {/* PANEL 5: REPORTS & VARIANCE */}
        {activePanel === 'reports' && (
          <div className="panel-card">
            <h3>Cycle Count Variance & Reports</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Download csv records comparing theoretical stock snapshot levels against blind physical counts.
            </p>

            {audits.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No audit counts launched yet.</div>
            ) : (
              audits.map(audit => {
                const snap = snapshots.find(s => s.auditId === audit.id);
                const auditResults = results.filter(r => r.auditId === audit.id);

                return (
                  <div key={audit.id} style={{ marginBottom: '2.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '1.1rem' }}>Audit Reference: {audit.id}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          Warehouse ID: {audit.warehouseId} | Assigned Auditor: {audit.assignedTo} | Status: <strong style={{ textTransform: 'uppercase', color: audit.status === 'completed' ? '#34d399' : '#fbbf24' }}>{audit.status}</strong>
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => handleDownloadCSV(audit.id)}
                        className="btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                      >
                        <FileSpreadsheet size={16} /> Download CSV report
                      </button>
                    </div>

                    <div className="table-responsive">
                      <table>
                        <thead>
                          <tr>
                            <th>SKU</th>
                            <th>Product Name</th>
                            <th>Location</th>
                            <th>Expected Snapshot Qty</th>
                            <th>Physical Audited Qty</th>
                            <th>Shrinkage / Variance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {snap?.items.map(item => {
                            const res = auditResults.find(r => r.sku === item.sku);
                            const auditedVal = res ? res.counted : null;
                            const rate = auditedVal !== null ? calculateShrinkage(item.expected, auditedVal) : 0;
                            return (
                              <tr key={item.sku}>
                                <td style={{ fontFamily: 'monospace' }}>{item.sku}</td>
                                <td>{item.name}</td>
                                <td>{item.shelf}</td>
                                <td style={{ fontWeight: 600 }}>{item.expected} units</td>
                                <td>
                                  {auditedVal !== null ? (
                                    <span style={{ color: '#34d399', fontWeight: 600 }}>{auditedVal} units</span>
                                  ) : (
                                    <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Pending count</span>
                                  )}
                                </td>
                                <td>
                                  {auditedVal !== null ? (
                                    <span style={{
                                      color: rate > 0 ? '#fca5a5' : rate < 0 ? '#60a5fa' : '#a7f3d0',
                                      fontWeight: 600,
                                      padding: '0.2rem 0.5rem',
                                      borderRadius: '4px',
                                      backgroundColor: rate > 0 ? 'var(--danger-light)' : rate < 0 ? 'var(--accent-light)' : 'var(--primary-light)'
                                    }}>
                                      {rate > 0 ? `+${rate}% Shrinkage` : `${rate}%`}
                                    </span>
                                  ) : (
                                    <span style={{ color: 'var(--text-muted)' }}>-</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

      </main>

      {/* 8.4 WAREHOUSE FORM MODAL OVERLAY */}
      {showWhModal && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={saveWarehouse} style={{ textAlign: 'left' }}>
            <h3>{whEditId ? 'Edit Warehouse Hub' : 'Register New Warehouse Hub'}</h3>
            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label>Warehouse ID</label>
              <input 
                type="text" 
                className="input-field"
                value={whFormId}
                onChange={(e) => setWhFormId(e.target.value)}
                placeholder="e.g. WH-EAST-01"
                disabled={!!whEditId}
                required
              />
            </div>
            <div className="form-group">
              <label>Warehouse Name</label>
              <input 
                type="text" 
                className="input-field"
                value={whFormName}
                onChange={(e) => setWhFormName(e.target.value)}
                placeholder="e.g. East Coast Fresh Hub"
                required
              />
            </div>
            <div className="form-group">
              <label>Location details</label>
              <input 
                type="text" 
                className="input-field"
                value={whFormLoc}
                onChange={(e) => setWhFormLoc(e.target.value)}
                placeholder="e.g. Boston, MA"
              />
            </div>
            <div className="modal-buttons" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn-secondary" onClick={() => setShowWhModal(false)}>Cancel</button>
              <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save Hub</button>
            </div>
          </form>
        </div>
      )}

      {/* 8.5 INVENTORY FORM MODAL OVERLAY */}
      {showItemModal && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={saveItem} style={{ textAlign: 'left' }}>
            <h3>{itemEditSku ? 'Edit Stock Details' : 'Register Stock Item'}</h3>
            
            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label>SKU Code</label>
              <input 
                type="text" 
                className="input-field"
                value={itemFormSku}
                disabled={!!itemEditSku}
                onChange={(e) => setItemFormSku(e.target.value)}
                placeholder="e.g. AP-ORG-01"
                required
              />
            </div>

            <div className="form-group">
              <label>Item Name</label>
              <input 
                type="text" 
                className="input-field"
                value={itemFormName}
                onChange={(e) => setItemFormName(e.target.value)}
                placeholder="e.g. Organic Strawberries"
                required
              />
            </div>

            <div className="form-group">
              <label>Warehouse Hub Assignment</label>
              <select 
                className="input-field"
                value={itemFormWarehouse}
                onChange={(e) => setItemFormWarehouse(e.target.value)}
              >
                {warehouses.map(w => (
                  <option key={w.id} value={w.id}>{w.name} ({w.id})</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Shelf Location</label>
              <input 
                type="text" 
                className="input-field"
                value={itemFormShelf}
                onChange={(e) => setItemFormShelf(e.target.value)}
                placeholder="e.g. Aisle B-Bay 12-Shelf 1"
                required
              />
            </div>

            <div className="form-group">
              <label>Theoretical Quantity (Units)</label>
              <input 
                type="number" 
                className="input-field"
                value={itemFormQty}
                onChange={(e) => setItemFormQty(e.target.value)}
                placeholder="e.g. 150"
                required
              />
            </div>

            <div className="modal-buttons" style={{ justifyContent: 'flex-end' }}>
              <button type="button" className="btn-secondary" onClick={() => setShowItemModal(false)}>Cancel</button>
              <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Save Stock Item</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}

// 9. AUDITOR DASHBOARD FLOW AND SUBMISSION HANDLERS
function AuditorDashboard({ showToast }) {
  const { logout, user } = useAuth();

  // Load target LocalStorage collections
  const [audits, setAudits] = useState(() => JSON.parse(localStorage.getItem('audits') || '[]'));
  const [snapshots] = useState(() => JSON.parse(localStorage.getItem('auditSnapshots') || '[]'));
  const [results, setResults] = useState(() => JSON.parse(localStorage.getItem('auditResults') || '[]'));

  useEffect(() => {
    localStorage.setItem('audits', JSON.stringify(audits));
  }, [audits]);

  useEffect(() => {
    localStorage.setItem('auditResults', JSON.stringify(results));
  }, [results]);

  // Auditor flow workflow views
  const [activeAuditId, setActiveAuditId] = useState('');
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Verification states
  const [scannedSKUText, setScannedSKUText] = useState('');
  const [skuVerified, setSkuVerified] = useState(false);
  const [scannedError, setScannedError] = useState('');
  const [quantityInput, setQuantityInput] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Computed views for active audit
  const myAssignedAudits = audits.filter(a => a.assignedTo === user.username);
  const currentActiveAudit = audits.find(a => a.id === activeAuditId);
  const activeSnapshot = snapshots.find(s => s.auditId === activeAuditId);
  const currentSnapshotItem = activeSnapshot?.items[currentStepIndex];

  // Helper check if item has already been submitted (read-only enforcement)
  const isItemSubmitted = (sku) => {
    return results.some(r => r.auditId === activeAuditId && r.sku === sku);
  };

  const getSubmittedQty = (sku) => {
    const matched = results.find(r => r.auditId === activeAuditId && r.sku === sku);
    return matched ? matched.counted : 0;
  };

  const handleStartAudit = (auditId) => {
    setActiveAuditId(auditId);
    setCurrentStepIndex(0);
    setScannedSKUText('');
    setSkuVerified(false);
    setScannedError('');
    setQuantityInput('');
  };

  const handleVerifySKU = (e) => {
    e.preventDefault();
    setScannedError('');
    if (!currentSnapshotItem) return;

    if (scannedSKUText.trim().toUpperCase() === currentSnapshotItem.sku.toUpperCase()) {
      setSkuVerified(true);
      showToast('Barcode SKU Matched successfully.');
    } else {
      setScannedError('SKU Mismatch. Please scan/type correct item SKU.');
      showToast('SKU barcode scanning verification failed.', 'error');
    }
  };

  const handleKeypadPress = (val) => {
    if (val === 'C') {
      setQuantityInput('');
    } else {
      setQuantityInput(prev => prev + val);
    }
  };

  const triggerConfirmation = () => {
    const qty = parseInt(quantityInput, 10);
    if (isNaN(qty) || qty < 0) {
      showToast('Please type a valid counting quantity.', 'error');
      return;
    }
    setShowConfirmModal(true);
  };

  const submitPhysicalCount = () => {
    setShowConfirmModal(false);

    // Save record to results collection (Read-Only)
    const newCountResult = {
      auditId: activeAuditId,
      sku: currentSnapshotItem.sku,
      counted: parseInt(quantityInput, 10),
      timestamp: new Date().toISOString()
    };

    const updatedResults = [...results, newCountResult];
    setResults(updatedResults);
    showToast(`Physical Count for SKU ${currentSnapshotItem.sku} submitted and locked.`);

    // Reset workflow states
    setQuantityInput('');
    setScannedSKUText('');
    setSkuVerified(false);

    // Check if audit is finished
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < activeSnapshot.items.length) {
      setCurrentStepIndex(nextIndex);
    } else {
      // Mark Audit status completed in audits collection
      const updatedAudits = audits.map(a => a.id === activeAuditId ? { ...a, status: 'completed' } : a);
      setAudits(updatedAudits);
      showToast('All shelf count items submitted. Audit completed successfully.');
      setActiveAuditId('');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      
      {/* AUDITOR SIDEBAR */}
      <aside style={{
        width: '280px',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <div className="logo-badge" style={{ backgroundColor: 'var(--accent)' }}>FA</div>
          <span className="logo-text">FreshAudit Handheld</span>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Auditor Menu
          </div>
          <button 
            className="tab-btn active"
            onClick={() => setActiveAuditId('')}
            style={{ width: '100%', justifyContent: 'flex-start' }}
          >
            <Smartphone size={18} /> Cycle Counts
          </button>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            Auditor: <strong style={{ color: 'white' }}>{user.name}</strong>
          </div>
          <button onClick={logout} className="logout-btn" style={{ width: '100%', justifyContent: 'center' }}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* AUDITOR WORKSPACE BODY */}
      <main style={{ flex: 1, padding: '2rem 3rem', overflowY: 'auto' }}>
        
        {/* VIEW A: SELECT ASSIGNED CYCLE COUNT TASK */}
        {!activeAuditId && (
          <div className="panel-card" style={{ maxWidth: '800px' }}>
            <h3>My Assigned Cycle Counts</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Select a scheduled cycle count to begin physical shelf verification.
            </p>

            <div className="task-selection-list">
              {myAssignedAudits.filter(a => a.status === 'pending').length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle size={36} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                  <p style={{ fontWeight: 600 }}>All assigned counts completed!</p>
                </div>
              ) : (
                myAssignedAudits.filter(a => a.status === 'pending').map(audit => (
                  <div 
                    key={audit.id} 
                    className="task-card-interactive"
                    onClick={() => handleStartAudit(audit.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div className="task-card-title">Cycle Count Reference: {audit.id}</div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          Target Warehouse: {audit.warehouseId}
                        </span>
                      </div>
                      <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* VIEW B: BLIND COUNT SCAN-TO-COUNT SEQUENCE */}
        {activeAuditId && currentActiveAudit && currentSnapshotItem && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <button className="btn-secondary" onClick={() => setActiveAuditId('')} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                Cancel Count
              </button>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Shelf {currentStepIndex + 1} of {activeSnapshot?.items.length}
              </span>
            </div>

            {/* Display Shelf Location */}
            <div className="location-indicator">
              <span className="location-badge">Location Zone</span>
              <span className="location-name">{currentSnapshotItem.shelf}</span>
            </div>

            {/* If item already submitted (read-only lock) */}
            {isItemSubmitted(currentSnapshotItem.sku) ? (
              <div className="completed-shelf-notification">
                <CheckCircle size={20} style={{ color: 'var(--primary)', marginBottom: '0.25rem' }} />
                <h4>Count Already Submitted</h4>
                <p style={{ fontSize: '0.85rem' }}>
                  Quantity of <strong>{getSubmittedQty(currentSnapshotItem.sku)}</strong> units locked in database logs.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      if (currentStepIndex + 1 < activeSnapshot.items.length) {
                        setCurrentStepIndex(currentStepIndex + 1);
                        setSkuVerified(false);
                        setScannedSKUText('');
                      } else {
                        setActiveAuditId('');
                      }
                    }}
                  >
                    Next Location
                  </button>
                </div>
              </div>
            ) : (
              <div>
                
                {/* SKU Barcode Simulator Verification */}
                {!skuVerified ? (
                  <form onSubmit={handleVerifySKU} className="count-entry-pane">
                    <div className="sku-scan-indicator">
                      <span className="sku-name-display">Verify SKU Code Barcode</span>
                      <span className="sku-code-display">{currentSnapshotItem.sku}</span>
                    </div>

                    {scannedError && (
                      <div style={{ color: '#fca5a5', fontSize: '0.8rem', marginBottom: '1rem' }}>
                        {scannedError}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <input 
                        type="text" 
                        className="input-field"
                        placeholder="Type SKU or click simulator below"
                        value={scannedSKUText}
                        onChange={(e) => setScannedSKUText(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn-secondary">Scan</button>
                    </div>

                    <button 
                      type="button" 
                      className="scan-btn"
                      style={{ width: '100%', marginTop: '1rem' }}
                      onClick={() => {
                        setScannedSKUText(currentSnapshotItem.sku);
                        setSkuVerified(true);
                      }}
                    >
                      Simulate SKU Scan Match
                    </button>
                  </form>
                ) : (
                  
                  /* Physical blind quantity count submission panel */
                  <div className="count-entry-pane">
                    <div className="sku-scan-indicator">
                      <div>
                        <span className="sku-name-display">{currentSnapshotItem.name}</span>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                          SKU: {currentSnapshotItem.sku}
                        </div>
                      </div>
                      <span className="status-indicator active">Unlocked</span>
                    </div>

                    {/* Notice: Snapshot Quantity is NOT rendered (Blind Count requirement) */}
                    <div className="form-group">
                      <label>Physical Counted Quantity (Absolute Value)</label>
                      <input 
                        type="text" 
                        className="input-field" 
                        style={{ fontSize: '1.75rem', textAlign: 'center', letterSpacing: '0.05em', fontWeight: 'bold' }}
                        value={quantityInput} 
                        readOnly 
                        placeholder="0"
                      />
                    </div>

                    {/* Keypad */}
                    <div className="keypad-grid">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '00', 'C'].map(val => (
                        <button 
                          key={val} 
                          type="button" 
                          className="keypad-btn"
                          onClick={() => handleKeypadPress(val)}
                        >
                          {val}
                        </button>
                      ))}
                    </div>

                    <button 
                      type="button" 
                      className="btn-primary" 
                      style={{ marginTop: '1.5rem', width: '100%' }}
                      onClick={triggerConfirmation}
                    >
                      Submit physical count
                    </button>

                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </main>

      {/* CONFIRM SUBMISSION MODAL */}
      {showConfirmModal && currentSnapshotItem && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ textAlign: 'center' }}>
            <div className="modal-icon-warning">
              <AlertTriangle size={24} />
            </div>
            <h3>Lock physical count?</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0.75rem 0' }}>
              Confirming a counted quantity of <strong>{quantityInput}</strong> units for product SKU <strong>{currentSnapshotItem.sku}</strong>.
            </p>
            <div style={{ backgroundColor: 'var(--danger-light)', color: '#fca5a5', padding: '0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'center' }}>
              <Lock size={12} /> ONCE CONFIRMED, THIS RECORD BECOMES READ-ONLY.
            </div>
            <div className="modal-buttons">
              <button 
                className="btn-secondary" 
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-primary" 
                onClick={submitPhysicalCount}
              >
                Confirm & Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
