import { components } from "../data/components";
import { ComponentCard } from "../components/cards/ComponentCard";
import { ComponentGrid } from "../components/sections/ComponentGrid";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

export function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">All Components</h1>
          <p className="text-muted-foreground">
            Browse our entire collection of UI components.
          </p>
        </div>
        <Button variant="outline" className="gap-2 self-start">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </Button>
      </div>

      <ComponentGrid>
        {components.map((component) => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </ComponentGrid>
    </div>
  );
}
