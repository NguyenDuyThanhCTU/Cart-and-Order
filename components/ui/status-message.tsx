import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type StatusMessageProps = {
  type?: "info" | "success" | "error";
  children: React.ReactNode;
};

const styles = {
  info: "border-blue-200 bg-blue-50 text-blue-900",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  error: "border-red-200 bg-red-50 text-red-900",
};

const icons = {
  info: Info,
  success: CheckCircle2,
  error: AlertCircle,
};

export function StatusMessage({ type = "info", children }: StatusMessageProps) {
  const Icon = icons[type];

  return (
    <div
      className={cn(
        "flex gap-3 rounded-md border px-4 py-3 text-sm leading-6",
        styles[type],
      )}
      role={type === "error" ? "alert" : "status"}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
