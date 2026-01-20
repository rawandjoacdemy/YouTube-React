import styles from './NavBar.module.css';

function NavBar() {
  return (
    <nav className={styles.nav}>
          <ul className={styles.navlist}>
            <li>
            <a className={styles.navlink} href="">All</a>
            </li>
            <li>
            <a className={styles.navlink} href="">Movies</a>
            </li>
            <li>
            <a className={styles.navlink} href="">Mixed</a>
            </li>
            <li>
            <a className={styles.navlink} href="">Podcasts</a>
            </li>
            <li>
            <a className={styles.navlink} href="">Music</a>
            </li>
            <li>
            <a className={styles.navlink} href="">Physcology</a>
            </li>
            <li>
            <a className={styles.navlink} href="">Documentery</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
            <li>
            <a className={styles.navlink} href="">History</a>
            </li>
        </ul>
    </nav>
  );
}

export default NavBar;  