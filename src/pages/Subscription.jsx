import React, { useState } from 'react';
import { ArrowLeftIcon, CheckIcon, CreditCardIcon, PhoneIcon, ShieldIcon, CheckCircleIcon } from '../components/Icons';
import './Subscription.css';

const plans = [
  {
    key: 'free',
    name: 'Free Tier',
    price: '0',
    period: '1 month',
    tag: 'Current Plan',
    color: 'var(--text-muted)',
    features: ['Listed on HomeLabUG', 'Up to 10 patient requests', 'Basic profile page', 'Email support'],
    disabled: true,
  },
  {
    key: 'weekly',
    name: 'Weekly Pro',
    price: '10,000',
    period: 'per week',
    tag: 'Flexible',
    color: 'var(--accent)',
    features: ['Unlimited patient requests', 'Priority listing position', 'Verified badge display', 'Chat with patients', 'SMS notifications', 'Analytics dashboard'],
    disabled: false,
  },
  {
    key: 'monthly',
    name: 'Monthly Pro',
    price: '30,000',
    period: 'per month',
    tag: 'Best Value',
    color: 'var(--primary)',
    features: ['Everything in Weekly', 'Top listing position', 'Custom profile banner', 'Dedicated support line', 'Monthly performance report', 'Early access to new features'],
    disabled: false,
    popular: true,
  },
];

