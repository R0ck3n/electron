import styles from './PassField.module.css'

type PassFieldProps = {
  id: string
  placeholder?: string
  label?: string
  value: string
  onChange: (value: string) => void
}

function PassField({ id, placeholder, label, value, onChange }: PassFieldProps): React.JSX.Element {
  return (
    <div className={styles.passfield}>
      {label && <label htmlFor={id}>{label}</label>}
      <input
        type="password"
        id={id}
        name={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default PassField
