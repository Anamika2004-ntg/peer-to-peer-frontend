import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <header>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your profile and notification preferences.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your details visible to instructors only — peers see anonymous IDs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" defaultValue="Alex Morgan" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="alex.morgan@university.edu" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="institution">Institution</Label>
            <Input id="institution" defaultValue="State University" />
          </div>
          <div className="flex justify-end">
            <Button>Save changes</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose how you'd like to be notified.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "New peer review assigned", desc: "When the system blindly assigns you a submission to grade.", on: true },
            { label: "Review received on my work", desc: "When a peer completes a review of your submission.", on: true },
            { label: "Upcoming deadlines", desc: "Reminder 24 hours before assignment or review due dates.", on: false },
          ].map((p, i) => (
            <div key={p.label}>
              {i > 0 && <Separator className="my-4" />}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{p.label}</div>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </div>
                <Switch defaultChecked={p.on} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
