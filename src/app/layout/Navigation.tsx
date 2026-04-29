import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.css";

const links = [
  { to: "/dashboard", label: "대시보드" },
  { to: "/projects", label: "프로젝트" },
  { to: "/members", label: "팀원" },
];

export function Navigation() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink className={styles.brand} to="/dashboard">
          Mini PMS
        </NavLink>
        <nav className={styles.nav} aria-label="주요 화면">
          {links.map((link) => (
            <NavLink
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
