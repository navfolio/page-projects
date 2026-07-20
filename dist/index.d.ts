export interface ProjectsModuleOptions {
    enabled?: boolean;
    route?: string;
}
export declare function projectsModule(options?: ProjectsModuleOptions): {
    id: string;
    enabled: boolean | undefined;
    route: string;
    nav: {
        label: string;
        href: string;
    };
    collections: string[];
    i18n: import("@navfolio/core").NavfolioI18nContribution;
    scaffold: {
        command: string;
        collection: string;
        directory: string;
        defaultExtension: "mdx";
        template: "project";
    };
};
//# sourceMappingURL=index.d.ts.map