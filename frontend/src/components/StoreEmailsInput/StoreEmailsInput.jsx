import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import './StoreEmailsInput.css';

export function parseEmailsList(value) {
  if (!value) return [];
  const raw = Array.isArray(value) ? value.join(',') : String(value);
  const parts = raw
    .split(/[\s,;]+/)
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(parts)];
}

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export default function StoreEmailsInput({
  id,
  value = '',
  onChange,
  placeholder = 'Add email & press Enter (e.g. accounts@clinic.com.au)',
}) {
  const [draft, setDraft] = useState('');
  const [inputError, setInputError] = useState('');

  const emails = parseEmailsList(value);

  const commitDraft = (rawText = draft) => {
    const candidates = rawText
      .split(/[\s,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    if (candidates.length === 0) {
      setInputError('');
      return;
    }

    const invalid = candidates.filter((c) => !isValidEmail(c));
    if (invalid.length > 0) {
      setInputError(`Invalid email address: ${invalid[0]}`);
      return;
    }

    const merged = [...new Set([...emails, ...candidates])];
    onChange(merged.join(', '));
    setDraft('');
    setInputError('');
  };

  const handleRemove = (emailToRemove) => {
    const next = emails.filter((e) => e !== emailToRemove);
    onChange(next.join(', '));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commitDraft();
    } else if (e.key === 'Backspace' && !draft && emails.length > 0) {
      handleRemove(emails[emails.length - 1]);
    }
  };

  return (
    <div className="store-emails-wrap">
      {emails.length > 0 && (
        <div className="store-emails-chips">
          {emails.map((em) => (
            <span key={em} className="store-email-chip">
              <span>{em}</span>
              <button
                type="button"
                className="store-email-chip-remove"
                onClick={() => handleRemove(em)}
                aria-label={`Remove ${em}`}
                title="Remove email"
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="store-emails-input-row">
        <input
          type="text"
          inputMode="email"
          id={id}
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            if (inputError) setInputError('');
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (draft.trim()) commitDraft();
          }}
          placeholder={placeholder}
        />
        <button
          type="button"
          className="store-emails-add-btn"
          onClick={() => commitDraft()}
          title="Add email address"
        >
          <Plus size={14} /> Add
        </button>
      </div>

      {inputError ? (
        <div className="store-emails-error">{inputError}</div>
      ) : (
        <div className="store-emails-hint">
          You can add multiple email addresses (press Enter or click + Add after each email). Invoices and order emails will be sent to all listed addresses.
        </div>
      )}
    </div>
  );
}
