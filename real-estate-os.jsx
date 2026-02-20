import { useState, useEffect } from "react";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_PROJECTS = [
  { id: 1, name: "Skyline Residences", location: "Banjara Hills, Hyderabad", type: "Apartment", status: "Ongoing", units: 120, available: 45, launched: "2024-01-15" },
  { id: 2, name: "Green Valley Villas", location: "Jubilee Hills, Hyderabad", type: "Villa", status: "Upcoming", units: 40, available: 40, launched: "2025-03-01" },
  { id: 3, name: "Horizon Plots", location: "Shamshabad, Hyderabad", type: "Plot", status: "Completed", units: 200, available: 12, launched: "2022-06-10" },
];

const MOCK_LEADS = [
  { id: 1, name: "Arjun Mehta", phone: "9876543210", email: "arjun@email.com", source: "Website", budget: "80L", project: "Skyline Residences", stage: "Site Visit", assigned: "Priya S.", date: "2025-02-10" },
  { id: 2, name: "Sunita Rao", phone: "9123456780", email: "sunita@email.com", source: "Referral", budget: "1.2Cr", project: "Green Valley Villas", stage: "Negotiation", assigned: "Rahul K.", date: "2025-02-12" },
  { id: 3, name: "Deepak Verma", phone: "9988776655", email: "deepak@email.com", source: "Channel Partner", budget: "45L", project: "Horizon Plots", stage: "New", assigned: "Priya S.", date: "2025-02-15" },
  { id: 4, name: "Kavitha Nair", phone: "9871234560", email: "kavitha@email.com", source: "Facebook", budget: "95L", project: "Skyline Residences", stage: "Contacted", assigned: "Amit T.", date: "2025-02-17" },
  { id: 5, name: "Ravi Kumar", phone: "9001234567", email: "ravi@email.com", source: "Google Ads", budget: "60L", project: "Horizon Plots", stage: "Booking", assigned: "Rahul K.", date: "2025-02-18" },
];

const MOCK_BOOKINGS = [
  { id: "BK001", customer: "Arjun Mehta", unit: "A-304", project: "Skyline Residences", price: 8200000, token: 200000, status: "Confirmed", date: "2025-02-14", partner: "Proptech Realty", exec: "Priya S." },
  { id: "BK002", customer: "Ravi Kumar", unit: "Plot-47", project: "Horizon Plots", price: 5500000, token: 100000, status: "Draft", date: "2025-02-18", partner: "-", exec: "Rahul K." },
];

const MOCK_UNITS = [
  { id: 1, number: "A-101", type: "2BHK", area: 1100, floor: 1, facing: "East", price: 7500000, status: "Available", project: "Skyline Residences" },
  { id: 2, number: "A-201", type: "3BHK", area: 1550, floor: 2, facing: "North", price: 10500000, status: "Booked", project: "Skyline Residences" },
  { id: 3, number: "A-304", type: "2BHK", area: 1150, floor: 3, facing: "West", price: 8200000, status: "Sold", project: "Skyline Residences" },
  { id: 4, number: "V-01", type: "4BHK Villa", area: 3200, floor: 0, facing: "North-East", price: 25000000, status: "Available", project: "Green Valley Villas" },
  { id: 5, number: "Plot-47", type: "Corner Plot", area: 300, floor: 0, facing: "North", price: 5500000, status: "Blocked", project: "Horizon Plots" },
];

const MOCK_PARTNERS = [
  { id: 1, company: "Proptech Realty", contact: "Suresh Babu", commission: 2.5, gst: "36AABCP1234Q1Z1", status: "Active", bookings: 8, earned: 180000 },
  { id: 2, company: "Dream Homes Agency", contact: "Leela Kumari", commission: 2, gst: "36AABDH5678Q1Z2", status: "Active", bookings: 4, earned: 90000 },
];

