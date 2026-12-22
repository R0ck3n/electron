import styles from './TextModal.module.css'

export type TextModalVariant = 'error' | 'warning' | 'info'

const variantClass: Record<TextModalVariant, string> = {
  error: styles.popupError,
  warning: styles.popupWarning,
  info: styles.popupInfo
}

type TextModalProps = {
  text: string
  variant?: TextModalVariant
  handleClick: () => void
}

function TextModal({ text, variant = 'info', handleClick }: TextModalProps): React.JSX.Element {
  return (
    <div className={styles.overlay}>
      <div className={variantClass[variant]} role="alertdialog" aria-modal="true">
        <button type="button" className={styles.close} onClick={handleClick}>
          ×
        </button>
        <p className={styles.content}>{text}</p>
      </div>
    </div>
  )
}

export default TextModal
