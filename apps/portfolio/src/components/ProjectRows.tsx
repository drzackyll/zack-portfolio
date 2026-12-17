"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { cn } from "@zyne/ui/src/lib/cn";
import type { Project } from "@/content/projects";

export function ProjectRows({ projects }: { projects: Project[] }) {
  const [openIndex, setOpenIndex] = React.useState(0);

  return (
    <div>
      {projects.map((project, index) => {
        const open = index === openIndex;
        return (
          <Link
            key={project.name}
            href={project.href}
            onMouseEnter={() => setOpenIndex(index)}
            onFocus={() => setOpenIndex(index)}
            className={cn(
              "block border-t border-border-subtle px-6 py-6 no-underline md:px-12 md:py-[26px]",
              open && "bg-surface-card",
            )}
          >
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
              <span className="font-display text-[26px] font-semibold leading-tight text-strong md:text-[38px] md:leading-[42px]">
                {project.name}
              </span>
              <span className="font-mono text-xs text-muted md:whitespace-nowrap">
                {project.org} · {project.role}
              </span>
            </div>
            <div className="mt-2 flex flex-col gap-1 md:mt-1.5 md:flex-row md:items-baseline md:justify-between md:gap-4">
              <span className="font-sans text-base text-muted">{project.short}</span>
              <span className="font-sans text-[13px] text-muted md:whitespace-nowrap">{project.disciplines}</span>
            </div>
            {project.image && (
              <div
                className="grid overflow-hidden transition-[grid-template-rows] duration-[260ms] ease-[cubic-bezier(.2,0,0,1)]"
                style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative mt-5 aspect-[21/9] overflow-hidden rounded-lg">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      // The first row starts open: on desktop its image is the largest element above the fold.
                      priority={index === 0}
                      className="object-cover"
                      style={{ objectPosition: project.imagePosition }}
                    />
                  </div>
                </div>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}
