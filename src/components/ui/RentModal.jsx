import React, { useState, useMemo } from 'react';

export default function RentModal({ isOpen, vehicle, user, onClose, onConfirm }) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');

  const days = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const s = new Date(startDate);
    const e = new Date(endDate);
    return Math.max(0, Math.ceil((e - s) / (1000 * 60 * 60 * 24)));
  }, [startDate, endDate]);

  const totalPrice = days * (vehicle?.pricePerDay || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (days <= 0) { alert('Please select a valid date range.'); return; }
    onConfirm({ startDate, endDate, totalPrice, days, notes });
  };

  if (!isOpen || !vehicle) return null;

  return (
    <div style={st.overlay}>
      <div style={st.modal}>

        {/* Header */}
        <div style={st.header}>
          <h2 style={st.title}>Rent {vehicle.name}</h2>
          <button style={st.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Banner */}
        <div style={st.banner}>
          <span style={st.bannerText}><strong>Price:</strong> ₱{parseFloat(vehicle.pricePerDay).toLocaleString()}/day</span>
          <span style={st.bannerText}><strong>Owner:</strong> {vehicle.owner || 'Verified Owner'}</span>
        </div>

        {/* Form */}
        <div style={st.body}>
          <div style={st.formGroup}>
            <label style={st.label}>Start Date</label>
            <input
              type="date"
              required
              value={startDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setStartDate(e.target.value)}
              style={st.input}
            />
          </div>

          <div style={st.formGroup}>
            <label style={st.label}>End Date</label>
            <input
              type="date"
              required
              value={endDate}
              min={startDate || new Date().toISOString().split('T')[0]}
              onChange={(e) => setEndDate(e.target.value)}
              style={st.input}
            />
          </div>

          <div style={st.formGroup}>
            <label style={st.label}>Notes for Owner (Optional)</label>
            <textarea
              placeholder="Any special requests?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={st.textarea}
            />
          </div>

          {days > 0 && (
            <div style={st.priceBox}>
              <div style={st.priceRow}>
                <span style={{ color: '#6b7280' }}>Duration</span>
                <span style={{ fontWeight: 600, color: '#111827' }}>{days} day{days > 1 ? 's' : ''}</span>
              </div>
              <div style={st.divider} />
              <div style={st.priceRow}>
                <span style={{ fontWeight: 700, color: '#111827' }}>Total Amount</span>
                <span style={{ fontWeight: 800, color: '#3F9B84', fontSize: 16 }}>₱{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          )}

          <div style={st.actions}>
            <button type="button" onClick={onClose} style={st.btnSecondary}>Cancel</button>
            <button
              onClick={handleSubmit}
              disabled={days <= 0}
              style={{ ...st.btnPrimary, opacity: days <= 0 ? 0.45 : 1, cursor: days <= 0 ? 'not-allowed' : 'pointer' }}
            >
              Confirm Rental Request
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

const st = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: 16,
  },
  modal: {
    background: '#fff', borderRadius: 16,
    width: '100%', maxWidth: 480,
    maxHeight: '90vh', overflowY: 'auto',
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 24px 16px',
    borderBottom: '1px solid #e5e7eb',
  },
  title: { margin: 0, fontSize: 18, fontWeight: 700, color: '#1a2c5e' },
  closeBtn: {
    background: 'none', border: 'none',
    fontSize: 18, color: '#9ca3af', cursor: 'pointer',
  },
  banner: {
    background: '#ecfdf5', borderBottom: '1px solid #d1fae5',
    padding: '12px 24px', display: 'flex', gap: 24, flexWrap: 'wrap',
  },
  bannerText: { fontSize: 14, color: '#374151' },
  body: { padding: '20px 24px 24px', display: 'flex', flexDirection: 'column', gap: 16 },
  formGroup: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: {
    fontSize: 11, fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.5px', color: '#9ca3af',
  },
  input: {
    padding: '10px 12px', border: '1.5px solid #e5e7eb',
    borderRadius: 10, fontSize: 14, color: '#111827',
    background: '#f9fafb', outline: 'none', fontFamily: 'inherit',
  },
  textarea: {
    padding: '10px 12px', border: '1.5px solid #e5e7eb',
    borderRadius: 10, fontSize: 14, color: '#111827',
    background: '#f9fafb', outline: 'none', fontFamily: 'inherit',
    resize: 'vertical', minHeight: 80,
  },
  priceBox: {
    background: '#f9fafb', border: '1px solid #e5e7eb',
    borderRadius: 10, padding: '14px 16px',
  },
  priceRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: 1, background: '#e5e7eb', margin: '10px 0' },
  actions: { display: 'flex', gap: 10 },
  btnSecondary: {
    flex: 1, padding: 12, border: '1.5px solid #e5e7eb',
    borderRadius: 10, background: '#fff', fontSize: 14,
    fontWeight: 600, color: '#374151', cursor: 'pointer',
  },
  btnPrimary: {
    flex: 2, padding: 12, border: 'none',
    borderRadius: 10, background: '#3F9B84',
    fontSize: 14, fontWeight: 700, color: '#fff',
  },
};