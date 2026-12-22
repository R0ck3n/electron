import styles from './TextField.module.css'

type TextFieldProps = {
  id: string
  placeholder?: string
  label?: string
  value: string
  onChange: (value: string) => void
}

function TextField({ id, placeholder, label, value, onChange }: TextFieldProps): React.JSX.Element {
  return (
    <div className={styles.textfield}>
      {label && <label htmlFor={id}>{label}</label>}
      <input
        type="text"
        name={id}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default TextField
