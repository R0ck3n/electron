import styles from './SubmitButton.module.css'

type SubmitButtonProps = {
  text: string
}

function SubmitButton({ text }: SubmitButtonProps): React.JSX.Element {
  return (
    <button className={styles.buttonSubmit} type="submit">
      {text}
    </button>
  )
}

export default SubmitButton
