import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { fetchRider, type RiderProfile } from "../lib/adminRegistryApi";

export function RiderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const [rider, setRider] = React.useState<RiderProfile | null>(null);
  const [loadErr, setLoadErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const r = await fetchRider(id);
        if (!cancelled) {
          setRider(r);
          setLoadErr(null);
        }
      } catch {
        if (!cancelled) {
          setLoadErr(t("registry_load_error"));
          setRider(null);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, t]);

  if (!id) {
    return (
      <div className="admin-page">
        <p>{t("registry_not_found")}</p>
      </div>
    );
  }

  if (loadErr || !rider) {
    return (
      <div className="admin-page">
        <Link className="admin-inline-link admin-detail-back" to="/riders">
          ← {t("common_back_list")}
        </Link>
        <p className="admin-page__error">{loadErr ?? t("registry_loading")}</p>
      </div>
    );
  }

  const langLabel =
    rider.preferredLanguage === "ar" ? t("riders_lang_ar") : t("riders_lang_en");

  return (
    <div className="admin-page admin-detail">
      <Link className="admin-inline-link admin-detail-back" to="/riders">
        ← {t("common_back_list")}
      </Link>

      <h1 className="admin-page__title">{rider.fullName}</h1>
      <p className="admin-page__intro">{t("riders_detail_intro")}</p>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("riders_section_profile")}</h2>
        <dl className="admin-detail-grid">
          <div>
            <dt>{t("riders_field_phone")}</dt>
            <dd dir="ltr">{rider.phone}</dd>
          </div>
          <div>
            <dt>{t("riders_field_email")}</dt>
            <dd>{rider.email ?? "—"}</dd>
          </div>
          <div>
            <dt>{t("riders_field_language")}</dt>
            <dd>{langLabel}</dd>
          </div>
          <div>
            <dt>{t("riders_field_rating")}</dt>
            <dd>{rider.ratingAvg.toFixed(1)}</dd>
          </div>
          <div>
            <dt>{t("riders_field_trips")}</dt>
            <dd>{rider.tripCount}</dd>
          </div>
          <div>
            <dt>{t("riders_field_joined")}</dt>
            <dd>
              {new Date(rider.createdAt).toLocaleString(i18n.language, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </dd>
          </div>
          <div className="admin-detail-grid__full">
            <dt>{t("riders_field_home")}</dt>
            <dd>{rider.homeAddress ?? "—"}</dd>
          </div>
          <div className="admin-detail-grid__full">
            <dt>{t("riders_field_work")}</dt>
            <dd>{rider.workAddress ?? "—"}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
