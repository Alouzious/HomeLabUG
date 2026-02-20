import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockPendingVerifications, mockDoctors, mockClinics, mockUsers } from '../data/mockData';
import { CheckCircleIcon, XCircleIcon, ShieldIcon, UsersIcon, HospitalIcon, ActivityIcon, FileTextIcon } from '../components/Icons';
import './AdminPanel.css';

export default function AdminPanel({ onLogout }) {
  const [activeNav, setActiveNav] = useState('verifications');
  const [pending, setPending] = useState(mockPendingVerifications);
  const [filter, setFilter] = useState('all');
  const adminUser = { name: 'Admin', type: 'admin' };

  const approve = (id) => setPending(p => p.filter(v => v.id !== id));
  const reject = (id) => setPending(p => p.filter(v => v.id !== id));

  const filtered = filter === 'all' ? pending : pending.filter(p => p.type === filter);

  return (
    <div className="dashboard-layout">
      <Sidebar userType="admin" active={activeNav} onNav={setActiveNav} onLogout={onLogout} user={adminUser} />

      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <div>
            <h3>Admin Panel</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>HomeLabUG Platform Management</span>
          </div>
          <div className="avatar" style={{ background: 'var(--primary)' }}>A</div>
        </div>

        <div className="dashboard-content">
          {/* Platform Stats */}
          <div className="grid-4 mb-24">
            {[
              { label: 'Total Patients', value: mockUsers.filter(u => u.type === 'patient').length, bg: 'var(--primary-light)', icon: <UsersIcon size={22} color="var(--primary)" /> },
              { label: 'Verified Doctors', value: mockDoctors.filter(d => d.verified).length, bg: 'var(--success-light)', icon: <ActivityIcon size={22} color="var(--success)" /> },
              { label: 'Verified Clinics', value: mockClinics.filter(c => c.verified).length, bg: '#fff4e8', icon: <HospitalIcon size={22} color="#f59e0b" /> },
              { label: 'Pending Verifications', value: pending.length, bg: 'var(--danger-light)', icon: <ShieldIcon size={22} color="var(--danger)" /> },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
                <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
              </div>
            ))}
          </div>

          {/* Pending Verifications */}
          <div style={{ marginBottom: 32 }}>
            <div className="flex items-center justify-between mb-16">
              <div className="section-title" style={{ marginBottom: 0 }}>Pending Verifications ({pending.length})</div>
              <div className="filter-tabs">
                {['all', 'doctor', 'clinic'].map(f => (
                  <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                    {f === 'all' ? 'All' : f === 'doctor' ? 'Doctors' : 'Clinics'}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 && (
              <div className="empty-state">
                <CheckCircleIcon size={32} color="var(--success)" />
                <div style={{ marginTop: 12 }}>All verifications have been processed</div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {filtered.map(v => (
                <div key={v.id} className="verification-card">
                  <div className="verification-card-header">
                    <div className="flex items-center gap-12">
                      <div className="avatar">{v.name.split(' ').slice(-1)[0][0]}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{v.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{v.type} · Submitted {v.submittedAt}</div>
                      </div>
                    </div>
                    <span className="badge badge-pending">Pending</span>
                  </div>

                  <div className="verification-details">
                    {v.type === 'doctor' ? (
                      <>
                        <div className="vd-item"><span>Specialty:</span><strong>{v.specialty}</strong></div>
                        <div className="vd-item"><span>UMDPC Number:</span><strong>{v.umdpc}</strong></div>
                      </>
                    ) : (
                      <div className="vd-item"><span>MOH License:</span><strong>{v.mohLicense}</strong></div>
                    )}
                    <div className="vd-item"><span>Email:</span><strong>{v.email}</strong></div>
                    <div className="vd-item"><span>Phone:</span><strong>{v.phone}</strong></div>
                  </div>

                  <div className="verification-docs">
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Documents Uploaded:</span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                      {v.documents.map(d => (
                        <span key={d} className="doc-badge">
                          <FileTextIcon size={12} /> {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="verification-actions">
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--text-muted)' }}>View Documents</button>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm" style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: '1px solid #fecaca' }} onClick={() => reject(v.id)}>
                        <XCircleIcon size={14} /> Reject
                      </button>
                      <button className="btn btn-primary btn-sm" onClick={() => approve(v.id)}>
                        <CheckCircleIcon size={14} /> Approve
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Overview Table */}
          <div>
            <div className="section-title mb-16">Registered Providers</div>
            <div className="card-flat" style={{ overflow: 'hidden' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th><th>Type</th><th>Status</th><th>Subscription</th><th>Patients</th>
                  </tr>
                </thead>
                <tbody>
                  {[...mockDoctors, ...mockClinics].map((p, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{p.name}</td>
                      <td><span className="badge badge-muted" style={{ textTransform: 'capitalize', fontSize: '0.75rem' }}>{p.specialty || 'Clinic'}</span></td>
                      <td>{p.verified ? <span className="badge badge-verified" style={{ fontSize: '0.75rem' }}><CheckCircleIcon size={11} /> Verified</span> : <span className="badge badge-pending" style={{ fontSize: '0.75rem' }}>Pending</span>}</td>
                      <td style={{ textTransform: 'capitalize', fontSize: '0.85rem' }}>{p.subscriptionPlan || 'free'}</td>
                      <td style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.patientsServed || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}