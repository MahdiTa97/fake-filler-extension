import React, { useEffect, useMemo, useState } from "react";

import { t } from "src/common/i18n";
import { ICustomField, CustomFieldTypes } from "src/types";
import Button from "src/options/components/ui/Button";
import Icon from "src/options/components/ui/Icon";
import { ChipInput, Field, Select, TextInput } from "src/options/components/ui/Form";
import { Modal } from "src/options/components/ui/Modal";
import { Badge } from "src/options/components/ui/Layout";
import {
  DATA_TYPE_GROUPS,
  FieldDraft,
  draftFromField,
  emptyDraft,
  fieldFromDraft,
  isPersianType,
  isValidPattern,
  sampleForField,
} from "src/options/field-model";

interface Props {
  open: boolean;
  field: ICustomField | null;
  onClose: () => void;
  onSave: (field: ICustomField, isNew: boolean) => void;
}

const groupLabels: Record<string, string> = {
  persian: "fieldForm.typePersian",
  human: "fieldForm.typeHuman",
  other: "fieldForm.typeOther",
};

function validate(draft: FieldDraft): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!draft.name.trim()) {
    errors.name = t("validation.name");
  }
  if (draft.match.length === 0) {
    errors.match = t("validation.match");
  }

  const min = parseInt(draft.min, 10);
  const max = parseInt(draft.max, 10);

  if (draft.type === "number" || draft.type === "text") {
    if (draft.min && Number.isNaN(min)) errors.min = t("validation.number");
    if (draft.max && Number.isNaN(max)) errors.max = t("validation.number");
    if (!Number.isNaN(min) && !Number.isNaN(max) && max < min) errors.max = t("validation.minMax");
  }

  if (draft.type === "text" && draft.maxLength && parseInt(draft.maxLength, 10) < 1) {
    errors.maxLength = t("validation.positive");
  }

  if (draft.type === "telephone" && !draft.template.trim()) {
    errors.template = t("validation.required");
  }

  if (draft.type === "date" && !draft.template.trim()) {
    errors.template = t("validation.required");
  }

  if (draft.type === "alphanumeric" && !draft.template.trim()) {
    errors.template = t("validation.required");
  }

  if (draft.type === "randomized-list" && draft.list.length === 0) {
    errors.list = t("validation.list");
  }

  if (draft.type === "regex") {
    if (!draft.template.trim()) {
      errors.template = t("validation.required");
    } else if (!isValidPattern(draft.template)) {
      errors.template = t("validation.regex");
    }
  }

  if (draft.type === "email") {
    if (draft.emailUsername === "list" && draft.emailUsernameList.length === 0) {
      errors.emailUsernameList = t("validation.list");
    }
    if (draft.emailUsername === "regex" && !isValidPattern(draft.emailUsernameRegEx)) {
      errors.emailUsernameRegEx = t("validation.regex");
    }
    if (draft.emailHostname === "list" && draft.emailHostnameList.length === 0) {
      errors.emailHostnameList = t("validation.list");
    }
  }

  return errors;
}

