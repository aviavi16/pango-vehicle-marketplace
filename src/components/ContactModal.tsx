interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  sellerName: string;
  sellerPhone: string;
}

export function ContactModal({ open, onClose, sellerName, sellerPhone }: ContactModalProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="יצירת קשר">
        <div className="modal__header">
          <div>
            <div className="eyebrow">יצירת קשר</div>
            <h3>{sellerName}</h3>
          </div>
          <button type="button" className="ghost-button" onClick={onClose}>
            סגור
          </button>
        </div>
        <p className="muted">ב-POC הזה אין חיוג אמיתי. זהו מסך הדגמה שמדמה פנייה למוכר.</p>
        <div className="contact-card" dir="ltr">
          {sellerPhone}
        </div>
        <div className="action-stack">
          <button type="button" className="primary-button" onClick={onClose}>
            שלח הודעה
          </button>
          <button type="button" className="secondary-button" onClick={onClose}>
            העתק מספר
          </button>
        </div>
      </div>
    </div>
  );
}
