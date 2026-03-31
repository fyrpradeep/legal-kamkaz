// ========= GLOBAL STATE =========
const APP = {
  clients: JSON.parse(localStorage.getItem('lk_clients') || '[]'),
  quotes: JSON.parse(localStorage.getItem('lk_quotes') || '[]'),
  invoices: JSON.parse(localStorage.getItem('lk_invoices') || '[]'),
  employees: JSON.parse(localStorage.getItem('lk_employees') || '[]'),
  tasks: JSON.parse(localStorage.getItem('lk_tasks') || '[]'),
  settings: JSON.parse(localStorage.getItem('lk_settings') || '{"firm":"Legal Kamkaz","address":"301, Maruti Nagar, Sanganer, Jaipur, Rajasthan","phone":"8955555427, 7610005559","email":"info@legalkamkaz.com","gst":""}'),
};

function saveData(key) {
  localStorage.setItem('lk_' + key, JSON.stringify(APP[key]));
}

// Seed demo data if empty
function seedData() {
  if (APP.clients.length === 0) {
    APP.clients = [
      { id: 'C001', name: 'Rajesh Sharma', company: 'TechStart Pvt Ltd', email: 'rajesh@techstart.in', phone: '9876543210', city: 'Jaipur', status: 'Active', createdAt: '2025-01-10' },
      { id: 'C002', name: 'Priya Mehta', company: 'PM Traders', email: 'priya@pm.com', phone: '9812345678', city: 'Jaipur', status: 'Active', createdAt: '2025-01-15' },
      { id: 'C003', name: 'Anil Khatri', company: 'Style Bikaner', email: 'anil@style.com', phone: '9808765432', city: 'Bikaner', status: 'Active', createdAt: '2025-02-01' },
      { id: 'C004', name: 'Vijay Gupta', company: 'VG Constructions', email: 'vijay@vg.com', phone: '9867321098', city: 'Jaipur', status: 'Inactive', createdAt: '2025-02-20' },
      { id: 'C005', name: 'Neha Dubey', company: "Neha's Kitchen", email: 'neha@kitchen.com', phone: '9891234567', city: 'Jaipur', status: 'Active', createdAt: '2025-03-05' },
    ];
    saveData('clients');
  }

  if (APP.employees.length === 0) {
    APP.employees = [
      { id: 'E001', name: 'Amit Verma', role: 'Senior CA', dept: 'Tax & Accounting', email: 'amit@legalkamkaz.com', phone: '9900000001', salary: 45000, joinDate: '2020-06-01', status: 'Active', tasks: 8 },
      { id: 'E002', name: 'Sunita Joshi', role: 'CS Associate', dept: 'Company Law', email: 'sunita@legalkamkaz.com', phone: '9900000002', salary: 38000, joinDate: '2021-03-15', status: 'Active', tasks: 6 },
      { id: 'E003', name: 'Rahul Bansal', role: 'GST Consultant', dept: 'GST & Compliance', email: 'rahul@legalkamkaz.com', phone: '9900000003', salary: 35000, joinDate: '2022-08-01', status: 'Active', tasks: 10 },
      { id: 'E004', name: 'Kavita Singh', role: 'Legal Associate', dept: 'Trademark & IP', email: 'kavita@legalkamkaz.com', phone: '9900000004', salary: 32000, joinDate: '2023-01-10', status: 'Active', tasks: 5 },
    ];
    saveData('employees');
  }

  if (APP.quotes.length === 0) {
    APP.quotes = [
      { id: 'Q001', client: 'Rajesh Sharma', company: 'TechStart Pvt Ltd', service: 'Private Limited Company Registration', amount: 8999, tax: 18, date: '2025-03-01', validTill: '2025-03-31', status: 'Accepted', notes: 'Includes government fees' },
      { id: 'Q002', client: 'Priya Mehta', company: 'PM Traders', service: 'GST Registration + 12 Monthly Returns', amount: 6499, tax: 18, date: '2025-03-10', validTill: '2025-04-10', status: 'Pending', notes: '' },
      { id: 'Q003', client: 'Neha Dubey', company: "Neha's Kitchen", service: 'FSSAI License + MSME Registration', amount: 3499, tax: 18, date: '2025-03-15', validTill: '2025-04-15', status: 'Pending', notes: 'Basic registration package' },
    ];
    saveData('quotes');
  }

  if (APP.invoices.length === 0) {
    APP.invoices = [
      { id: 'INV001', client: 'Rajesh Sharma', company: 'TechStart Pvt Ltd', service: 'Private Limited Company Registration', amount: 8999, tax: 18, date: '2025-03-05', dueDate: '2025-03-20', status: 'Paid', paidDate: '2025-03-15' },
      { id: 'INV002', client: 'Anil Khatri', company: 'Style Bikaner', service: 'Trademark Registration', amount: 6999, tax: 18, date: '2025-03-10', dueDate: '2025-03-25', status: 'Unpaid', paidDate: '' },
      { id: 'INV003', client: 'Vijay Gupta', company: 'VG Constructions', service: 'Annual ROC Compliance Package', amount: 5999, tax: 18, date: '2025-02-28', dueDate: '2025-03-15', status: 'Overdue', paidDate: '' },
    ];
    saveData('invoices');
  }
}

seedData();

