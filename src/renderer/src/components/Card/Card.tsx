import styles from './Card.module.css'

type CardProps = {
  children: React.ReactNode
}

function Card({ children }: CardProps): React.JSX.Element {
  return <div className={styles.card}>{children}</div>
}

export default Card
