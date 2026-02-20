import React, { useState } from 'react';
import { ArrowLeftIcon, MapPinIcon, PhoneIcon, CheckCircleIcon, StarIcon, UsersIcon, ClockIcon, MessageIcon, CalendarIcon, AwardIcon, ActivityIcon, ShieldIcon } from '../components/Icons';
import './DetailPage.css';

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} size={14} filled={i <= Math.round(rating)} />)}
    </div>
  );
}

export default function DoctorDetail({ doctor, onBack, onBook, onChat }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [ratingDone, setRatingDone] = useState(false);

  if (!doctor) return null;

  const initials = doctor.name.split(' ').map(w => w[0]).join('').slice(0, 2);

  return (
    <div className="detail-page page">
      <div className="detail-header">
        <button className="btn btn-ghost" onClick={onBack}><ArrowLeftIcon size={18} /> Back</button>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => onChat(doctor)}><MessageIcon size={15} /> Chat</button>
          <button className="btn btn-primary btn-sm" onClick={() => onBook(doctor)}>Book Consultation</button>
        </div>
      </div>

      <div className="detail-content">
        {/* Hero */}
        <div className="detail-hero">
          <div className="avatar avatar-xl">{initials}</div>
          <div className="detail-hero-info">
            <div className="flex items-center gap-12 mb-8">
              <h1>{doctor.name}</h1>
              {doctor.verified && <span className="badge badge-verified"><CheckCircleIcon size={12} /> Verified</span>}
              <span className={`badge ${doctor.available ? 'badge-verified' : 'badge-danger'}`}>
                {doctor.available ? 'Available' : 'Unavailable'}
              </span>
            </div>
            <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '1rem', marginBottom: 8 }}>{doctor.specialty}</p>
            <div className="detail-meta-row">
              <span><MapPinIcon size={14} color="var(--text-muted)" /> {doctor.location}</span>
              <span><PhoneIcon size={14} color="var(--text-muted)" /> {doctor.phone}</span>
              <span><AwardIcon size={14} color="var(--text-muted)" /> {doctor.education}</span>
            </div>
            <div className="flex items-center gap-16 mt-16">
              <div className="detail-stat"><Stars rating={doctor.rating} /><span>{doctor.rating} ({doctor.reviews} reviews)</span></div>
              <div className="detail-stat"><UsersIcon size={14} color="var(--primary)" /><span>{doctor.patientsServed} patients</span></div>
              <div className="detail-stat"><ClockIcon size={14} color="var(--primary)" /><span>{doctor.experience} yrs experience</span></div>
            </div>
          </div>
        </div>

        <div className="detail-body">
          {/* Main column */}
          <div className="detail-main">
            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">About</h3>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.75 }}>{doctor.bio}</p>
            </div>

            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Services Offered</h3>
              <div className="services-list">
                {doctor.services?.map(s => (
                  <div key={s} className="service-item">
                    <CheckCircleIcon size={16} color="var(--success)" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Languages</h3>
              <div className="flex items-center gap-8" style={{ flexWrap: 'wrap' }}>
                {doctor.languages?.map(l => <span key={l} className="badge badge-muted">{l}</span>)}
              </div>
            </div>

            <div className="card-flat p-20">
              <h3 className="section-title">Rate this Doctor</h3>
              {ratingDone ? (
                <div className="rating-done">
                  <CheckCircleIcon size={20} color="var(--success)" />
                  <span>Thank you for your rating!</span>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 14 }}>Help other patients make informed decisions</p>
                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map(i => (
                      <button key={i} className="rating-star-btn"
                        onMouseEnter={() => setHoverRating(i)} onMouseLeave={() => setHoverRating(0)} onClick={() => setRating(i)}>
                        <StarIcon size={28} filled={i <= (hoverRating || rating)} />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => setRatingDone(true)}>Submit Rating</button>}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="detail-sidebar">
            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Credentials</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { icon: <ShieldIcon size={16} color="var(--primary)" />, label: 'UMDPC Reg.', value: doctor.umdpc || 'Verified' },
                  { icon: <AwardIcon size={16} color="var(--primary)" />, label: 'Education', value: doctor.education },
                  { icon: <ActivityIcon size={16} color="var(--primary)" />, label: 'Specialty', value: doctor.specialty },
                  { icon: <ClockIcon size={16} color="var(--primary)" />, label: 'Experience', value: `${doctor.experience} years` },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{ marginTop: 2 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Performance</h3>
              {[
                { label: 'Overall Rating', value: `${doctor.rating} / 5.0` },
                { label: 'Total Reviews', value: doctor.reviews },
                { label: 'Patients Served', value: doctor.patientsServed },
                { label: 'Subscription', value: doctor.subscriptionPlan === 'monthly' ? 'Monthly Pro' : doctor.subscriptionPlan === 'weekly' ? 'Weekly Pro' : 'Free Tier' },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', padding: '10px 0' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{s.label}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</span>
                </div>
              ))}
            </div>

            <button className="btn btn-primary btn-full btn-lg" onClick={() => onBook(doctor)}>
              <CalendarIcon size={18} /> Book Home Consultation
            </button>
            <button className="btn btn-secondary btn-full" style={{ marginTop: 10 }} onClick={() => onChat(doctor)}>
              <MessageIcon size={18} /> Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}