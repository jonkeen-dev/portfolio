import type { ProjectStatus } from "@/lib/projects";

const statusConfig: Record<ProjectStatus, { label: string; dotClass: string; badgeClass: string }> =
  {
    live: {
      label: "Live",
      dotClass: "bg-status-live animate-pulse motion-reduce:animate-none",
      badgeClass: "border-status-live/30 bg-status-live/10 text-status-live",
    },
    completed: {
      label: "Completed",
      dotClass: "bg-status-completed",
      badgeClass: "border-status-completed/30 bg-status-completed/10 text-status-completed",
    },
    "on-hold": {
      label: "On Hold",
      dotClass: "bg-status-on-hold",
      badgeClass: "border-status-on-hold/30 bg-status-on-hold/10 text-status-on-hold",
    },
  };

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, dotClass, badgeClass } = statusConfig[status];

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeClass}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      {label}
    </span>
  );
}
