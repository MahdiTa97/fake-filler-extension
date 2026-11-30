import React, { useEffect, useRef } from "react";

import Button from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { t } from "src/common/i18n";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  dismissible?: boolean;
}

let dialogCounter = 0;

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  dismissible = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleIdRef = useRef(`ff-modal-title-${(dialogCounter += 1)}`);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }

      const autofocus = dialog.querySelector<HTMLElement>("[data-autofocus]");
      if (autofocus) {
        window.setTimeout(() => autofocus.focus(), 0);
      }
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    function handleCancel(event: Event) {
      event.preventDefault();
      if (dismissible) {
        onClose();
      }
    }

    function handleClick(event: MouseEvent) {
      if (!dismissible || event.target !== dialog) {
        return;
      }

      const rect = (dialog as HTMLDialogElement).getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) {
        onClose();
      }
    }

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("click", handleClick);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("click", handleClick);
    };
  }, [dismissible, onClose]);

  return (
    <dialog ref={dialogRef} className={`ff-modal ff-modal--${size}`} aria-labelledby={titleIdRef.current}>
      <div className="ff-modal__surface">
        <header className="ff-modal__header">
          <div>
            <h2 className="ff-modal__title" id={titleIdRef.current}>
              {title}
            </h2>
            {description && <p className="ff-modal__description">{description}</p>}
          </div>
          {dismissible && (
            <button type="button" className="ff-modal__close" onClick={onClose} aria-label={t("common.close")}>
              <Icon name="x" size={18} />
            </button>
          )}
        </header>
        {children && <div className="ff-modal__body">{children}</div>}
        {footer && <footer className="ff-modal__footer">{footer}</footer>}
      </div>
    </dialog>
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  title: React.ReactNode;
  body?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "primary";
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel,
  tone = "danger",
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} data-autofocus>
            {cancelLabel || t("common.cancel")}
          </Button>
          <Button
            variant={tone}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel || t("common.confirm")}
          </Button>
        </>
      }
    >
      {body && <div className="ff-confirm__body">{body}</div>}
    </Modal>
  );
}
