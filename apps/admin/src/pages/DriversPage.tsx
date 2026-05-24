import * as React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { fetchDriverSummaries, type DriverSummary, type KycStatus } from "../lib/adminRegistryApi";

function kycPillClass(s: KycStatus): string {
  if (s === "approved") return "admin-pill admin-pill--ok";
  if (s === "rejected") return "admin-pill admin-pill--bad";
  return "admin-pill admin-pill--warn";
}

function kycLabel(s: KycStatus, t: (k: string) => string): string {
  if (s === "approved") return t("drivers_kyc_approved");
  if (s === "rejected") return t("drivers_kyc_rejected");
  return t("drivers_kyc_pending");
}

export function DriversPage() {
  const { t, i18n } = useTranslation();
  const [rows, setRows] = React.useState<DriverSummary[] | null>(null);
  const [err, setErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await fetchDriverSummaries();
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
      <h1 className="admin-page__title">{t("page_drivers_title")}</h1>
      <p className="admin-page__intro">{t("drivers_blurb")}</p>

      {err ? <p className="admin-page__error">{err}</p> : null}

      {rows === null ? (
        <p className="admin-page__intro">{t("registry_loading")}</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t("drivers_table_head_name")}</th>
                <th>{t("drivers_table_head_phone")}</th>
                <th>{t("drivers_table_head_vehicle")}</th>
                <th>{t("drivers_table_head_plate")}</th>
                <th>{t("drivers_table_head_status")}</th>
                <th>{t("drivers_table_head_submitted")}</th>
                <th>{t("drivers_table_head_docs")}</th>
                <th>{t("drivers_table_head_action")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={8}>
                    <div className="admin-empty">{t("drivers_empty")}</div>
                  </td>
                </tr>
              ) : (
                rows.map((d) => (
                  <tr key={d.id}>
                    <td>
                      <Link className="admin-inline-link" to={`/drivers/${d.id}`}>
                        {d.fullName}
                      </Link>
                    </td>
                    <td dir="ltr">{d.phone}</td>
                    <td>
                      {d.vehicleMake} {d.vehicleModel}
                    </td>
                    <td dir="auto">{d.plate}</td>
                    <td>
                      <span className={kycPillClass(d.kycStatus)}>{kycLabel(d.kycStatus, t)}</span>
                    </td>
                    <td>
                      {new Date(d.submittedAt).toLocaleString(i18n.language, {
                        dateStyle: "medium",
                      })}
                    </td>
                    <td>{d.documentCount}</td>
                    <td>
                      <Link className="admin-btn-primary admin-btn-primary--sm" to={`/drivers/${d.id}`}>
                        {t("drivers_open_profile")}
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
