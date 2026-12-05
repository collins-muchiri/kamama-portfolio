"use client";

import { BookOpen, ExternalLink, GraduationCap, Github } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { learningPlatforms } from "@/lib/profile-data";
import { Reveal } from "./reveal";
import { SectionHeading, TagChip } from "./shared";

/** Public courses and training products maintained as part of the portfolio. */
export function LearningPlatformsSection() {
  return (
    <section aria-label="Open learning platforms" className="space-y-4">
      <SectionHeading
        kicker="Learning design · Open curriculum"
        title="Learning platforms"
        subtitle="Five practical curricula that turn technical and programme knowledge into structured, project-led learning."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {learningPlatforms.map((platform, index) => (
          <Reveal key={platform.title} delay={index * 0.06} className="h-full">
            <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_10px_32px_rgba(227,179,65,0.08)]">
              <CardContent className="flex h-full flex-col gap-4 p-5">
                <div className="flex items-center gap-2 text-primary">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Open curriculum
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-foreground">
                    {platform.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-primary">
                    {platform.scope}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {platform.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {platform.focus.map((tag) => (
                    <TagChip key={tag} tag={tag} />
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-2 border-t border-border/70 pt-4">
                  <a
                    href={platform.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <BookOpen className="size-3.5" aria-hidden="true" />
                    Course site
                    <ExternalLink className="size-3 opacity-75" aria-hidden="true" />
                  </a>
                  <a
                    href={platform.notesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
                  >
                    Decision-first notes
                    <ExternalLink className="size-3 opacity-60" aria-hidden="true" />
                  </a>
                  <a
                    href={platform.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${platform.title} source repository`}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40"
                  >
                    <Github className="size-3.5" aria-hidden="true" />
                    Source
                  </a>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
