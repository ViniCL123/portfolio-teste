import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { SafeImage } from './components/SafeImage';
import { PORTFOLIO, type ProjectCategory, type ProjectItem } from './data/portfolio';
import { downloadResumePdf } from './utils/resumePdf';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'html-css', label: 'HTML & CSS' },
];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [filter, setFilter] = useState<ProjectCategory>('todos');
  const [showAllProjectsMobile, setShowAllProjectsMobile] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeToast, setResumeToast] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    window.localStorage.setItem('theme', nextDark ? 'dark' : 'light');
  };

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeToast(true);
    window.setTimeout(() => setResumeToast(false), 3200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const filteredProjects =
    filter === 'todos'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((project) => project.category === filter);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950 transition-colors duration-200 dark:bg-[#0A0A0C] dark:text-zinc-100">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        {/* Início / Hero */}
        <section id="inicio" className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 lg:py-10">
          <div className="grid flex-1 grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center gap-6 lg:py-2">
              <div>
                <h1 className="text-balance font-display text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-zinc-950 dark:text-zinc-50">
                  {PORTFOLIO.name}
                </h1>

                <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                  {PORTFOLIO.heroSubheadline}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 cursor-pointer"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Currículo</span>
                  </button>
                </div>
              </div>

              <div className="space-y-5">
                {/* Informações-chave organizadas na coluna esquerda */}
                <dl className="grid grid-cols-1 gap-4 border-t border-zinc-300 pt-5 sm:grid-cols-3 dark:border-zinc-700">
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Instituição</dt>
                    <dd className="mt-1 font-display text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PORTFOLIO.institution}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Objetivo</dt>
                    <dd className="mt-1 font-display text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      Estágio em Dev Web
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Localização</dt>
                    <dd className="mt-1 font-display text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {PORTFOLIO.location}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-6 border-t border-zinc-300 pt-5 text-base font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                  <a
                    href={PORTFOLIO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
                  >
                    <Github className="h-5 w-5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PORTFOLIO.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
                  >
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${PORTFOLIO.email}`}
                    className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
                  >
                    <Mail className="h-5 w-5" aria-hidden="true" />
                    <span>E-mail</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="desktop-media aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-100 lg:aspect-auto lg:h-full lg:min-h-[420px] dark:border-zinc-700 dark:bg-zinc-900">
              <SafeImage
                src={PORTFOLIO.heroImage}
                alt={PORTFOLIO.heroImageAlt}
                fallbackTitle={PORTFOLIO.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Sobre mim (com foto real) */}
        <section id="sobre" className="scroll-mt-20 border-t border-zinc-300 py-11 lg:py-14 dark:border-zinc-700">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">01. Sobre mim</p>
              <div className="desktop-media mt-4 w-48 overflow-hidden rounded-2xl border border-zinc-300 bg-zinc-100 sm:w-56 lg:w-full lg:max-w-[260px] dark:border-zinc-700 dark:bg-zinc-900">
                <div className="aspect-[4/5] w-full">
                  <SafeImage
                    src={PORTFOLIO.portraitImage}
                    alt={PORTFOLIO.portraitAlt}
                    fallbackTitle={PORTFOLIO.monogram}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                {PORTFOLIO.aboutTitle}
              </h2>

              <div className="mt-4 max-w-[65ch] space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {PORTFOLIO.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-zinc-300 pt-5 sm:grid-cols-2 dark:border-zinc-700">
                {PORTFOLIO.aboutFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="scroll-mt-20 border-t border-zinc-300 py-11 lg:py-14 dark:border-zinc-700">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">02. Projetos</p>
                <h2 className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                  Projetos publicados no GitHub
                </h2>
              </div>

              <div
                className="inline-flex w-fit items-center gap-1 rounded-lg bg-zinc-200/70 p-1 dark:bg-zinc-900"
                role="tablist"
                aria-label="Filtrar projetos por tecnologia"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = filter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setFilter(option.id);
                        setShowAllProjectsMobile(false);
                      }}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  className={`group flex-col overflow-hidden rounded-xl border border-zinc-300 bg-white transition-colors duration-200 hover:border-zinc-400 dark:border-zinc-700 dark:bg-[#111114] dark:hover:border-zinc-500 ${
                    !showAllProjectsMobile && index >= 2 ? 'project-card-extra' : 'flex'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block aspect-[16/10] w-full overflow-hidden bg-zinc-100 text-left dark:bg-zinc-900 cursor-pointer"
                    aria-label={`Ver detalhes de ${project.title}`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="truncate">{project.category === 'javascript' ? 'HTML · CSS · JS' : 'HTML · CSS'}</span>
                      <span className="font-mono tabular-nums shrink-0">{project.year}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-base font-semibold leading-snug tracking-tight text-zinc-950 dark:text-zinc-100">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left transition-colors hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="mt-3.5 flex items-center gap-3.5 border-t border-zinc-300 pt-3 text-xs font-medium dark:border-zinc-700">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[32px] items-center gap-1 text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                      >
                        <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[32px] items-center gap-0.5 text-blue-600 whitespace-nowrap shrink-0 transition-colors hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="ml-auto inline-flex min-h-[32px] items-center text-zinc-500 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 cursor-pointer"
                      >
                        Detalhes
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredProjects.length > 2 && (
              <div className="mobile-more-btn mt-5">
                <button
                  type="button"
                  onClick={() => setShowAllProjectsMobile((prev) => !prev)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#111114] dark:text-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  {showAllProjectsMobile ? 'Ver menos' : 'Ver mais'}
                </button>
              </div>
            )}

          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="scroll-mt-20 border-t border-zinc-300 py-11 lg:py-14 dark:border-zinc-700">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">03. Contato</p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
                Vamos conversar sobre uma oportunidade de estágio.
              </h2>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Estou disponível para processos seletivos de estágio em desenvolvimento web ou tecnologia. Fique à vontade para entrar em contato por e-mail, WhatsApp, LinkedIn ou GitHub.
              </p>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Baixar currículo em PDF</span>
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="divide-y divide-zinc-300 border-y border-zinc-300 dark:divide-zinc-700 dark:border-zinc-700">
                <div className="flex flex-wrap items-center justify-between gap-3 py-5">
                  <a
                    href={`mailto:${PORTFOLIO.email}`}
                    className="inline-flex min-h-[40px] items-center gap-2.5 text-base font-medium text-zinc-950 transition-colors hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span className="break-all">{PORTFOLIO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 whitespace-nowrap transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PORTFOLIO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span className="tabular-nums">{PORTFOLIO.phoneDisplay} · WhatsApp</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span>{PORTFOLIO.linkedinLabel}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between py-5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span>{PORTFOLIO.githubLabel}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-300 py-6 dark:border-zinc-700">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:px-6 text-sm text-zinc-500 sm:flex-row sm:items-center dark:text-zinc-400">
          <p>© 2026 {PORTFOLIO.name} · {PORTFOLIO.location}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#inicio" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100">
              Voltar ao topo
            </a>
            <a
              href={PORTFOLIO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <a
              href={PORTFOLIO.previousPortfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              Versão anterior
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {resumeToast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 shadow-lg dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-100"
        >
          Download do currículo iniciado (PDF).
        </div>
      )}
    </div>
  );
}
