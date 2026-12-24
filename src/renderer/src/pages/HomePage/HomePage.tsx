import Button from '@renderer/components/Button/Button'
import { useTranslation } from 'react-i18next'

type HomePageProps = {
  user: string
  onLogout: () => void
}

function HomePage({ user, onLogout }: HomePageProps): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <section>
      <p>{t('home.welcome', { name: user })}</p>
      <Button text={t('home.logout')} onClick={onLogout} />
    </section>
  )
}

export default HomePage
