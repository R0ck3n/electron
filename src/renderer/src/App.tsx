import { useTranslation } from 'react-i18next'

import Card from './components/Card/Card'
import LoginForm from './components/LoginForm/LoginForm'
import Title from './components/Title/Title'

function App(): React.JSX.Element {
  const { t } = useTranslation()
  return (
    <main>
      <section>
        <Card>
          <Title title={t('login.title')} />
          <LoginForm />
        </Card>
      </section>
    </main>
  )
}

export default App
