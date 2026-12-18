import { Routes } from '@angular/router';
import { PersonalDocs } from './src/pages/personal-docs/personal-docs';
import { Home } from './src/pages/home/home';
import { CS } from './src/pages/cs/cs';
import { NLP } from './src/pages/nlp/nlp';

export const routes: Routes = [
  { path: '', component: Home, title: 'Ian Rodriguez: Home' },
  { path: 'pages/personal-docs', component: PersonalDocs, title: 'Ian Rodriguez: CV & Resume' },
  { path: 'pages/cs', component: CS, title: 'Ian Rodriguez: CS Projects' },
  { path: 'pages/nlp', component: NLP, title: 'Ian Rodriguez: NLP Projects' },
  { path: '**', redirectTo: '' },
];
