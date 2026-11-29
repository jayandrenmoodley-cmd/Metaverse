import React, { useEffect, useState } from 'react';
import { scriptedReply, loadScripts } from './scripted.js';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

// Screen-by-screen shell from the mockups canvas. Each action is one input (T1).
function Screen({ title, children, footer }) {
  return (
    <div className="screen">
      <div className="header">{typeof title === 'string' ? <h1>{title}</h1> : <h1 style={{ margin: 0, fontSize: 22 }}>{title}</h1>}</div>
      <div className="body">{children}</div>
      <div className="footer">{footer}</div>
    </div>
  );
}

// CSIR logo: entry and onboarding only. Shows the uploaded file if present, otherwise a placeholder.
function LogoSlot() {
  const [has, setHas] = useState(null);
  useEffect(() => {
    fetch('/api/assets/manifest').then((r) => r.json())
      .then((m) => setHas((m['2d'] || []).includes('csir-logo.png')))
      .catch(() => setHas(false));
  }, []);
  if (has) return <img data-testid="logo-slot" src="/api/assets/file/2d/csir-logo.png" alt="CSIR logo" style={{ height: 48 }} />;
  return <div data-testid="logo-slot" style={{ height: 48, width: 160, border: '1px dashed #6E8296', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>CSIR logo (pending)</div>;
}

function Entry() {
  return (
    <Screen title={<><LogoSlot /> Metaverse Wellness</>} footer={<>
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
    <p><strong>Draft consent (generic). To be replaced by the approved REC Query 92 text.</strong></p>
    <ul style={{ paddingLeft: 20, margin: 0, fontSize: 15, lineHeight: 1.5 }}>
      <li>This app is a wellness tool. It is not a medical service and not an emergency service.</li>
      <li>Your practitioner is an AI guide. It is not a clinician, and it is not a real person.</li>
      <li>You can pause or exit from any screen, and you can stop at any time.</li>
      <li>Check-ins are optional and are not a diagnosis.</li>
      <li>Your data is kept to what the app needs. Mood and health data are never used for analytics.</li>
      <li>Session recording and clinician access are not part of this version.</li>
    </ul>
    <div style={{ fontSize: 15, fontWeight: 700 }}>Comfort</div>
    {[['Seated mode', true], ['Vignette', true], ['Reduced motion', false], ['Captions', true]].map(([label, on]) => (
      <label key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44, fontSize: 16 }}>
        <input type="checkbox" defaultChecked={on} style={{ width: 22, height: 22 }} /> {label}
      </label>
    ))}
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

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down); };
  }, []);
  return online;
}

function Practitioner() {
  const nav = useNavigate();
  const online = useOnline();
  return <Screen title="Choose a practitioner"
    footer={<>
      <button className="btn" onClick={() => nav('/session')}>Confirm and continue</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>Every practitioner is an AI, not a clinician.</p>
    {!online && <p><strong>Scripted, not live AI.</strong> You are offline, so replies come from the saved script.</p>}
  </Screen>;
}

// VR entry. Only shown when the browser supports immersive VR (WebXR).
// Comfort defaults (seated mode, vignette) are set on the body when VR starts.
function useVrSupport() {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    if (!navigator.xr) return;
    navigator.xr.isSessionSupported('immersive-vr').then(setSupported).catch(() => setSupported(false));
  }, []);
  return supported;
}

function EnterVr() {
  const supported = useVrSupport();
  const nav = useNavigate();
  const [inVr, setInVr] = useState(false);
  const [checkDue, setCheckDue] = useState(false);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (!inVr) return undefined;
    const t = setTimeout(() => setCheckDue(true), 5 * 60 * 1000);
    return () => clearTimeout(t);
  }, [inVr]);
  if (!supported) return null;
  const start = async () => {
    await navigator.xr.requestSession('immersive-vr');
    document.body.dataset.vr = 'true';
    document.body.dataset.seated = 'on';
    document.body.dataset.vignette = 'on';
    setInVr(true);
  };
  return <>
    <button className="btn" onClick={start}>Enter VR</button>
    {inVr && <>
      <div data-testid="vignette" className="vignette" aria-hidden="true" />
      <button data-testid="vr-pause" className="vr-pause" onClick={() => nav('/')}>Pause or exit</button>
      {checkDue && !checked && <div className="vr-check" role="dialog" aria-label="Quick check">
        <p>Quick check: how is your body feeling?</p>
        <div style={{ display: 'flex', gap: 8 }}>
          {['0', '1', '2', '3'].map((n) => (
            <button key={n} className="btn" style={{ flex: 1 }} onClick={() => setChecked(true)}>{n}</button>
          ))}
        </div>
      </div>}
      {checked && <p className="vr-check" role="status">Thank you. You can stop at any time.</p>}
    </>}
  </>;
}

