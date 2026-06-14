"use client";

import * as React from "react";
import { Clipboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFounder } from "@/components/founder-provider";

type OutputCardProps = {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  copyValue: string;
};

export function OutputCard({ title, icon: Icon, children, copyValue }: OutputCardProps) {
  const { toast } = useFounder();

  const copy = async () => {
    await navigator.clipboard.writeText(copyValue);
    toast({ title: `${title} copied`, tone: "success" });
  };

  return (
    <Card className="bg-card/80">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {Icon ? <Icon className="h-5 w-5 shrink-0 text-primary" /> : null}
          <CardTitle className="leading-6">{title}</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={copy} title={`Copy ${title}`}>
          <Clipboard className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
