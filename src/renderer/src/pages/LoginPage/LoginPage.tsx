import { useTranslation } from 'react-i18next'
import Title from '@renderer/components/Title/Title'
import Card from '@renderer/components/Card/Card'
import LoginForm from '@renderer/components/LoginForm/LoginForm'

type LoginPageProps = {
  onLogin: (username: string) => void
}

function LoginPage({ onLogin }: LoginPageProps): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <section>
      <Card>
        <Title title={t('login.title')} />
        <LoginForm onLogin={onLogin} />
      </Card>
    </section>
  )
}

export default LoginPage
