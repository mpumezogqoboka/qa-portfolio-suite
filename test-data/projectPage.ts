export interface projectCardData {
  title: string;
  subtitle: string;
  tags: string[];
  links: {
    github: string;
    liveApp: string;
  };
}

export const projectsPageData = {
  portfolioProject: {
    title: 'Automated Portfolio Suite (Continuous Integration)',
    subtitle: 'Next.js Application Architecture & Playwright Suite',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Playwright', 'GitHub Actions'],
    links: {
      github: 'https://github.com/mpumezogqoboka/qa-portfolio-suite',
      liveApp: '/',
    },
  },
};
