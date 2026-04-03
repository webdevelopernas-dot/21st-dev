import { Link } from "react-router-dom";
import { themes } from "../../data/themes";
import { ThemeCard } from "../cards/ThemeCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ThemesSection() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Themes</h2>
          <p className="text-sm text-muted-foreground">
            Curated color palettes and styles for your next project.
          </p>
        </div>
        <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
          <Link to="/themes" className="flex items-center gap-2">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} />
        ))}
      </div>
    </section>
  );
}
