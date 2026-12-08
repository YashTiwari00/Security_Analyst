import { ChevronRight, FolderGit2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAssessmentsQuery } from "@/lib/api/assessments";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusPill } from "@/components/common/StatusPill";
import { EmptyState } from "@/components/states/EmptyState";
import { ErrorState } from "@/components/states/ErrorState";
import { LoadingRows } from "@/components/states/LoadingState";
import { formatDateTime } from "@/lib/format";
import { assessmentTypeLabel } from "@/features/assessments/labels";

export function RepositoriesPage() {
  // Repository sources are per-assessment (there is no global repositories
  // endpoint), so this is an honest assessment picker filtered to the
  // assessments that can actually own a repository source.
  const query = useAssessmentsQuery({ limit: 20, offset: 0 });
  const rows = (query.data ?? []).filter(
    (assessment) => assessment.assessment_type === "repository",
  );

  return (
    <div>
      <PageHeader
        title="Repositories"
        description="Choose a repository assessment to configure its local source and run analysis."
      />

      {query.isLoading ? (
        <LoadingRows rows={6} />
      ) : query.isError ? (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={FolderGit2}
          title="No repository assessments yet"
          description="Create a repository assessment to configure a local source and run analysis."
        />
      ) : (
        <div className="space-y-2">
          {rows.map((assessment) => (
            <Link
              key={assessment.id}
              to={`/assessments/${assessment.id}`}
              className="flex items-center gap-3 rounded-lg border border-border px-4 py-3 transition-colors hover:bg-muted/40"
            >
              <FolderGit2 className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium text-foreground">
                  {assessmentTypeLabel(assessment.assessment_type)} assessment
                </span>
                <span className="block text-xs text-muted-foreground">
                  Updated {formatDateTime(assessment.updated_at)}
                </span>
              </span>
              <StatusPill status={assessment.status} />
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
