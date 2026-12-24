import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import styles from './LoginForm.module.css'
import SubmitButton from '../SubmitButton/SubmitButton'
import TextField from '../TextField/TextField'
import PassField from '../PassField/PassField'
import TextModal from '../TextModal/TextModal'

type LoginFormProps = {
  onLogin: (username: string) => void
}

function LoginForm({ onLogin }: LoginFormProps): React.JSX.Element {
  const { t } = useTranslation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    const user = await window.api.login(username, password)
    if (!user) {
      setError('error.badlogin')
    } else {
      setError('')
      onLogin(user)
    }
  }

  function handlemodal(): void {
    setError('')
  }

  return (
    <>
      <form className={styles.loginForm} onSubmit={handleSubmit}>
        <TextField
          id="id"
          placeholder={t('login.id')}
          label={t('login.id')}
          value={username}
          onChange={setUsername}
        />
        <PassField
          id="password"
          placeholder={t('login.password')}
          label={t('login.password')}
          value={password}
          onChange={setPassword}
        />
        <SubmitButton text={t('button.login')} />
      </form>
      {error && <TextModal text={t(error)} variant="error" handleClick={handlemodal} />}
    </>
  )
}

export default LoginForm
