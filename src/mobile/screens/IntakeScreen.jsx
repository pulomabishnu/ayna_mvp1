import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { defineOption } from '../data/glossary.js';
import { mapIntakeToLegacyQuizProfile } from '../../utils/healthIntake.js';
import { ChipList, SearchField, AgeDial, TrustPodium, StickyNote, TopicPicker } from '../components/intake/IntakeControls.jsx';
import { QuizFrame, QuizBlock, Chips, Rows, SubQuestion, GlossaryCard, GlossaryList } from '../../components/quiz/QuizKit.jsx';
import { isShortHelper } from '../../components/quiz/quizText.js';
import { conditionDisplayName } from '../../utils/conditionRename.js';
import MedicalNote, { MEDICAL_TERMS_URL } from '../../components/MedicalNote.jsx';
import { haptic } from '../../utils/haptics.js';
import '../intake-play.css';
import '../../styles/onboarding.css';
import RecommendationCountPicker from '../components/RecommendationCountPicker.jsx';
import QuizWelcome from './intake/QuizWelcome.jsx';
import SmartSearchInput from '../../components/search/SmartSearchInput.jsx';
import { rankSearchOptions as rankedSuggestions, matchesSearchOption } from '../../utils/search/index.js';
import {
  ALLERGIES,
  ALLERGY_STATUS,
  AVOID_GROUPS,
  AVOID_LABELS,
  AVOID_VALUE_BY_LABEL,
  CHECKPOINT_STEP,
  LIFE_STAGE_EXCLUSIVE,
  MEDICATION_STATUS,
  SAFETY_ANSWER_LABELS,
  CONDITION_EXCLUSIVE,
  URGENT_STATUS,
  firstUnansweredStepId,
  firstOptionalResumeStepId,
  setPerimenopausePeriods,
  syncPerimenopausePeriods,
  isStepAnswered,
  markSkipped,
  splitIntakeSteps,
  toggleLifeStageSelection,
  AVOID_INGREDIENTS,
  AVOID_PAIRS,
  BRAND_OPENNESS,
  BREASTFEEDING_STATUS,
  CONDITIONS,
  EMPTY,
  FOLLOWUP_QUESTIONS,
  FREE_TEXT_PROMPTS,
  FSA_HSA,
  INTAKE_DRAFT_KEY,
  isValidUsZip,
  LARGE_PURCHASE_FREQUENCY,
  LIFE_STAGES,
  LIFE_STAGE_LABELS,
  LIFE_STAGE_VALUE_BY_LABEL,
  MEDICATION_SUGGESTIONS,
  medicationKind,
  MEDICATION_QUICK_PICKS,
  MIDLIFE_LIFE_STAGES,
  PERIMENOPAUSE_LAST_PERIOD,
  PERIOD_FLOW,
  PERIOD_PAIN,
  PERIOD_PAIN_LABELS,
  POSTPARTUM_TIMING,
  PREGNANCY_TRIMESTER,
  PRICE_RANGES,
  PRODUCT_FORMATS,
  PRODUCT_FORMAT_LABELS,
  STOP_REASONS,
  SUPPORT_GROUPS,
  VASOMOTOR_TIMING_OPTIONS,
  needsVasomotorTiming,
  toggleVasomotorTiming,
  UTI_FREQUENCY,
  utiOptions,
  WARNING_BG,
  WARNING_BORDER,
  WARNING_BORDER_SOFT,
  asksBreastfeedingOnTiming,
  buildSnapshot,
  getLifeStages,
  isMinorAge,
  normalizeSuggestion,
  readIntakeDraft,
  reconstructIntakeFromSnapshot,
  requiredReady,
  missingAnswerHint,
  resumeStepId,
  ttcDurationOptions,
  withSavedOption,
  FIRST_NAME_MAX,
  isMultiSelectStep,
  LEARN_INTERESTS,
} from '../data/intakeModel.js';
import { BRAND_SUGGESTIONS, CATALOG_PRODUCT_NAMES, PRODUCT_OR_BRAND_SUGGESTIONS } from '../data/intakeCatalog.js';
import { trackQuizStep, trackQuizAction } from '../../utils/funnelEvents.js';
import { GOALS, HELP_TOPICS, NOTHING_SPECIFIC, ONBOARDING_SCREENS, SOMETHING_ELSE, getOnboardingSteps, onboardingProgress, supportGroupsForTopics, pruneForTopics, pruneVasomotor } from '../data/onboardingFlow.js';
// Questions whose options have a plain meaning on press-and-hold (glossary.js): the answers get data-tour="quiz-hold" and the quiz tip points there.
const HOLD_TIP_TYPES = new Set(['aboutYou', 'lifeStage', 'support', 'topics', 'conditions', 'allergies', 'formats', 'price', 'avoidOnly', 'wantOnly', 'fsaHsa']);

// The app's quiz. Questions, order, required/optional rules, branching and
// saved answers all live in mobile/data/intakeModel.js (shared with the
// website's WebIntake.jsx). Two parts: the required minimum, a checkpoint
// (see results, or "Make my matches more personal"), then optional steps.
//
// MobileApp owns account persistence when onComplete receives this snapshot.
// The wizard itself keeps draft edits separate until completion.

// One real icon per product format, keyed to the exact option strings above
// (design pattern B1/E1 tiles), line-art only, drawn with `currentColor` so
// each tile's badge can recolor with the tile's own selected/unselected ink.
const FORMAT_ICONS = {
  'Pills or capsules': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="10.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 14)" stroke="currentColor" strokeWidth="1.75" /><path d="M9.5 8.2l5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
  ),
  Gummies: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 4c3 0 5 2.2 5 5 0 1-.3 1.7-.8 2.4.9.5 1.6 1.5 1.6 3 0 2.5-2.1 4.6-4.7 4.6-1 0-1.9-.3-2.6-.8-.7.5-1.6.8-2.6.8-2.6 0-4.7-2-4.7-4.6 0-1.5.7-2.5 1.6-3-.5-.7-.8-1.4-.8-2.4 0-2.8 2-5 5-5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></svg>
  ),
  Powders: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M8 3h8l1 4H7l1-4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /><path d="M6 8h12l1.2 10.4a2 2 0 0 1-2 2.6H6.8a2 2 0 0 1-2-2.6L6 8Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /><path d="M9 12h6M8.5 15.5h7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
  ),
  'Drinks or teas': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 8h11l-1 9.5A2 2 0 0 1 13 19.3H8a2 2 0 0 1-2-1.8L5 8Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /><path d="M16 9.5h1.5a2.5 2.5 0 0 1 0 5H16" stroke="currentColor" strokeWidth="1.75" /><path d="M8 5.2c.4-.7 0-1-.3-1.5M12 5.2c.4-.7 0-1-.3-1.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
  ),
  'Creams, lotions, or gels': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M8 10c0-3 1.8-6 4-6.8C14.2 4 16 7 16 10v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /><path d="M8 10h8" stroke="currentColor" strokeWidth="1.75" /></svg>
  ),
  Patches: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.75" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" /><path d="M7 7l1.6 1.6M17 7l-1.6 1.6M7 17l1.6-1.6M17 17l-1.6-1.6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
  ),
  Suppositories: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3c2 2 3 5 3 8.5 0 4-1.3 7-3 9.5-1.7-2.5-3-5.5-3-9.5C9 8 10 5 12 3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></svg>
  ),
  'Devices or wearables': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.75" /><path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
  ),
  'Period-care products': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3.5c3 4 6 8 6 11.5a6 6 0 1 1-12 0c0-3.5 3-7.5 6-11.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></svg>
  ),
  'No preference': (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" /><path d="M6.5 17.5l11-11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
  ),
};
/** Small "type your own" field: shows as a + chip, opens to an input. */
// Avoid or must-have: one list at a time (Leave out / Should be) so the
// screen isn't a wall of chips. Same values and toggle logic as before.
function AvoidMustHave({ avoidItems, avoidSelected, wantItems, wantSelected, onToggle, onAddAvoid, onAddWant, noPref, onNoPref }) {
  const [tab, setTab] = useState('avoid');
  const isAvoid = tab === 'avoid';
  const label = (value) => AVOID_LABELS[value] || value;
  return (
    <div className="ip-avoid">
      <div className="ip-avoid-tabs" role="tablist" aria-label="Leave out or should be">
        <button type="button" role="tab" aria-selected={isAvoid} className={`is-avoid${isAvoid ? ' is-on' : ''}`} onClick={() => setTab('avoid')}>Leave out{avoidSelected.length > 0 && <span>{avoidSelected.length}</span>}</button>
        <button type="button" role="tab" aria-selected={!isAvoid} className={`is-want${!isAvoid ? ' is-on' : ''}`} onClick={() => setTab('want')}>Should be{wantSelected.length > 0 && <span>{wantSelected.length}</span>}</button>
      </div>
      <div className={`ip-avoid-panel${isAvoid ? ' is-avoid' : ''}`} role="tabpanel" key={tab}>
        <ChipList items={(isAvoid ? avoidItems : wantItems).map(label)} selected={(isAvoid ? avoidSelected : wantSelected).map(label)} onToggle={(text) => onToggle(AVOID_VALUE_BY_LABEL[text] || text)} />
      </div>
      <div className="ip-avoid-foot">
        <AddOwn key={tab} placeholder={isAvoid ? 'Add something to leave out' : 'Add a must-have'} onAdd={isAvoid ? onAddAvoid : onAddWant} />
        <ChipList items={['No preference']} selected={noPref ? ['No preference'] : []} onToggle={onNoPref} muted={['No preference']} />
      </div>
    </div>
  );
}