const MOCK_PAYMENTS = [
  { id: 1, booking: "BK001", customer: "Arjun Mehta", milestone: "Token", amount: 200000, due: "2025-02-14", paid: "2025-02-14", mode: "UPI", ref: "UPI12345", status: "Paid" },
  { id: 2, booking: "BK001", customer: "Arjun Mehta", milestone: "Agreement (20%)", amount: 1440000, due: "2025-03-14", paid: null, mode: null, ref: null, status: "Pending" },
  { id: 3, booking: "BK001", customer: "Arjun Mehta", milestone: "Slab (30%)", amount: 2160000, due: "2025-06-14", paid: null, mode: null, ref: null, status: "Upcoming" },
];

const LEAD_STAGES = ["New", "Contacted", "Site Visit", "Negotiation", "Booking", "Lost"];
const STAGE_COLORS = { New: "#6366f1", Contacted: "#f59e0b", "Site Visit": "#10b981", Negotiation: "#ef4444", Booking: "#14b8a6", Lost: "#6b7280" };

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    dashboard: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    leads: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
    inventory: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    bookings: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    payments: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
    partners: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    projects: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
    plus: "M12 4v16m8-8H4",
    search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    bell: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
    user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    chevron: "M9 5l7 7-7 7",
    check: "M5 13l4 4L19 7",
    x: "M6 18L18 6M6 6l12 12",
    trend_up: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
    building: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
    filter: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z",
  };
  return (
    <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name] || icons.dashboard} />
    </svg>
  );
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => "₹" + (n >= 10000000 ? (n / 10000000).toFixed(2) + "Cr" : n >= 100000 ? (n / 100000).toFixed(1) + "L" : n.toLocaleString("en-IN"));
const statusColor = { Available: "#10b981", Booked: "#f59e0b", Sold: "#6366f1", Blocked: "#ef4444" };
const bookingStatusColor = { Confirmed: "#10b981", Draft: "#f59e0b", Cancelled: "#ef4444" };
const payStatusColor = { Paid: "#10b981", Pending: "#ef4444", Upcoming: "#94a3b8" };

// ─── Components ───────────────────────────────────────────────────────────────
const Badge = ({ label, color }) => (
  <span style={{ background: color + "22", color, padding: "2px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, letterSpacing: 0.3 }}>{label}</span>
);

const StatCard = ({ label, value, sub, icon, accent }) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", display: "flex", alignItems: "flex-start", gap: 16, transition: "box-shadow .2s" }}>
    <div style={{ background: accent + "18", borderRadius: 12, padding: 12, color: accent, flexShrink: 0 }}>
      <Icon name={icon} size={22} />
    </div>
    <div>
      <div style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500, marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#0f172a", fontFamily: "'Sora', sans-serif", lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>{sub}</div>}
    </div>
  </div>
);

const Modal = ({ title, children, onClose }) => (
  <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={onClose}>
    <div style={{ background: "#fff", borderRadius: 20, padding: 32, width: 520, maxHeight: "80vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(0,0,0,0.18)" }} onClick={e => e.stopPropagation()}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>{title}</h2>
        <button onClick={onClose} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, padding: "6px 8px", cursor: "pointer", color: "#64748b" }}><Icon name="x" size={16} /></button>
      </div>
      {children}
    </div>
  </div>
);

const FormField = ({ label, type = "text", options, value, onChange }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>{label}</label>
    {type === "select" ? (
      <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", color: "#0f172a", background: "#f8fafc", fontFamily: "inherit" }}>
        <option value="">Select...</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    ) : (
      <input type={type} value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", color: "#0f172a", background: "#f8fafc", boxSizing: "border-box", fontFamily: "inherit" }} />
    )}
  </div>
);

// ─── PAGES ────────────────────────────────────────────────────────────────────

