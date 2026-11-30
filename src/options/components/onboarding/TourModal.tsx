import React, { useState } from "react";

import { t } from "src/common/i18n";
import { recordQuest } from "src/common/stats";
import Button from "src/options/components/ui/Button";
import Icon, { IconName } from "src/options/components/ui/Icon";
import { Modal } from "src/options/components/ui/Modal";
import { ProgressBar } from "src/options/components/ui/Layout";

interface Step {
  title: string;
  body: string;
  icon: IconName;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function TourModal({ open, onClose }: Props) {
  const [step, setStep] = useState(0);
  const steps: Step[] = [
    { title: t("tour.step1Title"), body: t("tour.step1Body"), icon: "play" },
    { title: t("tour.step2Title"), body: t("tour.step2Body"), icon: "target" },
    { title: t("tour.step3Title"), body: t("tour.step3Body"), icon: "sparkles" },
    { title: t("tour.step4Title"), body: t("tour.step4Body"), icon: "lock" },
  ];
  const current = steps[step];
  const isLast = step === steps.length - 1;

  function finish() {
    recordQuest("shortcut");
    setStep(0);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("tour.title")}
      description={t("tour.step", { current: step + 1, total: steps.length })}
      size="sm"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            {t("tour.skip")}
          </Button>
          <div className="ff-inline">
            {step > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setStep(step - 1)}>
                {t("common.back")}
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              icon={isLast ? "check" : "arrowRight"}
              onClick={() => (isLast ? finish() : setStep(step + 1))}
            >
              {isLast ? t("tour.finish") : t("tour.next")}
            </Button>
          </div>
        </>
      }
    >
      <div className="ff-tour">
        <span className="ff-tour__icon">
          <Icon name={current.icon} size={26} />
        </span>
        <h3 className="ff-tour__title">{current.title}</h3>
        <p className="ff-tour__body">{current.body}</p>
        <div className="ff-tour__dots" aria-hidden="true">
          {steps.map((item, index) => (
            <span key={item.title} className={index === step ? "ff-tour__dot is-active" : "ff-tour__dot"} />
          ))}
        </div>
        <ProgressBar
          value={(step + 1) / steps.length}
          label={t("tour.step", { current: step + 1, total: steps.length })}
        />
      </div>
    </Modal>
  );
}
