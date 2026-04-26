import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Status =
  | "pending"
  | "in_progress"
  | "completed"
  | "draft"
  | "submitted"
  | "under_review"
  | "graded";

const labels: Record<Status, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  draft: "Draft",
  submitted: "Submitted",
  under_review: "Under Review",
  graded: "Graded",
};

const styles: Record<Status, string> = {
  pending: "bg-warning-soft text-warning border-warning/20",
  in_progress: "bg-primary-soft text-primary border-primary/20",
  completed: "bg-success-soft text-success border-success/20",
  draft: "bg-secondary text-muted-foreground border-border",
  submitted: "bg-primary-soft text-primary border-primary/20",
  under_review: "bg-warning-soft text-warning border-warning/20",
  graded: "bg-success-soft text-success border-success/20",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", styles[status], className)}>
      {labels[status]}
    </Badge>
  );
}
