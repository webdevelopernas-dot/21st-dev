import { ComponentItem } from "../../types";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Eye, Heart, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

interface ComponentCardProps {
  component: ComponentItem;
  key?: string | number;
}

export function ComponentCard({ component }: ComponentCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-muted/60 hover:border-primary/40 transition-colors group">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={component.previewImage}
            alt={component.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition-colors">
              <ExternalLink className="w-4 h-4" />
              Preview
            </button>
          </div>
          <div className="absolute top-2 right-2 flex gap-1">
            {component.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-background/80 backdrop-blur text-[10px] uppercase tracking-wider">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6">
                <AvatarImage src={component.author.avatar} />
                <AvatarFallback>{component.author.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-xs font-medium text-muted-foreground truncate max-w-[100px]">
                {component.author.name}
              </span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="flex items-center gap-1 text-[11px]">
                <Eye className="w-3 h-3" />
                {component.views >= 1000 ? `${(component.views / 1000).toFixed(1)}k` : component.views}
              </div>
              <div className="flex items-center gap-1 text-[11px]">
                <Heart className="w-3 h-3" />
                {component.likes >= 1000 ? `${(component.likes / 1000).toFixed(1)}k` : component.likes}
              </div>
            </div>
          </div>
          <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
            {component.title}
          </h3>
        </CardContent>
      </Card>
    </motion.div>
  );
}
