import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `admin-sidebar__link${isActive ? " admin-sidebar__link--active" : ""}`;

const NAV = [
  { to: "/dashboard", end: true, labelKey: "nav_dashboard", icon: "▣" },
  { to: "/drivers", labelKey: "nav_drivers", icon: "◆" },
  { to: "/riders", labelKey: "nav_riders", icon: "○" },
  { to: "/trips", labelKey: "nav_trips", icon: "⇄" },
  { to: "/support-chat", labelKey: "nav_support_live", icon: "✉" },
  { to: "/settings", labelKey: "nav_settings", icon: "⚙" },
] as const;

export function Sidebar() {
  const { t } = useTranslation();

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <div className="admin-sidebar__mark" aria-hidden>
          M
        </div>
        <div className="admin-sidebar__brand-text">
          <span className="admin-sidebar__brand-name">Megoo</span>
          <span className="admin-sidebar__brand-sub">{t("brand_sub")}</span>
        </div>
      </div>
      <nav className="admin-sidebar__nav" aria-label="Main">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} className={linkClass} end={"end" in item ? item.end : false}>
            <span className="admin-sidebar__icon" aria-hidden>
              {item.icon}
            </span>
            <span>{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