function AddOwn({ placeholder, onAdd }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const submit = () => { if (text.trim().length >= 2) onAdd(text.trim()); setText(''); setOpen(false); };
  if (!open) return <button type="button" className="ip-addown" onClick={() => setOpen(true)}>+ Add your own</button>;
  return <form className="ip-addown-form" onSubmit={(e) => { e.preventDefault(); submit(); }}>
    <input autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} maxLength={60} onBlur={() => { if (!text.trim()) setOpen(false); }} />
    <button type="submit" disabled={text.trim().length < 2}>Add</button>
  </form>;
}



/* ---------------------------- Shared style tokens ---------------------------- */
// Values from the intake design reference (Ayna_Intake_Flow.html), which
// turned out to already be the app's own --ayna-* palette (surface, border,
// accent-dark, peach, chip-bg, brown, navy, text-faint), reused as CSS vars
// here rather than re-hardcoded, so this screen gets the app's real dark
// mode for free instead of staying permanently light like the mockup frame.
// Choice colors use the app tokens so selection remains legible in both themes.
const NAVY = 'var(--ayna-heading)';
const CARD_BG = 'var(--ayna-surface)';
const ROW_BORDER = 'var(--ayna-border)';
const PANEL_BG = 'var(--ayna-chip-bg)';
const MUTED = 'var(--ayna-text-faint)';
const LABEL_GOLD = 'var(--ayna-brown)';
const SELECTED_TEXT = 'var(--ayna-color-ink)';
const INK = 'var(--ayna-text)';
const BODY_TEXT = 'var(--ayna-text-muted)';


/* ------------------------------ Shared widgets ------------------------------ */

// 2-column tile grid (design pattern B1/E1). Callers with real per-option
// icon art (currently just product formats, see FORMAT_ICONS above) pass an
// `icons` map to render a small rounded-square badge above the label;
// callers without one (life stages, which have no matching icon set) get the
// plain label-only tile exactly as before.
function ChoiceGrid({ items, selected = [], onToggle, icons, labels }) {
  return <Chips items={items} selected={selected} onToggle={onToggle} icons={icons} labels={labels} display={conditionDisplayName} />;
}

// Chip spec (design pattern C1/G1), flex-wrapped pills, not vertical rows.
// Used both flat (conditions) and grouped under a label (SearchableGroups).
function RowChoiceList({ items, selected = [], onToggle, labels }) {
  return <Chips items={items} selected={selected} onToggle={onToggle} labels={labels} display={conditionDisplayName} />;
}

// Shared search-bar chrome (design rule: "search on every list over ~12
// options"), same pill-shaped input used by SearchableGroups, TokenInput
// and ProductHistoryBuilder, factored out so conditions/avoidIngredients
// (previously ungrouped flat lists with no filtering at all) can use it too.
function SearchBar({ value, onChange, placeholder }) {
  return <SearchField value={value} onChange={onChange} placeholder={placeholder} />;
}

function AddCustomChoice({ query, options, onAdd }) {
  const value = query.trim().replace(/\s+/g, ' ');
  if (value.length < 2 || options.some((item) => item.toLowerCase() === value.toLowerCase())) return null;
  return <button type="button" className="ip-chip is-dashed ip-add" onClick={() => onAdd(value)}>+ Add “{value}”</button>;
}

function SearchableChoices({ items, selected, onToggle, search, onSearch, onAdd, placeholder, layout = 'chips', icons, labels, searchable = true }) {
  const query = search.trim().toLowerCase();
  const filtered = query ? items.filter((item) => matchesSearchOption(query, item) || matchesSearchOption(query, labels?.[item])) : items;
  const custom = selected.filter((item) => !items.includes(item));
  return <div className="ip-picker">
    {searchable && <SearchBar value={search} onChange={onSearch} placeholder={placeholder} />}
    <AddCustomChoice query={search} options={[...items, ...selected]} onAdd={onAdd} />
    {filtered.length > 0 ? layout === 'grid' ? <ChoiceGrid items={filtered} selected={selected} onToggle={onToggle} icons={icons} labels={labels} /> : <RowChoiceList items={filtered} selected={selected} onToggle={onToggle} labels={labels} /> : <p className="ip-empty">No matches</p>}
    {custom.length > 0 && <div className="ip-custom"><small>Added by you</small><RowChoiceList items={custom} selected={selected} onToggle={onToggle} /></div>}
  </div>;
}

// Same chip spec as RowChoiceList, kept as a separate component since
// callers pass a single non-array `selected` list built differently (some
// single-select via toggleExclusive, some genuinely multi), and the
// `compact`/`left` nested-context variants (inside ProductHistoryBuilder)
// need a smaller size without becoming a third visual language.

// Vertical single-select radio list (design pattern F1), the workhorse
// pattern for every Yes/No/Not-sure-style question, replacing the old
// horizontal segmented-button bar.
function Segmented({ options, value, onChange, labels }) {
  return <Rows options={options} value={value} onChange={onChange} labels={labels} />;
}

// Pattern K1: price bands as a vertical row list rather than chips, a
// Playfair price label on the left, a descriptive subtitle right-aligned,
// and a trailing checkmark instead of a leading radio circle.


// Under-18 gate (Ayna_Minor_Gate.html design reference), a fixed warm
// warning tone rather than a --ayna-* var, same reasoning as SELECTED_TEXT
// above: the reference keeps this specific color regardless of theme, and
// there's no existing token for it.

// A native age picker keeps the first intake step easy to complete without
// opening the keyboard. Age is optional, but under-18 selections remain gated.

// Five real per-digit inputs (the standard OTP-input pattern), not one
// invisible input overlaid on decorative boxes, that overlay trick proved
// unreliable for actually opening the keyboard/accepting taps on real
// mobile browsers, where each digit box here is itself a genuine,
// correctly-sized, tappable, typeable <input>.


// Pattern D2: rising bars for the first up-to-5 ordered levels; any
// trailing non-ordinal options (e.g. "It varies", "Not sure") render as
// plain chips below instead of getting an arbitrary bar height, same
// options, just not force-fit onto a severity scale they don't belong on.

// Timeline questions (UTI recurrence, postpartum timing, trimester, large-
// purchase frequency) are single-select among ordered options, pattern F1
// (the same vertical radio list as Yes/No questions), not a distinct
// visual language of their own.

// Brand openness is a single-select among ordered options too, F1 again,
// swapping in only the option order it already had.

// Pattern H1: search-styled input, added items as swatch+title cards (not
// small chips), a dashed "Add" affordance implicit in the search bar
// itself, and an × to remove, same values/suggestions/onChange contract.
const keepFocus = (e) => e.preventDefault();

// Dec 10 (iOS Update #1, Baymard autocomplete): the part she hasn't typed is bold, so the suggestion reads at a glance.
function Completion({ option, draft }) {
  const q = draft.trim();
  const at = q ? option.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <b>{option}</b>;
  return <>{option.slice(0, at) && <b>{option.slice(0, at)}</b>}<span>{option.slice(at, at + q.length)}</span>{option.slice(at + q.length) && <b>{option.slice(at + q.length)}</b>}</>;
}
// Dec 10: a tap adds the suggestion the moment the finger lifts (pointerup), before the iPhone keyboard closes and
// moves the list; scrolling the list cancels the pointer, so a scroll never picks. Keyboard Enter still uses click.
const pickHandlers = (value, onPick) => ({
  onPointerDown: keepFocus,
  onMouseDown: keepFocus,
  onPointerUp: (e) => { if (e.button === 0 || e.pointerType !== 'mouse') { e.preventDefault(); onPick(value); } },
  onClick: (e) => { if (e.detail === 0) onPick(value); },
});

function SuggestList({ draft, matches, onPick, kindOf = null }) {
  if (!draft.trim()) return null;
  return (
    <div className="ip-suggest" role="listbox">
      {/* Focus group, Nov 16 (Alyssa typed "Olly gummies" and thought it wasn't allowed): add-your-own is always shown.
          Dec 10 (iOS Update #1, approved design D): real matches first, then "Add as typed" last. OLLY and other
          gummies are now in the list. */}
      {/* Focus group, Nov 17 + 23 (Elizabeth, Ruth): on iPhone the field lost focus first and saved the half-typed
          letters, so the suggestion she tapped never landed. Pressing a suggestion now keeps focus in the field. */}
      {matches.map((option) => <button type="button" key={option} className="ip-suggest__opt" {...pickHandlers(option, onPick)}><span className="ip-suggest__name"><Completion option={option} draft={draft} /></span>{kindOf?.(option) && <small className="ip-suggest__kind">{kindOf(option)}</small>}</button>)}
      {/* Her own words stay one tap away, last, so a near match above is the easy pick. */}
      {!matches.some((m) => m.toLowerCase() === draft.trim().toLowerCase()) && <button type="button" className="is-add" {...pickHandlers(draft, onPick)}>+ Add “{draft.trim()}” as typed</button>}
    </div>
  );
}

function TokenList({ values, onRemove }) {
  if (!values.length) return null;
  return (
    <div className="ip-tokens">
      {values.map((value, i) => (
        <span key={`${value}-${i}`} className="ip-token">
          <span>{value}</span>
          <button type="button" aria-label={`Remove ${value}`} onClick={() => onRemove(i)}>×</button>
        </span>
      ))}
    </div>
  );
}