// Dashboard
const Dashboard = () => {
  const pipeline = LEAD_STAGES.slice(0, -1).map(s => ({ stage: s, count: MOCK_LEADS.filter(l => l.stage === s).length }));
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Good morning, Admin 👋</h1>
        <p style={{ margin: "6px 0 0", color: "#64748b", fontSize: 15 }}>Here's what's happening across your projects today.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginBottom: 28 }}>
        <StatCard label="Total Leads" value={MOCK_LEADS.length} sub="+3 this week" icon="leads" accent="#6366f1" />
        <StatCard label="Active Bookings" value={MOCK_BOOKINGS.length} sub="₹1.37Cr value" icon="bookings" accent="#10b981" />
        <StatCard label="Inventory Available" value="97 units" sub="Out of 360 total" icon="inventory" accent="#f59e0b" />
        <StatCard label="Revenue (MTD)" value="₹2.1Cr" sub="Goal: ₹5Cr" icon="payments" accent="#ef4444" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
          <h3 style={{ margin: "0 0 20px", fontFamily: "'Sora', sans-serif", fontSize: 16, color: "#0f172a" }}>Lead Pipeline</h3>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            {pipeline.map(({ stage, count }) => (
              <div key={stage} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ background: STAGE_COLORS[stage], borderRadius: "8px 8px 0 0", height: Math.max(count * 28, 20), transition: "height .5s", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 15 }}>{count}</div>
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 8, fontWeight: 500 }}>{stage}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
          <h3 style={{ margin: "0 0 20px", fontFamily: "'Sora', sans-serif", fontSize: 16, color: "#0f172a" }}>Inventory Status</h3>
          {[["Available", 97, "#10b981"], ["Booked", 180, "#f59e0b"], ["Sold", 71, "#6366f1"], ["Blocked", 12, "#ef4444"]].map(([label, n, c]) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>{label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{n}</span>
              </div>
              <div style={{ background: "#f1f5f9", borderRadius: 99, height: 7, overflow: "hidden" }}>
                <div style={{ background: c, width: `${(n / 360) * 100}%`, height: "100%", borderRadius: 99 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
        <h3 style={{ margin: "0 0 16px", fontFamily: "'Sora', sans-serif", fontSize: 16, color: "#0f172a" }}>Recent Activity</h3>
        {[
          { msg: "New lead Arjun Mehta assigned to Priya S.", time: "2 hrs ago", color: "#6366f1" },
          { msg: "Booking BK001 confirmed — Unit A-304, Skyline Residences", time: "5 hrs ago", color: "#10b981" },
          { msg: "Payment of ₹2L received for BK001", time: "6 hrs ago", color: "#f59e0b" },
          { msg: "New channel partner Dream Homes Agency onboarded", time: "1 day ago", color: "#14b8a6" },
        ].map((a, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, flexShrink: 0 }} />
            <span style={{ flex: 1, fontSize: 14, color: "#334155" }}>{a.msg}</span>
            <span style={{ fontSize: 12, color: "#94a3b8" }}>{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Projects
const Projects = () => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", location: "", type: "Apartment", status: "Upcoming" });
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Projects</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>{MOCK_PROJECTS.length} projects registered</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <Icon name="plus" size={16} /> New Project
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
        {MOCK_PROJECTS.map(p => (
          <div key={p.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
            <div style={{ background: p.type === "Apartment" ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : p.type === "Villa" ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,#f59e0b,#d97706)", padding: "28px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ margin: 0, color: "#fff", fontFamily: "'Sora', sans-serif", fontSize: 18, fontWeight: 700 }}>{p.name}</h3>
                <Badge label={p.type} color="#fff" />
              </div>
              <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.8)", fontSize: 13 }}>{p.location}</p>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
                {[["Total", p.units], ["Available", p.available], ["Sold", p.units - p.available]].map(([l, v]) => (
                  <div key={l} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", fontFamily: "'Sora', sans-serif" }}>{v}</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#f1f5f9", borderRadius: 99, height: 6, marginBottom: 16 }}>
                <div style={{ background: "#6366f1", width: `${((p.units - p.available) / p.units) * 100}%`, height: "100%", borderRadius: 99 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Badge label={p.status} color={p.status === "Ongoing" ? "#10b981" : p.status === "Upcoming" ? "#6366f1" : "#94a3b8"} />
                <span style={{ fontSize: 12, color: "#94a3b8" }}>Launch: {p.launched}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title="New Project" onClose={() => setShowModal(false)}>
          <FormField label="Project Name" value={form.name} onChange={v => setForm({ ...form, name: v })} />
          <FormField label="Location" value={form.location} onChange={v => setForm({ ...form, location: v })} />
          <FormField label="Project Type" type="select" options={["Apartment", "Villa", "Plot"]} value={form.type} onChange={v => setForm({ ...form, type: v })} />
          <FormField label="Launch Date" type="date" value={form.launched} onChange={v => setForm({ ...form, launched: v })} />
          <FormField label="Status" type="select" options={["Upcoming", "Ongoing", "Completed"]} value={form.status} onChange={v => setForm({ ...form, status: v })} />
          <button onClick={() => setShowModal(false)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", width: "100%", fontSize: 15, marginTop: 8 }}>Create Project</button>
        </Modal>
      )}
    </div>
  );
};

// Leads
const Leads = () => {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", source: "Website", budget: "", project: "", stage: "New" });
  const filtered = MOCK_LEADS.filter(l =>
    (stageFilter === "All" || l.stage === stageFilter) &&
    (l.name.toLowerCase().includes(search.toLowerCase()) || l.phone.includes(search))
  );
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Leads</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>{MOCK_LEADS.length} total leads</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <Icon name="plus" size={16} /> Add Lead
        </button>
      </div>

      {/* Kanban Stage Pills */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["All", ...LEAD_STAGES].map(s => (
          <button key={s} onClick={() => setStageFilter(s)} style={{ padding: "6px 16px", borderRadius: 20, border: "1.5px solid", borderColor: stageFilter === s ? (STAGE_COLORS[s] || "#6366f1") : "#e2e8f0", background: stageFilter === s ? (STAGE_COLORS[s] || "#6366f1") + "18" : "#fff", color: stageFilter === s ? (STAGE_COLORS[s] || "#6366f1") : "#64748b", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{s}</button>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #f1f5f9", display: "flex", gap: 12 }}>
          <div style={{ position: "relative", flex: 1 }}>
            <div style={{ position: "absolute", left: 12, top: 10, color: "#94a3b8" }}><Icon name="search" size={16} /></div>
            <input placeholder="Search by name or phone..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: "10px 12px 10px 36px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["Name", "Contact", "Source", "Budget", "Project", "Stage", "Assigned", "Date"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((l, i) => (
              <tr key={l.id} style={{ borderTop: "1px solid #f1f5f9", background: i % 2 ? "#fafbfc" : "#fff" }}>
                <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{l.name}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{l.phone}<br />{l.email}</td>
                <td style={{ padding: "14px 16px" }}><Badge label={l.source} color="#6366f1" /></td>
                <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{l.budget}</td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#475569" }}>{l.project}</td>
                <td style={{ padding: "14px 16px" }}><Badge label={l.stage} color={STAGE_COLORS[l.stage]} /></td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{l.assigned}</td>
                <td style={{ padding: "14px 16px", fontSize: 12, color: "#94a3b8" }}>{l.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#94a3b8" }}>No leads found.</div>}
      </div>
      {showModal && (
        <Modal title="Add New Lead" onClose={() => setShowModal(false)}>
          <FormField label="Full Name" value={form.name} onChange={v => setForm({ ...form, name: v })} />
          <FormField label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} />
          <FormField label="Email" value={form.email} onChange={v => setForm({ ...form, email: v })} />
          <FormField label="Source" type="select" options={["Website", "Referral", "Facebook", "Google Ads", "Channel Partner", "Walk-In"]} value={form.source} onChange={v => setForm({ ...form, source: v })} />
          <FormField label="Budget" value={form.budget} onChange={v => setForm({ ...form, budget: v })} />
          <FormField label="Preferred Project" type="select" options={MOCK_PROJECTS.map(p => p.name)} value={form.project} onChange={v => setForm({ ...form, project: v })} />
          <button onClick={() => setShowModal(false)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", width: "100%", fontSize: 15, marginTop: 8 }}>Add Lead</button>
        </Modal>
      )}
    </div>
  );
};

// Inventory
const Inventory = () => {
  const [projectFilter, setProjectFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const filtered = MOCK_UNITS.filter(u =>
    (projectFilter === "All" || u.project === projectFilter) &&
    (statusFilter === "All" || u.status === statusFilter)
  );
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Inventory</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>{MOCK_UNITS.length} units across {MOCK_PROJECTS.length} projects</p>
        </div>
        <button style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <Icon name="plus" size={16} /> Add Unit
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginRight: 8 }}>Project:</span>
          {["All", ...MOCK_PROJECTS.map(p => p.name)].map(p => (
            <button key={p} onClick={() => setProjectFilter(p)} style={{ marginRight: 6, padding: "5px 12px", borderRadius: 20, border: "1.5px solid", borderColor: projectFilter === p ? "#6366f1" : "#e2e8f0", background: projectFilter === p ? "#eef2ff" : "#fff", color: projectFilter === p ? "#6366f1" : "#64748b", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{p.length > 16 ? p.slice(0, 16) + "…" : p}</button>
          ))}
        </div>
        <div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginRight: 8 }}>Status:</span>
          {["All", "Available", "Booked", "Sold", "Blocked"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} style={{ marginRight: 6, padding: "5px 12px", borderRadius: 20, border: "1.5px solid", borderColor: statusFilter === s ? (statusColor[s] || "#6366f1") : "#e2e8f0", background: statusFilter === s ? (statusColor[s] || "#6366f1") + "18" : "#fff", color: statusFilter === s ? (statusColor[s] || "#6366f1") : "#64748b", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{s}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {filtered.map(u => (
          <div key={u.id} style={{ background: "#fff", borderRadius: 14, padding: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: `1.5px solid ${statusColor[u.status]}33` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ fontWeight: 800, fontSize: 18, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>{u.number}</div>
              <Badge label={u.status} color={statusColor[u.status]} />
            </div>
            <div style={{ fontSize: 13, color: "#64748b", marginBottom: 4 }}>{u.type} • {u.area} sq.ft</div>
            {u.floor > 0 && <div style={{ fontSize: 13, color: "#64748b", marginBottom: 4 }}>Floor {u.floor} • {u.facing}</div>}
            <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 12 }}>{u.project}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", fontFamily: "'Sora', sans-serif" }}>{fmt(u.price)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Bookings
const Bookings = () => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ unit: "", customer: "", exec: "", partner: "", token: "" });
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Bookings</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>{MOCK_BOOKINGS.length} bookings</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <Icon name="plus" size={16} /> New Booking
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {MOCK_BOOKINGS.map(b => (
          <div key={b.id} style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ background: "#eef2ff", borderRadius: 12, padding: "12px 16px", textAlign: "center", minWidth: 72 }}>
              <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, color: "#6366f1", fontSize: 15 }}>{b.id}</div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{b.date}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: "#0f172a", marginBottom: 2 }}>{b.customer}</div>
              <div style={{ fontSize: 13, color: "#64748b" }}>Unit {b.unit} • {b.project}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Exec: {b.exec} {b.partner !== "-" ? `• CP: ${b.partner}` : ""}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, fontSize: 18, color: "#0f172a", fontFamily: "'Sora', sans-serif" }}>{fmt(b.price)}</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>Token: {fmt(b.token)}</div>
            </div>
            <div style={{ minWidth: 100 }}>
              <Badge label={b.status} color={bookingStatusColor[b.status]} />
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title="New Booking" onClose={() => setShowModal(false)}>
          <FormField label="Unit" type="select" options={MOCK_UNITS.filter(u => u.status === "Available").map(u => u.number)} value={form.unit} onChange={v => setForm({ ...form, unit: v })} />
          <FormField label="Customer Name" value={form.customer} onChange={v => setForm({ ...form, customer: v })} />
          <FormField label="Sales Executive" type="select" options={["Priya S.", "Rahul K.", "Amit T."]} value={form.exec} onChange={v => setForm({ ...form, exec: v })} />
          <FormField label="Channel Partner (Optional)" type="select" options={["None", ...MOCK_PARTNERS.map(p => p.company)]} value={form.partner} onChange={v => setForm({ ...form, partner: v })} />
          <FormField label="Token Amount (₹)" type="number" value={form.token} onChange={v => setForm({ ...form, token: v })} />
          <FormField label="Booking Date" type="date" value={form.date} onChange={v => setForm({ ...form, date: v })} />
          <button onClick={() => setShowModal(false)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", width: "100%", fontSize: 15, marginTop: 8 }}>Confirm Booking</button>
        </Modal>
      )}
    </div>
  );
};

// Payments
const Payments = () => (
  <div>
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Payment Tracking</h1>
      <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>Track milestones and outstanding amounts</p>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginBottom: 24 }}>
      <StatCard label="Total Collected" value="₹2L" sub="BK001" icon="payments" accent="#10b981" />
      <StatCard label="Pending" value="₹36L" sub="2 milestones" icon="payments" accent="#ef4444" />
      <StatCard label="Upcoming" value="₹2.16Cr" sub="Next: Slab" icon="payments" accent="#f59e0b" />
    </div>

    <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", overflow: "hidden" }}>
      <div style={{ padding: "16px 24px", borderBottom: "1px solid #f1f5f9", fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 15, color: "#0f172a" }}>
        Booking BK001 — Arjun Mehta (Unit A-304)
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f8fafc" }}>
            {["Milestone", "Amount", "Due Date", "Paid Date", "Mode", "Reference", "Status"].map(h => (
              <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOCK_PAYMENTS.map((p, i) => (
            <tr key={p.id} style={{ borderTop: "1px solid #f1f5f9", background: i % 2 ? "#fafbfc" : "#fff" }}>
              <td style={{ padding: "14px 16px", fontWeight: 600, color: "#0f172a", fontSize: 14 }}>{p.milestone}</td>
              <td style={{ padding: "14px 16px", fontWeight: 700, color: "#0f172a", fontSize: 14 }}>{fmt(p.amount)}</td>
              <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{p.due}</td>
              <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{p.paid || "—"}</td>
              <td style={{ padding: "14px 16px", fontSize: 13, color: "#475569" }}>{p.mode || "—"}</td>
              <td style={{ padding: "14px 16px", fontSize: 12, color: "#94a3b8" }}>{p.ref || "—"}</td>
              <td style={{ padding: "14px 16px" }}><Badge label={p.status} color={payStatusColor[p.status]} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ padding: "16px 24px", borderTop: "1px solid #f1f5f9", background: "#f8fafc", display: "flex", justifyContent: "flex-end", gap: 32 }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#94a3b8" }}>Total Price</div>
          <div style={{ fontWeight: 800, color: "#0f172a" }}>₹82L</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#94a3b8" }}>Paid</div>
          <div style={{ fontWeight: 800, color: "#10b981" }}>₹2L</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#94a3b8" }}>Pending</div>
          <div style={{ fontWeight: 800, color: "#ef4444" }}>₹80L</div>
        </div>
      </div>
    </div>
  </div>
);

// Channel Partners
const Partners = () => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ company: "", contact: "", commission: "", gst: "" });
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>Channel Partners</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 14 }}>{MOCK_PARTNERS.length} registered partners</p>
        </div>
        <button onClick={() => setShowModal(true)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <Icon name="plus" size={16} /> Add Partner
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18 }}>
        {MOCK_PARTNERS.map(p => (
          <div key={p.id} style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, fontFamily: "'Sora', sans-serif", color: "#0f172a" }}>{p.company}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>Contact: {p.contact}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>GST: {p.gst}</div>
              </div>
              <Badge label={p.status} color="#10b981" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, background: "#f8fafc", borderRadius: 12, padding: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>Commission</div>
                <div style={{ fontWeight: 800, fontSize: 18, color: "#6366f1", fontFamily: "'Sora', sans-serif" }}>{p.commission}%</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>Bookings</div>
                <div style={{ fontWeight: 800, fontSize: 18, color: "#0f172a", fontFamily: "'Sora', sans-serif" }}>{p.bookings}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>Earned</div>
                <div style={{ fontWeight: 800, fontSize: 18, color: "#10b981", fontFamily: "'Sora', sans-serif" }}>{fmt(p.earned)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title="Add Channel Partner" onClose={() => setShowModal(false)}>
          <FormField label="Company Name" value={form.company} onChange={v => setForm({ ...form, company: v })} />
          <FormField label="Contact Person" value={form.contact} onChange={v => setForm({ ...form, contact: v })} />
          <FormField label="Commission %" type="number" value={form.commission} onChange={v => setForm({ ...form, commission: v })} />
          <FormField label="GST Number" value={form.gst} onChange={v => setForm({ ...form, gst: v })} />
          <button onClick={() => setShowModal(false)} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", width: "100%", fontSize: 15, marginTop: 8 }}>Register Partner</button>
        </Modal>
      )}
    </div>
  );
};

// ─── APP SHELL ────────────────────────────────────────────────────────────────
const PAGES = [
  { key: "dashboard", label: "Dashboard", icon: "dashboard" },
  { key: "projects", label: "Projects", icon: "projects" },
  { key: "leads", label: "Leads", icon: "leads" },
  { key: "inventory", label: "Inventory", icon: "inventory" },
  { key: "bookings", label: "Bookings", icon: "bookings" },
  { key: "payments", label: "Payments", icon: "payments" },
  { key: "partners", label: "Channel Partners", icon: "partners" },
];

export default function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard />;
      case "projects": return <Projects />;
      case "leads": return <Leads />;
      case "inventory": return <Inventory />;
      case "bookings": return <Bookings />;
      case "payments": return <Payments />;
      case "partners": return <Partners />;
      default: return <Dashboard />;
    }
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "'DM Sans', sans-serif" }}>
        {/* Sidebar */}
        <div style={{ width: 240, background: "#0f172a", display: "flex", flexDirection: "column", position: "fixed", height: "100vh", zIndex: 100 }}>
          {/* Logo */}
          <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ background: "#6366f1", borderRadius: 10, padding: 8 }}><Icon name="building" size={18} /></div>
              <div>
                <div style={{ color: "#fff", fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 15, lineHeight: 1 }}>REOS</div>
                <div style={{ color: "#64748b", fontSize: 11, fontWeight: 500 }}>Real Estate OS</div>
              </div>
            </div>
          </div>

          {/* Tenant Badge */}
          <div style={{ margin: "12px 16px", background: "rgba(99,102,241,0.12)", borderRadius: 10, padding: "10px 14px" }}>
            <div style={{ fontSize: 11, color: "#6366f1", fontWeight: 700, marginBottom: 2 }}>TENANT</div>
            <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: 13 }}>Skyline Developers</div>
          </div>

          {/* Nav */}
          <nav style={{ flex: 1, padding: "8px 10px", overflowY: "auto" }}>
            {PAGES.map(p => (
              <button key={p.key} onClick={() => setPage(p.key)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10, border: "none", background: page === p.key ? "rgba(99,102,241,0.18)" : "transparent", color: page === p.key ? "#818cf8" : "#94a3b8", cursor: "pointer", marginBottom: 2, transition: "all .15s", fontSize: 14, fontWeight: page === p.key ? 700 : 500, textAlign: "left" }}>
                <Icon name={p.icon} size={17} />
                {p.label}
                {page === p.key && <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#6366f1" }} />}
              </button>
            ))}
          </nav>

          {/* User */}
          <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ background: "#6366f1", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>SA</div>
            <div>
              <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600 }}>Super Admin</div>
              <div style={{ color: "#475569", fontSize: 11 }}>admin@skyline.com</div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={{ marginLeft: 240, flex: 1 }}>
          {/* Top Bar */}
          <div style={{ background: "#fff", borderBottom: "1px solid #f1f5f9", padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#94a3b8", fontSize: 13 }}>
              <span>REOS</span>
              <Icon name="chevron" size={14} />
              <span style={{ color: "#0f172a", fontWeight: 600 }}>{PAGES.find(p => p.key === page)?.label}</span>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <button style={{ background: "#f1f5f9", border: "none", borderRadius: 10, padding: "8px 10px", color: "#64748b", cursor: "pointer" }}><Icon name="bell" size={18} /></button>
              <button style={{ background: "#f1f5f9", border: "none", borderRadius: 10, padding: "8px 10px", color: "#64748b", cursor: "pointer" }}><Icon name="user" size={18} /></button>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: 32 }}>
            {renderPage()}
          </div>
        </div>
      </div>
    </>
  );
}
