import { describe, it, expect } from 'vitest';
import {
  EXPERIENCE,
  PROJECTS,
  PERSONAL_PROJECTS,
  HAS_RESUME_PDF,
  CONTACT_LINKS,
} from './portfolio.data';
import { PortfolioProject } from '../models/portfolio.models';

describe('Portfolio Data', () => {
  describe('PROJECTS', () => {
    it('contains at least one published project', () => {
      const published = PROJECTS.filter((p: PortfolioProject) => p.status === 'published');
      expect(published.length).toBeGreaterThanOrEqual(1);
    });

    it('published projects have a route configured', () => {
      const published = PROJECTS.filter((p: PortfolioProject) => p.status === 'published');
      published.forEach((p: PortfolioProject) => {
        expect(p.route).toBeTruthy();
      });
    });

    it('projects in development or planned do not have repository URLs', () => {
      const unpublished = PROJECTS.filter((p: PortfolioProject) => p.status !== 'published');
      unpublished.forEach((p: PortfolioProject) => {
        expect(p.repositoryUrl).toBeUndefined();
      });
    });

    it('all project slugs are unique', () => {
      const slugs = PROJECTS.map((p: PortfolioProject) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    });

    it('each project has a number string', () => {
      PROJECTS.forEach((p: PortfolioProject) => {
        expect(p.number).toBeTruthy();
        expect(typeof p.number).toBe('string');
      });
    });

    it('each project has technologies array with items', () => {
      PROJECTS.forEach((p: PortfolioProject) => {
        expect(p.technologies.length).toBeGreaterThan(0);
      });
    });
  });

  describe('PERSONAL_PROJECTS', () => {
    it('features YEG Neighbourhood Lens first with demo and source links', () => {
      const firstProject = PERSONAL_PROJECTS[0];

      expect(firstProject.slug).toBe('yeg-neighbourhood-lens');
      expect(firstProject.liveUrl).toBe('https://yeglens.sandeepbuilds.com');
      expect(firstProject.githubUrl).toContain('github.com');
    });

    it('has unique slugs and https links for every personal project', () => {
      const slugs = PERSONAL_PROJECTS.map((project) => project.slug);
      expect(new Set(slugs).size).toBe(slugs.length);

      for (const project of PERSONAL_PROJECTS) {
        const links = [
          project.githubUrl,
          project.liveUrl,
          ...(project.sourceLinks?.map((link) => link.url) ?? []),
        ].filter((url): url is string => Boolean(url));
        for (const url of links) {
          expect(url).toMatch(/^https:\/\//);
        }
      }
    });

    it('lists Agent Supervisor as public source with its public site and source links', () => {
      const supervisor = PERSONAL_PROJECTS.find((project) => project.slug === 'jules-supervisor');
      expect(supervisor?.title).toBe('Agent Supervisor');
      expect(supervisor?.liveUrl).toBe('https://supervisor.sandeepbuilds.com');
      expect(supervisor?.githubUrl).toContain('github.com/sandeepyeg/jules-supervisor');
      expect(supervisor?.highlight).toMatch(/^Public source/);
      expect(supervisor?.highlight).not.toContain('Open source');
    });

    it('replaces Project Jupiter with Worklog and links to the public source', () => {
      expect(PERSONAL_PROJECTS.some((project) => project.slug === 'project-jupiter')).toBe(false);
      expect(PERSONAL_PROJECTS.some((project) => project.title === 'Project Jupiter')).toBe(false);

      const worklog = PERSONAL_PROJECTS.find((project) => project.slug === 'worklog');
      expect(worklog?.title).toBe('Worklog');
      expect(worklog?.githubUrl).toBe('https://github.com/sandeepyeg/worklog-public');
      expect(worklog?.liveUrl).toBe('https://worklog.sandeepbuilds.com/showcase/');
      expect(worklog?.highlight).toContain('MIT');
      expect(worklog?.description).toMatch(/35-tool MCP server/);
      expect(worklog?.technologies).toEqual(
        expect.arrayContaining(['TypeScript', 'Next.js', 'PostgreSQL']),
      );
    });

    it('describes CaseWing as a private pilot in active testing', () => {
      const casewing = PERSONAL_PROJECTS.find((project) => project.slug === 'casewing');
      expect(casewing?.highlight).toBe('Private pilot · Active testing');
      expect(casewing?.description).toMatch(/active pilot testing/i);
      expect(casewing?.description).not.toMatch(/pre-launch/i);
      expect(casewing?.language).not.toBe('Architecture');
      expect(casewing?.isPrivate).toBe(true);
      expect(casewing?.githubUrl).toBeUndefined();
    });

    it('describes CorePlatform as implemented shared SaaS foundations', () => {
      const corePlatform = PERSONAL_PROJECTS.find((project) => project.slug === 'saas-factory');
      expect(corePlatform?.description).toMatch(/implemented shared foundations/i);
      expect(corePlatform?.description).not.toMatch(/architecture study/i);
      expect(corePlatform?.highlight).not.toMatch(/Architecture design/i);
      expect(corePlatform?.githubUrl).toBeUndefined();
    });
  });

  describe('CONTACT_LINKS', () => {
    it('has an email link', () => {
      const email = CONTACT_LINKS.find((l) => l.kind === 'email');
      expect(email).toBeDefined();
      expect(email!.href).toBe('mailto:johalsandeepg@gmail.com');
    });

    it('has a LinkedIn link', () => {
      const linkedin = CONTACT_LINKS.find((l) => l.kind === 'linkedin');
      expect(linkedin).toBeDefined();
      expect(linkedin!.href).toContain('linkedin.com');
    });

    it('has a GitHub link', () => {
      const github = CONTACT_LINKS.find((l) => l.kind === 'github');
      expect(github).toBeDefined();
      expect(github!.href).toContain('github.com');
    });
  });

  describe('EXPERIENCE', () => {
    it('lists Alberta Motor Association (AMA) as the single current role', () => {
      const currentRoles = EXPERIENCE.filter((entry) => entry.current);
      expect(currentRoles).toHaveLength(1);
      expect(EXPERIENCE[0].company).toBe('Alberta Motor Association (AMA)');
      expect(EXPERIENCE[0].role).toBe('Software Developer II');
      expect(EXPERIENCE[0].current).toBe(true);
    });
  });

  describe('HAS_RESUME_PDF', () => {
    it('is a boolean', () => {
      expect(typeof HAS_RESUME_PDF).toBe('boolean');
    });
  });
});
