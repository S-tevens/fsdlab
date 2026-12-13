import { Component, Input } from '@angular/core';
import { Movie } from './movie.service';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  template: `
    <article>
      <h3>{{ movie.name }}</h3>
      <p>Rating: {{ movie.rating }} / 5</p>
      <p>{{ movie.review }}</p>
    </article>
  `,
  styles: [`article{border:1px solid #ccc;padding:12px;margin:10px 0;border-radius:6px}`]
})
export class MovieCardComponent {
  @Input({ required: true }) movie!: Movie;
}
