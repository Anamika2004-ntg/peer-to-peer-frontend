import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, FileText, Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/StatusBadge";
import { toast } from "sonner";
import { getAssignment, getRubric, peerReviews } from "@/data/mockData";

export default function ReviewDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const review = peerReviews.find((r) => r.id === id);
  const assignment = review ? getAssignment(review.assignmentId) : undefined;
  const rubric = assignment ? getRubric(assignment.rubricId) : undefined;

  const [scores, setScores] = useState<Record<string, number>>(
    () => Object.fromEntries(rubric?.criteria.map((c) => [c.id, Math.round(c.maxPoints * 0.8)]) ?? [])
  );
  const [comments, setComments] = useState<Record<string, string>>({});
  const [overall, setOverall] = useState("");

  const total = useMemo(
    () => Object.values(scores).reduce((a, b) => a + b, 0),
    [scores]
  );
  const max = rubric?.criteria.reduce((a, c) => a + c.maxPoints, 0) ?? 100;

  if (!review || !assignment || !rubric) {
    return (
      <div className="p-8">
        <p>Review not found.</p>
        <Button variant="outline" asChild className="mt-4">
          <Link to="/reviews">Back to reviews</Link>
        </Button>
      </div>
    );
  }

  const submit = () => {
    toast.success("Review submitted", {
      description: `Score: ${total}/${max} sent anonymously to ${review.anonymousAuthor}.`,
    });
    setTimeout(() => navigate("/reviews"), 600);
  };

  return (
    <div className="p-4 md:p-8 max-w-[1400px] mx-auto space-y-6">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-3 -ml-2 text-muted-foreground">
          <Link to="/reviews">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> All reviews
          </Link>
        </Button>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{review.courseCode}</span>
              <span>·</span>
              <span>{review.course}</span>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold mt-1">
              {review.submissionTitle}
            </h1>
            <p className="text-sm text-muted-foreground mt-1 inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              Anonymous author: <span className="font-mono text-foreground">{review.anonymousAuthor}</span>
            </p>
          </div>
          <StatusBadge status={review.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Submission Document</CardTitle>
              <CardDescription>
                {review.pages} pages · {review.wordCount.toLocaleString()} words
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-[4/3] rounded-lg border border-border bg-muted/40 flex flex-col items-center justify-center text-center p-6">
                <FileText className="h-10 w-10 text-muted-foreground mb-3" />
                <p className="font-medium">Document preview</p>
                <p className="text-sm text-muted-foreground max-w-sm mt-1">
                  In a live deployment the submission PDF would render here for inline annotation.
                </p>
                <Button variant="outline" size="sm" className="mt-4">
                  Open full document
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">{rubric.title}</CardTitle>
              <CardDescription>
                Score each criterion. Comments are sent anonymously to the author.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {rubric.criteria.map((c) => (
                <div key={c.id} className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-medium">{c.name}</div>
                      <p className="text-sm text-muted-foreground">{c.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-display font-bold tabular-nums text-primary">
                        {scores[c.id]}
                      </div>
                      <div className="text-xs text-muted-foreground">/ {c.maxPoints}</div>
                    </div>
                  </div>
                  <Slider
                    value={[scores[c.id]]}
                    max={c.maxPoints}
                    step={1}
                    onValueChange={([v]) => setScores((s) => ({ ...s, [c.id]: v }))}
                  />
                  <Textarea
                    placeholder={`Comments on ${c.name.toLowerCase()}...`}
                    value={comments[c.id] ?? ""}
                    onChange={(e) => setComments((cm) => ({ ...cm, [c.id]: e.target.value }))}
                    className="resize-none"
                    rows={2}
                  />
                  <Separator className="!mt-6" />
                </div>
              ))}

              <div className="space-y-2">
                <label className="text-sm font-medium">Overall feedback</label>
                <Textarea
                  placeholder="Share constructive overall feedback for the author..."
                  value={overall}
                  onChange={(e) => setOverall(e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="lg:sticky lg:top-20">
            <CardHeader>
              <CardTitle className="text-base">Final Score</CardTitle>
              <CardDescription>Calculated from your rubric scores.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="text-center py-3">
                <div className="text-5xl font-display font-bold tabular-nums text-foreground">
                  {total}
                  <span className="text-2xl text-muted-foreground font-normal"> / {max}</span>
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {Math.round((total / max) * 100)}% overall
                </div>
              </div>

              <div className="space-y-2">
                {rubric.criteria.map((c) => (
                  <div key={c.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate pr-2">{c.name}</span>
                    <span className="font-medium tabular-nums">
                      {scores[c.id]}/{c.maxPoints}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-md bg-primary-soft border border-primary/15 p-3 text-xs text-primary flex gap-2">
                <Lock className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Your identity stays anonymous. The author sees scores and comments only.</span>
              </div>

              <Button className="w-full" size="lg" onClick={submit}>
                <Send className="mr-2 h-4 w-4" /> Submit Review
              </Button>
              <Button variant="outline" className="w-full">
                <Check className="mr-2 h-4 w-4" /> Save draft
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
