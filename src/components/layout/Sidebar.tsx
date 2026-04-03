import { Link, useLocation } from "react-router-dom";
import { categories } from "../../data/categories";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <aside className={cn("flex flex-col h-full border-r bg-background", className)}>
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
            21
          </div>
          <span>21st.dev</span>
        </Link>
      </div>

      <ScrollArea className="flex-1 px-4 pb-4">
        <div className="space-y-1">
          <p className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Components
          </p>
          {categories.map((category) => {
            const IconComponent = (Icons as any)[category.icon] || Icons.LayoutGrid;
            const isActive = currentPath === `/components/s/${category.id}` || (category.id === "all" && currentPath === "/components");
            
            return (
              <Link
                key={category.id}
                to={category.id === "all" ? "/components" : `/components/s/${category.id}`}
                className={cn(
                  "flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className="w-4 h-4" />
                  {category.name}
                </div>
                <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full text-muted-foreground">
                  {category.count}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 space-y-1">
          <p className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Explore
          </p>
          <Link
            to="/themes"
            className={cn(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentPath === "/themes" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icons.Palette className="w-4 h-4" />
            Themes
          </Link>
          <Link
            to="/templates"
            className={cn(
              "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentPath === "/templates" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Icons.Layout className="w-4 h-4" />
            Templates
          </Link>
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className="bg-muted/50 p-4 rounded-lg border border-dashed text-center">
          <p className="text-xs font-medium mb-2">Build with AI</p>
          <Link to="/agents" className="text-[10px] text-primary hover:underline">
            Check out Agents SDK →
          </Link>
        </div>
      </div>
    </aside>
  );
}
