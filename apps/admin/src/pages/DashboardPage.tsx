import { useTranslation } from "react-i18next";

export function DashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="admin-page">
      <h1 className="admin-page__title">{t("page_dashboard_title")}</h1>
      <p className="admin-page__intro">{t("dashboard_blurb")}</p>

      <p className="admin-callout">{t("dashboard_inbound_support_note")}</p>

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

      <p className="admin-page__footer">{t("dashboard_footer")}</p>
    </div>
  );
}
