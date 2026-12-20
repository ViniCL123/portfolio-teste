import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const categoryLabel = project.category === 'javascript' ? 'HTML · CSS · JavaScript' : 'HTML · CSS';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-zinc-300 bg-white md:grid-cols-12 dark:border-zinc-700 dark:bg-[#111114]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do projeto"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-300 bg-white/90 text-zinc-800 backdrop-blur-sm transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-100 md:col-span-5 md:aspect-auto md:h-full dark:bg-zinc-900">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-10 text-xs text-zinc-500 dark:text-zinc-400">
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-zinc-100"
            >
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {project.details}
            </p>

            <div className="mt-4 border-t border-zinc-300 pt-3.5 dark:border-zinc-700">
              <h4 className="font-display text-xs font-semibold text-zinc-950 dark:text-zinc-100">
                Principais entregas
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-3.5 border-t border-zinc-300 pt-3 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                project.demoUrl
                  ? 'border border-zinc-300 text-zinc-900 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800'
                  : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
            >
              <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Ver código no GitHub</span>
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500"
              >
                <span>Abrir demo</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
