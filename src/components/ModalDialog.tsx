import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  titleId,
  title,
  eyebrow,
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="sbg-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        pressedOutsideRef.current = isOutside(e, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
        if (pressedOutsideRef.current && isOutside(e, dialog)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      }}
    >
      <div className="p-6 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#3B3B3B] pb-4">
          <div className="space-y-1">
            {eyebrow && (
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF6200]">
                {eyebrow}
              </p>
            )}
            <h1 id={titleId} className="font-mono text-xl font-normal text-white sm:text-2xl">
              {title}
            </h1>
          </div>

          <form method="dialog">
            <button
              type="submit"
              aria-label="Close dialog"
              className="inline-flex cursor-pointer items-center justify-center border border-[#3B3B3B] bg-[#080808] p-1.5 text-[#A3A3A3] transition-colors hover:border-white hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div>{children}</div>
      </div>
    </dialog>
  );
}
