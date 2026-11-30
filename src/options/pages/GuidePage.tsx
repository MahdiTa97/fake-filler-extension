import React, { useState } from "react";

import DataGenerator from "src/common/data-generator";
import { t, useLocale } from "src/common/ui-i18n";
import { openTestPage } from "src/options/data";
import Button from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { Accordion, Badge, Card, PageHeader } from "src/options/components/ui/Layout";

const generator = new DataGenerator();

interface TypeRow {
  id: string;
  label: string;
  persian?: boolean;
  sample: () => string;
}

const typeRows: TypeRow[] = [
  { id: "first-name", label: "fieldTypes.first-name", sample: () => generator.firstName() },
  { id: "last-name", label: "fieldTypes.last-name", sample: () => generator.lastName() },
  { id: "full-name", label: "fieldTypes.full-name", sample: () => `${generator.firstName()} ${generator.lastName()}` },
  {
    id: "iran-national-id",
    label: "fieldTypes.iran-national-id",
    persian: true,
    sample: () => generator.iranNationalId(),
  },
  { id: "persian-date", label: "fieldTypes.persian-date", persian: true, sample: () => generator.persianDate() },
  {
    id: "persian-postal-code",
    label: "fieldTypes.persian-postal-code",
    persian: true,
    sample: () => generator.persianPostalCode(),
  },
  { id: "persian-city", label: "fieldTypes.persian-city", persian: true, sample: () => generator.persianCity() },
  {
    id: "persian-province",
    label: "fieldTypes.persian-province",
    persian: true,
    sample: () => generator.persianProvince(),
  },
  {
    id: "persian-address",
    label: "fieldTypes.persian-address",
    persian: true,
    sample: () => generator.persianAddress(),
  },
  { id: "telephone", label: "fieldTypes.telephone", sample: () => generator.phoneNumber() },
  {
    id: "email",
    label: "fieldTypes.email",
    sample: () => `${generator.scrambledWord(4, 8)}.${generator.randomNumber(10, 99)}@mailinator.com`,
  },
  { id: "text", label: "fieldTypes.text", sample: () => generator.phrase(60) },
  { id: "url", label: "fieldTypes.url", sample: () => generator.website() },
];

function buildSamples(): Record<string, string> {
  const samples: Record<string, string> = {};
  typeRows.forEach((row) => {
    samples[row.id] = row.sample();
  });
  return samples;
}

export default function GuidePage() {
  useLocale();
  const [samples, setSamples] = useState<Record<string, string>>(buildSamples);

  function regenerate(id: string) {
    setSamples((current) => ({ ...current, [id]: typeRows.filter((row) => row.id === id)[0].sample() }));
  }

  const faq = [
    { id: "faq1", question: t("guide.faq1Q"), answer: t("guide.faq1A") },
    { id: "faq2", question: t("guide.faq2Q"), answer: t("guide.faq2A") },
    { id: "faq3", question: t("guide.faq3Q"), answer: t("guide.faq3A") },
    { id: "faq4", question: t("guide.faq4Q"), answer: t("guide.faq4A") },
    { id: "faq5", question: t("guide.faq5Q"), answer: t("guide.faq5A") },
  ];

  return (
    <>
      <PageHeader
        title={t("guide.title")}
        subtitle={t("guide.subtitle")}
        actions={
          <Button variant="primary" icon="play" onClick={openTestPage}>
            {t("guide.testPageCta")}
          </Button>
        }
      />

      <div className="ff-grid ff-grid--3 ff-guide-steps">
        {[
          { n: 1, title: t("guide.step1"), body: t("guide.step1Body") },
          { n: 2, title: t("guide.step2"), body: t("guide.step2Body") },
          { n: 3, title: t("guide.step3"), body: t("guide.step3Body") },
        ].map((step) => (
          <div className="ff-guide-step" key={step.n}>
            <span className="ff-guide-step__number">{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </div>

      <Card title={t("guide.matchingTitle")}>
        <p className="ff-prose">{t("guide.matchingBody")}</p>
        <div className="ff-example">
          <span className="ff-example__label">{t("guide.matchingExample")}</span>
          <p>{t("guide.matchingExampleBody")}</p>
        </div>
      </Card>

      <Card
        title={t("guide.typesTitle")}
        description={t("guide.typesBody")}
        actions={
          <Button size="sm" icon="refresh" onClick={() => setSamples(buildSamples())}>
            {t("fieldForm.previewAgain")}
          </Button>
        }
      >
        <ul className="ff-type-list">
          {typeRows.map((row) => (
            <li className="ff-type-row" key={row.id}>
              <div className="ff-type-row__label">
                <span>{t(row.label as "fieldTypes.first-name")}</span>
                {row.persian && <Badge tone="accent">{t("fieldForm.typePersian")}</Badge>}
              </div>
              <div className="ff-type-row__sample u-mono" dir="auto">
                {samples[row.id]}
              </div>
              <button
                type="button"
                className="ff-btn ff-btn--ghost ff-btn--icon-only ff-icon-btn ff-btn--sm"
                onClick={() => regenerate(row.id)}
                aria-label={`${t("fieldForm.previewAgain")}: ${t(row.label as "fieldTypes.first-name")}`}
                title={t("fieldForm.previewAgain")}
              >
                <Icon name="refresh" size={15} />
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card title={t("guide.profilesTitle")}>
        <p className="ff-prose">{t("guide.profilesBody")}</p>
      </Card>

      <div className="ff-note ff-note--accent">
        <Icon name="lock" size={18} />
        <div>
          <p className="ff-note__title">{t("guide.privacyTitle")}</p>
          <p>{t("guide.privacyBody")}</p>
        </div>
      </div>

      <section className="ff-guide-faq">
        <h2 className="ff-section-heading">{t("guide.faqTitle")}</h2>
        <Accordion items={faq} />
      </section>
    </>
  );
}
