import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { mockDoctors, mockClinics } from '../data/mockData';
import { SearchIcon, MapPinIcon, StarIcon, CheckCircleIcon, UsersIcon, ClockIcon, FilterIcon, ChevronRightIcon, CalendarIcon, MessageIcon, ActivityIcon, HospitalIcon } from '../components/Icons';
import './PatientDashboard.css';

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => (
        <StarIcon key={i} size={13} filled={i <= Math.round(rating)} />
      ))}
    </div>
  );
}

function DoctorCard({ doctor, onSelect }) {
  return (
    <div className="provider-card card" onClick={() => onSelect(doctor)}>
      <div className="provider-card-top">
        <div className="avatar avatar-lg" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
          {doctor.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
        </div>
        <div className="provider-info">
          <div className="flex items-center gap-8">
            <h4>{doctor.name}</h4>
            {doctor.verified && <span className="badge badge-verified"><CheckCircleIcon size={11} /> Verified</span>}
          </div>
          <p className="provider-specialty">{doctor.specialty}</p>
          <div className="flex items-center gap-8" style={{ marginTop: 4 }}>
            <Stars rating={doctor.rating} />
            <span className="provider-rating">{doctor.rating} ({doctor.reviews})</span>
          </div>
        </div>
        <div className={`avail-dot ${doctor.available ? 'avail-dot-on' : 'avail-dot-off'}`} title={doctor.available ? 'Available' : 'Unavailable'} />
      </div>
      <div className="provider-meta">
        <span><MapPinIcon size={13} color="var(--text-muted)" /> {doctor.location}</span>
        <span><UsersIcon size={13} color="var(--text-muted)" /> {doctor.patientsServed} patients</span>
        <span><ClockIcon size={13} color="var(--text-muted)" /> {doctor.experience} yrs exp</span>
      </div>
      <div className="provider-card-footer">
        <div className="flex items-center gap-8">
          {doctor.services?.slice(0, 2).map(s => <span key={s} className="badge badge-muted" style={{ fontSize: '0.72rem' }}>{s}</span>)}
        </div>
        <ChevronRightIcon size={16} color="var(--primary)" />
      </div>
    </div>
  );
}

function ClinicCard({ clinic, onSelect }) {
  return (
    <div className="provider-card card" onClick={() => onSelect(clinic)}>
      <div className="provider-card-top">
        <div className="avatar avatar-lg" style={{ background: '#fff4e8', color: '#f59e0b' }}>
          <HospitalIcon size={28} color="#f59e0b" />
        </div>
        <div className="provider-info">
          <div className="flex items-center gap-8">
            <h4>{clinic.name}</h4>
            {clinic.verified && <span className="badge badge-verified"><CheckCircleIcon size={11} /> Verified</span>}
          </div>
          <div className="flex items-center gap-8" style={{ marginTop: 4 }}>
            <Stars rating={clinic.rating} />
            <span className="provider-rating">{clinic.rating} ({clinic.reviews})</span>
          </div>
          <p className="provider-specialty" style={{ marginTop: 4, fontSize: '0.8rem' }}>{clinic.testsOffered?.slice(0, 3).join(' · ')}</p>
        </div>
        <div className={`avail-dot ${clinic.available ? 'avail-dot-on' : 'avail-dot-off'}`} />
      </div>
      <div className="provider-meta">
        <span><MapPinIcon size={13} color="var(--text-muted)" /> {clinic.location}</span>
        <span><UsersIcon size={13} color="var(--text-muted)" /> {clinic.patientsServed} served</span>
        {clinic.homeCollection && <span className="badge badge-free" style={{ fontSize: '0.72rem' }}>Home Collection</span>}
      </div>
      <div className="provider-card-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Credits: {clinic.credits}</span>
        </div>
        <ChevronRightIcon size={16} color="var(--primary)" />
      </div>
    </div>
  );
}

export default function PatientDashboard({ user, onLogout, onClinicSelect, onDoctorSelect }) {
  const [activeNav, setActiveNav] = useState('home');
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('doctors'); // doctors | clinics
  const [filterAvail, setFilterAvail] = useState(false);

  const filteredDoctors = mockDoctors.filter(d =>
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase())) &&
    (!filterAvail || d.available)
  );

  const filteredClinics = mockClinics.filter(c =>
    (c.name.toLowerCase().includes(search.toLowerCase())) &&
    (!filterAvail || c.available)
  );

  const firstName = user?.name?.split(' ')[0] || 'Patient';

  return (
    <div className="dashboard-layout">
      <Sidebar userType="patient" active={activeNav} onNav={setActiveNav} onLogout={onLogout} user={user} />

      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <div>
            <h3 style={{ marginBottom: 2 }}>Good morning, {firstName}</h3>
            <div className="flex items-center gap-8">
              <MapPinIcon size={14} color="var(--text-muted)" />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{user?.location?.address || 'Kabale, Uganda'}</span>
              <span className="badge badge-verified" style={{ fontSize: '0.72rem' }}>Location Shared</span>
            </div>
          </div>
          <div className="flex items-center gap-12">
            <button className="topbar-icon-btn"><CalendarIcon size={20} color="var(--text-secondary)" /></button>
            <button className="topbar-icon-btn" style={{ position: 'relative' }}>
              <MessageIcon size={20} color="var(--text-secondary)" />
              <span className="notif-dot" style={{ position: 'absolute', top: 6, right: 6 }} />
            </button>
            <div className="avatar">{firstName[0]}{user?.name?.split(' ')[1]?.[0] || ''}</div>
          </div>
        </div>

        <div className="dashboard-content">
          {/* Stats */}
          <div className="grid-4 mb-24">
            {[
              { label: 'Verified Doctors', value: mockDoctors.filter(d => d.verified).length, icon: <ActivityIcon size={22} color="var(--primary)" />, bg: 'var(--primary-light)' },
              { label: 'Registered Clinics', value: mockClinics.filter(c => c.verified).length, icon: <HospitalIcon size={22} color="#f59e0b" />, bg: '#fff4e8' },
              { label: 'Available Now', value: mockDoctors.filter(d => d.available).length, icon: <CheckCircleIcon size={22} color="var(--success)" />, bg: 'var(--success-light)' },
              { label: 'Home Collection', value: mockClinics.filter(c => c.homeCollection).length, icon: <MapPinIcon size={22} color="var(--accent)" />, bg: 'var(--accent-light)' },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-icon" style={{ background: s.bg }}>{s.icon}</div>
                <div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Search & Filter */}
          <div className="search-bar-wrap mb-24">
            <div className="search-bar">
              <SearchIcon size={18} color="var(--text-muted)" />
              <input
                className="search-input"
                placeholder="Search doctors, clinics, or tests..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button
              className={`btn btn-secondary btn-sm ${filterAvail ? 'active-filter' : ''}`}
              onClick={() => setFilterAvail(!filterAvail)}
            >
              <FilterIcon size={15} /> Available Now
            </button>
          </div>

          {/* Tab Switch */}
          <div className="tab-switch mb-24">
            <button className={`tab-btn ${tab === 'doctors' ? 'active' : ''}`} onClick={() => setTab('doctors')}>
              <ActivityIcon size={16} /> Doctors &amp; Nurses
            </button>
            <button className={`tab-btn ${tab === 'clinics' ? 'active' : ''}`} onClick={() => setTab('clinics')}>
              <HospitalIcon size={16} /> Clinics &amp; Labs
            </button>
          </div>

          {/* Providers Grid */}
          {tab === 'doctors' && (
            <div>
              <div className="section-title">
                {filteredDoctors.length} Doctor{filteredDoctors.length !== 1 ? 's' : ''} near Kabale
              </div>
              <div className="grid-2">
                {filteredDoctors.map(d => <DoctorCard key={d.id} doctor={d} onSelect={onDoctorSelect} />)}
              </div>
              {filteredDoctors.length === 0 && <div className="empty-state">No doctors match your search.</div>}
            </div>
          )}

          {tab === 'clinics' && (
            <div>
              <div className="section-title">
                {filteredClinics.length} Clinic{filteredClinics.length !== 1 ? 's' : ''} near Kabale
              </div>
              <div className="grid-2">
                {filteredClinics.map(c => <ClinicCard key={c.id} clinic={c} onSelect={onClinicSelect} />)}
              </div>
              {filteredClinics.length === 0 && <div className="empty-state">No clinics match your search.</div>}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}