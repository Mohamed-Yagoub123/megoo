import * as React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  fetchRiderTripLeaders,
  fetchTrips,
  MegooAdminFetchError,
  type RiderTripLeader,
  type TripStatus,
  type TripSummary,
} from "../lib/adminTripsApi";

const ALL_STATUSES: (TripStatus | "all")[] = [
  "all",
  "requested",
  "matched",
  "driver_en_route",
  "arrived",
  "in_progress",
  "completed",
  "cancelled",
];

function statusPillClass(s: TripSummary["status"]): string {
  if (s === "completed") return "admin-pill admin-pill--ok";
  if (s === "cancelled") return "admin-pill admin-pill--bad";
  if (s === "in_progress" || s === "driver_en_route" || s === "arrived") return "admin-pill admin-pill--warn";
  return "admin-pill admin-pill--muted";
}

export function TripsPage() {
  const { t, i18n } = useTranslation();
  const [trips, setTrips] = React.useState<TripSummary[] | null>(null);
  const [leaders, setLeaders] = React.useState<RiderTripLeader[] | null>(null);
  const [err, setErr] = React.useState<string | null>(null);
  const [leaderErr, setLeaderErr] = React.useState<string | null>(null);
  const [statusFilter, setStatusFilter] = React.useState<TripStatus | "all">("all");
  const [safetyOnly, setSafetyOnly] = React.useState(false);

  const load = React.useCallback(async () => {
    const [trSettled, lbSettled] = await Promise.allSettled([
      fetchTrips({ status: statusFilter, safetyOnly }),
      fetchRiderTripLeaders(),
    ]);

    if (trSettled.status === "fulfilled") {
      setTrips(trSettled.value);
      setErr(null);
    } else {
      setTrips([]);
      const reason = trSettled.reason;
      if (reason instanceof MegooAdminFetchError && reason.status === 401) {
        setErr(t("admin_err_unauthorized"));
      } else {
        setErr(t("registry_load_error"));
      }
    }

    if (lbSettled.status === "fulfilled") {
      setLeaders(lbSettled.value);
      setLeaderErr(null);
    } else {
      setLeaders([]);
      setLeaderErr(t("trips_leaderboard_load_error"));
    }
  }, [statusFilter, safetyOnly, t]);

  React.useEffect(() => {
    void load();
  }, [load]);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      void load();
    }, 5000);
    return () => window.clearInterval(id);
  }, [load]);

  const statusLabel = (s: TripSummary["status"]) => t(`trip_status_${s}`);

  return (
    <div className="admin-page">
      <h1 className="admin-page__title">{t("page_trips_title")}</h1>
      <p className="admin-page__intro">{t("trips_blurb")}</p>

      {err ? <p className="admin-page__error">{err}</p> : null}

      <section className="admin-detail-section admin-trip-leaders-block">
        <h2 className="admin-detail-section__title">{t("trips_leaderboard_title")}</h2>
        <p className="admin-page__intro">{t("trips_leaderboard_intro")}</p>
        {leaders === null ? (
          <p>{t("registry_loading")}</p>
        ) : leaderErr ? (
          <p className="admin-page__error">{leaderErr}</p>
        ) : leaders.length === 0 ? (
          <div className="admin-empty">{t("trips_leaderboard_empty")}</div>
        ) : (
          <div className="admin-table-wrap admin-table-wrap--nested">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t("riders_table_head_name")}</th>
                  <th>{t("riders_table_head_phone")}</th>
                  <th>{t("trips_leaderboard_col_count")}</th>
                  <th>{t("drivers_table_head_action")}</th>
                </tr>
              </thead>
              <tbody>
                {leaders.map((row, idx) => (
                  <tr key={row.riderId}>
                    <td>{idx + 1}</td>
                    <td>
                      <Link className="admin-inline-link" to={`/riders/${row.riderId}`}>
                        {row.riderName}
                      </Link>
                    </td>
                    <td dir="ltr">{row.riderPhone}</td>
                    <td>
                      <strong>{row.completedTrips}</strong>
                    </td>
                    <td>
                      <Link className="admin-btn-primary admin-btn-primary--sm" to={`/riders/${row.riderId}`}>
                        {t("riders_open_profile")}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("trips_monitor_title")}</h2>
        <p className="admin-page__intro">{t("trips_monitor_intro")}</p>

        <div className="admin-trip-filters">
          <label className="admin-trip-filter">
            <span className="admin-field__label">{t("trips_filter_status")}</span>
            <select
              className="admin-trip-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as TripStatus | "all")}
            >
              {ALL_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === "all" ? t("trips_filter_all") : t(`trip_status_${s}`)}
                </option>
              ))}
            </select>
          </label>
          <label className="admin-trip-filter admin-trip-filter--check">
            <input type="checkbox" checked={safetyOnly} onChange={(e) => setSafetyOnly(e.target.checked)} />
            <span>{t("trips_filter_safety_only")}</span>
          </label>
        </div>

        {trips === null ? (
          <p>{t("registry_loading")}</p>
        ) : trips.length === 0 ? (
          <div className="admin-empty">{t("trips_empty_filtered")}</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>{t("trip_col_id")}</th>
                  <th>{t("trip_col_status")}</th>
                  <th>{t("riders_table_head_name")}</th>
                  <th>{t("drivers_table_head_name")}</th>
                  <th>{t("trip_field_pickup")}</th>
                  <th>{t("trip_field_dropoff")}</th>
                  <th>{t("trip_field_updated")}</th>
                  <th>{t("trip_col_safety")}</th>
                  <th>{t("drivers_table_head_action")}</th>
                </tr>
              </thead>
              <tbody>
                {trips.map((tr) => (
                  <tr key={tr.id}>
                    <td>
                      <Link className="admin-inline-link" to={`/trips/${tr.id}`}>
                        {tr.id}
                      </Link>
                    </td>
                    <td>
                      <span className={statusPillClass(tr.status)}>{statusLabel(tr.status)}</span>
                    </td>
                    <td>{tr.riderName}</td>
                    <td>{tr.driverName ?? "—"}</td>
                    <td>{tr.pickupLabel}</td>
                    <td>{tr.dropoffLabel}</td>
                    <td>
                      {new Date(tr.updatedAt).toLocaleString(i18n.language, {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </td>
                    <td>{tr.safetyFlag ? t("trip_safety_yes") : t("trip_safety_no")}</td>
                    <td>
                      <Link className="admin-btn-primary admin-btn-primary--sm" to={`/trips/${tr.id}`}>
                        {t("trip_open_detail")}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="admin-page__footer">{t("trips_registry_footer")}</p>
    </div>
  );
}