// ========= NAVIGATION =========
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');
  const navEl = document.querySelector(`[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');

  const titles = {
    dashboard: 'Dashboard',
    clients: 'Clients',
    quotations: 'Quotations',
    invoices: 'Invoices',
    employees: 'Employees',
    tasks: 'Tasks',
    website: 'Website Content (Firebase)',
    settings: 'Settings'
  };

  document.getElementById('pageTitle').textContent = titles[page] || page;
  document.getElementById('breadcrumb').innerHTML = `Admin / <span>${titles[page] || page}</span>`;
  closeSidebar();

  // Render page-specific content
  const renders = {
    dashboard: renderDashboard,
    clients: renderClients,
    quotations: renderQuotations,
    invoices: renderInvoices,
    employees: renderEmployees,
    tasks: renderTasks,
    website: () => { loadFBTestimonials(); loadFBBlogs(); loadFBLegalDocs(); loadFirebaseSettings(); }
  };
  if (renders[page]) renders[page]();
}

// Sidebar toggle
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
}

// ========= DASHBOARD =========
function renderDashboard() {
  const totalRevenue = APP.invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + parseFloat(i.amount), 0);
  const pendingAmount = APP.invoices.filter(i => i.status !== 'Paid').reduce((s, i) => s + parseFloat(i.amount), 0);

  document.getElementById('stat-clients').textContent = APP.clients.filter(c => c.status === 'Active').length;
  document.getElementById('stat-revenue').textContent = '₹' + totalRevenue.toLocaleString('en-IN');
  document.getElementById('stat-pending').textContent = APP.invoices.filter(i => i.status === 'Pending' || i.status === 'Unpaid').length;
  document.getElementById('stat-quotes').textContent = APP.quotes.filter(q => q.status === 'Pending').length;

  // Recent activity
  const recentClients = [...APP.clients].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  const tbody = document.getElementById('recent-clients');
  if (tbody) {
    tbody.innerHTML = recentClients.map(c => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.company}</td>
        <td>${c.city}</td>
        <td><span class="badge ${c.status === 'Active' ? 'badge-success' : 'badge-gray'}">${c.status}</span></td>
        <td>${c.createdAt}</td>
      </tr>
    `).join('');
  }

  // Revenue bars
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const vals = [18, 24, 32, 22, 28, 35];
  const maxVal = Math.max(...vals);
  const chartEl = document.getElementById('revenueChart');
  if (chartEl) {
    chartEl.innerHTML = `
      <div style="display:flex;align-items:flex-end;gap:8px;height:120px;padding:0 0 20px;">
        ${months.map((m, i) => `
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">
            <div style="width:100%;background:linear-gradient(180deg,#00BCD4,#1565C0);border-radius:6px 6px 0 0;height:${(vals[i]/maxVal)*100}px;"></div>
            <span style="font-size:10px;color:#6c7a8d;">${m}</span>
          </div>
        `).join('')}
      </div>
    `;
  }
}

// ========= CLIENTS =========
function renderClients(filter = '') {
  const filtered = APP.clients.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.company.toLowerCase().includes(filter.toLowerCase()) ||
    c.city.toLowerCase().includes(filter.toLowerCase())
  );

  const tbody = document.getElementById('clients-table');
  if (!tbody) return;
  tbody.innerHTML = filtered.length ? filtered.map(c => `
    <tr>
      <td><strong>${c.id}</strong></td>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:36px;height:36px;background:linear-gradient(135deg,#00BCD4,#1565C0);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:14px;flex-shrink:0;">${c.name[0]}</div>
          <div><strong>${c.name}</strong><br><span style="font-size:12px;color:#6c7a8d;">${c.company}</span></div>
        </div>
      </td>
      <td><a href="mailto:${c.email}" style="color:#1565C0;text-decoration:none;">${c.email}</a></td>
      <td>${c.phone}</td>
      <td>${c.city}</td>
      <td><span class="badge ${c.status === 'Active' ? 'badge-success' : 'badge-gray'}">${c.status}</span></td>
      <td>
        <button class="btn-icon" onclick="editClient('${c.id}')" title="Edit">✏️</button>
        <button class="btn-icon" onclick="deleteClient('${c.id}')" title="Delete" style="margin-left:4px;">🗑️</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="7" style="text-align:center;padding:40px;color:#6c7a8d;">No clients found</td></tr>`;
}

function addClientModal() {
  document.getElementById('clientModalTitle').textContent = 'Add New Client';
  // Manually clear fields
  ['clientId','cName','cCompany','cEmail','cPhone','cCity'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.value = '';
  });
  const st = document.getElementById('cStatus');
  if(st) st.value = 'Active';
  openModal('clientModal');
}

function editClient(id) {
  const c = APP.clients.find(x => x.id === id);
  if (!c) return;
  document.getElementById('clientModalTitle').textContent = 'Edit Client';
  document.getElementById('clientId').value = id;
  document.getElementById('cName').value = c.name;
  document.getElementById('cCompany').value = c.company;
  document.getElementById('cEmail').value = c.email;
  document.getElementById('cPhone').value = c.phone;
  document.getElementById('cCity').value = c.city;
  document.getElementById('cStatus').value = c.status;
  openModal('clientModal');
}

function saveClient() {
  const id = document.getElementById('clientId').value;
  const data = {
    id: id || 'C' + String(Date.now()).slice(-4),
    name: document.getElementById('cName').value,
    company: document.getElementById('cCompany').value,
    email: document.getElementById('cEmail').value,
    phone: document.getElementById('cPhone').value,
    city: document.getElementById('cCity').value,
    status: document.getElementById('cStatus').value,
    createdAt: new Date().toISOString().split('T')[0],
  };
  if (!data.name) { alert('Name is required'); return; }
  if (id) {
    const idx = APP.clients.findIndex(x => x.id === id);
    APP.clients[idx] = { ...APP.clients[idx], ...data };
  } else {
    APP.clients.push(data);
  }
  saveData('clients');
  closeModal('clientModal');
  renderClients();
  showToast('Client saved successfully!');
}

function deleteClient(id) {
  if (!confirm('Delete this client?')) return;
  APP.clients = APP.clients.filter(x => x.id !== id);
  saveData('clients');
  renderClients();
  showToast('Client deleted', 'danger');
}

// ========= QUOTATIONS =========
let currentQuoteItems = [];

function renderQuotations(filter = '') {
  const filtered = APP.quotes.filter(q =>
    q.client.toLowerCase().includes(filter.toLowerCase()) ||
    q.service.toLowerCase().includes(filter.toLowerCase())
  );

  const tbody = document.getElementById('quotes-table');
  if (!tbody) return;
  tbody.innerHTML = filtered.length ? filtered.map(q => {
    const tax = q.amount * q.tax / 100;
    const total = q.amount + tax;
    return `
      <tr>
        <td><strong>${q.id}</strong></td>
        <td>
          <strong>${q.client}</strong><br>
          <span style="font-size:12px;color:#6c7a8d;">${q.company}</span>
        </td>
        <td>${q.service}</td>
        <td>₹${parseFloat(q.amount).toLocaleString('en-IN')}</td>
        <td>₹${total.toLocaleString('en-IN')}</td>
        <td>${q.date}</td>
        <td><span class="badge ${q.status === 'Accepted' ? 'badge-success' : q.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}">${q.status}</span></td>
        <td>
          <button class="btn-icon" onclick="viewQuote('${q.id}')" title="View">👁️</button>
          <button class="btn-icon" onclick="convertToInvoice('${q.id}')" title="Convert to Invoice" style="margin-left:4px;">🧾</button>
          <button class="btn-icon" onclick="deleteQuote('${q.id}')" title="Delete" style="margin-left:4px;">🗑️</button>
        </td>
      </tr>
    `;
  }).join('') : `<tr><td colspan="8" style="text-align:center;padding:40px;color:#6c7a8d;">No quotations found</td></tr>`;
}

