import React, { useEffect, useState } from "react";

import { t } from "src/common/i18n";
import { IProfile } from "src/types";
import { isValidPattern } from "src/options/field-model";
import Button from "src/options/components/ui/Button";
import { Field, TextInput } from "src/options/components/ui/Form";
import { Modal } from "src/options/components/ui/Modal";

interface Props {
  open: boolean;
  profile: IProfile | null;
  onClose: () => void;
  onSave: (profile: IProfile, isNew: boolean) => void;
}

export default function ProfileModal({ open, profile, onClose, onSave }: Props) {
  const [name, setName] = useState("");
  const [urlMatch, setUrlMatch] = useState("");
  const [errors, setErrors] = useState<{ name?: string; urlMatch?: string }>({});

  useEffect(() => {
    if (open) {
      setName(profile ? profile.name : "");
      setUrlMatch(profile ? profile.urlMatch : "");
      setErrors({});
    }
  }, [open, profile]);

  function handleSave() {
    const next: { name?: string; urlMatch?: string } = {};

    if (!name.trim()) {
      next.name = t("validation.name");
    }
    if (!urlMatch.trim()) {
      next.urlMatch = t("validation.required");
    } else if (!isValidPattern(urlMatch)) {
      next.urlMatch = t("profiles.patternInvalid");
    }

    setErrors(next);

    if (Object.keys(next).length === 0) {
      onSave({ name: name.trim(), urlMatch: urlMatch.trim(), fields: profile ? profile.fields : [] }, !profile);
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title={profile ? t("profiles.modalTitleEdit") : t("profiles.modalTitleCreate")}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button variant="primary" icon="check" onClick={handleSave}>
            {t("common.save")}
          </Button>
        </>
      }
    >
      <Field label={t("profiles.nameLabel")} htmlFor="profileName" error={errors.name}>
        <TextInput
          id="profileName"
          data-autofocus
          value={name}
          invalid={Boolean(errors.name)}
          placeholder={t("profiles.namePlaceholder")}
          onChange={(event) => setName(event.target.value)}
        />
      </Field>
      <Field
        label={t("profiles.patternLabel")}
        htmlFor="profilePattern"
        help={t("profiles.patternHelp")}
        error={errors.urlMatch}
      >
        <TextInput
          id="profilePattern"
          mono
          value={urlMatch}
          invalid={Boolean(errors.urlMatch)}
          placeholder={t("profiles.patternPlaceholder")}
          onChange={(event) => setUrlMatch(event.target.value)}
        />
      </Field>
    </Modal>
  );
}
