import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  fetchDriver,
  patchDriverKyc,
  type DriverProfile,
  type KycStatus,
} from "../lib/adminRegistryApi";

function kycPillClass(s: KycStatus): string {
  if (s === "approved") return "admin-pill admin-pill--ok";
  if (s === "rejected") return "admin-pill admin-pill--bad";
  return "admin-pill admin-pill--warn";
}

export function DriverDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const [driver, setDriver] = React.useState<DriverProfile | null>(null);
  const [loadErr, setLoadErr] = React.useState<string | null>(null);
  const [note, setNote] = React.useState("");
  const [actionErr, setActionErr] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const load = React.useCallback(async () => {
    if (!id) return;
    try {
      const d = await fetchDriver(id);
      setDriver(d);
      setLoadErr(null);
      setNote(d.kycReviewNote ?? "");
    } catch {
      setLoadErr(t("registry_load_error"));
      setDriver(null);
    }
  }, [id, t]);

  React.useEffect(() => {
    void load();
  }, [load]);

  const runKyc = async (status: KycStatus) => {
    if (!id) return;
    setBusy(true);
    setActionErr(null);
    try {
      const d = await patchDriverKyc(id, {
        status,
        note: note.trim() === "" ? undefined : note.trim(),
      });
      setDriver(d);
    } catch {
      setActionErr(t("registry_action_error"));
    } finally {
      setBusy(false);
    }
  };

  const ar = i18n.language.startsWith("ar");

  if (!id) {
    return (
      <div className="admin-page">
        <p>{t("registry_not_found")}</p>
      </div>
    );
  }

  if (loadErr || !driver) {
    return (
      <div className="admin-page">
        <Link className="admin-inline-link admin-detail-back" to="/drivers">
          ← {t("common_back_list")}
        </Link>
        <p className="admin-page__error">{loadErr ?? t("registry_loading")}</p>
      </div>
    );
  }

  return (
    <div className="admin-page admin-detail">
      <Link className="admin-inline-link admin-detail-back" to="/drivers">
        ← {t("common_back_list")}
      </Link>

      <h1 className="admin-page__title">{driver.fullName}</h1>
      <p className="admin-page__intro">
        <span className={kycPillClass(driver.kycStatus)}>
          {driver.kycStatus === "approved"
            ? t("drivers_kyc_approved")
            : driver.kycStatus === "rejected"
              ? t("drivers_kyc_rejected")
              : t("drivers_kyc_pending")}
        </span>
        {driver.isOnline ? (
          <span className="admin-pill admin-pill--ok admin-detail-online">{t("drivers_badge_online")}</span>
        ) : (
          <span className="admin-pill admin-detail-offline">{t("drivers_badge_offline")}</span>
        )}
      </p>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("drivers_section_profile")}</h2>
        <dl className="admin-detail-grid">
          <div>
            <dt>{t("drivers_field_phone")}</dt>
            <dd dir="ltr">{driver.phone}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_email")}</dt>
            <dd>{driver.email ?? "—"}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_city")}</dt>
            <dd>{driver.city}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_vehicle")}</dt>
            <dd>
              {driver.vehicleMake} {driver.vehicleModel}
            </dd>
          </div>
          <div>
            <dt>{t("drivers_field_plate")}</dt>
            <dd>{driver.plate}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_rating")}</dt>
            <dd>{driver.ratingAvg.toFixed(1)}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_trips")}</dt>
            <dd>{driver.tripCount}</dd>
          </div>
          <div>
            <dt>{t("drivers_field_submitted")}</dt>
            <dd>
              {new Date(driver.submittedAt).toLocaleString(i18n.language, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </dd>
          </div>
        </dl>
      </section>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("drivers_section_documents")}</h2>
        <div className="admin-doc-grid">
          {driver.documents.map((doc) => (
            <article key={doc.id} className="admin-doc-card">
              <div className="admin-doc-card__meta">
                <span className="admin-doc-card__kind">{ar ? doc.labelAr : doc.labelEn}</span>
                <time dateTime={doc.uploadedAt}>
                  {new Date(doc.uploadedAt).toLocaleDateString(i18n.language)}
                </time>
              </div>
              <a className="admin-doc-card__thumb-wrap" href={doc.url} target="_blank" rel="noreferrer">
                <img className="admin-doc-card__thumb" src={doc.url} alt="" loading="lazy" />
              </a>
              <a className="admin-inline-link admin-doc-card__open" href={doc.url} target="_blank" rel="noreferrer">
                {t("drivers_doc_open")}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-detail-section">
        <h2 className="admin-detail-section__title">{t("drivers_section_kyc")}</h2>
        {driver.kycReviewNote ? (
          <p className="admin-detail-note">
            <strong>{t("drivers_field_review_note")}</strong> {driver.kycReviewNote}
          </p>
        ) : null}

        <label className="admin-field admin-detail-note-field">
          <span className="admin-field__label">{t("drivers_kyc_note_label")}</span>
          <textarea
            className="admin-detail-textarea"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t("drivers_kyc_note_ph")}
          />
        </label>

        {actionErr ? <p className="admin-page__error">{actionErr}</p> : null}

        <div className="admin-detail-actions">
          <button type="button" className="admin-btn-primary admin-btn-primary--success" disabled={busy} onClick={() => void runKyc("approved")}>
            {t("drivers_kyc_approve")}
          </button>
          <button type="button" className="admin-btn-primary admin-btn-primary--danger" disabled={busy} onClick={() => void runKyc("rejected")}>
            {t("drivers_kyc_reject")}
          </button>
          <button type="button" className="admin-btn-secondary" disabled={busy} onClick={() => void runKyc("pending")}>
            {t("drivers_kyc_mark_pending")}
          </button>
        </div>
      </section>
    </div>
  );
}
