import { Routes } from '@angular/router';
import { B } from './b/b';
import { A } from './a/a';
import { Cocktails } from './cocktails/cocktails';

export const routes: Routes = [
    {
        path: 'cocktails/:cocktailId',
        component: Cocktails,
    },
    {
        path: 'b',
        component: B,
        title: 'page B'
    },
    {
        path: '',
        component: A,
        title: 'page A'
    },
];
