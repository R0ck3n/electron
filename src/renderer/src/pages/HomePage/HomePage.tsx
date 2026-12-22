import { useTranslation } from 'react-i18next'

type HomePageProps = {
  user: string
}

function HomePage({ user }: HomePageProps): React.JSX.Element {
  const { t } = useTranslation()

  return (
    <section>
      <p>{t('home.welcome', { name: user })}</p>
    </section>
  )
}

export default HomePage
