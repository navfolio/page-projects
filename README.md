# @navfolio/page-projects

Projects page module for Navfolio.

Most users should import `projectsModule` from `@navfolio/pages`, which
aggregates the built-in page modules. This package exists so the Projects module
can be maintained and versioned independently.

```ts
import { projectsModule } from '@navfolio/page-projects';

export default defineNavfolioConfig({
  modules: [
    projectsModule({
      route: '/work',
    }),
  ],
});
```
