import styles from './Button.module.css'

type ButtonProps = {
  text: string
  onClick: () => void
}

function Button({ text, onClick }: ButtonProps): React.JSX.Element {
  return (
    <button className={styles.button} onClick={onClick}>
      {text}
    </button>
  )
}

export default Button
