import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, FileText, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { peerReviews } from "@/data/mockData";

type Filter = "all" | "pending" | "in_progress" | "completed";

export default function Reviews() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = peerReviews.filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <header>
        <h1 className="font-display text-3xl font-bold">Peer Reviews</h1>
        <p className="text-muted-foreground mt-1">
          You've been blindly assigned these submissions. Reviewer and author identities remain hidden.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <TabsList>
            <TabsTrigger value="all">All ({peerReviews.length})</TabsTrigger>
            <TabsTrigger value="pending">
              Pending ({peerReviews.filter((r) => r.status === "pending").length})
            </TabsTrigger>
            <TabsTrigger value="in_progress">
              In Progress ({peerReviews.filter((r) => r.status === "in_progress").length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({peerReviews.filter((r) => r.status === "completed").length})
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="outline" size="sm">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((r) => (
          <Card key={r.id} className="shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1.5">
                    <span className="font-medium text-foreground">{r.courseCode}</span>
                    <span>·</span>
                    <span>{r.course}</span>
                  </div>
                  <CardTitle className="text-base leading-snug">{r.submissionTitle}</CardTitle>
                  <CardDescription className="mt-1">
                    Author: <span className="font-mono text-foreground">{r.anonymousAuthor}</span>
                  </CardDescription>
                </div>
                <StatusBadge status={r.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" />
                  {r.pages} pages · {r.wordCount.toLocaleString()} words
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Due {r.dueDate}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs text-muted-foreground">Rubric: Standard 100-pt</span>
                <Button size="sm" variant={r.status === "completed" ? "outline" : "default"} asChild>
                  <Link to={`/reviews/${r.id}`}>
                    {r.status === "completed" ? "View" : r.status === "in_progress" ? "Continue" : "Start review"}
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