function addQuoteModal() {
  currentQuoteItems = [{ desc: '', qty: 1, rate: 0 }];
  ['qClient','qService','qNotes','qDiscount','qGst'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  document.getElementById('quoteId').value = '';
  document.getElementById('qDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('qValidTill').value = new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0];
  renderQuoteItems();
  openModal('quoteModal');
}

function renderQuoteItems() {
  const container = document.getElementById('quoteItems');
  if (!container) return;
  container.innerHTML = currentQuoteItems.map((item, i) => `
    <div style="display:grid;grid-template-columns:1fr auto auto auto;gap:10px;margin-bottom:10px;align-items:center;">
      <input class="form-control" placeholder="Service/Description" value="${item.desc}" onchange="currentQuoteItems[${i}].desc=this.value;calcQuoteTotal()">
      <input class="form-control" type="number" placeholder="Qty" value="${item.qty}" style="width:70px;" onchange="currentQuoteItems[${i}].qty=parseInt(this.value)||1;calcQuoteTotal()">
      <input class="form-control" type="number" placeholder="Rate (₹)" value="${item.rate}" style="width:120px;" onchange="currentQuoteItems[${i}].rate=parseFloat(this.value)||0;calcQuoteTotal()">
      <button class="btn-icon" onclick="removeQuoteItem(${i})" style="padding:8px;">✕</button>
    </div>
  `).join('');
  calcQuoteTotal();
}

function addQuoteItem() {
  currentQuoteItems.push({ desc: '', qty: 1, rate: 0 });
  renderQuoteItems();
}

function removeQuoteItem(i) {
  currentQuoteItems.splice(i, 1);
  if (currentQuoteItems.length === 0) currentQuoteItems.push({ desc: '', qty: 1, rate: 0 });
  renderQuoteItems();
}

function calcQuoteTotal() {
  const subtotal = currentQuoteItems.reduce((s, i) => s + i.qty * i.rate, 0);
  const taxRate = parseFloat(document.getElementById('qTax')?.value || 18);
  const tax = subtotal * taxRate / 100;
  const total = subtotal + tax;
  const el = document.getElementById('quoteTotalDisplay');
  if (el) el.innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
    <div class="total-row"><span>GST (${taxRate}%)</span><span>₹${tax.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
    <div class="total-row"><span>Total</span><span>₹${total.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
  `;
}

function saveQuote() {
  const id = document.getElementById('quoteId').value || 'Q' + String(Date.now()).slice(-4);
  const subtotal = currentQuoteItems.reduce((s, i) => s + i.qty * i.rate, 0);
  const taxRate = parseFloat(document.getElementById('qTax').value || 18);
  const data = {
    id,
    client: document.getElementById('qClient').value,
    company: document.getElementById('qCompany').value,
    service: currentQuoteItems.map(i => i.desc).filter(Boolean).join(', ') || 'Legal Service',
    amount: subtotal,
    tax: taxRate,
    items: JSON.parse(JSON.stringify(currentQuoteItems)),
    date: document.getElementById('qDate').value,
    validTill: document.getElementById('qValidTill').value,
    status: document.getElementById('qStatus').value,
    notes: document.getElementById('qNotes').value,
  };

  if (!data.client) { alert('Client name is required'); return; }

  const idx = APP.quotes.findIndex(x => x.id === id);
  if (idx >= 0) APP.quotes[idx] = data;
  else APP.quotes.push(data);

  saveData('quotes');
  closeModal('quoteModal');
  renderQuotations();
  showToast('Quotation saved!');
}

function viewQuote(id) {
  const q = APP.quotes.find(x => x.id === id);
  if (!q) return;
  const subtotal = parseFloat(q.amount);
  const tax = subtotal * q.tax / 100;
  const total = subtotal + tax;
  const s = APP.settings;
  const items = q.items || [{ desc: q.service, qty: 1, rate: q.amount }];

  document.getElementById('invoicePreviewContent').innerHTML = generateDocHTML(q, 'QUOTATION', items, subtotal, tax, total, s);
  openModal('invoicePreviewModal');
}

function deleteQuote(id) {
  if (!confirm('Delete this quotation?')) return;
  APP.quotes = APP.quotes.filter(x => x.id !== id);
  saveData('quotes');
  renderQuotations();
  showToast('Quotation deleted', 'danger');
}

function convertToInvoice(qId) {
  const q = APP.quotes.find(x => x.id === qId);
  if (!q) return;
  if (!confirm('Convert this quotation to invoice?')) return;
  const inv = {
    ...q,
    id: 'INV' + String(Date.now()).slice(-4),
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 15*24*60*60*1000).toISOString().split('T')[0],
    status: 'Unpaid',
    paidDate: '',
    quoteRef: q.id,
  };
  APP.invoices.push(inv);
  saveData('invoices');
  q.status = 'Accepted';
  saveData('quotes');
  renderQuotations();
  showToast('Converted to Invoice ' + inv.id + '!');
}

// ========= INVOICES =========
let currentInvoiceItems = [];

function renderInvoices(filter = '') {
  const filtered = APP.invoices.filter(i =>
    i.client.toLowerCase().includes(filter.toLowerCase()) ||
    i.service.toLowerCase().includes(filter.toLowerCase())
  );

  const tbody = document.getElementById('invoices-table');
  if (!tbody) return;
  tbody.innerHTML = filtered.length ? filtered.map(inv => {
    const tax = parseFloat(inv.amount) * inv.tax / 100;
    const total = parseFloat(inv.amount) + tax;
    const statusClass = {
      'Paid':'badge-success','Unpaid':'badge-warning','Overdue':'badge-danger',
      'Accepted':'badge-info','Rejected':'badge-danger','Draft':'badge-secondary'
    }[inv.status] || 'badge-warning';
    return `
      <tr>
        <td><strong>${inv.id}</strong></td>
        <td>
          <strong>${inv.client}</strong><br>
          <span style="font-size:12px;color:#6c7a8d;">${inv.company}</span>
        </td>
        <td>${inv.service?.substring(0, 35)}${inv.service?.length > 35 ? '...' : ''}</td>
        <td>₹${total.toLocaleString('en-IN', {minimumFractionDigits:2})}</td>
        <td>${inv.date}</td>
        <td>${inv.dueDate}</td>
        <td><span class="badge ${statusClass}">${inv.status}</span></td>
        <td>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            <button class="btn-icon" onclick="viewInvoice('${inv.id}')" title="View Invoice">👁️</button>
            <button class="btn-icon" onclick="editInvoice('${inv.id}')" title="Edit Invoice" style="background:#dbeafe;color:#1d4ed8">✏️</button>
            ${inv.status !== 'Paid' && inv.status !== 'Accepted' ? `<button class="btn-icon" onclick="acceptInvoice('${inv.id}')" title="Accept" style="background:#dcfce7;color:#16a34a">✅</button>` : ''}
            ${inv.status !== 'Rejected' && inv.status !== 'Paid' ? `<button class="btn-icon" onclick="rejectInvoice('${inv.id}')" title="Reject" style="background:#fee2e2;color:#dc2626">❌</button>` : ''}
            ${inv.status !== 'Paid' ? `<button class="btn-icon" onclick="markPaid('${inv.id}')" title="Mark as Paid" style="background:#fef9c3;color:#b45309">💰</button>` : ''}
            <button class="btn-icon" onclick="deleteInvoice('${inv.id}')" title="Delete" style="background:#fee2e2;color:#ef4444">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  }).join('') : `<tr><td colspan="8" style="text-align:center;padding:40px;color:#6c7a8d;">No invoices found</td></tr>`;
}

function addInvoiceModal() {
  currentInvoiceItems = [{ desc: '', qty: 1, rate: 0 }];
  ['iClient','iService','iNotes','iDiscount','iGst'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  document.getElementById('invoiceId').value = '';
  document.getElementById('iDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('iDueDate').value = new Date(Date.now() + 15*24*60*60*1000).toISOString().split('T')[0];
  renderInvoiceItems();
  openModal('invoiceModal');
}

function renderInvoiceItems() {
  const container = document.getElementById('invoiceItems');
  if (!container) return;
  container.innerHTML = currentInvoiceItems.map((item, i) => `
    <div style="display:grid;grid-template-columns:1fr auto auto auto;gap:10px;margin-bottom:10px;align-items:center;">
      <input class="form-control" placeholder="Service/Description" value="${item.desc}" onchange="currentInvoiceItems[${i}].desc=this.value;calcInvoiceTotal()">
      <input class="form-control" type="number" placeholder="Qty" value="${item.qty}" style="width:70px;" onchange="currentInvoiceItems[${i}].qty=parseInt(this.value)||1;calcInvoiceTotal()">
      <input class="form-control" type="number" placeholder="Rate (₹)" value="${item.rate}" style="width:120px;" onchange="currentInvoiceItems[${i}].rate=parseFloat(this.value)||0;calcInvoiceTotal()">
      <button class="btn-icon" onclick="removeInvoiceItem(${i})" style="padding:8px;">✕</button>
    </div>
  `).join('');
  calcInvoiceTotal();
}

function addInvoiceItem() {
  currentInvoiceItems.push({ desc: '', qty: 1, rate: 0 });
  renderInvoiceItems();
}

function removeInvoiceItem(i) {
  currentInvoiceItems.splice(i, 1);
  if (currentInvoiceItems.length === 0) currentInvoiceItems.push({ desc: '', qty: 1, rate: 0 });
  renderInvoiceItems();
}

function calcInvoiceTotal() {
  const subtotal = currentInvoiceItems.reduce((s, i) => s + i.qty * i.rate, 0);
  const taxRate = parseFloat(document.getElementById('iTax')?.value || 18);
  const tax = subtotal * taxRate / 100;
  const total = subtotal + tax;
  const el = document.getElementById('invoiceTotalDisplay');
  if (el) el.innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
    <div class="total-row"><span>GST (${taxRate}%)</span><span>₹${tax.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
    <div class="total-row"><span>Total</span><span>₹${total.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
  `;
}

function saveInvoice() {
  const id = document.getElementById('invoiceId').value || 'INV' + String(Date.now()).slice(-4);
  const subtotal = currentInvoiceItems.reduce((s, i) => s + i.qty * i.rate, 0);
  const taxRate = parseFloat(document.getElementById('iTax').value || 18);
  const data = {
    id,
    client: document.getElementById('iClient').value,
    company: document.getElementById('iCompany').value,
    clientAddress: document.getElementById('iClientAddress').value,
    service: currentInvoiceItems.map(i => i.desc).filter(Boolean).join(', ') || 'Legal Service',
    amount: subtotal,
    tax: taxRate,
    items: JSON.parse(JSON.stringify(currentInvoiceItems)),
    date: document.getElementById('iDate').value,
    dueDate: document.getElementById('iDueDate').value,
    status: document.getElementById('iStatus').value,
    notes: document.getElementById('iNotes').value,
    paidDate: '',
  };

  if (!data.client) { alert('Client name required'); return; }

  const idx = APP.invoices.findIndex(x => x.id === id);
  if (idx >= 0) APP.invoices[idx] = data;
  else APP.invoices.push(data);

  saveData('invoices');
  closeModal('invoiceModal');
  renderInvoices();
  showToast('Invoice saved!');
}

function viewInvoice(id) {
  const inv = APP.invoices.find(x => x.id === id);
  if (!inv) return;
  const subtotal = parseFloat(inv.amount);
  const tax = subtotal * inv.tax / 100;
  const total = subtotal + tax;
  const s = APP.settings;
  const items = inv.items || [{ desc: inv.service, qty: 1, rate: inv.amount }];
  document.getElementById('invoicePreviewContent').innerHTML = generateDocHTML(inv, 'TAX INVOICE', items, subtotal, tax, total, s);
  openModal('invoicePreviewModal');
}

function editInvoice(id) {
  const inv = APP.invoices.find(x => x.id === id);
  if (!inv) return;
  currentInvoiceItems = JSON.parse(JSON.stringify(inv.items || [{ desc: inv.service, qty: 1, rate: inv.amount }]));
  document.getElementById('invoiceId').value = inv.id;
  document.getElementById('iClient').value = inv.client || '';
  document.getElementById('iCompany').value = inv.company || '';
  document.getElementById('iClientAddress').value = inv.clientAddress || '';
  document.getElementById('iDate').value = inv.date || '';
  document.getElementById('iDueDate').value = inv.dueDate || '';
  document.getElementById('iTax').value = inv.tax || 18;
  document.getElementById('iStatus').value = inv.status || 'Unpaid';
  document.getElementById('iNotes').value = inv.notes || '';
  renderInvoiceItems();
  openModal('invoiceModal');
}

function acceptInvoice(id) {
  const inv = APP.invoices.find(x => x.id === id);
  if (!inv) return;
  if (!confirm('Accept this invoice?')) return;
  inv.status = 'Accepted';
  inv.acceptedDate = new Date().toISOString().split('T')[0];
  saveData('invoices');
  renderInvoices();
  showToast('Invoice Accepted! ✅');
}

function rejectInvoice(id) {
  const reason = prompt('Reason for rejection (optional):');
  if (reason === null) return; // cancelled
  const inv = APP.invoices.find(x => x.id === id);
  if (!inv) return;
  inv.status = 'Rejected';
  inv.rejectedDate = new Date().toISOString().split('T')[0];
  inv.rejectionReason = reason || '';
  saveData('invoices');
  renderInvoices();
  showToast('Invoice Rejected', 'danger');
}

function generateDocHTML(doc, type, items, subtotal, tax, total, s) {
  const statusBadge = doc.status ? `<span style="display:inline-block;padding:4px 14px;border-radius:50px;background:${doc.status==='Paid'?'#dcfce7':doc.status==='Accepted'?'#dbeafe':'#fef9c3'};color:${doc.status==='Paid'?'#16a34a':doc.status==='Accepted'?'#1d4ed8':'#b45309'};font-size:12px;font-weight:700;">${doc.status}</span>` : '';
  return `
    <div class="invoice-preview" id="printDoc">
      <div class="invoice-head">
        <div>
          <h2>Legal Kamkaz</h2>
          <p>${s.address || '301, Maruti Nagar, Sanganer, Jaipur'}</p>
          <p>📞 ${s.phone || '8955555427, 7610005559'} | ✉ ${s.email || 'info@legalkamkaz.com'}</p>
          ${s.gst ? `<p>GSTIN: ${s.gst}</p>` : ''}
        </div>
        <div class="invoice-num">
          <span>${type}</span>
          <strong>${doc.id}</strong>
          <span style="margin-top:8px;">Date: ${doc.date}</span>
          ${doc.dueDate ? `<span>Due: ${doc.dueDate}</span>` : ''}
          ${doc.validTill ? `<span>Valid Till: ${doc.validTill}</span>` : ''}
          <div style="margin-top:8px;">${statusBadge}</div>
        </div>
      </div>
      <div class="invoice-info">
        <div>
          <h4>Bill To</h4>
          <strong>${doc.client}</strong>
          <p>${doc.company || ''}</p>
          ${doc.clientAddress ? `<p>${doc.clientAddress}</p>` : ''}
        </div>
        <div>
          <h4>Service Details</h4>
          <p>${doc.service}</p>
          ${doc.notes ? `<p style="margin-top:8px;font-style:italic;color:#6c7a8d;">${doc.notes}</p>` : ''}
        </div>
      </div>
      <div class="invoice-table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Description</th>
              <th>Qty</th>
              <th>Rate (₹)</th>
              <th>Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((item, i) => `
              <tr>
                <td>${i+1}</td>
                <td>${item.desc || 'Service'}</td>
                <td>${item.qty}</td>
                <td>${parseFloat(item.rate).toLocaleString('en-IN', {minimumFractionDigits:2})}</td>
                <td><strong>${(item.qty * item.rate).toLocaleString('en-IN', {minimumFractionDigits:2})}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="invoice-totals">
        <div class="totals-box">
          <div class="total-row"><span>Subtotal</span><span>₹${subtotal.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
          <div class="total-row"><span>GST (${doc.tax}%)</span><span>₹${tax.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
          <div class="total-row"><span>Total Amount</span><span>₹${total.toLocaleString('en-IN', {minimumFractionDigits:2})}</span></div>
        </div>
      </div>
      <div class="invoice-footer">
        <p>Thank you for choosing Legal Kamkaz! | All disputes subject to Jaipur jurisdiction only.</p>
        <p style="margin-top:4px;">Bank: ABC Bank | A/C: XXXXXXXXXX | IFSC: ABCD0001234</p>
      </div>
    </div>
  `;
}

function printDoc() {
  const el = document.getElementById('printDoc');
  if (!el) return;
  const w = window.open('', '_blank');
  w.document.write(`<html><head><title>Legal Kamkaz Document</title>
  <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    *{margin:0;padding:0;box-sizing:border-box;}
    body{font-family:'Nunito',sans-serif;padding:20px;}
    .invoice-preview{border:1px solid #e1e8f0;border-radius:12px;overflow:hidden;}
    .invoice-head{background:linear-gradient(135deg,#00BCD4,#1565C0);padding:24px 28px;color:#fff;display:flex;justify-content:space-between;}
    .invoice-head h2{font-family:'Rajdhani',sans-serif;font-size:1.8rem;font-weight:700;}
    .invoice-num{text-align:right;}
    .invoice-num span{font-size:12px;opacity:0.8;display:block;}
    .invoice-num strong{font-size:1.3rem;font-family:'Rajdhani',sans-serif;}
    .invoice-info{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:20px 28px;border-bottom:1px solid #e1e8f0;}
    .invoice-info h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6c7a8d;margin-bottom:6px;}
    table{width:100%;border-collapse:collapse;}
    th{background:#f0f4f8;padding:10px 16px;text-align:left;font-size:12px;text-transform:uppercase;}
    td{padding:10px 16px;border-bottom:1px solid #f0f4f8;}
    .invoice-table{padding:0 28px 20px;}
    .totals-box{border:1px solid #e1e8f0;border-radius:8px;overflow:hidden;min-width:260px;}
    .total-row{display:flex;justify-content:space-between;padding:9px 14px;font-size:13px;border-bottom:1px solid #e1e8f0;}
    .total-row:last-child{border-bottom:none;background:linear-gradient(135deg,#00BCD4,#1565C0);color:#fff;font-weight:700;}
    .invoice-totals{padding:0 28px 20px;display:flex;justify-content:flex-end;}
    .invoice-footer{padding:16px 28px;background:#f0f4f8;font-size:12px;color:#6c7a8d;text-align:center;}
    @media print{body{padding:0;}.invoice-preview{border:none;}}
  </style></head><body>`);
  w.document.write(el.outerHTML);
  w.document.write('</body></html>');
  w.document.close();
  w.print();
}

function markPaid(id) {
  const inv = APP.invoices.find(x => x.id === id);
  if (!inv) return;
  inv.status = 'Paid';
  inv.paidDate = new Date().toISOString().split('T')[0];
  saveData('invoices');
  renderInvoices();
  showToast('Invoice marked as paid!', 'success');
}

function deleteInvoice(id) {
  if (!confirm('Delete this invoice?')) return;
  APP.invoices = APP.invoices.filter(x => x.id !== id);
  saveData('invoices');
  renderInvoices();
  showToast('Invoice deleted', 'danger');
}

// ========= EMPLOYEES =========
function renderEmployees() {
  const container = document.getElementById('emp-grid');
  if (!container) return;
  container.innerHTML = APP.employees.map(e => `
    <div class="emp-card">
      <div class="emp-avatar">${e.name[0]}</div>
      <h4>${e.name}</h4>
      <div class="role">${e.role}</div>
      <div class="dept" style="margin-top:8px;">
        <span class="badge badge-primary">${e.dept}</span>
      </div>
      <div style="font-size:12.5px;color:#6c7a8d;margin:8px 0;">
        📧 ${e.email}<br>📞 ${e.phone}
      </div>
      <span class="badge ${e.status === 'Active' ? 'badge-success' : 'badge-gray'}">${e.status}</span>
      <div class="stats">
        <div class="stat-mini"><strong>${e.tasks || 0}</strong><span>Tasks</span></div>
        <div class="stat-mini"><strong>₹${(e.salary/1000).toFixed(0)}K</strong><span>Salary</span></div>
        <div class="stat-mini"><strong>${e.joinDate?.split('-')[0]}</strong><span>Year</span></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:14px;justify-content:center;">
        <button class="btn btn-outline btn-sm" onclick="editEmployee('${e.id}')">Edit</button>
        <button class="btn btn-sm" style="background:#fee2e2;color:#b91c1c;" onclick="deleteEmployee('${e.id}')">Delete</button>
      </div>
    </div>
  `).join('') || '<p style="color:#6c7a8d;grid-column:1/-1;text-align:center;padding:40px;">No employees found</p>';
}

function addEmployeeModal() {
  ['empId','empName','empRole','empDept','empEmail','empPhone','empPass'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  document.getElementById('empId').value = '';
  document.getElementById('empModalTitle').textContent = 'Add Employee';
  openModal('empModal');
}

function editEmployee(id) {
  const e = APP.employees.find(x => x.id === id);
  if (!e) return;
  document.getElementById('empId').value = id;
  document.getElementById('empName').value = e.name;
  document.getElementById('empRole').value = e.role;
  document.getElementById('empDept').value = e.dept;
  document.getElementById('empEmail').value = e.email;
  document.getElementById('empPhone').value = e.phone;
  document.getElementById('empSalary').value = e.salary;
  document.getElementById('empJoin').value = e.joinDate;
  document.getElementById('empStatus').value = e.status;
  document.getElementById('empModalTitle').textContent = 'Edit Employee';
  openModal('empModal');
}

function saveEmployee() {
  const id = document.getElementById('empId').value;
  const data = {
    id: id || 'E' + String(Date.now()).slice(-4),
    name: document.getElementById('empName').value,
    role: document.getElementById('empRole').value,
    dept: document.getElementById('empDept').value,
    email: document.getElementById('empEmail').value,
    phone: document.getElementById('empPhone').value,
    salary: parseFloat(document.getElementById('empSalary').value) || 0,
    joinDate: document.getElementById('empJoin').value,
    status: document.getElementById('empStatus').value,
    tasks: 0,
  };
  if (!data.name) { alert('Name required'); return; }
  if (id) {
    const idx = APP.employees.findIndex(x => x.id === id);
    APP.employees[idx] = { ...APP.employees[idx], ...data };
  } else {
    APP.employees.push(data);
  }
  saveData('employees');
  closeModal('empModal');
  renderEmployees();
  showToast('Employee saved!');
}

function deleteEmployee(id) {
  if (!confirm('Delete this employee?')) return;
  APP.employees = APP.employees.filter(x => x.id !== id);
  saveData('employees');
  renderEmployees();
  showToast('Employee deleted', 'danger');
}

// ========= TASKS =========
function renderTasks() {
  const tbody = document.getElementById('tasks-table');
  if (!tbody) return;
  tbody.innerHTML = APP.tasks.length ? APP.tasks.map(t => `
    <tr>
      <td>${t.id}</td>
      <td><strong>${t.title}</strong></td>
      <td>${t.client}</td>
      <td>${t.assignee}</td>
      <td>${t.deadline}</td>
      <td><span class="badge ${t.priority === 'High' ? 'badge-danger' : t.priority === 'Medium' ? 'badge-warning' : 'badge-info'}">${t.priority}</span></td>
      <td><span class="badge ${t.status === 'Done' ? 'badge-success' : t.status === 'In Progress' ? 'badge-info' : 'badge-gray'}">${t.status}</span></td>
      <td>
        <button class="btn-icon" onclick="deleteTask('${t.id}')">🗑️</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="8" style="text-align:center;padding:40px;color:#6c7a8d;">No tasks found. Add your first task!</td></tr>`;
}

function addTaskModal() {
  ['taskTitle','taskClient','taskDue','taskAssigned','taskNotes'].forEach(id=>{const e=document.getElementById(id);if(e)e.value=''});
  document.getElementById('taskDeadline').value = new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0];
  openModal('taskModal');
}

function saveTask() {
  const data = {
    id: 'T' + String(Date.now()).slice(-4),
    title: document.getElementById('taskTitle').value,
    client: document.getElementById('taskClient').value,
    assignee: document.getElementById('taskAssignee').value,
    deadline: document.getElementById('taskDeadline').value,
    priority: document.getElementById('taskPriority').value,
    status: document.getElementById('taskStatus').value,
  };
  if (!data.title) { alert('Task title required'); return; }
  APP.tasks.push(data);
  saveData('tasks');
  closeModal('taskModal');
  renderTasks();
  showToast('Task added!');
}

function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  APP.tasks = APP.tasks.filter(x => x.id !== id);
  saveData('tasks');
  renderTasks();
}

// ========= SETTINGS =========
function saveSettings() {
  APP.settings.firm = document.getElementById('sFirm').value;
  APP.settings.address = document.getElementById('sAddress').value;
  APP.settings.phone = document.getElementById('sPhone').value;
  APP.settings.email = document.getElementById('sEmail').value;
  APP.settings.gst = document.getElementById('sGST').value;
  saveData('settings');
  showToast('Settings saved!');
}

function loadSettings() {
  const s = APP.settings;
  if (document.getElementById('sFirm')) {
    document.getElementById('sFirm').value = s.firm || '';
    document.getElementById('sAddress').value = s.address || '';
    document.getElementById('sPhone').value = s.phone || '';
    document.getElementById('sEmail').value = s.email || '';
    document.getElementById('sGST').value = s.gst || '';
  }
}

// ========= MODAL HELPERS =========
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

// ========= TOAST =========
function showToast(msg, type = 'success') {
  const colors = { success: '#22c55e', danger: '#ef4444', warning: '#f59e0b', info: '#3b82f6' };
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;background:${colors[type]||colors.success};color:#fff;
    padding:12px 22px;border-radius:50px;font-weight:600;font-size:13.5px;
    box-shadow:0 8px 30px rgba(0,0,0,0.2);z-index:9999;
    animation:slideIn 0.3s ease both;
  `;
  toast.textContent = '✓ ' + msg;
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateY(20px)'; setTimeout(() => toast.remove(), 400); }, 2500);
}

const style = document.createElement('style');
style.textContent = `@keyframes slideIn{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}`;
document.head.appendChild(style);

// ========= INIT =========
document.addEventListener('DOMContentLoaded', () => {
  navigate('dashboard');
  loadSettings();
});

// ========================================
// FIREBASE INTEGRATION
// ========================================
// Firebase is loaded as module in index.html
// These functions are called from the module script

window.FB_READY = false;
window.FB_DB = null;

window.initFirebaseAdmin = function(db) {
  window.FB_DB = db;
  window.FB_READY = true;
  // Load Firebase data into settings fields
  loadFirebaseSettings();
  showToast('Firebase Connected! ✅', 'success');
};

// ---- WEBSITE SETTINGS (Firebase) ----
async function loadFirebaseSettings() {
  if(!window.FB_READY) return;
  try {
    const { getDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDoc(doc(window.FB_DB, "settings", "firm"));
    if(!snap.exists()) return;
    const s = snap.data();
    const fields = ['fbPhone1','fbPhone2','fbWhatsapp','fbEmail','fbAddressHO','fbAddressBranch','fbWorkingHours','fbFacebook','fbInstagram','fbLinkedin','fbTwitter'];
    const keys  = ['phone1','phone2','whatsapp','email','address_ho','address_branch','working_hours','facebook','instagram','linkedin','twitter'];
    fields.forEach((f,i) => { const el=document.getElementById(f); if(el && s[keys[i]]) el.value=s[keys[i]]; });
  } catch(e) { console.error(e); }
}

window.saveWebsiteSettings = async function() {
  if(!window.FB_READY) { showToast('Firebase not configured yet!', 'danger'); return; }
  try {
    const { setDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const data = {
      phone1: document.getElementById('fbPhone1').value,
      phone2: document.getElementById('fbPhone2').value,
      whatsapp: document.getElementById('fbWhatsapp').value,
      email: document.getElementById('fbEmail').value,
      address_ho: document.getElementById('fbAddressHO').value,
      address_branch: document.getElementById('fbAddressBranch').value,
      working_hours: document.getElementById('fbWorkingHours').value,
      facebook: document.getElementById('fbFacebook').value,
      instagram: document.getElementById('fbInstagram').value,
      linkedin: document.getElementById('fbLinkedin').value,
      twitter: document.getElementById('fbTwitter').value,
      updatedAt: new Date().toISOString()
    };
    await setDoc(doc(window.FB_DB, "settings", "firm"), data, { merge: true });
    showToast('Website settings saved to Firebase! ✅');
  } catch(e) { showToast('Error saving: ' + e.message, 'danger'); }
};

// ---- TESTIMONIALS (Firebase) ----
window.loadFBTestimonials = async function() {
  if(!window.FB_READY) { document.getElementById('fbTestimonialsList').innerHTML = '<p style="color:#ef4444;padding:20px">Firebase not configured. Add your config in js/firebase-config.js</p>'; return; }
  try {
    const { getDocs, collection, orderBy, query } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDocs(query(collection(window.FB_DB,"testimonials"), orderBy("createdAt","desc")));
    const list = document.getElementById('fbTestimonialsList');
    if(snap.empty) { list.innerHTML = '<p style="color:#64748b;padding:20px;text-align:center">No testimonials yet. Add your first one!</p>'; return; }
    list.innerHTML = `<table><thead><tr><th>Name</th><th>Company</th><th>Rating</th><th>Review</th><th>Status</th><th>Actions</th></tr></thead><tbody>` +
      snap.docs.map(d => {
        const t = d.data();
        return `<tr>
          <td><strong>${t.name}</strong></td>
          <td>${t.company||'–'}</td>
          <td>${'★'.repeat(parseInt(t.rating)||5)}</td>
          <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.text}</td>
          <td><span class="badge ${t.active?'badge-success':'badge-danger'}">${t.active?'Active':'Hidden'}</span></td>
          <td>
            <button class="btn btn-sm btn-warning" onclick="toggleFBItem('testimonials','${d.id}','active',${t.active})"><i class="fas fa-eye${t.active?'-slash':''}"></i></button>
            <button class="btn btn-sm btn-danger" onclick="deleteFBItem('testimonials','${d.id}',loadFBTestimonials)"><i class="fas fa-trash"></i></button>
          </td>
        </tr>`;
      }).join('') + `</tbody></table>`;
  } catch(e) { showToast('Error loading testimonials: ' + e.message, 'danger'); }
};

window.addFBTestimonial = async function() {
  if(!window.FB_READY) { showToast('Firebase not configured!','danger'); return; }
  const name = document.getElementById('fbTName').value.trim();
  const company = document.getElementById('fbTCompany').value.trim();
  const rating = document.getElementById('fbTRating').value;
  const text = document.getElementById('fbTText').value.trim();
  if(!name||!text) { showToast('Name and review are required','danger'); return; }
  try {
    const { addDoc, collection } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    await addDoc(collection(window.FB_DB,"testimonials"), { name, company, rating: parseInt(rating), text, active: true, createdAt: new Date().toISOString() });
    document.getElementById('fbTName').value=''; document.getElementById('fbTCompany').value=''; document.getElementById('fbTText').value='';
    showToast('Testimonial added! Will show on website ✅');
    loadFBTestimonials();
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};

// ---- BLOG POSTS (Firebase) ----
window.loadFBBlogs = async function() {
  if(!window.FB_READY) { document.getElementById('fbBlogsList').innerHTML = '<p style="color:#ef4444;padding:20px">Firebase not configured.</p>'; return; }
  try {
    const { getDocs, collection, orderBy, query } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDocs(query(collection(window.FB_DB,"blogs"), orderBy("createdAt","desc")));
    const list = document.getElementById('fbBlogsList');
    if(snap.empty) { list.innerHTML = '<p style="color:#64748b;padding:20px;text-align:center">No blog posts yet.</p>'; return; }
    list.innerHTML = `<table><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Author</th><th>Status</th><th>Actions</th></tr></thead><tbody>` +
      snap.docs.map(d => {
        const b = d.data();
        return `<tr>
          <td><strong>${b.title}</strong></td>
          <td><span class="badge badge-info">${b.category||'General'}</span></td>
          <td>${b.date||'–'}</td>
          <td>${b.author||'–'}</td>
          <td><span class="badge ${b.active?'badge-success':'badge-warning'}">${b.active?'Published':'Draft'}</span></td>
          <td>
            <button class="btn btn-sm btn-warning" onclick="toggleFBItem('blogs','${d.id}','active',${b.active})"><i class="fas fa-${b.active?'eye-slash':'eye'}"></i></button>
            <button class="btn btn-sm btn-danger" onclick="deleteFBItem('blogs','${d.id}',loadFBBlogs)"><i class="fas fa-trash"></i></button>
          </td>
        </tr>`;
      }).join('') + '</tbody></table>';
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};

window.addFBBlog = async function() {
  if(!window.FB_READY) { showToast('Firebase not configured!','danger'); return; }
  const title = document.getElementById('fbBTitle').value.trim();
  const category = document.getElementById('fbBCategory').value;
  const date = document.getElementById('fbBDate').value;
  const author = document.getElementById('fbBAuthor').value.trim();
  const excerpt = document.getElementById('fbBExcerpt').value.trim();
  const content = document.getElementById('fbBContent').value.trim();
  if(!title||!content) { showToast('Title and content required','danger'); return; }
  try {
    const { addDoc, collection } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    await addDoc(collection(window.FB_DB,"blogs"), { title, category, date: date || new Date().toLocaleDateString('en-IN'), author, excerpt, content, active: true, createdAt: new Date().toISOString() });
    ['fbBTitle','fbBAuthor','fbBExcerpt','fbBContent'].forEach(id => document.getElementById(id).value='');
    showToast('Blog post published! Will show on website ✅');
    loadFBBlogs();
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};

// ---- LEGAL DOCUMENTS (Firebase) ----
window.loadFBLegalDocs = async function() {
  if(!window.FB_READY) { document.getElementById('fbLegalDocsList').innerHTML = '<p style="color:#ef4444;padding:20px">Firebase not configured.</p>'; return; }
  try {
    const { getDocs, collection, orderBy, query } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    const snap = await getDocs(query(collection(window.FB_DB,"legal_docs"), orderBy("createdAt","desc")));
    const list = document.getElementById('fbLegalDocsList');
    if(snap.empty) { list.innerHTML = '<p style="color:#64748b;padding:20px;text-align:center">No documents yet.</p>'; return; }
    list.innerHTML = `<table><thead><tr><th>Title</th><th>Type</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead><tbody>` +
      snap.docs.map(d => {
        const ld = d.data();
        return `<tr>
          <td><strong>${ld.icon||'📜'} ${ld.title}</strong></td>
          <td><span class="badge badge-info">${ld.type||'Document'}</span></td>
          <td>${ld.description||'–'}</td>
          <td><span class="badge ${ld.active?'badge-success':'badge-warning'}">${ld.active?'Visible':'Hidden'}</span></td>
          <td>
            <button class="btn btn-sm btn-warning" onclick="toggleFBItem('legal_docs','${d.id}','active',${ld.active})"><i class="fas fa-${ld.active?'eye-slash':'eye'}"></i></button>
            <button class="btn btn-sm btn-danger" onclick="deleteFBItem('legal_docs','${d.id}',loadFBLegalDocs)"><i class="fas fa-trash"></i></button>
          </td>
        </tr>`;
      }).join('') + '</tbody></table>';
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};

window.addFBLegalDoc = async function() {
  if(!window.FB_READY) { showToast('Firebase not configured!','danger'); return; }
  const title = document.getElementById('fbLDTitle').value.trim();
  const type = document.getElementById('fbLDType').value.trim();
  const icon = document.getElementById('fbLDIcon').value.trim() || '📜';
  const description = document.getElementById('fbLDDesc').value.trim();
  if(!title) { showToast('Title is required','danger'); return; }
  try {
    const { addDoc, collection } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    await addDoc(collection(window.FB_DB,"legal_docs"), { title, type, icon, description, active: true, createdAt: new Date().toISOString() });
    ['fbLDTitle','fbLDType','fbLDDesc'].forEach(id => document.getElementById(id).value='');
    showToast('Legal document added! Will show on website ✅');
    loadFBLegalDocs();
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};

// ---- GENERIC HELPERS ----
window.toggleFBItem = async function(colName, id, field, current) {
  if(!window.FB_READY) return;
  try {
    const { updateDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    await updateDoc(doc(window.FB_DB, colName, id), { [field]: !current });
    if(colName==='testimonials') loadFBTestimonials();
    else if(colName==='blogs') loadFBBlogs();
    else if(colName==='legal_docs') loadFBLegalDocs();
    showToast('Updated!');
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};

window.deleteFBItem = async function(colName, id, reloadFn) {
  if(!confirm('Delete this item from website?')) return;
  if(!window.FB_READY) return;
  try {
    const { deleteDoc, doc } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");
    await deleteDoc(doc(window.FB_DB, colName, id));
    reloadFn();
    showToast('Deleted!');
  } catch(e) { showToast('Error: '+e.message,'danger'); }
};
