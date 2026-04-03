import { Theme } from "../../types";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";

interface ThemeCardProps {
  theme: Theme;
  key?: string | number;
}

export function ThemeCard({ theme }: ThemeCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-muted/60 hover:border-primary/40 transition-colors group cursor-pointer">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <img
            src={theme.previewImage}
            alt={theme.name}
            className="object-cover w-full h-full"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex gap-1.5">
              {theme.colors.map((color, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-full border border-white/20"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
            {theme.name}
          </h3>
          <p className="text-xs text-muted-foreground">by {theme.author}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
