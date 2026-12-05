import React, { useEffect, useState } from 'react';

/** Pieces shared by the gift box shop (GiftBoxPage) and the "pick something else" page (GiftSwapPage). */

export function Tile({ product }) {
  // Images are hotlinked from brand sites; if one won't load, show the brand name instead of a broken icon.
  const [broken, setBroken] = useState(false);
  return (
    <div className="ay-product-card__tile">
      {product.imageUrl && !broken
        ? <img src={product.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
        : <span className="gb-nophoto">{product.brand || 'ayna'}</span>}
    </div>
  );
}

export function Sheet({ label, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="ay-sheet-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ay-sheet gb-sheet" role="dialog" aria-modal="true" aria-label={label}>
        <div className="ay-sheet__strip" aria-hidden="true">{label}</div>
        <button type="button" className="ay-sheet__close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {children}
      </div>
    </div>
  );
}
