import React, { useState } from 'react';
import { mockUsers } from '../data/mockData';
import { UserIcon, HospitalIcon, ActivityIcon, MailIcon, LockIcon, PhoneIcon, UploadIcon, ArrowLeftIcon, CheckCircleIcon, EyeIcon } from '../components/Icons';
import './Auth.css';

const userTypes = [
  { key: 'patient', label: 'Patient', sub: 'Book home lab tests and consultations', icon: <UserIcon size={28} />, color: '#0057A8', bg: '#e8f1fb' },
  { key: 'doctor', label: 'Doctor / Nurse', sub: 'Join as a verified health professional', icon: <ActivityIcon size={28} />, color: '#10b981', bg: '#e8fdf4' },
  { key: 'clinic', label: 'Clinic / Hospital', sub: 'Register your diagnostic facility', icon: <HospitalIcon size={28} />, color: '#f59e0b', bg: '#fff4e8' },
];

export default function Auth({ onLogin, onBack }) {
  const [mode, setMode] = useState('login'); // login | register | type-select
  const [userType, setUserType] = useState(null);
  const [step, setStep] = useState(1); // for register multi-step
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '', email: '', password: '', phone: '',
    umdpc: '', specialty: '', experience: '',
    mohLicense: '', facilityName: '',
    idUploaded: false, certUploaded: false, licenseUploaded: false,
  });

  const handleLogin = () => {
    setError('');
    const found = mockUsers.find(u => u.email === loginForm.email && u.password === loginForm.password);
    if (found) onLogin(found);
    else setError('Invalid email or password. Try: amara@email.com / 1234');
  };

  const handleRegister = () => {
    if (step === 1) {
      if (!regForm.name || !regForm.email || !regForm.password || !regForm.phone) {
        setError('Please fill all required fields.'); return;
      }
      if (userType === 'patient') {
        onLogin({ id: 'new', type: 'patient', name: regForm.name, email: regForm.email, phone: regForm.phone, location: { address: 'Kabale, Uganda' } });
        return;
      }
      setStep(2); setError('');
    } else if (step === 2) {
      onLogin({ id: 'new', type: userType, name: regForm.name, email: regForm.email, verified: false, subscriptionPlan: 'free' });
    }
  };

  const hints = [
    { label: 'Patient demo', email: 'amara@email.com', pw: '1234' },
    { label: 'Doctor demo', email: 'doctor@email.com', pw: '1234' },
    { label: 'Clinic demo', email: 'clinic@email.com', pw: '1234' },
    { label: 'Admin demo', email: 'admin@homelab.ug', pw: 'admin123' },
  ];

  if (mode === 'type-select') {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <button className="btn btn-ghost back-btn" onClick={() => setMode('login')}>
            <ArrowLeftIcon size={18} /> Back
          </button>
          <div className="auth-header">
            <div className="auth-logo">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l1 9H8L9 3z"/><path d="M6 21a6 6 0 0012 0H6z"/></svg>
            </div>
            <h2>Create your account</h2>
            <p>Choose how you will use HomeLabUG</p>
          </div>
          <div className="type-grid">
            {userTypes.map(t => (
              <button key={t.key} className="type-card" onClick={() => { setUserType(t.key); setMode('register'); setStep(1); }}>
                <div className="type-icon" style={{ background: t.bg, color: t.color }}>{t.icon}</div>
                <div className="type-text">
                  <strong>{t.label}</strong>
                  <span>{t.sub}</span>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'register') {
    const type = userTypes.find(t => t.key === userType);
    return (
      <div className="auth-page">
        <div className="auth-card auth-card-wide">
          <button className="btn btn-ghost back-btn" onClick={() => { setStep(1); setMode('type-select'); }}>
            <ArrowLeftIcon size={18} /> Back
          </button>

          <div className="auth-header">
            <div className="auth-logo" style={{ background: type.color }}>
              {type.icon}
            </div>
            <h2>Register as {type.label}</h2>
            {userType !== 'patient' && (
              <div className="step-indicator">
                <div className={`step-dot ${step >= 1 ? 'done' : ''}`}>1</div>
                <div className="step-line" />
                <div className={`step-dot ${step >= 2 ? 'done' : ''}`}>2</div>
              </div>
            )}
          </div>

          {error && <div className="auth-error">{error}</div>}

          {step === 1 && (
            <div className="form-section fade-up">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Your full name" value={regForm.name} onChange={e => setRegForm({ ...regForm, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-icon-wrap">
                  <MailIcon size={16} color="var(--text-muted)" />
                  <input className="form-input" type="email" placeholder="you@email.com" value={regForm.email} onChange={e => setRegForm({ ...regForm, email: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div className="input-icon-wrap">
                  <PhoneIcon size={16} color="var(--text-muted)" />
                  <input className="form-input" placeholder="07XX XXX XXX" value={regForm.phone} onChange={e => setRegForm({ ...regForm, phone: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-icon-wrap input-pass">
                  <LockIcon size={16} color="var(--text-muted)" />
                  <input className="form-input" type={showPass ? 'text' : 'password'} placeholder="Create a strong password" value={regForm.password} onChange={e => setRegForm({ ...regForm, password: e.target.value })} />
                  <button className="pass-toggle" onClick={() => setShowPass(!showPass)}><EyeIcon size={16} color="var(--text-muted)" /></button>
                </div>
              </div>
              <button className="btn btn-primary btn-full btn-lg" onClick={handleRegister} style={{ marginTop: 8 }}>
                {userType === 'patient' ? 'Create Patient Account' : 'Continue — Upload Credentials'}
              </button>
            </div>
          )}

          {step === 2 && userType === 'doctor' && (
            <div className="form-section fade-up">
              <div className="verification-notice">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <div>
                  <strong>Verification Required</strong>
                  <p>Your profile will be reviewed before going live. This protects patients and ensures only certified professionals are listed.</p>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">UMDPC Registration Number</label>
                <input className="form-input" placeholder="UMDPC-YYYY-XXXX" value={regForm.umdpc} onChange={e => setRegForm({ ...regForm, umdpc: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Specialty / Role</label>
                <select className="form-select" value={regForm.specialty} onChange={e => setRegForm({ ...regForm, specialty: e.target.value })}>
                  <option value="">Select your specialty</option>
                  <option>General Practitioner</option><option>Pediatrician</option>
                  <option>Internal Medicine</option><option>Surgeon</option>
                  <option>Gynecologist</option><option>Registered Nurse</option>
                  <option>Lab Technician</option><option>Dermatologist</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Years of Experience</label>
                <input className="form-input" type="number" placeholder="e.g. 5" value={regForm.experience} onChange={e => setRegForm({ ...regForm, experience: e.target.value })} />
              </div>
              <div className="upload-section">
                <p className="form-label" style={{ marginBottom: 12 }}>Upload Required Documents</p>
                {[
                  { key: 'idUploaded', label: 'National ID / Passport', sub: 'PDF or image, max 5MB' },
                  { key: 'certUploaded', label: 'UMDPC Certificate', sub: 'Official registration certificate' },
                  { key: 'licenseUploaded', label: 'Degree / Diploma Certificate', sub: 'From your training institution' },
                ].map(doc => (
                  <div key={doc.key} className={`upload-item ${regForm[doc.key] ? 'uploaded' : ''}`} onClick={() => setRegForm({ ...regForm, [doc.key]: true })}>
                    <div className="upload-icon">
                      {regForm[doc.key] ? <CheckCircleIcon size={20} color="var(--success)" /> : <UploadIcon size={20} color="var(--primary)" />}
                    </div>
                    <div className="upload-text">
                      <strong>{doc.label}</strong>
                      <span>{regForm[doc.key] ? 'Uploaded successfully' : doc.sub}</span>
                    </div>
                    {!regForm[doc.key] && <span className="upload-cta">Upload</span>}
                  </div>
                ))}
              </div>
              <button className="btn btn-primary btn-full btn-lg" onClick={handleRegister} style={{ marginTop: 16 }}>
                Submit for Verification
              </button>
              <p className="auth-note">Verification typically takes 24–48 hours. You will be notified by email and SMS.</p>
            </div>
          )}

          {step === 2 && userType === 'clinic' && (
            <div className="form-section fade-up">
              <div className="verification-notice">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <div>
                  <strong>Facility Verification Required</strong>
                  <p>We verify all clinics and hospitals to ensure patients receive licensed, safe diagnostic services.</p>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">MOH Facility License Number</label>
                <input className="form-input" placeholder="MOH-XXX-XXXXX" value={regForm.mohLicense} onChange={e => setRegForm({ ...regForm, mohLicense: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Facility Type</label>
                <select className="form-select">
                  <option>Diagnostic Laboratory</option>
                  <option>Health Centre II</option><option>Health Centre III</option>
                  <option>Health Centre IV</option><option>General Hospital</option>
                  <option>Specialized Clinic</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Physical Address</label>
                <input className="form-input" placeholder="Street, Town, District" />
              </div>
              <div className="upload-section">
                <p className="form-label" style={{ marginBottom: 12 }}>Upload Required Documents</p>
                {[
                  { key: 'idUploaded', label: 'MOH Operating License', sub: 'Current year license' },
                  { key: 'certUploaded', label: 'Facility Registration Certificate', sub: 'From Uganda Registration Services Bureau' },
                  { key: 'licenseUploaded', label: 'Director / Owner National ID', sub: 'ID of the responsible person' },
                ].map(doc => (
                  <div key={doc.key} className={`upload-item ${regForm[doc.key] ? 'uploaded' : ''}`} onClick={() => setRegForm({ ...regForm, [doc.key]: true })}>
                    <div className="upload-icon">
                      {regForm[doc.key] ? <CheckCircleIcon size={20} color="var(--success)" /> : <UploadIcon size={20} color="var(--primary)" />}
                    </div>
                    <div className="upload-text">
                      <strong>{doc.label}</strong>
                      <span>{regForm[doc.key] ? 'Uploaded successfully' : doc.sub}</span>
                    </div>
                    {!regForm[doc.key] && <span className="upload-cta">Upload</span>}
                  </div>
                ))}
              </div>
              <button className="btn btn-primary btn-full btn-lg" onClick={handleRegister} style={{ marginTop: 16 }}>
                Submit for Verification
              </button>
              <p className="auth-note">Your facility will be reviewed and activated within 24–48 hours.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <button className="btn btn-ghost back-btn" onClick={onBack}>
          <ArrowLeftIcon size={18} /> Back
        </button>
        <div className="auth-header">
          <div className="auth-logo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l1 9H8L9 3z"/><path d="M6 21a6 6 0 0012 0H6z"/></svg>
          </div>
          <h2>Welcome back</h2>
          <p>Sign in to your HomeLabUG account</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div className="input-icon-wrap">
            <MailIcon size={16} color="var(--text-muted)" />
            <input className="form-input" type="email" placeholder="you@email.com" value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-icon-wrap input-pass">
            <LockIcon size={16} color="var(--text-muted)" />
            <input className="form-input" type={showPass ? 'text' : 'password'} placeholder="Your password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} />
            <button className="pass-toggle" onClick={() => setShowPass(!showPass)}><EyeIcon size={16} color="var(--text-muted)" /></button>
          </div>
        </div>

        <button className="btn btn-primary btn-full btn-lg" onClick={handleLogin} style={{ marginBottom: 16 }}>
          Sign In
        </button>

        <div className="divider-text">or</div>

        <button className="btn btn-secondary btn-full" onClick={() => setMode('type-select')}>
          Create a new account
        </button>

        <div className="demo-hints">
          <p className="demo-title">Quick demo access</p>
          <div className="demo-grid">
            {hints.map(h => (
              <button key={h.label} className="demo-chip" onClick={() => setLoginForm({ email: h.email, password: h.pw })}>
                {h.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}