import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ClipboardList, FileText, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/StatusBadge";
import { peerReviews, stats, submissions } from "@/data/mockData";

const statCards = [
  { label: "Reviews Assigned", value: stats.reviewsAssigned, icon: ClipboardList, hint: "This term" },
  { label: "Reviews Completed", value: stats.reviewsCompleted, icon: CheckCircle2, hint: `${Math.round((stats.reviewsCompleted / stats.reviewsAssigned) * 100)}% completion` },
  { label: "My Submissions", value: stats.submissions, icon: FileText, hint: "Active assignments" },
  { label: "Average Score", value: `${stats.averageScore}%`, icon: TrendingUp, hint: "Across graded work" },
];

export default function Dashboard() {
  const pendingReviews = peerReviews.filter((r) => r.status !== "completed").slice(0, 4);
  const recentSubmissions = submissions.slice(0, 3);

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-[1400px] mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Alex. Here's what needs your attention today.</p>
        </div>
        <Button asChild>
          <Link to="/submissions">
            New Submission
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <Card key={s.label} className="shadow-[var(--shadow-sm)]">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <div className="text-3xl font-display font-bold text-foreground tabular-nums">{s.value}</div>
                <div className="text-sm font-medium text-foreground mt-1">{s.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{s.hint}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Reviews to Complete</CardTitle>
              <CardDescription>Anonymously assigned peer submissions awaiting your feedback.</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/reviews">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {pendingReviews.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-muted/40 transition-colors">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{r.courseCode}</span>
                      <span>·</span>
                      <span>{r.anonymousAuthor}</span>
                    </div>
                    <p className="font-medium text-foreground truncate mt-0.5">{r.submissionTitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {r.pages} pages · {r.wordCount.toLocaleString()} words · Due {r.dueDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge status={r.status} />
                    <Button size="sm" variant="outline" asChild>
                      <Link to={`/reviews/${r.id}`}>Review</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Submissions</CardTitle>
            <CardDescription>Track review progress on your work.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {recentSubmissions.map((s) => {
              const pct = (s.reviewsReceived / s.reviewsRequired) * 100;
              return (
                <div key={s.id} className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium leading-tight">{s.title}</p>
                    <StatusBadge status={s.status} />
                  </div>
                  <Progress value={pct} className="h-1.5" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{s.reviewsReceived} of {s.reviewsRequired} reviews</span>
                    {s.averageScore && <span className="font-medium text-foreground">{s.averageScore}%</span>}
                  </div>
                </div>
              );
            })}
            <Button variant="outline" className="w-full" asChild>
              <Link to="/submissions">View all submissions</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
