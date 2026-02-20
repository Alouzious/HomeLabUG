import React from 'react';
import { HomeIcon, UsersIcon, HospitalIcon, CalendarIcon, MessageIcon, SettingsIcon, LogoutIcon, ActivityIcon, DollarIcon, ClipboardIcon, ShieldIcon } from './Icons';

const navConfigs = {
  patient: [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'doctors', label: 'Find Doctors', icon: ActivityIcon },
    { id: 'clinics', label: 'Find Clinics', icon: HospitalIcon },
    { id: 'bookings', label: 'My Bookings', icon: CalendarIcon },
    { id: 'messages', label: 'Messages', icon: MessageIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  doctor: [
    { id: 'home', label: 'Dashboard', icon: HomeIcon },
    { id: 'requests', label: 'Patient Requests', icon: ClipboardIcon },
    { id: 'patients', label: 'My Patients', icon: UsersIcon },
    { id: 'messages', label: 'Messages', icon: MessageIcon },
    { id: 'subscription', label: 'Subscription', icon: DollarIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  clinic: [
    { id: 'home', label: 'Dashboard', icon: HomeIcon },
    { id: 'requests', label: 'Patient Requests', icon: ClipboardIcon },
    { id: 'tests', label: 'Manage Tests', icon: ActivityIcon },
    { id: 'messages', label: 'Messages', icon: MessageIcon },
    { id: 'subscription', label: 'Subscription', icon: DollarIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  admin: [
    { id: 'home', label: 'Overview', icon: HomeIcon },
    { id: 'verifications', label: 'Verifications', icon: ShieldIcon },
    { id: 'doctors', label: 'Doctors', icon: ActivityIcon },
    { id: 'clinics', label: 'Clinics', icon: HospitalIcon },
    { id: 'users', label: 'Patients', icon: UsersIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
};

export default function Sidebar({ userType, active, onNav, onLogout, user }) {
  const nav = navConfigs[userType] || navConfigs.patient;
  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'UG';

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l1 9H8L9 3z"/><path d="M6 21a6 6 0 0012 0H6z"/></svg>
        </div>
        <span>HomeLabUG</span>
      </div>

      <nav className="sidebar-nav">
        {nav.map(item => {
          const IconComp = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? 'active' : ''}`}
              onClick={() => onNav(item.id)}
            >
              <IconComp size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', marginBottom: 8 }}>
          <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.85rem' }}>{initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'User'}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{userType}</div>
          </div>
        </div>
        <button className="nav-item" onClick={onLogout} style={{ color: 'var(--danger)' }}>
          <LogoutIcon size={18} color="var(--danger)" />
          Sign Out
        </button>
      </div>
    </div>
  );
}