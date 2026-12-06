/* Ask ayna: a chat about the brand's own dashboard, plus "Analyze" on every
   panel and page. Answers come from ayna's AI on the server (POST
   /api/partner-studio), which sees only the aggregate numbers on the page. When
   the AI isn't switched on for a deploy, a built-in answer from the same
   numbers is shown instead, and the panel says so. */
import React, { useEffect, useRef, useState } from 'react';
import { useAnalyze, suggestionsFor, textOf } from './askContext.js';
import { accessTokenFromBrowser } from './auth.js';
import { track } from './analytics.js';
import { QUESTIONS, answer, matchQuestion } from './assistant.js';
import { quickAnswer } from './engine/quickAnswers.js';
import { getAppSessionId } from '../utils/conversationId.js';

/** Bold (**x**) and bullet (- x) lines into React elements. Never injects HTML. */
function Rich({ text }) {
  const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean);
  const inline = (s) => s.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') && part.endsWith('**') ? <b key={i}>{part.slice(2, -2)}</b> : <React.Fragment key={i}>{part}</React.Fragment>));
  const out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(<ul key={`u${out.length}`}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>); list = []; } };
  for (const l of lines) {
    if (/^[-*•]\s+/.test(l)) list.push(l.replace(/^[-*•]\s+/, ''));
    else { flush(); out.push(<p key={`p${out.length}`} className={/^do next:/i.test(l) ? 'ps-ai-next' : undefined}>{inline(l)}</p>); }
  }
  flush();
  return <div className="ps-ai-rich">{out}</div>;
}

