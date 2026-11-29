import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

// Screen-by-screen shell from the mockups canvas. Each action is one input (T1).
function Screen({ title, children, footer }) {
  return (
    <div className="screen">
      <div className="header"><h1>{title}</h1></div>
      <div className="body">{children}</div>
      <div className="footer">{footer}</div>
    </div>
  );
}

function Entry() {
  return (
    <Screen title="Metaverse Wellness" footer={<>
      <Link className="btn" to="/consent" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>Begin</Link>
      <Link className="btn-quiet" to="/login" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>I already have an account</Link>
    </>}>
      <p>An AI practitioner for breathing and reflection. Not an emergency service.</p>
    </Screen>
  );
}

function Login() {
  return <Screen title="Log in" footer={<Link className="btn-quiet" to="/">Back</Link>}>
    <p>Sign-in is not connected yet.</p>
  </Screen>;
}

function Consent() {
  const nav = useNavigate();
  return <Screen title="Consent and comfort"
    footer={<>
      <button className="btn" onClick={() => nav('/avatar')}>I agree and continue</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>Consent (placeholder). The REC Query 92 text replaces this.</p>
  </Screen>;
}

function Avatar() {
  const nav = useNavigate();
  return <Screen title="Choose your avatar"
    footer={<>
      <button className="btn" onClick={() => nav('/practitioner')}>Continue</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>Preset 1 (default) is selected.</p>
  </Screen>;
}

function Practitioner() {
  const nav = useNavigate();
  return <Screen title="Choose a practitioner"
    footer={<>
      <button className="btn" onClick={() => nav('/session')}>Confirm and continue</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>Every practitioner is an AI, not a clinician.</p>
  </Screen>;
}

function Session() {
  const nav = useNavigate();
  return <Screen title="Set up your session"
    footer={<>
      <button className="btn" onClick={() => nav('/breathing')}>Begin with breathing</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>Defaults are set. Change what you like.</p>
  </Screen>;
}

function Breathing() {
  return <Screen title="Breathing" footer={<Link className="btn-quiet" to="/">Pause or exit</Link>}>
    <p>Guided breathing starts here.</p>
  </Screen>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/login" element={<Login />} />
      <Route path="/consent" element={<Consent />} />
      <Route path="/avatar" element={<Avatar />} />
      <Route path="/practitioner" element={<Practitioner />} />
      <Route path="/session" element={<Session />} />
      <Route path="/breathing" element={<Breathing />} />
    </Routes>
  );
}
