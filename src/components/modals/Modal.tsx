import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "../icons";
interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  contentKey?: string;
  children: ReactNode;
}


export function Modal({ open, onClose, labelledBy, contentKey, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted,setMounted] = useState(false);

  useEffect(()=>{
    setMounted(true);
  },[])

  useEffect(() => {
    if(!mounted) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [mounted, open]);

  useEffect(() => {
    if ( !mounted||!open) return;
    bodyRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();
  }, [mounted, open, contentKey]);

  if(!mounted) return null;
  
  return createPortal (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="modal m-auto max-h-[90dvh] w-[min(48rem,calc(100%-2rem))] overflow-hidden border border-line bg-ink-2 p-0 text-fg shadow-hard-lime-lg"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 border border-fg/70 bg-ink p-2 text-fg transition hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        <CloseIcon width={18} height={18} />
      </button>
      <div ref={bodyRef} className="max-h-[90dvh] overflow-y-auto">
        {children}
      </div>
    </dialog>,
    document.body
  );
}
