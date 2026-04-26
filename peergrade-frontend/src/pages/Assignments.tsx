import { Calendar, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { assignments, getRubric } from "@/data/mockData";

export default function Assignments() {
  return (
    <div className="p-4 md:p-8 space-y-6 max-w-[1400px] mx-auto">
      <header>
        <h1 className="font-display text-3xl font-bold">Assignments</h1>
        <p className="text-muted-foreground mt-1">Open assignments across your enrolled courses.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assignments.map((a) => {
          const rubric = getRubric(a.rubricId);
          return (
            <Card key={a.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="font-medium">{a.courseCode}</Badge>
                  <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {a.dueDate}
                  </span>
                </div>
                <CardTitle className="text-base leading-snug">{a.title}</CardTitle>
                <CardDescription>{a.course}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground flex-1">{a.description}</p>
                <div className="mt-4 pt-4 border-t border-border space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Grading rubric</span>
                    <span className="font-medium">{rubric?.title}</span>
                  </div>
                  <Button className="w-full">
                    <Upload className="mr-2 h-4 w-4" />
                    Submit Work
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
