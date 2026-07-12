export interface ProjectsModuleOptions {
  enabled?: boolean;
  route?: string;
}

export function projectsModule(options: ProjectsModuleOptions = {}) {
  const route = options.route ?? '/projects';

  return {
    id: 'projects',
    enabled: options.enabled,
    route,
    nav: {
      label: 'Projects',
      href: route,
    },
    collections: ['projects'],
    scaffold: {
      command: 'project',
      collection: 'projects',
      directory: 'src/content/projects',
      defaultExtension: 'mdx' as const,
      template: 'project' as const,
    },
  };
}
