import { useEffect, useRef, type ReactNode } from 'react'
import { Dialog } from './styles'

interface LightboxProps {
  label: string
  onClose: () => void
  children: ReactNode
}

/** Full-screen viewer. The native dialog handles Escape, focus and stacking. */
export function Lightbox({ label, onClose, children }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <Dialog
      ref={ref}
      aria-label={label}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
    >
      <div className="content">
        <button type="button" className="close" aria-label="Close" onClick={onClose}>
          &times;
        </button>
        {children}
      </div>
    </Dialog>
  )
}
