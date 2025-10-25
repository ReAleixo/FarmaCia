import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <span>Farma&Cia.</span>
      <textarea name="" id=""></textarea>
      <nav>
        <a href="">Produtos</a>
        <a href="">Sobre</a>
        <a href="">Faça login</a>
      </nav>
    </header>
  )
}

export default Header