// Discomfort rating, 0 (none) to 3 (strong). Offered during a session, and can be skipped.
function Discomfort() {
  const [done, setDone] = useState(false);
  return <Screen title="How is your body feeling?"
    footer={<>
      <Link className="btn-quiet" to="/session">Back to session</Link>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>0 means no discomfort. 3 means strong discomfort.</p>
    <div style={{ display: 'flex', gap: 12 }}>
      {['0', '1', '2', '3'].map((n) => (
        <button key={n} className="btn" style={{ flex: 1 }} onClick={() => { setDone(true); }}>{n}</button>
      ))}
    </div>
    {done && <p role="status">Thank you. You can stop at any time.</p>}
  </Screen>;
}

// Group session (mock). Members are anonymous by default and check-in scores are never shown to the group.
// Voice is live and is not recorded. Mute, report and leave are always in reach, one input each.
// The host (you, in this mock) can end the session, mute or remove a member, and close the group.
// Live sync and presence are not built yet; this screen only checks the layout and safety paths.
function Group() {
  const nav = useNavigate();
  // Mock role: the host unless the screen is opened as a member (?role=member). Live roles come with sync.
  const isHost = new URLSearchParams(window.location.search).get('role') !== 'member';
  const [muted, setMuted] = useState(false);
  const [reported, setReported] = useState(false);
  const [showName, setShowName] = useState(false);
  const [ended, setEnded] = useState(false);
  const [members, setMembers] = useState([
    { name: 'Member A', muted: false, removable: false },
    { name: 'Member B', muted: false, removable: true },
  ]);
  const toggleMute = (name) => setMembers((ms) => ms.map((m) => (m.name === name ? { ...m, muted: !m.muted } : m)));
  const removeMember = (name) => setMembers((ms) => ms.filter((m) => m.name !== name));
  return <Screen title="Group session"
    footer={<>
      <button className="btn" onClick={() => nav('/session')}>Leave group session</button>
      <button className="btn-quiet" onClick={() => setMuted((m) => !m)} aria-pressed={muted}>
        {muted ? 'Unmute microphone' : 'Mute microphone'}
      </button>
      <button className="btn-quiet" onClick={() => setReported(true)}>Report a member</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>You are in a small group. Voice is live and is not recorded. Members are shown anonymously, and your check-ins stay private.</p>
    <label style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44, fontSize: 16 }}>
      <input type="checkbox" checked={showName} onChange={(e) => setShowName(e.target.checked)} style={{ width: 22, height: 22 }} />
      Show my profile name to the group
    </label>
    {isHost && <>
      <div style={{ fontSize: 15, fontWeight: 700 }}>Host controls</div>
      <button className="btn-quiet" onClick={() => setEnded(true)}>End session for everyone</button>
      <button className="btn-quiet" onClick={() => nav('/session')}>Close group</button>
    </>}
    <ul style={{ paddingLeft: 20, margin: 0, fontSize: 15, lineHeight: 1.8 }}>
      {members.map((m) => (
        <li key={m.name} style={{ listStyle: 'none', marginLeft: -20 }}>
          {m.name}{m.muted ? ' (muted by host)' : ''}
          {isHost && m.removable && <>
            {' '}<button className="btn-quiet" onClick={() => toggleMute(m.name)}>{m.muted ? `Unmute ${m.name}` : `Mute ${m.name}`}</button>
            {' '}<button className="btn-quiet" onClick={() => removeMember(m.name)}>Remove {m.name}</button>
          </>}
        </li>
      ))}
    </ul>
    {ended && <p role="status">The session has ended for everyone.</p>}
    {reported && <p role="status">Report sent. A person will review it. You can leave the group at any time.</p>}
    <p style={{ fontSize: 13, color: '#4D5E6E' }}>Group sync is not connected in this version.</p>
    <Link className="btn-quiet" to="/" style={{ color: '#B42318', fontWeight: 700 }}>Talk to a person now (human support)</Link>
  </Screen>;
}

