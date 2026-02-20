import React, { useState } from 'react';
import { ArrowLeftIcon, MapPinIcon, CalendarIcon, ClockIcon, CheckCircleIcon, UserIcon, PhoneIcon } from '../components/Icons';
import { availableTests } from '../data/mockData';
import './BookingFlow.css';

const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

export default function BookingFlow({ item, user, onBack, onConfirm }) {
  const [step, setStep] = useState(1);
  const [selectedTest, setSelectedTest] = useState(item?.selectedTest || null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });

  const formatDate = (d) => d.toLocaleDateString('en-UG', { weekday: 'short', month: 'short', day: 'numeric' });

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(onConfirm, 3000);
  };

  if (confirmed) {
    return (
      <div className="booking-page">
        <div className="booking-success">
          <div className="success-icon">
            <CheckCircleIcon size={48} color="var(--success)" />
          </div>
          <h2>Booking Confirmed</h2>
          <p>Your request has been sent to <strong>{item?.name}</strong>. They will contact you shortly to confirm the home visit.</p>
          <div className="booking-summary-card">
            <div className="summary-row"><CalendarIcon size={16} color="var(--primary)" /><span>{selectedDate} at {selectedTime}</span></div>
            <div className="summary-row"><MapPinIcon size={16} color="var(--primary)" /><span>{user?.location?.address || 'Kabale, Uganda'}</span></div>
            <div className="summary-row"><PhoneIcon size={16} color="var(--primary)" /><span>{user?.phone || '07XX XXX XXX'}</span></div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Redirecting you back to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page page">
      <div className="detail-header" style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
        <button className="btn btn-ghost" onClick={onBack}><ArrowLeftIcon size={18} /> Back</button>
        <div className="booking-steps-mini">
          {['Select Test', 'Choose Time', 'Confirm'].map((s, i) => (
            <div key={s} className={`booking-step-mini ${step > i + 1 ? 'done' : step === i + 1 ? 'active' : ''}`}>
              <span className="step-num">{step > i + 1 ? <CheckCircleIcon size={14} /> : i + 1}</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ width: 80 }} />
      </div>

      <div className="booking-content">
        <div className="booking-provider-tag">
          <div className="avatar">{item?.name?.[0] || 'H'}</div>
          <div>
            <strong>{item?.name}</strong>
            <span><MapPinIcon size={12} color="var(--text-muted)" /> {item?.location} · Location will be shared automatically</span>
          </div>
        </div>

        {/* Step 1: Select Test */}
        {step === 1 && (
          <div className="booking-step fade-up">
            <h2 className="booking-step-title">What test do you need?</h2>
            <p className="booking-step-sub">Select one or more from the list below</p>
            <div className="tests-select-grid">
              {availableTests.map(test => (
                <div
                  key={test.id}
                  className={`test-select-card ${selectedTest === test.name ? 'selected' : ''}`}
                  onClick={() => setSelectedTest(selectedTest === test.name ? null : test.name)}
                >
                  <div className="test-select-top">
                    <div>
                      <div className="test-name">{test.name}</div>
                      <div className="test-category">{test.category}</div>
                    </div>
                    {selectedTest === test.name && <CheckCircleIcon size={20} color="var(--primary)" />}
                  </div>
                  <div className="test-select-meta">
                    <span><ClockIcon size={13} /> {test.duration}</span>
                    <span className="test-price">UGX {test.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="booking-nav">
              <div />
              <button className="btn btn-primary btn-lg" onClick={() => setStep(2)} disabled={!selectedTest}>
                Continue — Choose Time
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <div className="booking-step fade-up">
            <h2 className="booking-step-title">When should we come?</h2>
            <p className="booking-step-sub">Choose a date and time that works for you. We will come to your location.</p>

            <h4 style={{ marginBottom: 12, fontFamily: 'var(--font-display)' }}>Select Date</h4>
            <div className="date-grid">
              {dates.map((d, i) => (
                <button
                  key={i}
                  className={`date-chip ${selectedDate === formatDate(d) ? 'selected' : ''}`}
                  onClick={() => setSelectedDate(formatDate(d))}
                >
                  <span className="date-day">{d.toLocaleDateString('en-UG', { weekday: 'short' })}</span>
                  <span className="date-num">{d.getDate()}</span>
                  <span className="date-month">{d.toLocaleDateString('en-UG', { month: 'short' })}</span>
                </button>
              ))}
            </div>

            <h4 style={{ margin: '24px 0 12px', fontFamily: 'var(--font-display)' }}>Select Time</h4>
            <div className="time-grid">
              {timeSlots.map(t => (
                <button
                  key={t}
                  className={`time-chip ${selectedTime === t ? 'selected' : ''}`}
                  onClick={() => setSelectedTime(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="form-group" style={{ marginTop: 24 }}>
              <label className="form-label">Additional Notes (optional)</label>
              <textarea
                className="form-textarea"
                placeholder="e.g. symptoms, gate number, specific instructions..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>

            <div className="booking-nav">
              <button className="btn btn-ghost" onClick={() => setStep(1)}><ArrowLeftIcon size={16} /> Back</button>
              <button className="btn btn-primary btn-lg" onClick={() => setStep(3)} disabled={!selectedDate || !selectedTime}>
                Review Booking
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 3 && (
          <div className="booking-step fade-up">
            <h2 className="booking-step-title">Review your booking</h2>
            <p className="booking-step-sub">Confirm the details below before sending your request</p>

            <div className="confirm-card">
              {[
                { icon: <UserIcon size={18} color="var(--primary)" />, label: 'Provider', value: item?.name },
                { icon: <CalendarIcon size={18} color="var(--primary)" />, label: 'Date', value: selectedDate },
                { icon: <ClockIcon size={18} color="var(--primary)" />, label: 'Time', value: selectedTime },
                { icon: <MapPinIcon size={18} color="var(--primary)" />, label: 'Your Location', value: user?.location?.address || 'Kabale, Uganda (auto-detected)' },
                { icon: <PhoneIcon size={18} color="var(--primary)" />, label: 'Contact', value: user?.phone || 'From your profile' },
              ].map(r => (
                <div key={r.label} className="confirm-row">
                  <div className="confirm-icon">{r.icon}</div>
                  <div>
                    <div className="confirm-label">{r.label}</div>
                    <div className="confirm-value">{r.value}</div>
                  </div>
                </div>
              ))}
              <div className="confirm-test">
                <div className="confirm-label">Test Requested</div>
                <div className="confirm-test-name">{selectedTest}</div>
              </div>
              {notes && (
                <div className="confirm-notes">
                  <div className="confirm-label">Notes</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{notes}</div>
                </div>
              )}
            </div>

            <div className="location-notice">
              <MapPinIcon size={16} color="var(--primary)" />
              <span>Your GPS location has been shared with {item?.name} so they can navigate to you accurately.</span>
            </div>

            <div className="booking-nav">
              <button className="btn btn-ghost" onClick={() => setStep(2)}><ArrowLeftIcon size={16} /> Edit</button>
              <button className="btn btn-primary btn-lg" onClick={handleConfirm}>
                <CheckCircleIcon size={18} /> Confirm Booking Request
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}