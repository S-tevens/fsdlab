import { Injectable } from '@angular/core';

export interface Movie {
  name: string;
  rating: number;
  review: string;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  private movies: Movie[] = [];
  add(movie: Movie) { this.movies.push(movie); }
  getAll() { return this.movies; }
}
