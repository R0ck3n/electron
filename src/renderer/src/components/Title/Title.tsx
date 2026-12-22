import styles from './Title.module.css'

type TitleProps = {
  title: string
}

function Title({ title }: TitleProps): React.JSX.Element {
  return <h1 className={styles.titleH1}>{title}</h1>
}

export default Title
