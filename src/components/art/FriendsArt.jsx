import './friends-art.css';
/* Dec 15 (founder: "make it cuter"): three friends as round stickers with sparkles, for invite screens. Decorative only. */
const SPARK = <path d="M12 1c.8 5.6 2.4 7.2 8 8-5.6.8-7.2 2.4-8 8-.8-5.6-2.4-7.2-8-8 5.6-.8 7.2-2.4 8-8z" />;
const Face = ({ cx, fill, ink, hair }) => (
  <g>
    <circle cx={cx} cy="58" r="30" fill={fill} stroke="#3e2723" strokeWidth="3" />
    <path d={hair} fill={ink} />
    <circle cx={cx - 9} cy="60" r="3" fill={ink} />
    <circle cx={cx + 9} cy="60" r="3" fill={ink} />
    <path d={`M${cx - 8} 70q8 7 16 0`} fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    <circle cx={cx - 17} cy="68" r="4" fill="#f7badd" opacity=".9" />
    <circle cx={cx + 17} cy="68" r="4" fill="#f7badd" opacity=".9" />
  </g>
);
export default function FriendsArt({ className = '' }) {
  return (
    <div className={`fart ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 220 100" className="fart__svg">
        <Face cx={58} fill="#f7badd" ink="#3e2723" hair="M30 52c2-18 16-26 28-26s26 8 28 26c-8-8-18-12-28-12s-20 4-28 12z" />
        <Face cx={162} fill="#ffedac" ink="#3e2723" hair="M134 54c0-20 14-28 28-28s28 8 28 28c-4-4-10-10-16-11-6 6-20 10-40 11z" />
        <g transform="translate(0 -6)"><Face cx={110} fill="#ffedac" ink="#3e2723" hair="M82 52c3-17 15-25 28-25s25 8 28 25c-9-5-18-7-28-7s-19 2-28 7z" /></g>
      </svg>
      <svg className="fart__spark fart__spark--a" viewBox="0 0 24 24">{SPARK}</svg>
      <svg className="fart__spark fart__spark--b" viewBox="0 0 24 24">{SPARK}</svg>
      <svg className="fart__spark fart__spark--c" viewBox="0 0 24 24">{SPARK}</svg>
      <span className="fart__heart"><svg viewBox="0 0 100 92"><path d="M50 90S4 62 4 30C4 14 16 3 30 3c9 0 16 5 20 12C54 8 61 3 70 3c14 0 26 11 26 27 0 32-46 60-46 60z" /></svg></span>
    </div>
  );
}
