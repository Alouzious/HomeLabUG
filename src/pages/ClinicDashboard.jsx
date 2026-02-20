import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockRequests, mockDoctors } from '../data/mockData';
import { MapPinIcon, PhoneIcon, CheckCircleIcon, UsersIcon, MessageIcon, CalendarIcon, ActivityIcon, HospitalIcon, TrendingUpIcon, AwardIcon } from '../components/Icons';
import './DoctorDashboard.css';

export default function ClinicDashboard({ user, onLogout, onChat, onSubscription }) {
  const [activeNav, setActiveNav] = useState('home');
  const [requests, setRequests] = useState(mockRequests);

  const confirm = (id) => setRequests(r => r.map(req => req.id === id ? { ...req, status: 'confirmed' } : req));
  const complete = (id) => setRequests(r => r.map(req => req.id === id ? { ...req, status: 'completed' } : req));
  const isPro = user?.subscriptionPlan === 'monthly' || user?.subscriptionPlan === 'weekly';
  const daysLeft = 22;

  return (
    <div className="dashboard-layout">
      <Sidebar userType="clinic" active={activeNav} onNav={setActiveNav} onLogout={onLogout} user={user} />

      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <div>
            <div className="flex items-center gap-12">
              <h3>{user?.name || 'Clinic Dashboard'}</h3>
              {user?.verified !== false && <span className="badge badge-verified"><CheckCircleIcon size={11} /> Verified Facility</span>}
            </div>
            <span className={`badge ${isPro ? 'badge-pro' : 'badge-free'}`} style={{ marginTop: 4, display: 'inline-block' }}>
              {isPro ? `${user?.subscriptionPlan} Pro` : `Free Tier — ${daysLeft} days remaining`}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary btn-sm" onClick={onSubscription}>Manage Subscription</button>
            <div className="avatar" style={{ background: '#fff4e8' }}><HospitalIcon size={20} color="#f59e0b" /></div>
          </div>
        </div>

        <div className="dashboard-content">
          {/* Stats */}
          <div className="grid-4 mb-24">
            {[
              { label: 'New Requests', value: requests.filter(r => r.status === 'pending').length, bg: '#fff4e8', icon: <CalendarIcon size={22} color="#f59e0b" /> },
              { label: 'Active Visits', value: requests.filter(r => r.status === 'confirmed').length, bg: 'var(--primary-light)', icon: <ActivityIcon size={22} color="var(--primary)" /> },
              { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, bg: 'var(--success-light)', icon: <CheckCircleIcon size={22} color="var(--success)" /> },
              { label: 'Facility Credits', value: user?.credits || 98, bg: 'var(--accent-light)', icon: <AwardIcon size={22} color="var(--accent)" /> },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
                <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ marginBottom: 28 }}>
            {/* Requests */}
            <div>
              <div className="section-title mb-16">Incoming Patient Requests</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {requests.map(req => (
                  <div key={req.id} className="request-card">
                    <div className="request-header">
                      <div className="flex items-center gap-10">
                        <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.8rem' }}>{req.patient[0]}</div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{req.patient}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{req.time}</div>
                        </div>
                      </div>
                      <span className="badge" style={{
                        background: req.status === 'pending' ? '#fff4e8' : req.status === 'confirmed' ? 'var(--primary-light)' : 'var(--success-light)',
                        color: req.status === 'pending' ? '#f59e0b' : req.status === 'confirmed' ? 'var(--primary)' : 'var(--success)',
                        textTransform: 'capitalize'
                      }}>{req.status}</span>
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>{req.test}</div>
                    <div className="request-meta">
                      <span><MapPinIcon size={13} /> {req.distance} away</span>
                      <span><PhoneIcon size={13} /> {req.phone}</span>
                    </div>
                    <div className="request-actions">
                      <button className="btn btn-ghost btn-sm" onClick={() => onChat({ id: req.id, name: req.patient, type: 'patient' })}>
                        <MessageIcon size={14} /> Chat
                      </button>
                      {req.status === 'pending' && <button className="btn btn-primary btn-sm" onClick={() => confirm(req.id)}>Assign Nurse</button>}
                      {req.status === 'confirmed' && <button className="btn btn-accent btn-sm" onClick={() => complete(req.id)}>Mark Done</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar panels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card-flat p-20">
                <div className="section-title mb-16">Facility Performance</div>
                {[
                  { label: 'Overall Rating', value: user?.rating ? `${user.rating}/5.0` : '4.6/5.0' },
                  { label: 'Total Reviews', value: '312' },
                  { label: 'Patients Served', value: (user?.patientsServed || 1240).toLocaleString() },
                  { label: 'Home Collections Today', value: requests.filter(r => r.status !== 'pending').length },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{s.label}</span>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.value}</span>
                  </div>
                ))}
              </div>

              <div className="card-flat p-20">
                <div className="section-title mb-16">Nearby Doctors</div>
                {mockDoctors.slice(0, 3).map(d => (
                  <div key={d.id} className="mini-provider-row">
                    <div className="avatar" style={{ width: 34, height: 34, fontSize: '0.75rem' }}>{d.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{d.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{d.specialty}</div>
                    </div>
                    <div className={`avail-dot ${d.available ? 'avail-dot-on' : 'avail-dot-off'}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}