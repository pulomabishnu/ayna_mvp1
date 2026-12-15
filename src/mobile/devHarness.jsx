import React from 'react';
import PostSignupSteps from './components/PostSignupSteps.jsx';
import JoinHandoff from '../components/JoinHandoff.jsx';
import HealthConnectionsScreen from './screens/profile/HealthConnectionsScreenCore.jsx';
import DevCommunity from './devCommunity.jsx';
import './app-polish-dec14.css';

/* Dev-only screenshot harness (main.jsx, ?harness=...). Wraps a screen in the same app shell styles. */
export default function DevHarness({ name }) {
  const shell = { minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#3e2723', color: '#FFEDAC', paddingTop: 'max(20px, env(safe-area-inset-top))', paddingLeft: 24, paddingRight: 24, paddingBottom: 34, boxSizing: 'border-box' };
  if (name === 'community') return <DevCommunity />;
  if (name === 'join') return <JoinHandoff code="abc123def0" ua="iPhone" />;
  if (name === 'health') return <div className="ayna-mobile" style={{ minHeight: '100dvh', background: '#ffedac', padding: 'calc(env(safe-area-inset-top, 0px) + 12px) 20px 40px', boxSizing: 'border-box' }}><HealthConnectionsScreen authUser={{ id: '0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0' }} onBack={() => {}} onSelect={() => {}} onOpenInsights={() => {}} /></div>;
  const step = new URLSearchParams(window.location.search).get('step');
  return (
    <div className="ayna-mobile" style={{ minHeight: '100dvh' }}>
      <div style={shell}>
        <PostSignupSteps key={step} userId="0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0" startAt={step || undefined} preview onDone={() => { document.body.dataset.done = '1'; }} />
      </div>
    </div>
  );
}
