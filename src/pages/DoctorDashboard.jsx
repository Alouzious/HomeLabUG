import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockRequests, mockDoctors, mockClinics } from '../data/mockData';
import { MapPinIcon, PhoneIcon, ClockIcon, CheckCircleIcon, UsersIcon, MessageIcon, CalendarIcon, ActivityIcon, HospitalIcon, ChevronRightIcon } from '../components/Icons';
import './DoctorDashboard.css';

const statusColors = { pending: '#f59e0b', confirmed: 'var(--primary)', completed: 'var(--success)' };
const statusBg = { pending: '#fff4e8', confirmed: 'var(--primary-light)', completed: 'var(--success-light)' };

export default function DoctorDashboard({ user, onLogout, onChat, onSubscription }) {
  const [activeNav, setActiveNav] = useState('home');
  const [requests, setRequests] = useState(mockRequests);

  const confirm = (id) => setRequests(r => r.map(req => req.id === id ? { ...req, status: 'confirmed' } : req));
  const complete = (id) => setRequests(r => r.map(req => req.id === id ? { ...req, status: 'completed' } : req));

  const daysLeft = 28;
  const isPro = user?.subscriptionPlan === 'monthly' || user?.subscriptionPlan === 'weekly';

  return (
    <div className="dashboard-layout">
      <Sidebar userType="doctor" active={activeNav} onNav={setActiveNav} onLogout={onLogout} user={user} />

      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <div>
            <h3 style={{ marginBottom: 2 }}>{user?.name || 'Doctor'}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {user?.verified !== false && <span className="badge badge-verified"><CheckCircleIcon size={11} /> Verified Professional</span>}
              <span className={`badge ${isPro ? 'badge-pro' : 'badge-free'}`}>{isPro ? `${user?.subscriptionPlan} Pro` : `Free Tier — ${daysLeft} days left`}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-secondary btn-sm" onClick={onSubscription}>Upgrade Plan</button>
            <div className="avatar">{user?.name?.[0] || 'D'}</div>
          </div>
        </div>

        <div className="dashboard-content">
          {/* Stats */}
          <div className="grid-4 mb-24">
            {[
              { label: 'Pending Requests', value: requests.filter(r => r.status === 'pending').length, bg: '#fff4e8', color: '#f59e0b', icon: <CalendarIcon size={22} color="#f59e0b" /> },
              { label: 'Confirmed Today', value: requests.filter(r => r.status === 'confirmed').length, bg: 'var(--primary-light)', color: 'var(--primary)', icon: <CheckCircleIcon size={22} color="var(--primary)" /> },
              { label: 'Completed', value: requests.filter(r => r.status === 'completed').length, bg: 'var(--success-light)', color: 'var(--success)', icon: <ActivityIcon size={22} color="var(--success)" /> },
              { label: 'Total Patients', value: user?.patientsServed || 342, bg: 'var(--accent-light)', color: 'var(--accent)', icon: <UsersIcon size={22} color="var(--accent)" /> },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
                <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
              </div>
            ))}
          </div>

          {/* Patient Requests */}
          <div className="section-title mb-16">Patient Requests</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
            {requests.map(req => (
              <div key={req.id} className="request-card card-flat">
                <div className="request-header">
                  <div className="flex items-center gap-12">
                    <div className="avatar">{req.patient[0]}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{req.patient}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Age {req.age} · {req.time}</div>
                    </div>
                  </div>
                  <span className="badge" style={{ background: statusBg[req.status], color: statusColors[req.status], textTransform: 'capitalize' }}>
                    {req.status}
                  </span>
                </div>
                <div className="request-test">{req.test}</div>
                {req.notes && <div className="request-notes">"{req.notes}"</div>}
                <div className="request-meta">
                  <span><MapPinIcon size={13} /> {req.location} · {req.distance}</span>
                  <span><PhoneIcon size={13} /> {req.phone}</span>
                </div>
                <div className="request-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => onChat({ id: req.id, name: req.patient, type: 'patient' })}>
                    <MessageIcon size={14} /> Chat
                  </button>
                  {req.status === 'pending' && <button className="btn btn-primary btn-sm" onClick={() => confirm(req.id)}>Confirm Visit</button>}
                  {req.status === 'confirmed' && <button className="btn btn-accent btn-sm" onClick={() => complete(req.id)}>Mark Complete</button>}
                  {req.status === 'completed' && <span style={{ fontSize: '0.82rem', color: 'var(--success)', fontWeight: 600 }}>Done</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Browse Fellow Doctors & Clinics */}
          <div className="grid-2">
            <div className="card-flat p-20">
              <div className="section-title mb-16">Fellow Doctors</div>
              {mockDoctors.slice(0, 3).map(d => (
                <div key={d.id} className="mini-provider-row">
                  <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.8rem' }}>{d.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{d.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{d.specialty} · {d.location}</div>
                  </div>
                  {d.verified && <CheckCircleIcon size={15} color="var(--success)" />}
                </div>
              ))}
            </div>
            <div className="card-flat p-20">
              <div className="section-title mb-16">Registered Clinics</div>
              {mockClinics.slice(0, 3).map(c => (
                <div key={c.id} className="mini-provider-row">
                  <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.8rem', background: '#fff4e8' }}>
                    <HospitalIcon size={18} color="#f59e0b" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{c.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.location}</div>
                  </div>
                  {c.verified && <CheckCircleIcon size={15} color="var(--success)" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}