import React from "react";

import Icon, { IconName } from "src/options/components/ui/Icon";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "link";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  loading?: boolean;
  block?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", icon, iconRight, loading, block, className, children, ...rest },
  ref
) {
  const classes = ["ff-btn", `ff-btn--${variant}`, `ff-btn--${size}`];

  if (block) {
    classes.push("ff-btn--block");
  }
  if (!children && (icon || iconRight)) {
    classes.push("ff-btn--icon-only");
  }
  if (className) {
    classes.push(className);
  }

  return (
    <button ref={ref} type="button" className={classes.join(" ")} aria-busy={loading || undefined} {...rest}>
      {loading ? (
        <span className="ff-spinner" aria-hidden="true" />
      ) : (
        icon && <Icon name={icon} size={size === "sm" ? 16 : 18} />
      )}
      {children && <span>{children}</span>}
      {iconRight && !loading && <Icon name={iconRight} size={size === "sm" ? 16 : 18} />}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonProps, "children" | "iconRight" | "block"> {
  icon: IconName;
  label: string;
}

export function IconButton({ icon, label, className, variant = "ghost", ...rest }: IconButtonProps) {
  return (
    <Button
      {...rest}
      icon={icon}
      variant={variant}
      className={className ? `ff-icon-btn ${className}` : "ff-icon-btn"}
      aria-label={label}
      title={label}
    />
  );
}

export default Button;
