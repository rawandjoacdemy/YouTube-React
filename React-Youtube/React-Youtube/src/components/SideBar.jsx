import styles from "./SideBar.module.css";
import { MdHome } from "react-icons/md";
import { MdVideocam } from "react-icons/md";
import { MdPerson } from "react-icons/md";
import { MdSubscriptions , MdList} from "react-icons/md";

function SideBar() {
  return (
    <aside className={styles.sidebar}>
      <ul className={styles.sidebarlist}>
        <li>
          <a className={styles.sidebaricons} href="/" title="Home">
            <MdHome size={30} color="white" />
            <span>Home</span>
          </a>
        </li>
        <li>
          <a
            className={styles.sidebaricons}
            href="#shortscontainer"
            title="Home"
          >
            <MdVideocam size={30} color="white" />
            <span>Shorts</span>
          </a>
        </li>
        <li>
          <a
            className={styles.sidebaricons}
            href=""
            title="Home"
          >
            <MdSubscriptions size={30} color="white" />
            <span>Subscriptions</span>
          </a>
        </li>
        <li>
          <a className={styles.sidebaricons} href="/profile" title="You">
            <MdPerson size={30} color="white" />
            <span>You</span>
          </a>
        </li>
        <li>
          <a className={styles.sidebaricons} href="/list" title="You">
            <MdList size={30} color="white" />
            <span>My List</span>
          </a>
        </li>
      </ul>
    </aside>
  );
}

export default SideBar;
