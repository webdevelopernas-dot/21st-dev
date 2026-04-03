import { Template } from "../../types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

interface TemplateCardProps {
  template: Template;
  key?: string | number;
}

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-muted/60 hover:border-primary/40 transition-colors group cursor-pointer">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={template.previewImage}
            alt={template.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex gap-1 mb-2">
            {template.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-[10px] font-normal px-1.5 py-0">
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
            {template.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {template.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
