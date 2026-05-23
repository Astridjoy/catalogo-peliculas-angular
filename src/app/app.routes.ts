import { Routes } from '@angular/router';
import { Movies } from './movies/movies';
import { MovieComponent } from './movie/movie';
import { AddMovie } from './add-movie/add-movie';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: Movies },
  { path: 'movie/:id', component: MovieComponent },
  { path: 'add-movie', component: AddMovie }
];