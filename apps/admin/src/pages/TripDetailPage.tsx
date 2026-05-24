import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { fetchTrip, type TripDetail } from "../lib/adminTripsApi";

export function TripDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const [trip, setTrip] = React.useState<TripDetail | null>(null);
  const [loadErr, setLoadErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const tr = await fetchTrip(id);
        if (!cancelled) {
          setTrip(tr);
          setLoadErr(null);
        }
      } catch {
        if (!cancelled) {
          setLoadErr(t("registry_load_error"));
          setTrip(null);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, t]);

  const ar = i18n.language.startsWith("ar");

  const statusLabel = (s: TripDetail["status"]) => t(`trip_status_${s}`);

  if (!id) {
    return (
      <div className="admin-page">
        <p>{t("registry_not_found")}</p>
      </div>
    );
  }

  if (loadErr || !trip) {
    return (
      <div className="admin-page">
        <Link className="admin-inline-link admin-detail-back" to="/trips">
          ← {t("common_back_list")}
        </Link>
        <p className="admin-page__error">{loadErr ?? t("registry_loading")}</p>
      </div>
    );
  }

  return (
    <div className="admin-page admin-detail">
      <Link className="admin-inline-link admin-detail-back" to="/trips">
        ← {t("common_back_list")}
      </Link>

      <h1 className="admin-page__title">
        {t("trip_detail_title")}: {trip.id}
      </h1>
      <p className="admin-page__intro">
        <span className="admin-pill admin-pill--muted">{statusLabel(trip.status)}</span>
        {trip.safetyFlag ? (
          <span className="admin-pill admin-pill--bad">{t("trip_safety_flagged")}</span>
        ) : null}
      </p>

      {trip.safetyFlag && trip.safetyNote ? (
        <div className="admin-trip-safety-banner">
          <strong>{t("trip_safety_note_label")}</strong> {trip.safetyNote}
        </div>
      ) : null}

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("trip_section_route")}</h2>
        <dl className="admin-detail-grid">
          <div>
            <dt>{t("trip_field_pickup")}</dt>
            <dd>{trip.pickupLabel}</dd>
          </div>
          <div>
            <dt>{t("trip_field_dropoff")}</dt>
            <dd>{trip.dropoffLabel}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_city")}</dt>
            <dd>{trip.city}</dd>
          </div>
          <div>
            <dt>{t("trip_field_fare")}</dt>
            <dd>
              {trip.fareSdg.toLocaleString(i18n.language)} {t("trip_currency_sdg")}
            </dd>
          </div>
          <div>
            <dt>{t("trip_field_distance")}</dt>
            <dd>
              {trip.distanceKm > 0 ? `${trip.distanceKm} km` : "—"}
            </dd>
          </div>
          <div>
            <dt>{t("trip_field_requested")}</dt>
            <dd>
              {new Date(trip.requestedAt).toLocaleString(i18n.language, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </dd>
          </div>
          <div>
            <dt>{t("trip_field_updated")}</dt>
            <dd>
              {new Date(trip.updatedAt).toLocaleString(i18n.language, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </dd>
          </div>
        </dl>
      </section>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("trip_section_people")}</h2>
        <dl className="admin-detail-grid">
          <div>
            <dt>{t("riders_table_head_name")}</dt>
            <dd>
              <Link className="admin-inline-link" to={`/riders/${trip.riderId}`}>
                {trip.riderName}
              </Link>
            </dd>
          </div>
          <div>
            <dt>{t("riders_field_phone")}</dt>
            <dd dir="ltr">{trip.riderPhone}</dd>
          </div>
          <div>
            <dt>{t("drivers_table_head_name")}</dt>
            <dd>
              {trip.driverId && trip.driverName ? (
                <Link className="admin-inline-link" to={`/drivers/${trip.driverId}`}>
                  {trip.driverName}
                </Link>
              ) : (
                "—"
              )}
            </dd>
          </div>
        </dl>
      </section>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("trip_section_timeline")}</h2>
        <p className="admin-page__intro admin-trip-tracking-hint">{t("trip_timeline_hint")}</p>
        <ol className="admin-trip-timeline">
          {trip.timeline.map((ev, i) => (
            <li key={`${ev.at}-${i}`}>
              <time dateTime={ev.at}>
                {new Date(ev.at).toLocaleString(i18n.language, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </time>
              <span>{ar ? ev.descriptionAr : ev.descriptionEn}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
