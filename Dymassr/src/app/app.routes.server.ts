import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // {
  //   path: 'cocktails/:cocktailID',
  //   renderMode: RenderMode.Server,
  // },
  {
    path: 'cocktails/:cocktailID',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const cocktails = await (await fetch('https://restapi.fr/api/acocktails')).json();

      return cocktails.map((c: any) => ({
        cocktailId: c._id,
      }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
