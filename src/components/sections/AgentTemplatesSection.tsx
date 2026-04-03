import { Link } from "react-router-dom";
import { templates } from "../../data/templates";
import { TemplateCard } from "../cards/TemplateCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function AgentTemplatesSection() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Agent Templates</h2>
          <p className="text-sm text-muted-foreground">
            Ready-to-use templates for building AI agents and LLM applications.
          </p>
        </div>
        <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
          <Link to="/templates" className="flex items-center gap-2">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </section>
  );
}
