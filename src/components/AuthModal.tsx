import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { AuthForm } from './AuthForm';

export const AuthModal: React.FC = () => {
  const { authModalMode, closeAuthModal } = useApp();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogA11y(Boolean(authModalMode), dialogRef, closeAuthModal);

  if (!authModalMode) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={closeAuthModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog modal-dialog--auth"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={closeAuthModal}
          aria-label="Đóng cửa sổ"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <AuthForm
          key={authModalMode}
          initialMode={authModalMode}
          onSuccess={closeAuthModal}
        />
      </div>
    </div>
  );
};
