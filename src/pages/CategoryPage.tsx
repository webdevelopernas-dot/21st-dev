import { useParams } from "react-router-dom";
import { components } from "../data/components";
import { categories } from "../data/categories";
import { ComponentCard } from "../components/cards/ComponentCard";
import { ComponentGrid } from "../components/sections/ComponentGrid";

export function CategoryPage() {
  const { categoryId } = useParams();
  const category = categories.find((c) => c.id === categoryId);
  const filteredComponents = components.filter((c) => c.category === categoryId);

  if (!category) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Category not found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
        <p className="text-muted-foreground">
          Showing {filteredComponents.length} components in {category.name}.
        </p>
      </div>

      <ComponentGrid>
        {filteredComponents.map((component) => (
          <ComponentCard key={component.id} component={component} />
        ))}
      </ComponentGrid>

      {filteredComponents.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <p className="text-2xl">🔍</p>
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold">No components yet</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              We haven't added any components to this category yet. Check back soon!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
