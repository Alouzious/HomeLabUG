import React, { useState } from 'react';
import { ArrowLeftIcon, MapPinIcon, PhoneIcon, CheckCircleIcon, StarIcon, UsersIcon, ClockIcon, MessageIcon, CalendarIcon, AwardIcon, HospitalIcon } from '../components/Icons';
import './DetailPage.css';

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} size={14} filled={i <= Math.round(rating)} />)}
    </div>
  );
}

export default function ClinicDetail({ clinic, onBack, onBook, onChat }) {
  const [selectedTest, setSelectedTest] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [ratingDone, setRatingDone] = useState(false);

  if (!clinic) return null;

  return (
    <div className="detail-page page">
      <div className="detail-header">
        <button className="btn btn-ghost" onClick={onBack}><ArrowLeftIcon size={18} /> Back</button>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => onChat(clinic)}><MessageIcon size={15} /> Chat</button>
          <button className="btn btn-primary btn-sm" onClick={() => onBook({ ...clinic, selectedTest })}>Book Now</button>
        </div>
      </div>

      <div className="detail-content">
        {/* Hero */}
        <div className="detail-hero">
          <div className="detail-avatar-lg" style={{ background: '#fff4e8' }}>
            <HospitalIcon size={48} color="#f59e0b" />
          </div>
          <div className="detail-hero-info">
            <div className="flex items-center gap-12 mb-8">
              <h1>{clinic.name}</h1>
              {clinic.verified && <span className="badge badge-verified"><CheckCircleIcon size={12} /> Verified Facility</span>}
              <span className={`badge ${clinic.available ? 'badge-verified' : 'badge-danger'}`}>
                {clinic.available ? 'Open Now' : 'Closed'}
              </span>
            </div>
            <div className="detail-meta-row">
              <span><MapPinIcon size={14} color="var(--text-muted)" /> {clinic.location}</span>
              <span><PhoneIcon size={14} color="var(--text-muted)" /> {clinic.phone}</span>
              <span><ClockIcon size={14} color="var(--text-muted)" /> {clinic.hours}</span>
            </div>
            <div className="flex items-center gap-16 mt-16">
              <div className="detail-stat"><Stars rating={clinic.rating} /><span>{clinic.rating} rating</span></div>
              <div className="detail-stat"><UsersIcon size={14} color="var(--primary)" /><span>{clinic.patientsServed} patients served</span></div>
              <div className="detail-stat"><AwardIcon size={14} color="#f59e0b" /><span>{clinic.credits} credits</span></div>
            </div>
          </div>
        </div>

        <div className="detail-body">
          {/* Left Column */}
          <div className="detail-main">
            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">About this Facility</h3>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>{clinic.description}</p>
            </div>

            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Available Tests</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>Select a test to include in your booking request</p>
              <div className="tests-grid">
                {clinic.testsOffered?.map(test => (
                  <button
                    key={test}
                    className={`test-chip ${selectedTest === test ? 'selected' : ''}`}
                    onClick={() => setSelectedTest(selectedTest === test ? null : test)}
                  >
                    {selectedTest === test && <CheckCircleIcon size={13} />}
                    {test}
                  </button>
                ))}
              </div>
              {selectedTest && (
                <div className="selected-test-info">
                  <CheckCircleIcon size={16} color="var(--success)" />
                  <span><strong>{selectedTest}</strong> selected — proceed to book</span>
                </div>
              )}
            </div>

            {/* Rate this clinic */}
            <div className="card-flat p-20">
              <h3 className="section-title">Rate this Facility</h3>
              {ratingDone ? (
                <div className="rating-done">
                  <CheckCircleIcon size={20} color="var(--success)" />
                  <span>Thank you for your rating!</span>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 14 }}>Share your experience to help other patients</p>
                  <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map(i => (
                      <button
                        key={i}
                        className="rating-star-btn"
                        onMouseEnter={() => setHoverRating(i)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(i)}
                      >
                        <StarIcon size={28} filled={i <= (hoverRating || rating)} />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && (
                    <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => setRatingDone(true)}>
                      Submit Rating
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="detail-sidebar">
            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Contact & Hours</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { icon: <PhoneIcon size={16} color="var(--primary)" />, label: 'Phone', value: clinic.phone },
                  { icon: <MessageIcon size={16} color="var(--primary)" />, label: 'Email', value: clinic.email },
                  { icon: <ClockIcon size={16} color="var(--primary)" />, label: 'Hours', value: clinic.hours },
                  { icon: <MapPinIcon size={16} color="var(--primary)" />, label: 'Location', value: clinic.location },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{ marginTop: 2 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-flat p-20 mb-20">
              <h3 className="section-title">Facility Stats</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { label: 'Overall Rating', value: `${clinic.rating} / 5.0` },
                  { label: 'Total Reviews', value: clinic.reviews },
                  { label: 'Patients Served', value: clinic.patientsServed?.toLocaleString() },
                  { label: 'Facility Credits', value: clinic.credits },
                  { label: 'Home Collection', value: clinic.homeCollection ? 'Available' : 'Not Available' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{s.label}</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn btn-primary btn-full btn-lg" onClick={() => onBook({ ...clinic, selectedTest })}>
              <CalendarIcon size={18} /> Request Home Collection
            </button>
            <button className="btn btn-secondary btn-full" style={{ marginTop: 10 }} onClick={() => onChat(clinic)}>
              <MessageIcon size={18} /> Chat with Clinic
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}