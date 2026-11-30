import React, { useState } from "react";

import Icon, { IconName } from "src/options/components/ui/Icon";

export function PageHeader({
  title,
  subtitle,
  actions,
  eyebrow,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  eyebrow?: React.ReactNode;
}) {
  return (
    <header className="ff-page-header">
      <div className="ff-page-header__text">
        {eyebrow && <p className="ff-page-header__eyebrow">{eyebrow}</p>}
        <h1 className="ff-page-header__title">{title}</h1>
        {subtitle && <p className="ff-page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="ff-page-header__actions">{actions}</div>}
    </header>
  );
}

export function Card({
  title,
  description,
  actions,
  children,
  footer,
  className,
  id,
}: {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={className ? `ff-card ${className}` : "ff-card"}>
      {(title || actions) && (
        <div className="ff-card__header">
          <div className="ff-card__heading">
            {title && <h2 className="ff-card__title">{title}</h2>}
            {description && <p className="ff-card__description">{description}</p>}
          </div>
          {actions && <div className="ff-card__actions">{actions}</div>}
        </div>
      )}
      {children && <div className="ff-card__body">{children}</div>}
      {footer && <div className="ff-card__footer">{footer}</div>}
    </section>
  );
}

export function EmptyState({
  icon = "layers",
  title,
  body,
  action,
  compact,
}: {
  icon?: IconName;
  title: React.ReactNode;
  body?: React.ReactNode;
  action?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "ff-empty ff-empty--compact" : "ff-empty"}>
      <span className="ff-empty__icon">
        <Icon name={icon} size={28} />
      </span>
      <h3 className="ff-empty__title">{title}</h3>
      {body && <p className="ff-empty__body">{body}</p>}
      {action && <div className="ff-empty__action">{action}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: IconName;
  accent?: boolean;
}) {
  return (
    <div className={accent ? "ff-stat ff-stat--accent" : "ff-stat"}>
      <div className="ff-stat__top">
        <span className="ff-stat__label">{label}</span>
        {icon && (
          <span className="ff-stat__icon">
            <Icon name={icon} size={18} />
          </span>
        )}
      </div>
      <span className="ff-stat__value">{value}</span>
      {hint && <span className="ff-stat__hint">{hint}</span>}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
  icon,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "warning" | "danger" | "info";
  icon?: IconName;
}) {
  return (
    <span className={`ff-badge ff-badge--${tone}`}>
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="ff-kbd">{children}</kbd>;
}

export interface AccordionItem {
  id: string;
  question: React.ReactNode;
  answer: React.ReactNode;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="ff-accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div className={isOpen ? "ff-accordion__item is-open" : "ff-accordion__item"} key={item.id}>
            <button
              type="button"
              className="ff-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <Icon name="chevronDown" size={18} />
            </button>
            {isOpen && (
              <div className="ff-accordion__panel" id={`${item.id}-panel`}>
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Skeleton({ height = 16, width = "100%" }: { height?: number; width?: number | string }) {
  return <span className="ff-skeleton" style={{ height, width }} aria-hidden="true" />;
}

export function ProgressRing({
  value,
  size = 88,
  stroke = 8,
  label,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  children?: React.ReactNode;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(1, value));

  return (
    <div
      className="ff-ring"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={Math.round(clamped * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ff-ring__track" cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} fill="none" />
        <circle
          className="ff-ring__value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={`${circumference * clamped} ${circumference}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="ff-ring__content">{children}</div>
    </div>
  );
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const clamped = Math.max(0, Math.min(1, value));

  return (
    <div
      className="ff-progress"
      role="progressbar"
      aria-valuenow={Math.round(clamped * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <span className="ff-progress__fill" style={{ width: `${clamped * 100}%` }} />
    </div>
  );
}
