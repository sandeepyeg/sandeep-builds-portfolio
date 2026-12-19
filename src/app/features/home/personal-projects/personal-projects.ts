import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  inject,
  DestroyRef,
  ElementRef,
  Injector,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { SectionHeading } from '../../../shared/components/section-heading/section-heading';
import {
  PERSONAL_PROJECTS,
  PERSONAL_PROJECTS_HEADING,
  PERSONAL_PROJECTS_INTRO,
} from '../../../core/data/portfolio.data';
import { PersonalProject } from '../../../core/models/portfolio.models';
import { ScrollService } from '../../../core/services/scroll.service';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-personal-projects',
  imports: [SectionHeading],
  template: `
    <section class="section personal-projects" id="projects" data-theme="dark">
      <div class="container">
        <app-section-heading eyebrow="Projects" [heading]="heading" />
        <p class="personal-projects__intro lead">{{ intro }}</p>

        <div class="personal-projects__grid">
          @for (project of projects; track project.slug) {
            <article class="pp-card" [class.pp-card--private]="project.isPrivate">
              <!-- Header row -->
              <div class="pp-card__head">
                <span
                  class="pp-card__lang-dot pp-card__lang-dot--{{ getLangKey(project.language) }}"
                ></span>
                <span class="pp-card__lang">{{ project.language }}</span>
                @if (project.liveUrl) {
                  <a
                    [href]="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pp-card__badge pp-card__badge--demo"
                    aria-label="Open {{ project.title }} demo"
                  >
                    <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                      <path
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M7 17 17 7M9 7h8v8"
                      />
                    </svg>
                    Demo
                  </a>
                } @else if (project.isPrivate) {
                  <span class="pp-card__badge pp-card__badge--private">
                    <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">
                      <path
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        d="M12 17v-5M8 10V8a4 4 0 0 1 8 0v2M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"
                      />
                    </svg>
                    Private
                  </span>
                } @else if (project.githubUrl) {
                  <a
                    [href]="project.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pp-card__badge pp-card__badge--github"
                    aria-label="View {{ project.title }} on GitHub"
                  >
                    <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                      <path
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M7 17 17 7M9 7h8v8"
                      />
                    </svg>
                    GitHub
                  </a>
                }
              </div>

              <!-- Content -->
              <h3 class="pp-card__title">{{ project.title }}</h3>

              @if (project.highlight) {
                <p class="pp-card__highlight">{{ project.highlight }}</p>
              }

              <p class="pp-card__description">{{ project.description }}</p>

              <!-- Tech tags -->
              <ul class="pp-card__tech" role="list">
                @for (tech of project.technologies; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>

              <div class="pp-card__actions">
                <button
                  type="button"
                  class="pp-card__button"
                  (click)="openProject(project)"
                  aria-haspopup="dialog"
                >
                  View Details
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M5 12h14M13 6l6 6-6 6"
                    />
                  </svg>
                </button>

                @if (project.liveUrl) {
                  <a
                    [href]="project.liveUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pp-card__button pp-card__button--demo"
                    aria-label="Open {{ project.title }} demo"
                  >
                    Demo
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M7 17 17 7M9 7h8v8"
                      />
                    </svg>
                  </a>
                }

                @if (project.githubUrl) {
                  <a
                    [href]="project.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="pp-card__button pp-card__button--source"
                    aria-label="View {{ project.title }} source code"
                  >
                    Source Code
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M7 17 17 7M9 7h8v8"
                      />
                    </svg>
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>

      @if (activeProject(); as project) {
        <dialog
          #projectDialog
          class="project-modal"
          aria-labelledby="project-modal-title"
          (cancel)="$event.preventDefault(); closeProject()"
        >
          <button
            type="button"
            class="project-modal__backdrop"
            aria-label="Dismiss project details"
            tabindex="-1"
            (click)="closeProject()"
          ></button>
          <div class="project-modal__panel">
            <header class="project-modal__header">
              <div>
                <p class="eyebrow project-modal__eyebrow">{{ project.highlight }}</p>
                <h3 id="project-modal-title" class="project-modal__title">{{ project.title }}</h3>
              </div>
              <button
                type="button"
                class="project-modal__close"
                aria-label="Close project details"
                (click)="closeProject()"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    d="M6 6l12 12M18 6L6 18"
                  />
                </svg>
              </button>
            </header>

            <div
              class="project-modal__body"
              role="region"
              aria-label="Project case study"
              tabindex="0"
              data-lenis-prevent
            >
              <p class="project-modal__summary">{{ project.description }}</p>
              @if (project.role) {
                <p class="project-modal__role">{{ project.role }}</p>
              }

              <section class="project-modal__section">
                <h4>Project overview</h4>
                <div class="project-modal__content">
                  @for (detail of project.details ?? []; track detail) {
                    <p>{{ detail }}</p>
                  }
                </div>
              </section>

              @if (project.architecture?.length) {
                <section class="project-modal__section">
                  <h4>System architecture</h4>
                  <div class="project-modal__content">
                    @for (item of project.architecture; track item) {
                      <p>{{ item }}</p>
                    }
                  </div>
                </section>
              }

              @if (project.flow?.length) {
                <section class="project-modal__section">
                  <h4>How it works</h4>
                  <ol class="project-flow" role="list" aria-label="Workflow steps">
                    @for (node of project.flow; track node) {
                      <li>{{ node }}</li>
                    }
                  </ol>
                </section>
              }

              @if (project.visualStats?.length) {
                <section class="project-modal__section">
                  <h4>Data coverage</h4>
                  <div class="project-modal__stats">
                    @for (stat of project.visualStats; track stat.label) {
                      <article [class]="'project-stat project-stat--' + (stat.tone ?? 'green')">
                        <span>{{ stat.label }}</span>
                        <strong>{{ stat.value }}</strong>
                        <p>{{ stat.detail }}</p>
                      </article>
                    }
                  </div>
                </section>
              }

              @if (project.nextSteps?.length) {
                <section class="project-modal__section">
                  <h4>Future work</h4>
                  <ul class="project-modal__next">
                    @for (item of project.nextSteps; track item) {
                      <li>{{ item }}</li>
                    }
                  </ul>
                </section>
              }

              <section class="project-modal__section">
                <h4>Technology</h4>
                <ul role="list" class="project-modal__tags">
                  @for (tech of project.technologies; track tech) {
                    <li>{{ tech }}</li>
                  }
                </ul>
              </section>
            </div>

            <footer class="project-modal__footer">
              @if (getProjectLinks(project).length) {
                <div class="project-modal__links" aria-label="Project source links">
                  @for (link of getProjectLinks(project); track link.url) {
                    <a
                      class="btn btn--ghost"
                      [href]="link.url"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {{ link.label }}
                      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                        <path
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M7 17 17 7M9 7h8v8"
                        />
                      </svg>
                    </a>
                  }
                </div>
              }
              <button type="button" class="btn btn--primary" (click)="closeProject()">Done</button>
            </footer>
          </div>
        </dialog>
      }
    </section>
  `,
  styleUrl: './personal-projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalProjects {
  protected readonly heading = PERSONAL_PROJECTS_HEADING;
  protected readonly intro = PERSONAL_PROJECTS_INTRO;
  protected readonly projects: readonly PersonalProject[] = PERSONAL_PROJECTS;
  protected readonly activeSlug = signal<string | null>(null);
  protected readonly activeProject = computed<PersonalProject | null>(() => {
    const slug = this.activeSlug();
    return this.projects.find((project) => project.slug === slug) ?? null;
  });

  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef);
  private readonly scrollService = inject(ScrollService);
  private readonly injector = inject(Injector);
  private ctx?: ReturnType<typeof gsap.context>;

  @ViewChild('projectDialog') private projectDialog?: ElementRef<HTMLDialogElement>;

  protected getLangKey(lang: string): string {
    const map: Record<string, string> = {
      'C#': 'csharp',
      TypeScript: 'typescript',
      Python: 'python',
      Kotlin: 'kotlin',
      JavaScript: 'javascript',
    };
    return map[lang] ?? 'default';
  }

  protected openProject(project: PersonalProject): void {
    this.activeSlug.set(project.slug);
    this.scrollService.stop();
    this.lockPageScroll();
    afterNextRender(() => this.projectDialog?.nativeElement.showModal(), {
      injector: this.injector,
    });
  }

  protected closeProject(): void {
    this.projectDialog?.nativeElement.close();
    this.activeSlug.set(null);
    this.scrollService.start();
    this.unlockPageScroll();
  }

  protected getProjectLinks(project: PersonalProject): readonly { label: string; url: string }[] {
    const links: { label: string; url: string }[] = [];

    if (project.liveUrl) {
      links.push({ label: 'Demo', url: project.liveUrl });
    }

    if (project.sourceLinks?.length) {
      links.push(...project.sourceLinks);
    } else if (project.githubUrl) {
      links.push({ label: 'Source Code', url: project.githubUrl });
    }

    return links;
  }

  constructor() {
    afterNextRender(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      this.ctx = gsap.context(() => {
        const cards = this.elementRef.nativeElement.querySelectorAll('.pp-card');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.personal-projects__grid',
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });

      this.destroyRef.onDestroy(() => {
        if (this.ctx) {
          this.ctx.revert();
        }
      });
    });

    this.destroyRef.onDestroy(() => {
      this.unlockPageScroll();
      this.scrollService.start();
    });
  }

  private lockPageScroll(): void {
    if (typeof document === 'undefined') return;

    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
  }

  private unlockPageScroll(): void {
    if (typeof document === 'undefined') return;

    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  }
}
