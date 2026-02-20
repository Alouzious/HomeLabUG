import React, { useState } from 'react';
import Onboarding from './pages/Onboarding';
import Auth from './pages/Auth';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import ClinicDashboard from './pages/ClinicDashboard';
import ClinicDetail from './pages/ClinicDetail';
import DoctorDetail from './pages/DoctorDetail';
import BookingFlow from './pages/BookingFlow';
import Chat from './pages/Chat';
import Subscription from './pages/Subscription';
import VerificationPending from './pages/VerificationPending';
import AdminPanel from './pages/AdminPanel';
import './styles/global.css';

export default function App() {
  const [screen, setScreen] = useState('onboarding');
  const [user, setUser] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [chatTarget, setChatTarget] = useState(null);

  const navigate = (screen, data = null) => {
    setSelectedItem(data);
    setScreen(screen);
    window.scrollTo(0, 0);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.type === 'patient') navigate('patient-dashboard');
    else if (userData.type === 'doctor') {
      if (userData.verified === false) navigate('verification-pending');
      else navigate('doctor-dashboard');
    } else if (userData.type === 'clinic') {
      if (userData.verified === false) navigate('verification-pending');
      else navigate('clinic-dashboard');
    } else if (userData.type === 'admin') navigate('admin');
  };

  const handleLogout = () => {
    setUser(null);
    navigate('onboarding');
  };

  const screens = {
    onboarding: <Onboarding onGetStarted={() => navigate('auth')} />,
    auth: <Auth onLogin={handleLogin} onBack={() => navigate('onboarding')} />,
    'patient-dashboard': (
      <PatientDashboard
        user={user}
        onLogout={handleLogout}
        onClinicSelect={(c) => navigate('clinic-detail', c)}
        onDoctorSelect={(d) => navigate('doctor-detail', d)}
      />
    ),
    'clinic-detail': (
      <ClinicDetail
        clinic={selectedItem}
        onBack={() => navigate('patient-dashboard')}
        onBook={(item) => navigate('booking', item)}
        onChat={(item) => { setChatTarget(item); navigate('chat'); }}
      />
    ),
    'doctor-detail': (
      <DoctorDetail
        doctor={selectedItem}
        onBack={() => navigate('patient-dashboard')}
        onBook={(item) => navigate('booking', item)}
        onChat={(item) => { setChatTarget(item); navigate('chat'); }}
      />
    ),
    booking: (
      <BookingFlow
        item={selectedItem}
        user={user}
        onBack={() => navigate('patient-dashboard')}
        onConfirm={() => navigate('patient-dashboard')}
      />
    ),
    chat: (
      <Chat
        target={chatTarget}
        user={user}
        onBack={() => navigate(user?.type === 'patient' ? 'patient-dashboard' : user?.type === 'doctor' ? 'doctor-dashboard' : 'clinic-dashboard')}
      />
    ),
    'doctor-dashboard': (
      <DoctorDashboard
        user={user}
        onLogout={handleLogout}
        onChat={(t) => { setChatTarget(t); navigate('chat'); }}
        onSubscription={() => navigate('subscription')}
      />
    ),
    'clinic-dashboard': (
      <ClinicDashboard
        user={user}
        onLogout={handleLogout}
        onChat={(t) => { setChatTarget(t); navigate('chat'); }}
        onSubscription={() => navigate('subscription')}
      />
    ),
    subscription: (
      <Subscription
        user={user}
        onBack={() => navigate(user?.type === 'doctor' ? 'doctor-dashboard' : 'clinic-dashboard')}
      />
    ),
    'verification-pending': (
      <VerificationPending
        user={user}
        onLogout={handleLogout}
      />
    ),
    admin: (
      <AdminPanel
        onLogout={handleLogout}
        onApprove={() => {}}
      />
    ),
  };

  return <div className="app">{screens[screen]}</div>;
}