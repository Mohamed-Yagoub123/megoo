import * as React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { fetchRiderSummaries, type RiderSummary } from "../lib/adminRegistryApi";

export function RidersPage() {
  const { t, i18n } = useTranslation();
  const [rows, setRows] = React.useState<RiderSummary[] | null>(null);
  const [err, setErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await fetchRiderSummaries();
        if (!cancelled) {
          setRows(list);
          setErr(null);
        }
      } catch {
        if (!cancelled) {
          setErr(t("registry_load_error"));
          setRows([]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [t]);

  return (
    <div className="admin-page">
      <h1 className="admin-page__title">{t("page_riders_title")}</h1>
      <p className="admin-page__intro">{t("riders_blurb")}</p>

      {err ? <p className="admin-page__error">{err}</p> : null}

      {rows === null ? (
        <p className="admin-page__intro">{t("registry_loading")}</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("riders_table_head_name")}</th>
                <th>{t("riders_table_head_phone")}</th>
                <th>{t("riders_table_head_rating")}</th>
                <th>{t("riders_table_head_trips")}</th>
                <th>{t("riders_table_head_joined")}</th>
                <th>{t("drivers_table_head_action")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div className="admin-empty">{t("riders_empty")}</div>
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <Link className="admin-inline-link" to={`/riders/${r.id}`}>
                        {r.fullName}
                      </Link>
                    </td>
                    <td dir="ltr">{r.phone}</td>
                    <td>{r.ratingAvg.toFixed(1)}</td>
                    <td>{r.tripCount}</td>
                    <td>
                      {new Date(r.createdAt).toLocaleString(i18n.language, {
                        dateStyle: "medium",
                      })}
                    </td>
                    <td>
                      <Link className="admin-btn-primary admin-btn-primary--sm" to={`/riders/${r.id}`}>
                        {t("riders_open_profile")}
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <p className="admin-page__footer">{t("registry_dev_note")}</p>
    </div>
  );
}