// Join a group by invite code (mock). Codes are shared by a member and expire. "DEMO01" is valid here.
const GROUP_LIMIT = 6;
function JoinGroup() {
  const nav = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  // Mock size: from ?members=N. Live size comes from sync.
  const members = Number(new URLSearchParams(window.location.search).get('members') || 2);
  const submit = () => {
    if (members >= GROUP_LIMIT) { setError(`This group is full. The limit is ${GROUP_LIMIT} members.`); return; }
    if (code.trim().toUpperCase() === 'DEMO01') { nav('/group'); return; }
    setError('That code is not valid or has expired. Ask the member who invited you for a new code.');
  };
  return <Screen title="Join a group"
    footer={<>
      <button className="btn" onClick={submit}>Join group</button>
      <Link className="btn-quiet" to="/session">Back to session</Link>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <label style={{ display: 'block', fontSize: 16 }}>
      Invite code
      <input value={code} onChange={(e) => setCode(e.target.value)} style={{ display: 'block', width: '100%', minHeight: 44, fontSize: 16 }} />
    </label>
    {error && <p role="status">{error}</p>}
  </Screen>;
}

function Session() {
  const nav = useNavigate();
  return <Screen title="Set up your session"
    footer={<>
      <button className="btn" onClick={() => nav('/breathing')}>Begin with breathing</button>
      <EnterVr />
      <Link className="btn-quiet" to="/checkin/phq9">Optional check-in (PHQ-9 and GAD-7)</Link>
      <Link className="btn-quiet" to="/discomfort">Rate discomfort</Link>
      <Link className="btn-quiet" to="/group">Join a group session</Link>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p>Defaults are set. Change what you like.</p>
  </Screen>;
}

// Guided breathing (the Baobab exercise). Breathe in for 4 seconds, out for 6. Each full breath counts,
// and the baobab grows through stages. Timing is per device; no breath data leaves the device.
const STAGES = [[0, 'Seed'], [1, 'Sprout'], [3, 'Sapling'], [6, 'Young tree'], [10, 'Baobab']];
const IN_MS = 4000;
const OUT_MS = 6000;
function stageFor(breaths) {
  let name = STAGES[0][1];
  for (const [min, label] of STAGES) if (breaths >= min) name = label;
  return name;
}
function Breathing() {
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState('in');
  const [breaths, setBreaths] = useState(0);
  useEffect(() => {
    if (!running || paused) return undefined;
    const ms = phase === 'in' ? IN_MS : OUT_MS;
    const t = setTimeout(() => {
      if (phase === 'in') {
        setPhase('out');
      } else {
        setBreaths((b) => b + 1);
        setPhase('in');
      }
    }, ms);
    return () => clearTimeout(t);
  }, [running, paused, phase, breaths]);
  const start = () => { setRunning(true); setPaused(false); };
  const pause = () => setPaused(true);
  return <Screen title="Breathing"
    footer={<>
      {!running && <button className="btn" onClick={start}>Start breathing</button>}
      {running && !paused && <button className="btn" onClick={pause}>Pause</button>}
      {running && paused && <button className="btn" onClick={start}>Resume</button>}
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
    <p data-testid="breath-phase" style={{ fontSize: 24, fontWeight: 700 }}>
      {!running ? 'Ready when you are' : paused ? 'Paused' : phase === 'in' ? 'Breathe in' : 'Breathe out'}
    </p>
    <p>Full breaths: {breaths}</p>
    <p>Your baobab: <span data-testid="baobab-stage">{stageFor(breaths)}</span></p>
  </Screen>;
}

// Optional check-in. Not a diagnosis. Item wording is a placeholder until verified from the licensed source.
function CheckIn({ name, next }) {
  return (
    <div className="screen">
      <div className="crisis">If you are thinking about harming yourself, call the crisis line now.</div>
      <div className="header"><h1>Optional check-in: {name}</h1></div>
      <div className="body">
        <p>[Item wording: insert verified {name} text from the licensed source]</p>
        {['Not at all', 'Several days', 'More than half the days', 'Nearly every day'].map((o) => (
          <Link key={o} className="btn-quiet" to={next} style={{ border: '1px solid #6E8296', borderRadius: 12, background: '#FFFFFF', minHeight: 52, display: 'flex', alignItems: 'center', padding: '0 14px', textDecoration: 'none' }}>{o}</Link>
        ))}
      </div>
      <div className="footer">
        <Link className="btn" to={next} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>Next</Link>
        <Link className="btn-quiet" to="/session">Skip check-in</Link>
        <Link className="btn-quiet" to="/" style={{ color: '#B42318', fontWeight: 700 }}>Talk to a person now (human support)</Link>
      </div>
    </div>
  );
}

function Chat() {
  const [text, setText] = useState('');
  const [log, setLog] = useState([]);
  const [scripts, setScripts] = useState([]);
  useEffect(() => { loadScripts().then(setScripts); }, []);
  const send = () => {
    if (!text.trim()) return;
    setLog((l) => [...l, { who: 'You', text }, { who: 'Sol (Scripted)', text: scriptedReply(text, scripts) }]);
    setText('');
  };
  return (
    <Screen title="Chat with Sol" footer={<>
      <button className="btn" onClick={send}>Send</button>
      <Link className="btn-quiet" to="/">Pause or exit</Link>
    </>}>
      <p><strong>Scripted, not live AI.</strong> Replies come from the saved script.</p>
      {log.map((m, i) => <p key={i}><strong>{m.who}:</strong> {m.text}</p>)}
      <label>
        Your message
        <input value={text} onChange={(e) => setText(e.target.value)} style={{ display: 'block', width: '100%', minHeight: 44, fontSize: 16 }} />
      </label>
    </Screen>
  );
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
      <Route path="/chat" element={<Chat />} />
      <Route path="/checkin/phq9" element={<CheckIn name="PHQ-9" next="/checkin/gad7" />} />
      <Route path="/checkin/gad7" element={<CheckIn name="GAD-7" next="/session" />} />
      <Route path="/discomfort" element={<Discomfort />} />
      <Route path="/group" element={<Group />} />
      <Route path="/group/join" element={<JoinGroup />} />
    </Routes>
  );
}
