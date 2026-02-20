import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeftIcon, SendIcon, PhoneIcon, MoreVertIcon, CheckCircleIcon } from '../components/Icons';
import { mockMessages } from '../data/mockData';
import './Chat.css';

export default function Chat({ target, user, onBack }) {
  const initMsgs = mockMessages[target?.id] || [
    { id: 1, sender: target?.type === 'clinic' ? 'clinic' : 'doctor', text: `Hello! I am ${target?.name}. How can I assist you today?`, time: '9:00 AM' }
  ];
  const [messages, setMessages] = useState(initMsgs);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString('en-UG', { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { id: Date.now(), sender: 'patient', text: input.trim(), time: now }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: target?.type === 'clinic' ? 'clinic' : 'doctor',
        text: 'Thank you for your message. I will review your details and respond shortly.',
        time: new Date().toLocaleTimeString('en-UG', { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1200);
  };

  const initials = target?.name?.split(' ').map(w => w[0]).join('').slice(0, 2) || 'HL';
  const senderKey = target?.type === 'clinic' ? 'clinic' : 'doctor';

  return (
    <div className="chat-page">
      {/* Header */}
      <div className="chat-header">
        <button className="btn btn-ghost" onClick={onBack}><ArrowLeftIcon size={18} /></button>
        <div className="chat-target-info">
          <div className="avatar" style={{ width: 38, height: 38, fontSize: '0.85rem' }}>{initials}</div>
          <div>
            <div className="chat-name">{target?.name || 'HomeLabUG Support'}</div>
            <div className="chat-status">
              <span className="online-dot" />
              Online · Typically replies in minutes
            </div>
          </div>
          {target?.verified && <span className="badge badge-verified" style={{ fontSize: '0.72rem' }}><CheckCircleIcon size={11} /> Verified</span>}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="chat-icon-btn"><PhoneIcon size={18} color="var(--primary)" /></button>
          <button className="chat-icon-btn"><MoreVertIcon size={18} color="var(--text-muted)" /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-body">
        <div className="chat-date-sep">Today</div>
        {messages.map(msg => {
          const isPatient = msg.sender === 'patient';
          return (
            <div key={msg.id} className={`chat-msg-row ${isPatient ? 'sent-row' : 'received-row'}`}>
              {!isPatient && <div className="avatar" style={{ width: 32, height: 32, fontSize: '0.75rem', flexShrink: 0 }}>{initials}</div>}
              <div>
                <div className={`chat-bubble ${isPatient ? 'sent' : 'received'}`}>{msg.text}</div>
                <div className={`chat-time ${isPatient ? 'time-right' : 'time-left'}`}>{msg.time}</div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="chat-input-bar">
        <input
          className="chat-input"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
        />
        <button className={`chat-send-btn ${input.trim() ? 'active' : ''}`} onClick={send}>
          <SendIcon size={18} color="white" />
        </button>
      </div>
    </div>
  );
}