import { UIComponentsSection } from "../components/sections/UIComponentsSection";
import { ThemesSection } from "../components/sections/ThemesSection";
import { AgentTemplatesSection } from "../components/sections/AgentTemplatesSection";
import { Button } from "@/components/ui/button";
import { Github, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function HomePage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-muted/40 p-8 md:p-16 border border-muted/60">
        <div className="relative z-10 max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider"
          >
            <Sparkles className="w-3 h-3" />
            New: Agents SDK v2.0
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            Build your next <span className="text-primary">AI application</span> faster
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            The largest collection of open-source UI components, themes, and templates 
            designed specifically for modern AI applications and LLM interfaces.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="rounded-full px-8 gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 gap-2">
              <Github className="w-4 h-4" />
              Star on GitHub
            </Button>
          </div>
        </div>

        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      </section>

      {/* Sections */}
      <UIComponentsSection />
      <ThemesSection />
      <AgentTemplatesSection />

      {/* CTA Section */}
      <section className="rounded-3xl bg-primary p-8 md:p-16 text-primary-foreground text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Ready to build something amazing?
        </h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto">
          Join thousands of developers building the future of AI interfaces with 21st.dev.
        </p>
        <Button size="lg" variant="secondary" className="rounded-full px-12">
          Join the community
        </Button>
      </section>
    </div>
  );
}