async function askServer({ fetcher, brand, asBrand, mode, question, context, history }) {
  const token = accessTokenFromBrowser();
  const res = await fetcher('/api/partner-studio', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    // conversationId: one id per browser tab, so one visit is one PRISM session (CLAUDE.md).
    body: JSON.stringify({ brand, as: asBrand ? 'brand' : undefined, mode, question, context, history, conversationId: getAppSessionId() }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(j.error || 'failed'); e.status = res.status; e.code = j.error; e.limit = j.limit; throw e; }
  return j.answer;
}

/** Built-in answer from dashboard numbers, used only when the AI can't answer and the question clearly matches one it knows. */
function builtIn(question, data, b) {
  const q = QUESTIONS.find((x) => x.q === question) || matchQuestion(question);
  if (!q || !(b.categories || []).length) return null;
  const strong = QUESTIONS.some((x) => x.q === question) || q.keys.filter((k) => String(question).toLowerCase().includes(k)).length >= 2;
  if (!strong) return null;
  const r = answer(q.id, data, b);
  return `**${r.title}**\n${r.lines.map((l) => `- ${l}`).join('\n')}`;
}

export function AskAyna({ open, onClose, data, b, view, pageTitle, filtersText, fetcher = fetch, asBrand, request, onRequestDone }) {
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const name = b.displayName || b.name;

  const send = async ({ mode = 'ask', question = '', context = null, label }) => {
    const shown = label || question;
    const history = msgs.filter((m) => !m.note).map((m) => ({ role: m.role, content: m.text }));
    setMsgs((m) => [...m, { role: 'user', text: shown }]);
    setBusy(true);
    track('partner_studio_question_asked', { kind: mode, module: view });
    try {
      const a = await askServer({ fetcher, brand: b.name, asBrand, mode, question, context: context || { page: pageTitle, filters: filtersText }, history });
      setMsgs((m) => [...m, { role: 'assistant', text: a }]);
    } catch (e) {
      const offline = e.status === 503 || e.status === 404 || e.status === 405;
      const fallback = mode === 'ask' ? (quickAnswer(question, data, b) || builtIn(question, data, b)) : null;
      setMsgs((m) => [...m, {
        role: 'assistant',
        note: e.status === 429 || !fallback,
        text: e.code === 'monthly_limit' ? `Your brand has used its ${e.limit || 50} Ask ayna questions for this month. They reset on the 1st. Every page still has its answers and sources.`
          : e.status === 429 ? 'You’ve asked a lot this hour. Try again in a little while.'
          : fallback ? fallback
            : offline ? 'AI isn’t on for this preview yet. Pick a suggested question, or ask the ayna team to add the AI key.' : 'ayna AI couldn’t answer just now. Try again in a moment.',
      }]);
    }
    setBusy(false);
  };

  // Analyze requests arrive from panels and the page header.
  useEffect(() => {
    if (!open || !request) return;
    if (request.question) send({ mode: 'ask', question: request.question });
    else send({ mode: 'analyze', label: `Explain: ${request.title}`, context: { page: pageTitle, title: request.title, filters: filtersText, text: request.text } });
    onRequestDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, request]);

  useEffect(() => { endRef.current?.scrollIntoView?.({ block: 'end' }); }, [msgs, busy]);
  // Focus moves into the panel on open and back to the button that opened it on close.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    setTimeout(() => inputRef.current?.focus(), 50);
    return () => { prev?.focus?.(); };
  }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const submit = (e) => { e.preventDefault(); const q = text.trim(); if (!q || busy) return; setText(''); send({ question: q }); };
  const suggestions = suggestionsFor(view);
  return (
    <>
      <div className="ps-scrim" onClick={onClose} aria-hidden="true" />
      <aside className="ps-ai" role="dialog" aria-modal="true" aria-label="Ask ayna">
        <header className="ps-ai-head">
          <div><h2>Ask ayna</h2><p>About {name}’s numbers{filtersText ? ` · ${filtersText}` : ''}</p></div>
          <div className="ps-ai-head-actions">
            {msgs.length ? <button type="button" className="ps-ai-ghost" onClick={() => setMsgs([])}>New chat</button> : null}
            <button type="button" className="ps-ai-ghost" onClick={onClose} aria-label="Close Ask ayna">Close</button>
          </div>
        </header>
        <div className="ps-ai-body" aria-live="polite">
          {!msgs.length ? (
            <div className="ps-ai-empty">
              <p className="ps-ai-hello">Ask anything about your products, competitors or recommendations. ayna answers from the numbers on this dashboard and says what to do next. Your plan includes 50 questions a month, shared by your team.</p>
              <span className="ps-ai-label">Try asking</span>
              <div className="ps-ai-chips">
                {suggestions.map((q) => <button key={q} type="button" className="ps-ai-chip" onClick={() => send({ question: q })}>{q}</button>)}
              </div>
              <span className="ps-ai-label">Or explain</span>
              <div className="ps-ai-chips">
                <button type="button" className="ps-ai-chip is-analyze" onClick={() => send({ mode: 'analyze', label: `Explain: ${pageTitle}`, context: { page: pageTitle, title: pageTitle, filters: filtersText, text: textOf(document.getElementById('main')) } })}>Explain this page</button>
              </div>
            </div>
          ) : msgs.map((m, i) => (
            <div key={i} className={`ps-ai-msg is-${m.role}${m.note ? ' is-note' : ''}`}>
              {m.role === 'assistant' ? <Rich text={m.text} /> : <p>{m.text}</p>}
            </div>
          ))}
          {busy ? <div className="ps-ai-msg is-assistant is-typing" aria-label="ayna is thinking"><span /><span /><span /></div> : null}
          {msgs.length && !busy ? (
            <div className="ps-ai-chips ps-ai-follow">
              {suggestions.filter((q) => !msgs.some((m) => m.text === q)).slice(0, 3).map((q) => <button key={q} type="button" className="ps-ai-chip" onClick={() => send({ question: q })}>{q}</button>)}
            </div>
          ) : null}
          <div ref={endRef} />
        </div>
        <form className="ps-ai-form" onSubmit={submit}>
          <textarea ref={inputRef} rows={2} value={text} placeholder="Ask about your products, competitors or recommendations" aria-label="Your question" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) submit(e); }} maxLength={600} />
          <button type="submit" className="ps-btn ps-btn--ink" disabled={busy || !text.trim()}>Ask</button>
        </form>
        <p className="ps-ai-hint">Enter to ask, Shift+Enter for a new line{text.length > 480 ? ` · ${600 - text.length} characters left` : ''}</p>
        <p className="ps-ai-foot">ayna reads only the totals on this dashboard, never individual shoppers. Double-check important numbers on the page.</p>
      </aside>
    </>
  );
}

/** Small "Analyze" button for a panel header. */
export function AnalyzeButton({ title, targetRef }) {
  const analyze = useAnalyze();
  if (!analyze) return null;
  return <button type="button" className="ps-analyze" onClick={() => analyze({ title, text: textOf(targetRef?.current) })} aria-label={`Explain ${title} with ayna`}>Explain this</button>;
}
