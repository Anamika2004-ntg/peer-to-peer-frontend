import { Link } from "react-router-dom";
import { Upload, FileText, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { submissions, getAssignment } from "@/data/mockData";

export default function Submissions() {
  return (
    <div className="p-4 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">My Submissions</h1>
          <p className="text-muted-foreground mt-1">Manage your assignment submissions and review progress.</p>
        </div>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload Submission
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>All submissions</CardTitle>
          <CardDescription>
            Submissions are anonymized before being assigned to peer reviewers.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead>Assignment</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Review Progress</TableHead>
                <TableHead className="text-right">Score</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.map((s) => {
                const a = getAssignment(s.assignmentId);
                const pct = (s.reviewsReceived / s.reviewsRequired) * 100;
                return (
                  <TableRow key={s.id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary-soft text-primary">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-foreground">{s.title}</div>
                          <div className="text-xs text-muted-foreground truncate">
                            {s.fileName} · {s.fileSize}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">{a?.courseCode}</div>
                      <div className="text-xs text-muted-foreground">{a?.course}</div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {s.submittedAt || "—"}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={s.status} />
                    </TableCell>
                    <TableCell className="min-w-[160px]">
                      <div className="space-y-1.5">
                        <Progress value={pct} className="h-1.5" />
                        <div className="text-xs text-muted-foreground">
                          {s.reviewsReceived} / {s.reviewsRequired} reviews
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {s.averageScore ? `${s.averageScore}%` : <span className="text-muted-foreground">—</span>}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary mb-3">
            <Upload className="h-5 w-5" />
          </div>
          <h3 className="font-display font-semibold text-lg">Submit a new assignment</h3>
          <p className="text-sm text-muted-foreground max-w-md mt-1">
            Drag and drop a PDF or DOCX file. Your identity is hidden from reviewers — they see only an anonymous ID.
          </p>
          <Button className="mt-4" asChild>
            <Link to="/assignments">Browse assignments</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
