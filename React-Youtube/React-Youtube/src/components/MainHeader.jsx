import { IoMenu } from "react-icons/io5";
import style from "./SideBar.module.css";
import { useState } from "react";
import { FaYoutube } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdPerson } from "react-icons/md";
import styles from "./MainHeader.module.css";
import SearchBar from "./SearchBar";

export default function MainHeader({ onSearch }) {
  function handleInputChange(searchText) {
    onSearch(searchText);
  }

  function handleMenuClick() {
    const sidebar = document.querySelector(`.${style.sidebar}`);
    const sidebarList = document.querySelector(`.${style.sidebarlist}`);
    const sidebarIconsSpan = document.querySelectorAll(`.${style.sidebaricons} span`);
    const sidebarIcons = document.querySelector(`.${style.sidebaricons}`);

    sidebarIcons.classList.toggle(style.closeSideBarIcons);
    sidebar.classList.toggle(style.closeSideBar);
    sidebarList.classList.toggle(style.closeSideBarList);
    
    sidebarIconsSpan.forEach((span) => {
      span.style.display = span.style.display === "none" ? "inline" : "none";
    });
  }

  return (
    <header className={styles.headercontainer}>
      <div className={styles.left}>
        <button id="menu" onClick={handleMenuClick} style={{background: "none", border:"none"}}>
          <IoMenu size={24} />
        </button>
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            marginLeft: "10px",
          }}
        >
          <FaYoutube size={28} color="red" className={styles.icon}/>
          <span className={styles.logo}>Youtube</span>
        </a>
      </div>

      <SearchBar onSearch={handleInputChange} />

      {/* Right section: buttons */}
      <div className={styles.right}>
        <button className={styles.createbutton}>+ Create</button>

        <a className={styles.notification} href="#">
          <IoMdNotificationsOutline size={24} color="white" />
        </a>

        <a href="#" className={styles.profilebutton}>
          <MdPerson size={28} color="white" />
        </a>
      </div>
    </header>
  );
}
