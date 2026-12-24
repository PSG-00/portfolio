import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import ProjectGroupBanner from './ProjectGroupBanner';

export default function SideProjectSection({ projects }) {
  return (
    <section id="side-projects" aria-labelledby="side-projects-heading" className="scroll-mt-24 pt-4 pb-12">
      <div className="glass-card rounded-sm p-6 sm:p-8 md:p-10 border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70">
      <ProjectGroupBanner
        id="side-projects-heading"
        label="Side Projects"
        title="사이드 프로젝트"
        count={projects.length}
      />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="flex flex-col rounded-sm border border-slate-200/70 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-800/40">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h4>
              {project.screenshots?.length > 0 && (
                <div className="mt-3 grid gap-3">
                  {project.screenshots.map(({ src, title }) => (
                    <figure key={src}>
                      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${title} 원본 보기`}>
                        <img src={src} alt={title} loading="lazy" className="aspect-video w-full rounded-sm bg-slate-100 object-contain dark:bg-slate-900" />
                      </a>
                      <figcaption className="mt-1 text-xs text-slate-600 dark:text-slate-300">{title}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              <p className="my-3 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{project.description}</p>
              <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="기술 스택">
                {project.skills.map((skill) => (
                  <li key={skill} className="rounded bg-sky-50 px-2 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">{skill}</li>
                ))}
              </ul>
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} ${project.linkLabel}`}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-sky-700 hover:underline dark:text-sky-300">
                <ExternalLink size={15} aria-hidden="true" />
                {project.linkLabel}
              </a>
              {project.id && (
                <Link to={`/project/${project.id}`} className="mt-3 w-fit text-sm font-semibold text-sky-700 hover:underline dark:text-sky-300">
                  기술 분석 및 상세 보기
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