function TokenInput({ values, onChange, placeholder, suggestions = [], suggestionLimit = 6, quick = [], kindOf = null }) {
  const [draft, setDraft] = useState('');
  const matches = useMemo(
    () => rankedSuggestions(draft, suggestions.filter((option) => !values.some((v) => normalizeSuggestion(v) === normalizeSuggestion(option))), suggestionLimit),
    [draft, suggestions, values, suggestionLimit]
  );
  const blurTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(blurTimer.current), []);
  const addValue = (raw) => {
    window.clearTimeout(blurTimer.current);
    const next = String(raw || '').trim();
    if (!next || values.some((v) => normalizeSuggestion(v) === normalizeSuggestion(next))) return;
    onChange([...values, next]);
    setDraft('');
  };
  // Typed text is kept when she leaves the field without tapping Add (backlog Nov 14, Alyson/Ivy).
  // Saved a moment later, so a tap on a suggestion (which wins) isn't beaten by the blur.
  const wrapRef = useRef(null);
  const draftRef = useRef('');
  draftRef.current = draft;
  return (
    <div className="ip-token-input" ref={wrapRef}>
      <label className="ip-search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
        <SmartSearchInput vocabulary={suggestions} value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={(e) => { if (draft.trim() && !(e.relatedTarget && wrapRef.current?.contains(e.relatedTarget))) { window.clearTimeout(blurTimer.current); blurTimer.current = window.setTimeout(() => { if (draftRef.current.trim()) addValue(draftRef.current); }, 250); } }} onKeyDown={(e) => { if (e.key === 'Enter' && draft.trim()) addValue(matches[0] || draft); }} placeholder={placeholder} aria-label={placeholder} />
        {draft && <button type="button" aria-label="Clear" onClick={() => setDraft('')}>×</button>}
      </label>
      <SuggestList draft={draft} matches={matches} onPick={addValue} kindOf={kindOf} />
      {!draft && quick.some((q) => !values.includes(q)) && <div className="ip-quick" aria-label="Common picks">{quick.filter((q) => !values.includes(q)).map((q) => <button type="button" key={q} className="ip-quick__chip" onClick={() => addValue(q)}>+ {q}</button>)}</div>}
      <TokenList values={values} onRemove={(index) => onChange(values.filter((_, idx) => idx !== index))} />
    </div>
  );
}

// The "never recommend again" step gets its own H1 variant: a dashed
// "+ Add a product or brand" affordance (rather than an always-open search
// bar) plus a "FROM YOUR HISTORY" quick-add row sourced from the real
// products the person entered earlier in this same form (productHistory),
// not invented data.
function AddProductBuilder({ values, onChange, suggestions, historyNames, footerText }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');
  const matches = useMemo(
    () => rankedSuggestions(draft, suggestions.filter((option) => !values.some((v) => normalizeSuggestion(v) === normalizeSuggestion(option))), 6),
    [draft, suggestions, values]
  );
  const quickAdd = historyNames.filter((name) => !values.some((v) => normalizeSuggestion(v) === normalizeSuggestion(name)));
  const addValue = (raw) => {
    const next = String(raw || '').trim();
    if (!next || values.some((v) => normalizeSuggestion(v) === normalizeSuggestion(next))) return;
    onChange([...values, next]);
    setDraft('');
    setAdding(false);
  };
  return (
    <div className="ip-builder">
      <TokenList values={values} onRemove={(index) => onChange(values.filter((_, idx) => idx !== index))} />
      {!adding ? (
        <button type="button" className="ip-add-row" onClick={() => setAdding(true)}><span aria-hidden="true">+</span>Add a product or brand</button>
      ) : (
        <div>
          <label className="ip-search is-active">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && draft.trim()) addValue(draft); }} placeholder="Product or brand" aria-label="Product or brand" />
            <button type="button" aria-label="Close search" onClick={() => { setAdding(false); setDraft(''); }}>×</button>
          </label>
          <SuggestList draft={draft} matches={matches} onPick={addValue} />
        </div>
      )}
      {quickAdd.length > 0 && (
        <div className="ip-custom">
          <small>From what you tried</small>
          <div className="ip-chips is-compact">{quickAdd.map((name) => <button type="button" key={name} className="ip-chip is-dashed" onClick={() => addValue(name)}>+ {name}</button>)}</div>
        </div>
      )}
      {footerText && <p className="ip-hint ip-hint--foot">{footerText}</p>}
    </div>
  );
}

// Pattern C1: search bar + grouped chips, each group header showing a live
// "n/m" selected count.

