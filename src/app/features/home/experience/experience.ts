import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  inject,
  DestroyRef,
} from '@angular/core';
import { SectionHeading } from '../../../shared/components/section-heading/section-heading';
import { EDUCATION, EXPERIENCE, EXPERIENCE_HEADING } from '../../../core/data/portfolio.data';
import { DevTerminal } from './dev-terminal/dev-terminal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-experience',
  imports: [SectionHeading, DevTerminal],
  template: `
    <section class="section experience" id="experience" data-theme="ink">
      <div class="container">
        <app-section-heading eyebrow="Career" [heading]="heading" />

        <div class="experience__grid">
          <!-- Left Column: Timeline & Education -->
          <div class="experience__left">
            <div class="timeline-container">
              <div class="timeline__line" aria-hidden="true">
                <div class="timeline__line-progress"></div>
              </div>
              <ol role="list" class="timeline">
                @for (job of experience; track job.period + job.company + job.role) {
                  <li class="timeline__item" [class.timeline__item--current]="job.current">
                    <div class="timeline__marker" aria-hidden="true">
                      <span class="timeline__dot"></span>
                    </div>
                    <div class="timeline__content">
                      <p class="timeline__period">{{ job.period }}</p>
                      <h3 class="timeline__role">{{ job.role }}</h3>
                      <p class="timeline__company">{{ job.company }} · {{ job.location }}</p>
                      <p class="timeline__desc">{{ job.description }}</p>
                    </div>
                  </li>
                }
              </ol>
            </div>
          </div>

          <!-- Right Column: Interactive Terminal Simulator -->
          <div class="experience__right">
            <app-dev-terminal />
          </div>
        </div>

        <div class="education">
          <p class="eyebrow">Education</p>
          <ul role="list" class="education__list">
            @for (edu of education; track edu.qualification) {
              <li class="education__item">
                <span class="education__qual">{{ edu.qualification }}</span>
                <span class="education__inst">{{ edu.institution }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly heading = EXPERIENCE_HEADING;
  protected readonly experience = EXPERIENCE;
  protected readonly education = EDUCATION;

  private readonly destroyRef = inject(DestroyRef);
  private ctx?: ReturnType<typeof gsap.context>;

  constructor() {
    afterNextRender(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      this.ctx = gsap.context(() => {
        // Draw progress line
        gsap.fromTo(
          '.timeline__line-progress',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline',
              start: 'top 60%',
              end: 'bottom 60%',
              scrub: true,
            },
          },
        );

        // Activate dots and items on scroll cross
        const items = document.querySelectorAll('.timeline__item');
        items.forEach((item) => {
          // Fade in the timeline item itself as it enters the viewport
          gsap.fromTo(
            item,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            },
          );

          const dot = item.querySelector('.timeline__dot');
          const content = item.querySelector('.timeline__content');

          gsap.to(content, { opacity: 0.8, x: 0 }); // Base state

          ScrollTrigger.create({
            trigger: item,
            start: 'top 60%',
            onEnter: () => {
              const isCurrent = item.classList.contains('timeline__item--current');
              gsap.to(dot, {
                backgroundColor: isCurrent ? 'var(--color-lime)' : 'var(--accent-2)',
                borderColor: isCurrent ? 'var(--color-lime)' : 'var(--accent-2)',
                scale: 1.2,
                duration: 0.4,
              });
              gsap.to(content, {
                opacity: 1,
                x: 10,
                duration: 0.4,
              });
            },
            onLeaveBack: () => {
              const isCurrent = item.classList.contains('timeline__item--current');
              gsap.to(dot, {
                backgroundColor: isCurrent ? 'var(--color-lime)' : 'var(--color-ink-soft)',
                borderColor: isCurrent ? 'var(--color-lime)' : 'var(--fg-muted)',
                scale: 1.0,
                duration: 0.4,
              });
              gsap.to(content, {
                opacity: 0.7,
                x: 0,
                duration: 0.4,
              });
            },
          });
        });
      });

      // Recalculate ScrollTrigger offsets once layout settles
      ScrollTrigger.refresh();

      this.destroyRef.onDestroy(() => {
        if (this.ctx) {
          this.ctx.revert();
        }
      });
    });
  }
}
