import React from 'react';
import { ShieldIcon, ClockIcon, CheckCircleIcon, LogoutIcon, UploadIcon } from '../components/Icons';
import './VerificationPending.css';

export default function VerificationPending({ user, onLogout }) {
  return (
    <div className="verify-page">
      <div className="verify-card">
        <div className="verify-icon">
          <ShieldIcon size={40} color="var(--primary)" />
        </div>
        <div className="badge badge-pending" style={{ marginBottom: 16 }}>Under Review</div>
        <h2>Verification in Progress</h2>
        <p>Thank you for registering on HomeLabUG, <strong>{user?.name}</strong>. Your credentials have been submitted and are currently being reviewed by our team.</p>

        <div className="verify-steps">
          <div className="verify-step done">
            <CheckCircleIcon size={18} color="var(--success)" />
            <div>
              <strong>Account Created</strong>
              <span>Your profile has been set up</span>
            </div>
          </div>
          <div className="verify-step done">
            <CheckCircleIcon size={18} color="var(--success)" />
            <div>
              <strong>Documents Submitted</strong>
              <span>Credentials received for review</span>
            </div>
          </div>
          <div className="verify-step current">
            <ClockIcon size={18} color="var(--warning)" />
            <div>
              <strong>Under Review</strong>
              <span>Our team is verifying your credentials (24–48 hours)</span>
            </div>
          </div>
          <div className="verify-step pending">
            <div className="step-circle" />
            <div>
              <strong>Account Activated</strong>
              <span>You will be notified by email and SMS</span>
            </div>
          </div>
        </div>

        <div className="verify-info">
          <p>While waiting, you can upload additional documents if needed. Contact us at <strong>verify@homelab.ug</strong> or call <strong>+256 700 123 456</strong> for urgent verification.</p>
        </div>

        <div style={{ display: 'flex', gap: 10, width: '100%' }}>
          <button className="btn btn-secondary btn-full">
            <UploadIcon size={16} /> Upload More Documents
          </button>
          <button className="btn btn-ghost btn-full" onClick={onLogout}>
            <LogoutIcon size={16} /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}