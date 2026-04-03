import { Link } from "react-router-dom";
import { components } from "../../data/components";
import { ComponentCard } from "../cards/ComponentCard";
import { ComponentGrid } from "./ComponentGrid";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function UIComponentsSection() {
  const featuredComponents = components.slice(0, 4);

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">UI Components</h2>
          <p className="text-sm text-muted-foreground">
            Beautifully designed components that you can copy and paste into your apps.
          </p>
        </div>
        <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
          <Link to="/components" className="flex items-center gap-2">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>

      <ComponentGrid>
        {featuredComponents.map((component) => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </ComponentGrid>

      <div className="sm:hidden">
        <Button variant="outline" className="w-full" asChild>
          <Link to="/components">View all components</Link>
        </Button>
      </div>
    </section>
  );
}
