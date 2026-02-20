import React, { useState } from 'react';
import { ArrowRightIcon, ArrowLeftIcon, UserIcon, HospitalIcon, ActivityIcon, CheckCircleIcon, MapPinIcon, FlaskIcon } from '../components/Icons';
import './Onboarding.css';

const slides = [
  {
    role: 'Patient',
    headline: 'Get lab tests done at home',
    subheadline: 'Book a test in seconds. A certified nurse arrives at your door. Results come straight to your phone.',
    steps: [
      { icon: <SearchIconInline />, label: 'Browse verified clinics and doctors near you' },
      { icon: <CalendarIconInline />, label: 'Request a home visit or lab sample collection' },
      { icon: <FlaskIconInline />, label: 'Get digital results on your phone within hours' },
    ],
    visual: 'patient',
  },
  {
    role: 'Doctor / Nurse',
    headline: 'Reach patients where they are',
    subheadline: 'Join a trusted network of health professionals. Manage home visits, consultations and results — all in one place.',
    steps: [
      { icon: <ShieldIconInline />, label: 'Register with your UMDPC credentials and get verified' },
      { icon: <MapIconInline />, label: 'See patient requests with real-time location' },
      { icon: <MessageIconInline />, label: 'Chat, confirm, and manage your visits digitally' },
    ],
    visual: 'doctor',
  },
  {
    role: 'Clinic / Hospital',
    headline: 'Grow your diagnostic reach',
    subheadline: 'List your clinic, publish your services, and receive patient requests directly — with zero commission for the first month.',
    steps: [
      { icon: <AwardIconInline />, label: 'Register with your MOH license and get a verified badge' },
      { icon: <TrendingIconInline />, label: 'Receive bookings and track patient volume' },
      { icon: <DollarIconInline />, label: 'Choose your subscription plan after your free month' },
    ],
    visual: 'clinic',
  },
];

function SearchIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
}
function CalendarIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}
function FlaskIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l1 9H8L9 3z"/><path d="M6 21a6 6 0 0012 0H6z"/></svg>;
}
function ShieldIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
}
function MapIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}
function MessageIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
}
function AwardIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>;
}
function TrendingIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;
}
function DollarIconInline() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>;
}

const visuals = {
  patient: { bg: '#e8f4fd', accent: '#0057A8', icon: <UserIcon size={48} color="#0057A8" /> },
  doctor: { bg: '#e8fdf4', accent: '#10b981', icon: <ActivityIcon size={48} color="#10b981" /> },
  clinic: { bg: '#fff4e8', accent: '#f59e0b', icon: <HospitalIcon size={48} color="#f59e0b" /> },
};

export default function Onboarding({ onGetStarted }) {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];
  const visual = visuals[slide.visual];

  return (
    <div className="onboarding">
      {/* Left Panel */}
      <div className="onboarding-left">
        <div className="onboarding-logo">
          <div className="logo-mark">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6l1 9H8L9 3z"/><path d="M6 21a6 6 0 0012 0H6z"/></svg>
          </div>
          <span>HomeLabUG</span>
        </div>

        <div className="onboarding-hero">
          <div className="onboarding-visual" style={{ background: visual.bg }}>
            <div className="visual-icon">{visual.icon}</div>
            <div className="visual-ring" style={{ borderColor: visual.accent + '30' }} />
            <div className="visual-ring visual-ring-2" style={{ borderColor: visual.accent + '15' }} />
          </div>
        </div>

        <div className="onboarding-progress">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`progress-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>

        <div className="onboarding-tagline">
          <p>Uganda's first platform for home-based diagnostic healthcare.</p>
          <p className="tagline-sub">Kabale · Mbarara · Kampala · Everywhere</p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="onboarding-right">
        <div className="onboarding-content fade-up" key={current}>
          <div className="role-chip" style={{ background: visual.bg, color: visual.accent }}>
            For {slide.role}
          </div>

          <h1 className="onboarding-headline">{slide.headline}</h1>
          <p className="onboarding-sub">{slide.subheadline}</p>

          <div className="onboarding-steps">
            {slide.steps.map((step, i) => (
              <div key={i} className="step-item" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="step-icon" style={{ background: visual.bg, color: visual.accent }}>
                  {step.icon}
                </div>
                <span>{step.label}</span>
              </div>
            ))}
          </div>

          <div className="onboarding-nav">
            <button
              className="btn btn-ghost"
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
            >
              <ArrowLeftIcon size={18} /> Previous
            </button>

            {current < slides.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setCurrent(current + 1)}>
                Next <ArrowRightIcon size={18} />
              </button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={onGetStarted}>
                Get Started <ArrowRightIcon size={18} />
              </button>
            )}
          </div>

          <div className="onboarding-skip">
            <button className="btn btn-ghost" onClick={onGetStarted}>
              Skip intro and create account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}