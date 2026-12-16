import React, { useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDialogA11y } from '../hooks/useDialogA11y';

export const ConfirmDialog: React.FC = () => {
  const { confirmDialog, resolveConfirm } = useApp();
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useDialogA11y(Boolean(confirmDialog), dialogRef, () => resolveConfirm(false));

  if (!confirmDialog) return null;

  const {
    title,
    message,
    confirmLabel = 'Xác nhận',
    cancelLabel = 'Hủy bỏ',
    variant = 'danger',
  } = confirmDialog;

  return (
    <div
      className="modal-backdrop modal-backdrop--confirm"
      onClick={() => resolveConfirm(false)}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-message"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog modal-dialog--sm confirm-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-header__title">
            <span
              className={`confirm-dialog__icon confirm-dialog__icon--${variant}`}
              aria-hidden="true"
            >
              <AlertTriangle size={20} />
            </span>
            <h3 id="confirm-dialog-title">{title}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => resolveConfirm(false)}
            aria-label="Đóng hộp thoại xác nhận"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body confirm-dialog__body">
          <p id="confirm-dialog-message" className="confirm-dialog__message">
            {message}
          </p>
          <div className="confirm-dialog__actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => resolveConfirm(false)}
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              className={`btn ${variant === 'danger' ? 'btn-danger' : 'btn-primary'}`}
              onClick={() => resolveConfirm(true)}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