const paymentMethods = [
  { key: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Verve', icon: <CreditCardIcon size={20} color="var(--primary)" /> },
  { key: 'mtn', label: 'MTN Mobile Money', sub: 'Pay using your MTN number', icon: <PhoneIcon size={20} color="#f59e0b" /> },
  { key: 'airtel', label: 'Airtel Money', sub: 'Pay using your Airtel number', icon: <PhoneIcon size={20} color="#ef4444" /> },
];

export default function Subscription({ user, onBack }) {
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [payMethod, setPayMethod] = useState('card');
  const [cardNum, setCardNum] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1); // 1=plans, 2=payment, 3=pending
  const [submitted, setSubmitted] = useState(false);

  const plan = plans.find(p => p.key === selectedPlan);

  const handlePay = () => {
    setSubmitted(true);
    setTimeout(() => setStep(3), 500);
  };

  if (step === 3) {
    return (
      <div className="sub-page">
        <div className="sub-pending">
          <div className="pending-icon">
            <ShieldIcon size={40} color="var(--primary)" />
          </div>
          <h2>Payment Under Review</h2>
          <p>Your payment for <strong>{plan?.name}</strong> (UGX {plan?.price}/month) is being verified by our team.</p>
          <div className="pending-info">
            <div className="pending-row"><CheckCircleIcon size={16} color="var(--success)" /><span>Payment submitted via {paymentMethods.find(m => m.key === payMethod)?.label}</span></div>
            <div className="pending-row"><CheckCircleIcon size={16} color="var(--success)" /><span>You will receive an SMS confirmation within 30 minutes</span></div>
            <div className="pending-row"><CheckCircleIcon size={16} color="var(--success)" /><span>Your account will be upgraded automatically once confirmed</span></div>
          </div>
          <div className="pending-note">If you have not received a confirmation within 1 hour, contact us at <strong>support@homelab.ug</strong></div>
          <button className="btn btn-primary" onClick={onBack}>Return to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="sub-page page">
      <div className="detail-header" style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 16, position: 'sticky', top: 0, zIndex: 100 }}>
        <button className="btn btn-ghost" onClick={onBack}><ArrowLeftIcon size={18} /> Back</button>
        <h3>Subscription Plans</h3>
      </div>

      <div className="sub-content">
        {step === 1 && (
          <div className="fade-up">
            <div className="sub-header">
              <h2>Choose your plan</h2>
              <p>Your first 30 days are completely free. Upgrade to reach more patients and unlock premium features.</p>
            </div>

            <div className="plans-grid">
              {plans.map(p => (
                <div
                  key={p.key}
                  className={`plan-card ${selectedPlan === p.key ? 'selected' : ''} ${p.popular ? 'popular' : ''}`}
                  onClick={() => !p.disabled && setSelectedPlan(p.key)}
                  style={{ borderColor: selectedPlan === p.key ? p.color : undefined }}
                >
                  {p.popular && <div className="popular-tag">Most Popular</div>}
                  <div className="plan-tag" style={{ color: p.color, background: p.color + '15' }}>{p.tag}</div>
                  <div className="plan-name">{p.name}</div>
                  <div className="plan-price">
                    <span className="price-currency">UGX</span>
                    <span className="price-value">{p.price}</span>
                    <span className="price-period">/{p.period}</span>
                  </div>
                  <div className="plan-features">
                    {p.features.map(f => (
                      <div key={f} className="plan-feature">
                        <CheckIcon size={15} color={p.color} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  {!p.disabled && (
                    <div className={`plan-select-btn ${selectedPlan === p.key ? 'chosen' : ''}`} style={{ borderColor: p.color, color: selectedPlan === p.key ? 'white' : p.color, background: selectedPlan === p.key ? p.color : 'transparent' }}>
                      {selectedPlan === p.key ? 'Selected' : 'Select Plan'}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {selectedPlan !== 'free' && (
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <button className="btn btn-primary btn-lg" onClick={() => setStep(2)}>
                  Continue to Payment — UGX {plan?.price}/{plan?.period === 'per week' ? 'week' : 'month'}
                </button>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="payment-section fade-up">
            <div className="sub-header">
              <h2>Complete your payment</h2>
              <p>Secure payment for <strong>{plan?.name}</strong> — UGX {plan?.price}/{plan?.period === 'per week' ? 'week' : 'month'}</p>
            </div>

            <div className="payment-methods">
              <p className="form-label" style={{ marginBottom: 12 }}>Select payment method</p>
              {paymentMethods.map(m => (
                <div
                  key={m.key}
                  className={`payment-method-card ${payMethod === m.key ? 'selected' : ''}`}
                  onClick={() => setPayMethod(m.key)}
                >
                  <div className="pay-icon">{m.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{m.label}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.sub}</div>
                  </div>
                  {payMethod === m.key && <CheckCircleIcon size={18} color="var(--primary)" />}
                </div>
              ))}
            </div>

            {payMethod === 'card' && (
              <div className="payment-form fade-up">
                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input className="form-input" placeholder="1234 5678 9012 3456" value={cardNum} onChange={e => setCardNum(e.target.value.replace(/\D/g, '').slice(0, 16))} maxLength={16} />
                </div>
                <div className="grid-2">
                  <div className="form-group"><label className="form-label">Expiry Date</label><input className="form-input" placeholder="MM/YY" /></div>
                  <div className="form-group"><label className="form-label">CVV</label><input className="form-input" placeholder="XXX" type="password" maxLength={3} /></div>
                </div>
                <div className="form-group"><label className="form-label">Cardholder Name</label><input className="form-input" placeholder="Name on card" /></div>
              </div>
            )}

            {(payMethod === 'mtn' || payMethod === 'airtel') && (
              <div className="payment-form fade-up">
                <div className="form-group">
                  <label className="form-label">{payMethod === 'mtn' ? 'MTN' : 'Airtel'} Phone Number</label>
                  <input className="form-input" placeholder="07XX XXX XXX" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="mobile-pay-notice">
                  You will receive a payment prompt on your phone. Enter your PIN to confirm. Your account will be activated after manual approval by our team (within 30 minutes).
                </div>
              </div>
            )}

            <div className="payment-nav">
              <button className="btn btn-ghost" onClick={() => setStep(1)}><ArrowLeftIcon size={16} /> Back to Plans</button>
              <button className="btn btn-primary btn-lg" onClick={handlePay}>
                Pay UGX {plan?.price}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}