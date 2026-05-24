import * as React from "react";
import { useTranslation } from "react-i18next";

import { getMegooConnectionInfo } from "../lib/megooApiClient";
import { setAdminLanguage } from "../i18n/config";

export function SettingsPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language.startsWith("ar");

  const [{ apiBase, tokenPreview }] = React.useState(() => getMegooConnectionInfo());
  const tz = React.useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "—",
    [],
  );

  return (
    <div className="admin-page admin-settings">
      <h1 className="admin-page__title">{t("page_settings_title")}</h1>
      <p className="admin-page__intro">{t("settings_blurb")}</p>

      <section className="admin-settings__section">
        <h2 className="admin-settings__heading">{t("settings_section_docs")}</h2>
        <p className="admin-settings__hint">{t("doc_hint")}</p>
      </section>

      <section className="admin-settings__section">
        <h2 className="admin-settings__heading">{t("settings_section_language")}</h2>
        <p className="admin-settings__hint">{t("settings_language_intro")}</p>
        <div className="admin-settings__lang-row" role="radiogroup" aria-label={t("settings_section_language")}>
          <label className={`admin-settings__lang-option${!isAr ? " admin-settings__lang-option--on" : ""}`}>
            <input
              type="radio"
              name="admin-lang"
              checked={!isAr}
              onChange={() => void setAdminLanguage("en")}
            />
            <span>{t("settings_lang_en")}</span>
          </label>
          <label className={`admin-settings__lang-option${isAr ? " admin-settings__lang-option--on" : ""}`}>
            <input
              type="radio"
              name="admin-lang"
              checked={isAr}
              onChange={() => void setAdminLanguage("ar")}
            />
            <span>{t("settings_lang_ar")}</span>
          </label>
        </div>
      </section>

      <section className="admin-settings__section">
        <h2 className="admin-settings__heading">{t("settings_section_connection")}</h2>
        <p className="admin-settings__hint">{t("settings_connection_intro")}</p>
        <dl className="admin-settings__kv">
          <div>
            <dt>{t("settings_api_url_label")}</dt>
            <dd>
              <code className="admin-settings__code">{apiBase}</code>
            </dd>
          </div>
          <div>
            <dt>{t("settings_admin_token_label")}</dt>
            <dd>
              <code className="admin-settings__code">{tokenPreview}</code>
            </dd>
          </div>
          <div>
            <dt>{t("settings_timezone_label")}</dt>
            <dd>{tz}</dd>
          </div>
        </dl>
        <p className="admin-settings__footnote">{t("settings_connection_footer")}</p>
      </section>

      <section className="admin-settings__section">
        <h2 className="admin-settings__heading">{t("settings_section_marketplace")}</h2>
        <p className="admin-settings__hint">{t("settings_marketplace_intro")}</p>
        <label className="admin-field">
          <span className="admin-field__label">{t("settings_surge_label")}</span>
          <input className="admin-field__input" type="text" readOnly value={t("settings_surge_ph")} />
        </label>
        <label className="admin-field">
          <span className="admin-field__label">{t("settings_commission_label")}</span>
          <input className="admin-field__input" type="text" readOnly value={t("settings_commission_ph")} />
        </label>
      </section>

      <section className="admin-settings__section">
        <h2 className="admin-settings__heading">{t("settings_section_notifications")}</h2>
        <p className="admin-settings__hint">{t("settings_notifications_intro")}</p>
        <ul className="admin-settings__list">
          <li>{t("settings_notifications_stub_1")}</li>
          <li>{t("settings_notifications_stub_2")}</li>
        </ul>
      </section>

      <p className="admin-page__footer">{t("settings_footer_pilot")}</p>
    </div>
  );
}