export default function FieldFormModal({ open, field, onClose, onSave }: Props) {
  const [step, setStep] = useState<"type" | "details">(field ? "details" : "type");
  const [draft, setDraft] = useState<FieldDraft>(field ? draftFromField(field) : emptyDraft("text"));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [previewNonce, setPreviewNonce] = useState(0);

  useEffect(() => {
    if (open) {
      setStep(field ? "details" : "type");
      setDraft(field ? draftFromField(field) : emptyDraft("text"));
      setErrors({});
      setSearch("");
    }
  }, [open, field]);

  const preview = useMemo(() => sampleForField(fieldFromDraft(draft)), [draft, previewNonce]);

  function update(patch: Partial<FieldDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function chooseType(type: CustomFieldTypes) {
    setDraft((current) => ({
      ...emptyDraft(type),
      name: current.name,
      match: current.match,
    }));
    setStep("details");
    setErrors({});
  }

  function handleSave() {
    const nextErrors = validate(draft);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSave(fieldFromDraft(draft), Boolean(!field));
  }

  const errorCount = Object.keys(errors).length;
  const query = search.trim().toLowerCase();

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={field ? t("fieldForm.titleEdit") : t("fieldForm.titleCreate")}
      description={step === "type" ? t("fieldForm.typeStep") : t(`fieldTypes.${draft.type}` as "fieldTypes.text")}
      footer={
        step === "details" ? (
          <>
            <Button variant="ghost" onClick={onClose}>
              {t("common.cancel")}
            </Button>
            <Button variant="primary" icon="check" onClick={handleSave}>
              {field ? t("fieldForm.saveEdit") : t("fieldForm.saveCreate")}
            </Button>
          </>
        ) : (
          <Button variant="ghost" onClick={onClose}>
            {t("common.cancel")}
          </Button>
        )
      }
    >
      {step === "type" ? (
        <div className="ff-type-picker">
          <div className="ff-type-picker__search">
            <Icon name="search" size={16} />
            <input
              className="ff-input"
              type="search"
              data-autofocus
              value={search}
              placeholder={t("fieldForm.typeSearch")}
              aria-label={t("fieldForm.typeSearch")}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {DATA_TYPE_GROUPS.map((group) => {
            const types = group.types.filter((type) => {
              if (!query) return true;
              return (
                t(`fieldTypes.${type}` as "fieldTypes.text")
                  .toLowerCase()
                  .indexOf(query) !== -1 ||
                t(`fieldTypes.${type}.desc` as "fieldTypes.text.desc")
                  .toLowerCase()
                  .indexOf(query) !== -1
              );
            });

            if (types.length === 0) {
              return null;
            }

            return (
              <section key={group.id} className="ff-type-picker__group">
                <p className="ff-section-label">{t(groupLabels[group.id] as "fieldForm.typePersian")}</p>
                <div className="ff-type-grid">
                  {types.map((type) => (
                    <button key={type} type="button" className="ff-type-card" onClick={() => chooseType(type)}>
                      <span className="ff-type-card__title">
                        {t(`fieldTypes.${type}` as "fieldTypes.text")}
                        {isPersianType(type) && <Badge tone="accent">{t("fieldForm.typePersian")}</Badge>}
                      </span>
                      <span className="ff-type-card__desc">
                        {t(`fieldTypes.${type}.desc` as "fieldTypes.text.desc")}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}

          {query &&
            DATA_TYPE_GROUPS.every((group) =>
              group.types.every(
                (type) =>
                  t(`fieldTypes.${type}` as "fieldTypes.text")
                    .toLowerCase()
                    .indexOf(query) === -1
              )
            ) && <p className="ff-type-picker__empty">{t("fieldForm.noTypeResults", { query: search })}</p>}
        </div>
      ) : (
        <div className="ff-field-form">
          {errorCount > 0 && (
            <div className="ff-error-summary" role="alert">
              <Icon name="alert" size={16} />
              <span>{t("fieldForm.errorSummary", { count: errorCount })}</span>
            </div>
          )}

          <div className="ff-field-form__type-row">
            <Badge tone="accent">{t(`fieldTypes.${draft.type}` as "fieldTypes.text")}</Badge>
            <button type="button" className="ff-btn ff-btn--link ff-btn--sm" onClick={() => setStep("type")}>
              {t("fieldForm.typeStep")}
            </button>
          </div>

          <Field label={t("fieldForm.name")} htmlFor="fieldName" error={errors.name}>
            <TextInput
              id="fieldName"
              data-autofocus
              value={draft.name}
              invalid={Boolean(errors.name)}
              placeholder={t("fieldForm.namePlaceholder")}
              onChange={(event) => update({ name: event.target.value })}
            />
          </Field>

          <Field label={t("fieldForm.match")} htmlFor="fieldMatch" help={t("fieldForm.matchHelp")} error={errors.match}>
            <ChipInput
              id="fieldMatch"
              value={draft.match}
              onChange={(match) => update({ match })}
              placeholder={t("fieldForm.matchPlaceholder")}
              invalid={Boolean(errors.match)}
              ariaLabel={t("fieldForm.match")}
            />
          </Field>

          {draft.type === "number" && (
            <div className="ff-form-row">
              <Field label={t("fieldOptions.min")} htmlFor="numberMin" error={errors.min}>
                <TextInput
                  id="numberMin"
                  type="number"
                  value={draft.min}
                  invalid={Boolean(errors.min)}
                  onChange={(event) => update({ min: event.target.value })}
                />
              </Field>
              <Field label={t("fieldOptions.max")} htmlFor="numberMax" error={errors.max}>
                <TextInput
                  id="numberMax"
                  type="number"
                  value={draft.max}
                  invalid={Boolean(errors.max)}
                  onChange={(event) => update({ max: event.target.value })}
                />
              </Field>
              <Field label={t("fieldOptions.decimalPlaces")} htmlFor="numberDecimals">
                <TextInput
                  id="numberDecimals"
                  type="number"
                  min={0}
                  value={draft.decimalPlaces}
                  onChange={(event) => update({ decimalPlaces: event.target.value })}
                />
              </Field>
            </div>
          )}

          {draft.type === "text" && (
            <div className="ff-form-row">
              <Field label={t("fieldOptions.minWords")} htmlFor="textMin" error={errors.min}>
                <TextInput
                  id="textMin"
                  type="number"
                  value={draft.min}
                  invalid={Boolean(errors.min)}
                  onChange={(event) => update({ min: event.target.value })}
                />
              </Field>
              <Field label={t("fieldOptions.maxWords")} htmlFor="textMax" error={errors.max}>
                <TextInput
                  id="textMax"
                  type="number"
                  value={draft.max}
                  invalid={Boolean(errors.max)}
                  onChange={(event) => update({ max: event.target.value })}
                />
              </Field>
              <Field label={t("fieldOptions.maxLength")} htmlFor="textMaxLength" error={errors.maxLength}>
                <TextInput
                  id="textMaxLength"
                  type="number"
                  value={draft.maxLength}
                  invalid={Boolean(errors.maxLength)}
                  onChange={(event) => update({ maxLength: event.target.value })}
                />
              </Field>
            </div>
          )}

          {(draft.type === "telephone" || draft.type === "alphanumeric" || draft.type === "regex") && (
            <Field
              label={draft.type === "regex" ? t("fieldOptions.pattern") : t("fieldOptions.template")}
              htmlFor="fieldTemplate"
              help={draft.type === "alphanumeric" ? t("fieldOptions.templateHelp") : undefined}
              error={errors.template}
            >
              <TextInput
                id="fieldTemplate"
                mono
                value={draft.template}
                invalid={Boolean(errors.template)}
                onChange={(event) => update({ template: event.target.value })}
              />
            </Field>
          )}

          {draft.type === "date" && (
            <>
              <Field
                label={t("fieldOptions.format")}
                htmlFor="dateTemplate"
                help={t("fieldOptions.formatHelp")}
                error={errors.template}
              >
                <TextInput
                  id="dateTemplate"
                  mono
                  value={draft.template}
                  invalid={Boolean(errors.template)}
                  onChange={(event) => update({ template: event.target.value })}
                />
              </Field>
              <div className="ff-form-row">
                <Field
                  label={t("fieldOptions.daysFromToday")}
                  htmlFor="dateMin"
                  help={t("fieldOptions.daysFromTodayHelp")}
                >
                  <TextInput
                    id="dateMin"
                    type="number"
                    value={draft.min}
                    onChange={(event) => update({ min: event.target.value })}
                  />
                </Field>
                <Field label={t("fieldOptions.daysFromToday")} htmlFor="dateMax">
                  <TextInput
                    id="dateMax"
                    type="number"
                    value={draft.max}
                    onChange={(event) => update({ max: event.target.value })}
                  />
                </Field>
              </div>
              <div className="ff-form-row">
                <Field label={t("fieldOptions.minDate")} htmlFor="dateMinDate">
                  <TextInput
                    id="dateMinDate"
                    type="date"
                    value={draft.minDate}
                    onChange={(event) => update({ minDate: event.target.value })}
                  />
                </Field>
                <Field label={t("fieldOptions.maxDate")} htmlFor="dateMaxDate">
                  <TextInput
                    id="dateMaxDate"
                    type="date"
                    value={draft.maxDate}
                    onChange={(event) => update({ maxDate: event.target.value })}
                  />
                </Field>
              </div>
            </>
          )}

          {draft.type === "randomized-list" && (
            <Field
              label={t("fieldOptions.listItems")}
              htmlFor="fieldList"
              help={t("fieldOptions.listItemsHelp")}
              error={errors.list}
            >
              <ChipInput
                id="fieldList"
                value={draft.list}
                onChange={(list) => update({ list })}
                placeholder={t("fieldOptions.itemsPlaceholder")}
                invalid={Boolean(errors.list)}
                ariaLabel={t("fieldOptions.listItems")}
              />
            </Field>
          )}

          {draft.type === "email" && (
            <div className="ff-email-options">
              <Field label={t("fieldOptions.prefix")} htmlFor="emailPrefix">
                <TextInput
                  id="emailPrefix"
                  mono
                  value={draft.emailPrefix}
                  onChange={(event) => update({ emailPrefix: event.target.value })}
                />
              </Field>

              <div className="ff-form-row">
                <Field label={t("fieldOptions.usernameMode")} htmlFor="emailUsername">
                  <Select
                    id="emailUsername"
                    value={draft.emailUsername}
                    onChange={(event) => update({ emailUsername: event.target.value as FieldDraft["emailUsername"] })}
                  >
                    <option value="random">{t("fieldOptions.usernameRandom")}</option>
                    <option value="username">{t("fieldTypes.username")}</option>
                    <option value="name">{t("fieldTypes.first-name")}</option>
                    <option value="list">{t("fieldOptions.usernameList")}</option>
                    <option value="regex">{t("fieldOptions.usernameRegex")}</option>
                  </Select>
                </Field>
                <Field label={t("fieldOptions.hostname")} htmlFor="emailHostname">
                  <Select
                    id="emailHostname"
                    value={draft.emailHostname}
                    onChange={(event) => update({ emailHostname: event.target.value as "list" | "random" })}
                  >
                    <option value="list">{t("fieldOptions.hostnameList")}</option>
                    <option value="random">{t("fieldOptions.randomHostname")}</option>
                  </Select>
                </Field>
              </div>

              {draft.emailUsername === "list" && (
                <Field label={t("fieldOptions.usernameList")} error={errors.emailUsernameList}>
                  <ChipInput
                    value={draft.emailUsernameList}
                    onChange={(emailUsernameList) => update({ emailUsernameList })}
                    placeholder={t("fieldOptions.itemsPlaceholder")}
                  />
                </Field>
              )}

              {draft.emailUsername === "regex" && (
                <Field label={t("fieldOptions.usernameRegex")} error={errors.emailUsernameRegEx}>
                  <TextInput
                    mono
                    value={draft.emailUsernameRegEx}
                    invalid={Boolean(errors.emailUsernameRegEx)}
                    onChange={(event) => update({ emailUsernameRegEx: event.target.value })}
                  />
                </Field>
              )}

              {draft.emailHostname === "list" && (
                <Field label={t("fieldOptions.hostnameList")} error={errors.emailHostnameList}>
                  <ChipInput
                    value={draft.emailHostnameList}
                    onChange={(emailHostnameList) => update({ emailHostnameList })}
                    placeholder="mailinator.com"
                  />
                </Field>
              )}
            </div>
          )}

          <div className="ff-preview">
            <div className="ff-preview__header">
              <div>
                <p className="ff-preview__title">{t("fieldForm.previewTitle")}</p>
                <p className="ff-preview__hint">{t("fieldForm.previewHint")}</p>
              </div>
              <Button size="sm" variant="ghost" icon="refresh" onClick={() => setPreviewNonce((value) => value + 1)}>
                {t("fieldForm.previewAgain")}
              </Button>
            </div>
            <p className="ff-preview__value" dir="auto">
              {preview || t("fieldForm.previewUnavailable")}
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
