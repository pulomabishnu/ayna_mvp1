import React from 'react';
import PostSignupSteps, { OnboardSteps } from './components/PostSignupSteps.jsx';
import ProfileSetupStep from '../components/ProfileSetupStep.jsx';
import './auth.css';
import InviteSheet from './components/InviteSheet.jsx';
import ApplePaywallSheet from '../components/pro/ApplePaywallSheet.jsx';
import '../styles/pro-v4.css';
import JoinHandoff from '../components/JoinHandoff.jsx';
import HealthConnectionsScreen from './screens/profile/HealthConnectionsScreenCore.jsx';
import DevCommunity from './devCommunity.jsx';
import './app-polish-dec14.css';

/* Dev-only screenshot harness (main.jsx, ?harness=...). Wraps a screen in the same app shell styles. */
export default function DevHarness({ name }) {
  const shell = { minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#3e2723', color: '#FFEDAC', paddingTop: 'max(20px, env(safe-area-inset-top))', paddingLeft: 24, paddingRight: 24, paddingBottom: 34, boxSizing: 'border-box' };
  if (name === 'community') return <DevCommunity />;
  if (name === 'invite') return <div className="ayna-mobile" style={{ minHeight: '100dvh', background: '#ffedac' }}><InviteSheet url="https://www.aynahealth.co/join?ref=0b1c2d3e4f" welcome onClose={() => {}} /></div>;
  if (name === 'paywall') return <div className="ayna-mobile" style={{ minHeight: '100dvh' }}><div className="pro-sheet is-app"><section className="pro-sheet__panel" role="dialog" aria-modal="true" aria-labelledby="pw-h"><ApplePaywallSheet titleId="pw-h" unlocking="your health dashboard" onClose={() => {}} /></section></div></div>;
  if (name === 'join') return <JoinHandoff code="abc123def0" ua="iPhone" />;
  if (name === 'health') return <div className="ayna-mobile" style={{ minHeight: '100dvh', background: '#ffedac', padding: 'calc(env(safe-area-inset-top, 0px) + 12px) 20px 40px', boxSizing: 'border-box' }}><HealthConnectionsScreen authUser={{ id: '0b1c2d3e-4f50-6172-8394-a5b6c7d8e9f0' }} onBack={() => {}} onSelect={() => {}} onOpenInsights={() => {}} /></div>;
  const step = new URLSearchParams(window.location.search).get('step');
  return (
    <div className="ayna-mobile" style={{ minHeight: '100dvh' }}>
      <div className="ay-auth" style={shell}>
        {step === 'profile' ? <><OnboardSteps step={3} /><div className="ay-psetup-card"><ProfileSetupStep supabase={null} user={{ id: 'u1', email: 'maya@x.co' }} firstName="Maya" kicker="Step 3 of 4" onDone={() => {}} /></div></> : <PostSignupSteps key={step} startAt="pro" onDone={() => { document.body.dataset.done = '1'; }} />}
      </div>
    </div>
  );
}