function ProductHistoryBuilder({ products, onChange }) {
  const [adding, setAdding] = useState(false);
  const [query, setQuery] = useState('');
  const [stopSearch, setStopSearch] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(null);
  const suggestions = useMemo(() => {
    const added = new Set(products.map((p) => normalizeSuggestion(p.name)));
    return rankedSuggestions(query, CATALOG_PRODUCT_NAMES.filter((name) => !added.has(normalizeSuggestion(name))), 6);
  }, [query, products]);

  const addProduct = (name) => {
    const trimmed = String(name || '').trim();
    if (!trimmed || products.some((p) => normalizeSuggestion(p.name) === normalizeSuggestion(trimmed))) return;
    onChange([...products, { name: trimmed, current: '', worked: '', reaction: '', reactionText: '', stopReasons: [], stopOther: '' }]);
    setQuery('');
    setAdding(false);
    setExpandedIndex(products.length);
  };
  const updateProduct = (index, patch) => onChange(products.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  const removeProduct = (index) => {
    onChange(products.filter((_, i) => i !== index));
    setExpandedIndex((cur) => (cur === index ? null : cur > index ? cur - 1 : cur));
  };
  const one = (value) => (value ? [value] : []);

  return (
    <div className="ip-builder">
      {products.length > 0 && (
        <div className="ip-history">
          {products.map((product, index) => {
            const expanded = expandedIndex === index;
            const summary = [product.current && (product.current === 'Yes' ? 'Using now' : 'Stopped'), product.worked, product.reaction && product.reaction !== 'No' ? `${product.reaction} reaction` : ''].filter(Boolean);
            return (
              <div key={`${product.name}-${index}`} className={`ip-history-card${expanded ? ' is-open' : ''}`}>
                <button type="button" className="ip-history-head" aria-expanded={expanded} onClick={() => { setExpandedIndex(expanded ? null : index); setStopSearch(''); }}>
                  <span><strong>{product.name}</strong><small>{summary.length ? summary.join(' · ') : 'Tap to add details (optional)'}</small></span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                {expanded && (
                  <div className="ip-history-body">
                    <div className="ip-q"><strong>Using it now?</strong><ChipList compact items={['Yes', 'No']} selected={one(product.current)} onToggle={(v) => updateProduct(index, { current: v })} /></div>
                    <div className="ip-q"><strong>Did it help?</strong><ChipList compact items={['Helped a lot', 'Helped somewhat', 'No difference', 'Made it worse', 'Not sure']} selected={one(product.worked)} onToggle={(v) => updateProduct(index, { worked: v })} /></div>
                    <div className="ip-q"><strong>Any reaction?</strong><ChipList compact items={['No', 'Mild', 'Serious', 'Not sure']} selected={one(product.reaction)} onToggle={(v) => updateProduct(index, { reaction: v })} /></div>
                    {['Mild', 'Serious'].includes(product.reaction) && (
                      <input className="ip-input" value={product.reactionText} onChange={(e) => updateProduct(index, { reactionText: e.target.value })} placeholder="What happened? (optional)" aria-label="What happened" />
                    )}
                    {product.current === 'No' && (
                      <div className="ip-q"><strong>Why did you stop?</strong>
                        <SearchableChoices
                          items={STOP_REASONS}
                          selected={product.stopReasons || []}
                          onToggle={(reason) => updateProduct(index, {
                            stopReasons: (product.stopReasons || []).includes(reason) ? product.stopReasons.filter((x) => x !== reason) : [...(product.stopReasons || []), reason],
                          })}
                          search={stopSearch}
                          onSearch={setStopSearch}
                          onAdd={(value) => { updateProduct(index, { stopReasons: [...new Set([...(product.stopReasons || []), value])] }); setStopSearch(''); }}
                          placeholder="Search reasons"
                          searchable={false}
                        />
                      </div>
                    )}
                    <button type="button" className="ip-link-danger" onClick={() => removeProduct(index)}>Remove</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      {!adding ? (
        <button type="button" className="ip-add-row" onClick={() => setAdding(true)}><span aria-hidden="true">+</span>{products.length ? 'Add another' : 'Add a product or brand'}</button>
      ) : (
        <div>
          <label className="ip-search is-active">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && query.trim()) addProduct(query); }} placeholder="Search or type any product" aria-label="Search or type any product" />
            <button type="button" aria-label="Close search" onClick={() => { setAdding(false); setQuery(''); }}>×</button>
          </label>
          <SuggestList draft={query} matches={suggestions} onPick={addProduct} />
        </div>
      )}
    </div>
  );
}

// Pattern L1, real drag-to-reorder, built on Pointer Events rather than
// HTML5 native drag-and-drop (which doesn't fire reliably on touchscreens).
// The dragged row tracks the pointer via a CSS transform computed from a
// fixed rect snapshot taken at pointer-down, while the other rows' *live*
// positions (read fresh on every move) decide when to splice the array
// so the list itself reorders live as you drag, not just on release.

// Pattern M1, textarea plus dashed "inspiration only" prompt chips: tapping
// one appends its starter phrase rather than committing an answer, since
// unlike every selectable option elsewhere in this form, these never
// represent a stored choice.


// Under-18 gate, terminal screen (Ayna_Minor_Gate.html design reference).
// Deliberately not styled with the rest of the quiz's dark hero-gradient
// chrome, this is a policy/stop screen, not another question card, so it
// keeps its own light card look from the reference. No progress bar, no
// Skip, and nothing about the intake carries forward from here: leaving
// (Browse the reading library) unmounts this screen entirely the same as
// every other exit from this file, and Change my birthday just returns to
// the still-populated birthday question, nothing was ever cleared.
function MinorGateScreen({ onChangeAge, onBrowseLibrary }) {
  const whatYouCanDo = [
    ['01', 'Talk to someone who can help', 'A parent, guardian, school nurse or your own doctor can look at symptoms with your full history in front of them.'],
    ['02', 'Read, without a profile', 'Our explainers on cycles, sleep and nutrition stay open to everyone. Nothing personalized, nothing stored.'],
    ['03', 'Come back at 18', "We'll still be here, and the quiz only takes a few minutes."],
  ];
  return (
    <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', background: 'var(--ayna-bg)', color: INK, fontFamily: "var(--ayna-font-ui)" }}>
      <div style={{ flex: 'none', padding: 'max(16px, env(safe-area-inset-top)) 20px 12px', borderBottom: '1px solid ' + ROW_BORDER, background: CARD_BG }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button type="button" className="ayna-intake-control" aria-label="Change age" onClick={onChangeAge} style={{ width: 30, height: 30, borderRadius: 99, border: '1.5px solid ' + ROW_BORDER, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flex: 'none' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: LABEL_GOLD }}>About you</div>
            <div style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', letterSpacing: '.8px', color: MUTED, marginTop: 2 }}>Quiz paused</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0, minHeight: 0, overflowY: 'auto' }}>
        <div style={{ padding: '38px 24px 30px', background: WARNING_BG }}>
          <div style={{ width: 54, height: 54, borderRadius: 99, background: CARD_BG, border: '1.5px solid ' + WARNING_BORDER_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px -10px rgba(180,64,42,.3)' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={WARNING_BORDER} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 4v5c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V7l8-4z" /><path d="M12 10v3.5" /><path d="M12 16.5h.01" /></svg>
          </div>
          <div style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: LABEL_GOLD, marginTop: 20 }}>Age requirement</div>
          <div style={{ fontFamily: "var(--ayna-font-display)", fontWeight: 400, fontSize: 'calc(28px * var(--ayna-text-scale, 1))', lineHeight: 1.15, color: INK, marginTop: 9 }}>We can't take you through the quiz</div>
          <p style={{ fontFamily: 'var(--ayna-font-ui)', fontWeight: 400, fontSize: 'calc(15px * var(--ayna-text-scale, 1))', lineHeight: 1.45, color: BODY_TEXT, margin: '12px 0 0' }}>
            ayna is built for people 18 and over. Because the quiz leads to supplement and product guidance, we don't create profiles for minors. That's a conversation for a parent, guardian or clinician who knows your history.
          </p>
        </div>

        <div style={{ padding: '26px 24px 30px' }}>
          <div style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: INK }}>What you can do now</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 13 }}>
            {whatYouCanDo.map(([num, title, body]) => (
              <div key={num} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '15px 16px', borderRadius: 18, background: PANEL_BG, border: '1px solid ' + ROW_BORDER }}>
                <div aria-hidden="true" data-n={num} style={{ width: 8, height: 8, marginTop: 6, borderRadius: 99, background: LABEL_GOLD, flex: 'none' }} />
                <div>
                  <div style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: INK }}>{title}</div>
                  <div style={{ fontFamily: 'var(--ayna-font-ui)', fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', lineHeight: 1.5, color: BODY_TEXT, marginTop: 3 }}>{body}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 22, padding: '15px 16px', borderRadius: 18, background: CARD_BG, border: '1px solid ' + ROW_BORDER }}>
            <div style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', color: INK }}>Entered the wrong age?</div>
            <div style={{ fontFamily: 'var(--ayna-font-ui)', fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', lineHeight: 1.5, color: BODY_TEXT, marginTop: 4 }}>Go back one screen and change it. Nothing has been saved yet.</div>
          </div>

          <p style={{ fontFamily: 'var(--ayna-font-ui)', fontWeight: 500, fontSize: 'calc(13px * var(--ayna-text-scale, 1))', lineHeight: 1.55, color: MUTED, margin: '16px 0 0' }}>
            If you're in immediate distress, contact a local emergency service or a crisis line rather than waiting on an answer here.
          </p>
        </div>
      </div>

      <div style={{ flex: 'none', padding: '14px 20px max(20px, env(safe-area-inset-bottom))', borderTop: '1px solid ' + ROW_BORDER, background: CARD_BG }}>
        <button type="button" className="ayna-intake-control" onClick={onBrowseLibrary} style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 600, fontSize: 'calc(17px * var(--ayna-text-scale, 1))', textAlign: 'center', padding: 15, borderRadius: 99, cursor: 'pointer', background: NAVY, color: '#FFEDAC', boxShadow: '0 14px 28px -14px rgba(36,42,82,.65)' }}>
          Browse the reading library
        </button>
        <button type="button" className="ayna-intake-control" onClick={onChangeAge} style={{ fontFamily: "var(--ayna-font-ui)", fontWeight: 600, fontSize: 'calc(17px * var(--ayna-text-scale, 1))', textAlign: 'center', padding: 14, borderRadius: 99, cursor: 'pointer', color: NAVY, border: '1.5px solid ' + NAVY, marginTop: 9 }}>
          Change my age
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- Main screen --------------------------------- */


export default function IntakeScreen({ onBack, onComplete, onDraftChange, initialSnapshot = null, startAtBeginning = false, startAtOptional = false, startAtStep = '', introEnabled = true, flow = 'auto' }) {
  // First run (no saved profile): the seven short setup screens
  // (onboardingFlow.js). Editing a saved profile keeps the full quiz.
  // Editing just her topics or goals (only the setup screens ask them): that one screen, then save.
  const singleStep = Boolean(initialSnapshot && ['helpTopics', 'goals'].includes(startAtStep));
  // flow 'more': the optional setup questions, opened from the reveal's
  // "Make my matches more personal" (team direction, section 29).
  const onboarding = flow === 'onboarding' || flow === 'more' || singleStep || (flow === 'auto' && !initialSnapshot && !startAtBeginning);
  const obPart = singleStep ? 'all' : flow === 'more' ? 'more' : 'core';
  const [savedDraft] = useState(() => !initialSnapshot && !startAtBeginning ? readIntakeDraft() : null);
  // Opened from "Make my matches more personal" (Ecosystem): straight into the optional questions.
  const [enteredAtOptional] = useState(() => Boolean(startAtOptional && initialSnapshot && !savedDraft));
  const [intake, setIntake] = useState(() => savedDraft ? { ...EMPTY, ...savedDraft.intake } : reconstructIntakeFromSnapshot(initialSnapshot));
  // A draft or deep link on a follow-up that moved under the life stage opens the life stage.
  const [draftStepId] = useState(() => (savedDraft?.stepId ? resumeStepId({ ...EMPTY, ...savedDraft.intake }, savedDraft.stepId) : ''));
  const [stepId, setStepId] = useState(() => (import.meta.env.DEV && new URLSearchParams(window.location.search).get('step')) || (startAtStep && initialSnapshot ? resumeStepId(reconstructIntakeFromSnapshot(initialSnapshot), startAtStep) : null) || (flow === 'more' ? getOnboardingSteps(reconstructIntakeFromSnapshot(initialSnapshot), { part: 'more' })[0]?.id : null) || (onboarding ? (savedDraft && getOnboardingSteps({ ...EMPTY, ...savedDraft.intake }, { part: 'core' }).some((st) => st.id === draftStepId) ? draftStepId : (getOnboardingSteps({ ...EMPTY, ...(savedDraft?.intake || {}) }, { part: 'core' })[0]?.id || 'age')) : null) || draftStepId || (startAtOptional && initialSnapshot ? firstOptionalResumeStepId(reconstructIntakeFromSnapshot(initialSnapshot)) : startAtBeginning || !initialSnapshot ? 'age' : firstUnansweredStepId(reconstructIntakeFromSnapshot(initialSnapshot))));
  const [search, setSearch] = useState('');
  // Computed once, from how things stood when this resume started (not
  // re-derived as answers change), so a step's flag clears only by actually
  // reaching and answering it. Skipped optional steps are not flagged.
  const [flaggedStepIds] = useState(() => {
    if (savedDraft || !initialSnapshot) return new Set();
    const resumed = reconstructIntakeFromSnapshot(initialSnapshot);
    const { required, optional } = splitIntakeSteps(resumed);
    return new Set([...required, ...optional].filter((st) => !isStepAnswered(st.id, resumed) && !(resumed.skippedSteps || []).includes(st.id)).map((st) => st.id));
  });
  useEffect(() => {
    if (initialSnapshot || startAtBeginning) return;
    const hasProgress = (stepId !== 'age' && stepId !== 'helpTopics') || JSON.stringify(intake) !== JSON.stringify(EMPTY);
    try {
      if (hasProgress) localStorage.setItem(INTAKE_DRAFT_KEY, JSON.stringify({ version: 1, intake, stepId }));
      else localStorage.removeItem(INTAKE_DRAFT_KEY);
    } catch { /* storage unavailable */ }
    onDraftChange?.(hasProgress);
  }, [intake, stepId, initialSnapshot, startAtBeginning, onDraftChange]);
  const [minorGate, setMinorGate] = useState(false);
  // ZIP: Next is live from the first digit; a bad ZIP is caught on Next, not before.
  const [zipError, setZipError] = useState('');
  const [direction, setDirection] = useState('forward');
  // A colour-block break between first-run sections ("Next" + the section name). UI only: not a step, not saved.
  const [sectionBreak, setSectionBreak] = useState(null);
  // Hold a word (e.g. "Perimenopause", "PMDD") for a plain-language definition.
  const [glossary, setGlossary] = useState(null);
  const holdRef = useRef({ timer: null, fired: false });
  const startHold = (event) => {
    const el = event.target.closest('button, label, [role="radio"]');
    const raw = el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
    const value = LIFE_STAGE_VALUE_BY_LABEL[raw] || raw;
    const hit = el && (defineOption(value, step.type) || (step.type === 'price' && defineOption(value, 'largePurchase')));
    clearTimeout(holdRef.current.timer);
    holdRef.current.fired = false;
    if (!hit) return;
    holdRef.current.timer = setTimeout(() => { holdRef.current.fired = true; setGlossary({ ...hit, term: hit.term === value ? raw : hit.term }); haptic('selection'); }, 450);
  };
  const endHold = () => clearTimeout(holdRef.current.timer);
  const swallowClickAfterHold = (event) => {
    if (holdRef.current.fired) { event.preventDefault(); event.stopPropagation(); holdRef.current.fired = false; return; }
    // A picked answer gets a selection tick on the phone (no-op on the web).
    if (event.target.closest('button, [role="radio"], [role="checkbox"], label')) haptic('selection');
  };

  // Part 1: the required minimum (with the follow-ups that apply). Then a
  // checkpoint. Part 2: optional refinements, each one skippable.
  const { required: requiredSteps, optional: rawOptionalSteps } = useMemo(() => splitIntakeSteps(intake), [intake]);
  // Founder, Nov 10 ("Avoid or must-have" was confusing): the same two plain questions as the
  // first run, one at a time. Same saved field, so nothing about matching changes.
  const optionalSteps = useMemo(() => rawOptionalSteps.flatMap((s) => (s.id === 'avoidIngredients'
    ? [{ ...s, title: 'Anything you want your products to avoid?', type: 'avoidOnly' }, { ...s, id: 'preferIngredients', type: 'wantOnly', title: 'Anything you prefer your products to have or be?' }]
    : [s])), [rawOptionalSteps]);
  const onboardingSteps = useMemo(() => (onboarding ? getOnboardingSteps(intake, { part: obPart }) : []), [onboarding, obPart, intake]);
  const atCheckpoint = !onboarding && stepId === CHECKPOINT_STEP;
  const phase = onboarding ? 'onboarding' : optionalSteps.some((s) => s.id === stepId) ? 'optional' : 'required';
  const visibleSteps = onboarding ? onboardingSteps : phase === 'optional' ? optionalSteps : requiredSteps;
  const currentIndex = Math.max(0, visibleSteps.findIndex((s) => s.id === stepId));
  const step = atCheckpoint ? { id: CHECKPOINT_STEP, section: 'checkpoint', title: '', type: 'checkpoint' } : (visibleSteps[currentIndex] || visibleSteps[0]);
  // Focus group (Angelina, Nov 11): press-and-hold has no visual cue, so every question with defined
  // terms also gets a visible "What these words mean" button that lists them (the hold still works).
  const [termList, setTermList] = useState(null);
  const [termCount, setTermCount] = useState(0);
  const termsOnScreen = useCallback(() => {
    // Puloma, Nov 12: the FSA/HSA question listed "parabens and sulfates". While a question animates
    // out, the previous one is still in the page; read only the newest answers block (the current step).
    const roots = typeof document !== 'undefined' ? [...document.querySelectorAll('[data-tour="quiz-hold"]')] : [];
    const root = roots[roots.length - 1] || null;
    if (!root) return [];
    const seen = new Set();
    const out = [];
    for (const el of root.querySelectorAll('button, label, [role="radio"]')) {
      const raw = el.textContent.replace(/\s+/g, ' ').trim();
      const value = LIFE_STAGE_VALUE_BY_LABEL[raw] || raw;
      const hit = defineOption(value, step?.type) || (step?.type === 'price' && defineOption(value, 'largePurchase'));
      const term = hit ? (hit.term === value ? raw : hit.term) : '';
      if (hit && !seen.has(term)) { seen.add(term); out.push({ term, definition: hit.definition }); }
    }
    return out;
  }, [step?.type]);
  // Count the defined terms once this question is on screen, so the button only shows when it helps.
  useEffect(() => {
    setTermList(null);
    if (!HOLD_TIP_TYPES.has(step?.type)) { setTermCount(0); return undefined; }
    const t = setTimeout(() => setTermCount(termsOnScreen().length), 60);
    const t2 = setTimeout(() => setTermCount(termsOnScreen().length), 500); // after the step animation
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [step?.id, step?.type, termsOnScreen]);
  const isLast = currentIndex === visibleSteps.length - 1;
  // Drop-off (Nov 3): which question is on screen (its name only, never an answer).
  useEffect(() => {
    if (step?.id) trackQuizStep({ stepId: step.id, number: currentIndex + 1, total: visibleSteps.length, part: onboarding && obPart === 'more' ? 'more' : phase === 'optional' ? 'more' : 'core', surface: 'app' });
  }, [step?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  // Every screen is its own numbered step (age and life stage used to share
  // one "About you" number, so the count and bar stood still between them).
  const countedSteps = visibleSteps;
  const countedIndex = Math.max(0, countedSteps.findIndex((s) => s.id === step.id));

  const set = (key, value) => setIntake((prev) => ({ ...prev, [key]: value }));
  const toggleExclusive = (key, value, exclusiveValues = []) => setIntake((prev) => {
    const current = Array.isArray(prev[key]) ? prev[key] : (prev[key] ? [prev[key]] : []);
    let next;
    if (current.includes(value)) next = current.filter((x) => x !== value);
    else if (exclusiveValues.includes(value)) next = [value];
    else next = [...current.filter((x) => !exclusiveValues.includes(x)), value];
    return key === 'supportSelections' ? pruneVasomotor({ ...prev, [key]: next }) : { ...prev, [key]: next };
  });
  const toggleLifeStage = (value) => setIntake((prev) => {
    const next = toggleLifeStageSelection(getLifeStages(prev), value);
    return syncPerimenopausePeriods({ ...prev, lifeStageSelections: next, lifeStage: next.find((v) => !LIFE_STAGE_EXCLUSIVE.includes(v)) || '' });
  });
  const addCustomSelection = (key, raw, exclusiveValues = []) => {
    const value = String(raw || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    if (value.length < 2) return;
    setIntake((prev) => {
      const current = Array.isArray(prev[key]) ? prev[key] : [];
      if (current.some((item) => item.toLowerCase() === value.toLowerCase())) return prev;
      const next = [...current.filter((item) => !exclusiveValues.includes(item)), value];
      return key === 'lifeStageSelections' ? { ...prev, [key]: next, lifeStage: next[0] || '' } : { ...prev, [key]: next };
    });
    setSearch('');
  };

  const [helpOtherOpen, setHelpOtherOpen] = useState(false);
  const toggleHelpTopic = (value) => {
    if (value === SOMETHING_ELSE) {
      const open = helpOtherOpen || String(intake.supportOtherText || '').trim();
      setHelpOtherOpen(!open);
      if (open) set('supportOtherText', '');
      return;
    }
    setIntake((prev) => {
      const cur = prev.helpTopics || [];
      return pruneForTopics({ ...prev, helpTopics: cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value] });
    });
  };

  const goTo = (id, dir) => { setSearch(''); setZipError(''); setSectionBreak(null); setDirection(dir); setStepId(id); };
  // At most three breaks per quiz, named after the real first-run sections.
  // Nov 3: none in the first 4 questions (a divider asked nothing and cost a tap).
  const BREAK_SCREENS = obPart === 'more' ? [5] : [];
  const breakBefore = (from, to, list) => {
    if (!to || to.screen === from.screen || !BREAK_SCREENS.includes(to.screen)) return null;
    const label = ONBOARDING_SCREENS.find((sc) => sc.n === to.screen)?.label;
    return label ? { label, count: list.filter((st) => st.screen === to.screen).length, nextId: to.id } : null;
  };
  const finish = (answers = intake) => {
    try { localStorage.removeItem(INTAKE_DRAFT_KEY); } catch { /* storage unavailable */ }
    onDraftChange?.(false);
    onComplete(mapIntakeToLegacyQuizProfile(buildSnapshot(answers)));
  };
  // Nov 17: the checkpoint page is gone; a saved place on it goes straight to her results.
  useEffect(() => { if (atCheckpoint) finish(); }, [atCheckpoint]); // eslint-disable-line react-hooks/exhaustive-deps
  const quizPart = () => (onboarding && obPart === 'more' ? 'more' : phase === 'optional' ? 'more' : 'core');
  const goBack = () => {
    if (step?.id) trackQuizAction('back', { stepId: step.id, part: quizPart(), surface: 'app' });
    if (atCheckpoint) { goTo(requiredSteps[requiredSteps.length - 1].id, 'back'); return; }
    if (onboarding) { if (currentIndex > 0) goTo(visibleSteps[currentIndex - 1].id, 'back'); else if (onBack) onBack(); return; }
    if (currentIndex > 0) goTo(visibleSteps[currentIndex - 1].id, 'back');
    else if (phase === 'optional' && enteredAtOptional && onBack) onBack();
    else if (phase === 'optional') goTo(requiredSteps[requiredSteps.length - 1].id, 'back');
    else if (onBack) onBack();
  };
  const advance = (answers = intake) => {
    // Recompute: an answer on this step can add or remove follow-ups after it.
    const list = onboarding ? getOnboardingSteps(answers, { part: obPart }) : visibleSteps;
    const at = list.findIndex((s) => s.id === step.id);
    if (singleStep) { finish(answers); return; }
    if (onboarding) {
      if (at < 0 || at >= list.length - 1) { finish(answers); return; }
      const brk = breakBefore(step, list[at + 1], list);
      if (brk) { setDirection('forward'); setSectionBreak(brk); return; }
      goTo(list[at + 1].id, 'forward');
      return;
    }
    if (!isLast) { goTo(visibleSteps[currentIndex + 1].id, 'forward'); return; }
    // Nov 17 (founder: "that page should never be there"): no in-between page. The short quiz goes straight to her
    // results, which offer linking wearables and the optional questions.
    finish(answers);
  };
  const goNext = () => {
    const invalid = (reason) => trackQuizAction('invalid', { stepId: step.id, part: quizPart(), surface: 'app', reason });
    if (step.id === 'age' && isMinorAge(intake.age)) { invalid('not_eligible'); return; }
    if (!requiredReady(step.id, intake)) { invalid('incomplete'); return; }
    if (step.id === 'zip' && intake.zipcode && !isValidUsZip(intake.zipcode)) { invalid('invalid_zip'); setZipError('Invalid ZIP code'); return; }
    trackQuizAction(step.optional && !isStepAnswered(step.id, intake) ? 'skipped' : 'completed', { stepId: step.id, part: quizPart(), surface: 'app' });
    // Optional step left empty: same as Skip (stored as skipped, neutral).
    const next = step.optional ? markSkipped(intake, step.id) : intake;
    if (next !== intake) setIntake(next);
    advance(next);
  };
  // Skip never validates; a half-typed ZIP is dropped rather than saved.
  const skipStep = () => {
    trackQuizAction('skipped', { stepId: step.id, part: quizPart(), surface: 'app' });
    const next = markSkipped(step.id === 'zip' && !isValidUsZip(intake.zipcode) ? { ...intake, zipcode: '' } : intake, step.id);
    setIntake(next);
    advance(next);
  };

  const selectedLifeStages = getLifeStages(intake);
  // Perimenopause often starts in the late 30s, so midlife stages move up from 35.
  const showMidlifeFirst = intake.age !== '' && Number(intake.age) >= 35;
  const lifeStageOptions = showMidlifeFirst
    ? [...MIDLIFE_LIFE_STAGES, ...LIFE_STAGES.filter((item) => !MIDLIFE_LIFE_STAGES.includes(item))]
    : LIFE_STAGES;

  const renderBody = () => {
    // First run: her name is its own screen (critique, Oct 27: two questions in one card).
    if (step.type === 'name') return (
      <label className="ip-name ip-name--solo">
        <span>Your first name <small>Optional</small></span>
        <input type="text" autoComplete="given-name" maxLength={FIRST_NAME_MAX} value={intake.name || ''} onChange={(e) => set('name', e.target.value)} />
      </label>
    );
    if (step.type === 'age' && onboarding) return <AgeDial value={intake.age} onChange={(v) => set('age', v)} underage={isMinorAge(intake.age)} onOpenGate={() => setMinorGate(true)} />;
    if (step.type === 'age') return (
      <>
        {/* Her first name, asked here only (sign-up never asks again). */}
        <label className="ip-name">
          <span>Your first name <small>Optional</small></span>
          <input type="text" autoComplete="given-name" maxLength={FIRST_NAME_MAX} value={intake.name || ''} onChange={(e) => set('name', e.target.value)} />
        </label>
        <AgeDial value={intake.age} onChange={(v) => set('age', v)} underage={isMinorAge(intake.age)} onOpenGate={() => setMinorGate(true)} />
      </>
    );

    if (step.type === 'lifeStage') {
      // Each stage's follow-up opens inline right under its chip (asked once, never again later).
      const one = (v) => (v ? [v] : []);
      const expand = {
        'I am trying to conceive': <SubQuestion title={FOLLOWUP_QUESTIONS.ttcDuration}><Chips single compact items={withSavedOption(ttcDurationOptions(intake), intake.ttcDuration)} selected={one(intake.ttcDuration)} onToggle={(v) => set('ttcDuration', v)} /></SubQuestion>,
        'I am pregnant': <SubQuestion title={FOLLOWUP_QUESTIONS.pregnancyTrimester}><Chips single compact items={withSavedOption(PREGNANCY_TRIMESTER, intake.pregnancyTrimester)} selected={one(intake.pregnancyTrimester)} onToggle={(v) => set('pregnancyTrimester', v)} /></SubQuestion>,
        'I am postpartum': <>
          <SubQuestion title={FOLLOWUP_QUESTIONS.postpartumTiming}><Chips single compact items={withSavedOption(POSTPARTUM_TIMING, intake.postpartumTiming)} selected={one(intake.postpartumTiming)} onToggle={(v) => set('postpartumTiming', v)} /></SubQuestion>
          <SubQuestion title={FOLLOWUP_QUESTIONS.breastfeedingStatus}><Chips single compact items={BREASTFEEDING_STATUS} selected={one(intake.breastfeedingStatus)} onToggle={(v) => set('breastfeedingStatus', v)} /></SubQuestion>
        </>,
        'I am in perimenopause': <SubQuestion title={FOLLOWUP_QUESTIONS.perimenopauseLastPeriod}><Chips single compact items={withSavedOption(PERIMENOPAUSE_LAST_PERIOD, intake.perimenopauseLastPeriod)} selected={one(intake.perimenopauseLastPeriod)} onToggle={(v) => setIntake((prev) => setPerimenopausePeriods(prev, v))} /></SubQuestion>,
      };
      const custom = selectedLifeStages.filter((v) => !LIFE_STAGES.includes(v) && !LIFE_STAGE_EXCLUSIVE.includes(v));
      return <Chips label={step.title} items={[...lifeStageOptions, ...custom, ...LIFE_STAGE_EXCLUSIVE]} selected={selectedLifeStages} onToggle={toggleLifeStage} labels={LIFE_STAGE_LABELS} muted={LIFE_STAGE_EXCLUSIVE} expand={expand} />;
    }

    if (step.type === 'zip') return <div>
      <input className="aq-input aq-input--big" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="10027" aria-label="ZIP code"
        aria-invalid={zipError ? true : undefined} value={intake.zipcode || ''} onChange={(e) => { setZipError(''); set('zipcode', e.target.value.replace(/\D/g, '').slice(0, 5)); }} />
      {zipError && <p className="aq-err" role="alert">{zipError}</p>}
    </div>;

    if (step.type === 'topics') return (
      <>
        {/* Focus group, Nov 16: select all. */}
        <SelectAll items={HELP_TOPICS.filter((t) => t !== SOMETHING_ELSE)} selected={intake.helpTopics || []} onSet={(next) => setIntake((prev) => pruneForTopics({ ...prev, helpTopics: next }))} />
        <Chips label={step.title} items={HELP_TOPICS} selected={[...(intake.helpTopics || []), ...(String(intake.supportOtherText || '').trim() || helpOtherOpen ? [SOMETHING_ELSE] : [])]} onToggle={toggleHelpTopic}
          expand={{ [SOMETHING_ELSE]: (
            <label className="ip-other-text">
              <span>Tell us in your own words</span>
              <input value={intake.supportOtherText} maxLength={80} placeholder="For example, migraines" onChange={(e) => set('supportOtherText', e.target.value)} />
            </label>
          ) }} />
      </>
    );
    if (step.type === 'goals') return <Chips label={step.title} items={GOALS} selected={intake.goals || []} onToggle={(v) => setIntake((prev) => ({ ...prev, goals: (prev.goals || []).includes(v) ? prev.goals.filter((x) => x !== v) : [...(prev.goals || []), v] }))} />;

    // One optional follow-up can carry multiple observed timings. No cause
    // (PMS/anxiety/menopause) is inferred from a symptom or this selection.
    const temperatureTiming = needsVasomotorTiming(intake) ? (
      <div className="ip-gap">
        <SubQuestion title="When do you notice the hot flashes or sweats? (optional, choose any)">
          <Chips items={VASOMOTOR_TIMING_OPTIONS} selected={intake.vasomotorTimingSelections || []}
            onToggle={(v) => set('vasomotorTimingSelections', toggleVasomotorTiming(intake.vasomotorTimingSelections, v))} />
        </SubQuestion>
        <p className="ip-hint">This tells us when you notice them, not what caused them.</p>
      </div>
    ) : null;
    if (step.type === 'support' && onboarding) return (
      <>
        {/* Nov 17 (founder: "people keep missing Nothing right now, put it first"): it's the first choice, above
            the list, so no one has to scroll to find it. */}
        <div className="ip-gap ip-nothing-first"><Chips items={[NOTHING_SPECIFIC]} selected={intake.supportSelections} onToggle={(item) => { const on = !(intake.supportSelections || []).includes(item); toggleExclusive('supportSelections', item, [NOTHING_SPECIFIC]); if (on) setTimeout(() => document.querySelector('.ay-learn-q')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 120); }} /></div>
        <TopicPicker key={(intake.helpTopics || []).join('|')} groups={supportGroupsForTopics(intake.helpTopics)} selected={intake.supportSelections} search={search} onSearch={setSearch} onToggle={(item) => toggleExclusive('supportSelections', item, [NOTHING_SPECIFIC])} onAdd={(value) => addCustomSelection('supportSelections', value, [NOTHING_SPECIFIC])} />
        {/* Focus group, Nov 9: nothing to fix is fine. What would she like to learn about? Saved to her profile, never a match. */}
        {(intake.supportSelections || []).includes(NOTHING_SPECIFIC) && (
          <div className="aq-subq--under ay-learn-q"><SubQuestion title="Anything you'd like to learn about? (optional)">
            <SelectAll items={LEARN_INTERESTS} selected={intake.learnInterests || []} onSet={(next) => set('learnInterests', next)} />
            <Chips compact items={LEARN_INTERESTS} selected={intake.learnInterests || []} onToggle={(v) => set('learnInterests', (intake.learnInterests || []).includes(v) ? intake.learnInterests.filter((x) => x !== v) : [...(intake.learnInterests || []), v])} />
          </SubQuestion></div>
        )}
        {temperatureTiming}
      </>
    );
    if (step.type === 'support') return (
      <>
        <TopicPicker groups={SUPPORT_GROUPS} selected={intake.supportSelections} search={search} onSearch={setSearch} onToggle={(item) => toggleExclusive('supportSelections', item, ['Nothing right now'])} onAdd={(value) => addCustomSelection('supportSelections', value, ['Nothing right now'])} />
        {temperatureTiming}
      </>
    );

    // First run: named answers instead of an unlabeled level meter (team direction, section 33).
    // Uniqueness pass A: the House Blend slider, with every level named and tappable (so the
    // named answers stay, section 33); the same options are saved verbatim.
    if (step.type === 'flow' || step.type === 'pain') {
      const key = step.type === 'flow' ? 'periodFlow' : 'periodPain';
      const opts = step.type === 'flow' ? PERIOD_FLOW : PERIOD_PAIN;
      return <Rows label={step.title} options={opts} labels={step.type === 'pain' ? PERIOD_PAIN_LABELS : undefined} value={intake[key]} onChange={(v) => set(key, v)} />;
    }
    if (step.type === 'utiFrequency') return <Rows label={step.title} options={utiOptions(intake)} value={intake.utiFrequency} onChange={(v) => set('utiFrequency', v)} />;
    if (step.type === 'ttcDuration') return <Rows label={step.title} options={ttcDurationOptions(intake)} value={intake.ttcDuration} onChange={(v) => set('ttcDuration', v)} />;
    if (step.type === 'postpartumTiming') return (
      <>
        <Rows label={step.title} options={POSTPARTUM_TIMING} value={intake.postpartumTiming} onChange={(v) => set('postpartumTiming', v)} />
        {asksBreastfeedingOnTiming(intake) && (
          <div className="aq-subq--under"><SubQuestion title={FOLLOWUP_QUESTIONS.breastfeedingStatus}>
            <Chips single items={BREASTFEEDING_STATUS} selected={intake.breastfeedingStatus ? [intake.breastfeedingStatus] : []} onToggle={(v) => set('breastfeedingStatus', v)} />
          </SubQuestion></div>
        )}
      </>
    );
    if (step.type === 'pregnancyTrimester') return <Rows label={step.title} options={PREGNANCY_TRIMESTER} value={intake.pregnancyTrimester} onChange={(v) => set('pregnancyTrimester', v)} />;

    if (step.type === 'conditions') {
      return (
        <SearchableChoices items={[...CONDITION_EXCLUSIVE, ...CONDITIONS.filter((item) => !CONDITION_EXCLUSIVE.includes(item))]} labels={SAFETY_ANSWER_LABELS} selected={intake.diagnosisSelections} onToggle={(v) => toggleExclusive('diagnosisSelections', v, CONDITION_EXCLUSIVE)} search={search} onSearch={setSearch} onAdd={(value) => addCustomSelection('diagnosisSelections', value, CONDITION_EXCLUSIVE)} placeholder="Search conditions" />
      );
    }

    if (step.type === 'allergies') return (
      <>
        <Segmented
          options={ALLERGY_STATUS}
          labels={SAFETY_ANSWER_LABELS}
          value={intake.allergyStatus}
          onChange={(value) => setIntake((prev) => ({ ...prev, allergyStatus: value, allergyItems: value === 'Yes' ? prev.allergyItems : [] }))}
        />
        {intake.allergyStatus === 'Yes' && (
          <div className="ip-gap">
            <TokenInput values={intake.allergyItems} onChange={(v) => set('allergyItems', v)} placeholder="Allergy or sensitivity" suggestions={ALLERGIES} suggestionLimit={8} />
          </div>
        )}
      </>
    );

    if (step.type === 'medications') return (
      <>
        <Segmented options={MEDICATION_STATUS} labels={SAFETY_ANSWER_LABELS} value={intake.takesCurrent} onChange={(value) => setIntake((prev) => ({ ...prev, takesCurrent: value, currentMedicationItems: value === 'Yes' ? prev.currentMedicationItems : [] }))} />
        {intake.takesCurrent === 'Yes' && (
          <div className="ip-gap">
            <TokenInput values={intake.currentMedicationItems} onChange={(v) => set('currentMedicationItems', v)} placeholder="Medicine or supplement" suggestions={MEDICATION_SUGGESTIONS} suggestionLimit={6} quick={MEDICATION_QUICK_PICKS} kindOf={medicationKind} />
          </div>
        )}
      </>
    );

    if (step.type === 'products') return <ProductHistoryBuilder products={intake.productHistory} onChange={(v) => set('productHistory', v)} />;
    if (step.type === 'avoidRepeat') return (
      <AddProductBuilder
        values={intake.avoidRepeat}
        onChange={(v) => set('avoidRepeat', v)}
        suggestions={PRODUCT_OR_BRAND_SUGGESTIONS}
        historyNames={[...new Set((intake.productHistory || []).map((p) => p.name).filter(Boolean))]}
        footerText="These never show up in your picks."
      />
    );
    if (step.type === 'trustedBrands') return <TokenInput values={intake.trustedBrands} onChange={(v) => set('trustedBrands', v)} placeholder="Type a brand" suggestions={BRAND_SUGGESTIONS} />;

    if (step.type === 'safety') return (
      <>
        <Segmented options={URGENT_STATUS} value={intake.safetyConcern} onChange={(v) => set('safetyConcern', v)} />
        {['Yes', 'Not sure'].includes(intake.safetyConcern) && (
          <div className="ip-alert" role="note">
            <strong>Worth a closer look</strong>
            <p>Some new or worsening symptoms need a clinician. ayna helps you find products and doesn’t diagnose. If it feels urgent or severe, get care promptly.{intake.safetyConcern === 'Yes' ? ' We’ll show care options first.' : ''}</p>
          </div>
        )}
      </>
    );

    if (step.type === 'formats') return (
      <>
        <SearchableChoices items={PRODUCT_FORMATS} labels={PRODUCT_FORMAT_LABELS} selected={intake.preferredFormats} onToggle={(v) => toggleExclusive('preferredFormats', v, ['No preference'])} search={search} onSearch={setSearch} onAdd={(value) => addCustomSelection('preferredFormats', value, ['No preference'])} placeholder="Search formats" layout="grid" icons={FORMAT_ICONS} searchable={false} />
        <div className="ip-gap"><AddOwn placeholder="Add a format" onAdd={(value) => addCustomSelection('preferredFormats', value, ['No preference'])} /></div>
      </>
    );

    if (step.type === 'price') {
      const selectedPrices = Array.isArray(intake.priceRange) ? intake.priceRange : (intake.priceRange ? [intake.priceRange] : []);
      const notAFactor = 'Price is not a major factor for me';
      return (
        <>
          <Chips label={step.title} items={[...PRICE_RANGES.filter((opt) => opt !== notAFactor), notAFactor]} labels={PRICE_LABELS} muted={[notAFactor]} selected={selectedPrices} onToggle={(v) => toggleExclusive('priceRange', v, [notAFactor])} />
          {/* Only asked when she picked $75 or more (audit, Nov 12: it showed under "Under $25" too). */}
          {selectedPrices.some((v) => /\$75|\$150/.test(v)) && <div className="aq-subq--under"><SubQuestion title={FOLLOWUP_QUESTIONS.largePurchaseFrequency}><Rows label={FOLLOWUP_QUESTIONS.largePurchaseFrequency} options={LARGE_PURCHASE_FREQUENCY} value={intake.largePurchaseFrequency} onChange={(v) => set('largePurchaseFrequency', v)} /></SubQuestion></div>}
        </>
      );
    }
    if (step.type === 'brand') return <Rows label={step.title} options={BRAND_OPENNESS} labels={BRAND_LABELS} value={intake.brandOpenness} onChange={(v) => set('brandOpenness', v)} />;
    if (step.type === 'avoidIngredients' || step.type === 'avoidOnly' || step.type === 'wantOnly') {
      // "Leave out: Fragrance" also stores "Fragrance-free", the value the match engine already scores, so logic is unchanged.
      const selected = intake.avoidIngredients || [];
      const isOn = (v) => selected.includes(v) || (AVOID_PAIRS[v] && selected.includes(AVOID_PAIRS[v]));
      const known = new Set([...AVOID_INGREDIENTS, ...Object.values(AVOID_PAIRS)]);
      const customs = selected.filter((v) => !known.has(v) && v !== 'Other');
      const customAvoid = customs.filter((v) => /^No /.test(v));
      const customWant = customs.filter((v) => !/^No /.test(v));
      const toggleAvoid = (v) => setIntake((prev) => {
        const cur = (Array.isArray(prev.avoidIngredients) ? prev.avoidIngredients : []).filter((x) => x !== 'No preference');
        const pair = AVOID_PAIRS[v];
        if (v === 'No preference') return { ...prev, avoidIngredients: selected.includes('No preference') ? [] : ['No preference'] };
        const on = cur.includes(v) || (pair && cur.includes(pair));
        const next = on ? cur.filter((x) => x !== v && x !== pair) : [...cur, v, ...(pair ? [pair] : [])];
        return { ...prev, avoidIngredients: next };
      });
      if (step.type === 'avoidOnly' || step.type === 'wantOnly') {
        const isAvoid = step.type === 'avoidOnly';
        const items = isAvoid ? [...AVOID_GROUPS.avoid, ...customAvoid] : [...AVOID_GROUPS.want, ...customWant];
        return (
          <>
            <div className={isAvoid ? 'ip-avoid-list is-avoid' : 'ip-avoid-list'}><ChipList items={items.map((v) => AVOID_LABELS[v] || v)} selected={items.filter(isOn).concat(isAvoid ? customAvoid : customWant).map((v) => AVOID_LABELS[v] || v)} onToggle={(text) => toggleAvoid(AVOID_VALUE_BY_LABEL[text] || text)} /></div>
            <div className="ip-gap"><AddOwn placeholder={isAvoid ? 'Add something to avoid' : 'Add something you prefer'} onAdd={(v) => (isAvoid ? addCustomSelection('avoidIngredients', `No ${v.replace(/^no\s+/i, '')}`, ['No preference']) : addCustomSelection('avoidIngredients', v, ['No preference']))} /></div>
          </>
        );
      }
      return (
        <AvoidMustHave
          avoidItems={[...AVOID_GROUPS.avoid, ...customAvoid]}
          avoidSelected={[...AVOID_GROUPS.avoid.filter(isOn), ...customAvoid]}
          wantItems={[...AVOID_GROUPS.want, ...customWant]}
          wantSelected={[...AVOID_GROUPS.want.filter(isOn), ...customWant]}
          onToggle={toggleAvoid}
          onAddAvoid={(v) => addCustomSelection('avoidIngredients', `No ${v.replace(/^no\s+/i, '')}`, ['No preference'])}
          onAddWant={(v) => addCustomSelection('avoidIngredients', v, ['No preference'])}
          noPref={selected.includes('No preference')}
          onNoPref={toggleAvoid}
        />
      );
    }
    if (step.type === 'fsa') return <Rows label={step.title} options={FSA_HSA} value={intake.fsaHsaAnswer} onChange={(v) => set('fsaHsaAnswer', v)} />;
    if (step.type === 'recommendationCount') return <RecommendationCountPicker value={intake.recommendedProductsPerArea} onChange={(count) => setIntake((prev) => ({ ...prev, recommendedProductsPerArea: count, recommendationCountTouched: true }))} />;
    if (step.type === 'trust') return <TrustPodium order={intake.trustRanking} onChange={(order) => set('trustRanking', order)} onTouch={() => set('trustRankingTouched', true)} />;
    if (step.type === 'textarea') return <StickyNote value={intake.anythingElse} onChange={(v) => set('anythingElse', v)} placeholder="A goal, a worry, something that didn’t work…" prompts={FREE_TEXT_PROMPTS} />;

    return null;
  };

  const countForStep =
    step.id === 'helpTopics' ? (intake.helpTopics || []).length :
    step.id === 'goals' ? (intake.goals || []).length :
    step.id === 'support' ? intake.supportSelections.length :
    step.id === 'conditions' ? intake.diagnosisSelections.length :
    step.id === 'allergies' ? intake.allergyItems.length :
    step.id === 'formats' ? intake.preferredFormats.length :
    step.id === 'avoidIngredients' ? intake.avoidIngredients.length : 0;
  const minorBlocked = step.id === 'age' && isMinorAge(intake.age);
  // Focus group, Nov 23 (Vinita, Ruth): Continue looked dead on an optional question with nothing entered.
  // An optional question can always move on: left empty it counts as skipped, and a shown default counts.
  const ready = step.optional ? !minorBlocked : (requiredReady(step.id, intake) && !minorBlocked && (step.id !== 'zip' || String(intake.zipcode || '').length > 0));
  // Dec 10: optional questions always allow Continue (nothing picked = skipped); Skip sits beside it.
  if (minorGate) {
    return <MinorGateScreen onChangeAge={() => setMinorGate(false)} onBrowseLibrary={onBack} />;
  }

  if (sectionBreak) {
    return <QuizBlock surface="app" kicker="Next" title={sectionBreak.label} body={`${sectionBreak.count} question${sectionBreak.count === 1 ? '' : 's'}`}
      onBack={() => { setDirection('back'); setSectionBreak(null); }}
      cta={{ label: 'Continue', onClick: () => goTo(sectionBreak.nextId, 'forward') }} />;
  }

  if (atCheckpoint) return null; // an old saved place on the removed page: the effect above sends her to her results

  const obProgress = onboarding ? onboardingProgress(step, obPart, visibleSteps) : null;
  const multi = isMultiSelectStep(step);
  const helperShort = isShortHelper(step.subtitle) ? step.subtitle : '';
  // Everything longer than one short line moves behind "Why we ask" (nothing is deleted).
  const why = [
    step.subtitle && !helperShort ? step.subtitle : '',
    step.why || '',
    // Nov 4: one explanation, not two near-identical paragraphs (the onboarding why wins).
    step.info && !step.why ? step.info : '',
    step.type === 'lifeStage' && showMidlifeFirst ? 'Midlife stages moved up. You can pick Perimenopause and Regular periods together.' : '',
    HOLD_TIP_TYPES.has(step.type) ? 'Not sure what a word means? Press and hold it.' : '',
    { helpTopics: 'Not sure? Tap Continue and we will show everything.', medications: 'Check with a clinician before starting anything new.', zip: 'Only used to find care near you.' }[step.id] || '',
  ];
  const progress = onboarding
    ? { now: obProgress.now, total: obProgress.total, label: obProgress.label }
    : { now: countedIndex + 1, total: countedSteps.length, label: phase === 'optional' ? `Optional ${countedIndex + 1} of ${countedSteps.length}` : `Question ${countedIndex + 1} of ${countedSteps.length}` };

  return (
    <QuizFrame
      surface="app" stepKey={step.id} direction={direction} progress={progress}
      onBack={goBack} onSkip={step.optional || step.type === 'topics' ? skipStep : null} skipInFoot
      title={step.title} helper={helperShort || (multi ? 'Pick all that apply' : '')} why={why}
      flag={!onboarding && flaggedStepIds.has(step.id) ? 'Not answered yet' : null}
      lead={onboarding && obPart === 'core' && currentIndex === 0 ? <MedicalNote href={MEDICAL_TERMS_URL} className="ip-med-note" /> : null}
      hint={!ready ? missingAnswerHint(step.id, intake) : null}
      // Dec 10 (iOS Update #1): the main button always says Continue. On an optional question Continue with nothing
      // picked counts as skipped, and Skip sits beside it.
      cta={{ label: isLast && phase === 'optional' ? 'See my results' : 'Continue', onClick: goNext, disabled: !ready, count: countForStep }}
      below={(termCount > 0 || (phase === 'optional' && !isLast)) ? <>
        {/* Ameera, Nov 15: a short hint instead of a list of every word. Screen readers still get the list. */}
        {termCount > 0 && <p className="aq-terms aq-terms--hint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.01" /></svg><span aria-hidden="true">Not sure what one means? Press and hold it.</span><button type="button" className="sr-only" onClick={() => setTermList(termsOnScreen())}>What these words mean</button></p>}
        {phase === 'optional' && !isLast && <button type="button" className="aq-link" onClick={() => finish()}>See my results now</button>}
      </> : null}
      // No swipe or scroll-past-the-end to change question (focus group, Nov 9: a small
      // swipe while scrolling the choices jumped to the next step). Continue and Back only.
      rootProps={{}}
      answerProps={{ ...(HOLD_TIP_TYPES.has(step.type) ? { 'data-tour': 'quiz-hold' } : {}), onPointerDown: startHold, onPointerUp: endHold, onPointerLeave: endHold, onPointerCancel: endHold, onPointerMove: (e) => { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 6) endHold(); }, onClickCapture: swallowClickAfterHold, onContextMenu: (e) => { if (holdRef.current.fired) e.preventDefault(); } }}
      overlay={<>
        {/* Nov 16 (founder): no "Two helpers" tip; the page before the quiz already explains it. */}
        {/* First quiz on this device: one page on how the quiz works, press-and-hold included (Nov 13). */}
        {/* Nov 14: the quiz intro belongs to the first quiz only, not to "Answer the safety questions" after it. */}
        {introEnabled && onboarding && obPart === 'core' && currentIndex === 0 && <QuizWelcome />}
        {glossary && <GlossaryCard term={glossary.term} definition={glossary.definition} onClose={() => setGlossary(null)} />}
        {termList && termList.length > 0 && <GlossaryList items={termList} onClose={() => setTermList(null)} />}
      </>}
    >
      {multi && helperShort && <p className="aq-caption">Pick all that apply</p>}
      {renderBody()}
    </QuizFrame>
  );
}

// Focus group, Nov 16 (Alyssa): "a select all button instead of having to select each category".
function SelectAll({ items, selected, onSet }) {
  const all = items.every((i) => selected.includes(i));
  return <button type="button" className="ip-selectall" onClick={() => onSet(all ? selected.filter((x) => !items.includes(x)) : [...new Set([...selected, ...items])])}>{all ? 'Clear all' : 'Select all'}</button>;
}

// Nov 16 (founder: "some quiz pages aren't cute", then "keep it minimal"): short titles only. The saved answers stay the
// full sentences, so matching and her profile are unchanged.
const tile = (title) => <span className="aq-tile"><b>{title}</b></span>;
const PRICE_LABELS = {
  'Under $25': tile('Under $25'),
  '$25–$75': tile('$25 to $75'),
  '$75–$150': tile('$75 to $150'),
  '$150+': tile('$150+'),
  'Price is not a major factor for me': tile('Price doesn’t matter'),
};
const BRAND_LABELS = {
  'I mostly stick with brands I already trust': tile('Brands I already trust'),
  'I prefer trusted brands but am open to something new': tile('Trusted, but open to new'),
  'I like a mix of familiar and new brands': tile('A mix of both'),
  'I enjoy discovering new brands': tile('I love new brands'),
  'No preference': tile('No preference'),
};
