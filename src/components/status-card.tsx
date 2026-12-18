"use client";

import type { ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle2,
  MailCheck,
  ShieldAlert,
} from "lucide-react";

type StatusVariant = "verify" | "success" | "error" | "warning" | "info";

const iconMap: Record<StatusVariant, ReactNode> = {
  verify: <MailCheck size={22} />,
  success: <CheckCircle2 size={22} />,
  error: <AlertCircle size={22} />,
  warning: <ShieldAlert size={22} />,
  info: <MailCheck size={22} />,
};

export function StatusCard({
  variant = "info",
  eyebrow,
  title,
  message,
  children,
}: {
  variant?: StatusVariant;
  eyebrow?: string;
  title: string;
  message: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={`status-card status-card-${variant}`} role="status">
      <div className="status-card-icon">{iconMap[variant]}</div>
      <div className="status-card-body">
        {eyebrow && <span className="status-card-eyebrow">{eyebrow}</span>}
        <h3 className="status-card-title">{title}</h3>
        <div className="status-card-message">{message}</div>
        {children && <div className="status-card-actions">{children}</div>}
      </div>
    </div>
  );
}
