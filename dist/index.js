export function projectsModule(options = {}) {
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
            defaultExtension: 'mdx',
            template: 'project',
        },
    };
}
