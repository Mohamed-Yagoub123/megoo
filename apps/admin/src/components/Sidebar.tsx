import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `admin-sidebar__link${isActive ? " admin-sidebar__link--active" : ""}`;

export function Sidebar() {
  const { t } = useTranslation();

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">{t("brand")}</div>
      <nav className="admin-sidebar__nav" aria-label="Main">
        <NavLink to="/dashboard" className={linkClass} end>
          {t("nav_dashboard")}
        </NavLink>
        <NavLink to="/drivers" className={linkClass}>
          {t("nav_drivers")}
        </NavLink>
        <NavLink to="/riders" className={linkClass}>
          {t("nav_riders")}
        </NavLink>
        <NavLink to="/trips" className={linkClass}>
          {t("nav_trips")}
        </NavLink>
        <NavLink to="/support-chat" className={linkClass}>
          {t("nav_support_live")}
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          {t("nav_settings")}
        </NavLink>
      </nav>
    </aside>
  );
}
