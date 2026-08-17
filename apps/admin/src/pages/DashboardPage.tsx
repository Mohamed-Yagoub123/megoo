import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function DashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="admin-page">
      <h1 className="admin-page__title">{t("page_dashboard_title")}</h1>

      <div className="admin-metrics">
        <article className="admin-card">
          <div className="admin-card__label">{t("dashboard_card_trips_today")}</div>
          <div className="admin-card__value">{t("dashboard_metric_stub")}</div>
        </article>
        <article className="admin-card">
          <div className="admin-card__label">{t("dashboard_card_gmv")}</div>
          <div className="admin-card__value">{t("dashboard_metric_stub")}</div>
        </article>
        <article className="admin-card">
          <div className="admin-card__label">{t("dashboard_card_online_drivers")}</div>
          <div className="admin-card__value">{t("dashboard_metric_stub")}</div>
        </article>
        <article className="admin-card">
          <div className="admin-card__label">{t("dashboard_card_kyc_queue")}</div>
          <div className="admin-card__value">{t("dashboard_metric_stub")}</div>
        </article>
      </div>

      <div className="admin-quick-links">
        <Link to="/drivers" className="admin-quick-link">
          <span className="admin-quick-link__title">{t("dashboard_quick_kyc_title")}</span>
          <span className="admin-quick-link__sub">{t("dashboard_quick_kyc_sub")}</span>
        </Link>
        <Link to="/trips" className="admin-quick-link">
          <span className="admin-quick-link__title">{t("dashboard_quick_trips_title")}</span>
          <span className="admin-quick-link__sub">{t("dashboard_quick_trips_sub")}</span>
        </Link>
        <Link to="/support-chat" className="admin-quick-link">
          <span className="admin-quick-link__title">{t("dashboard_quick_chat_title")}</span>
          <span className="admin-quick-link__sub">{t("dashboard_quick_chat_sub")}</span>
        </Link>
      </div>
    </div>
  );
}
