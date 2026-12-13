import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MovieService, Movie } from './movie.service';
import { MovieCardComponent } from './movie-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MovieCardComponent],
  template: `
    <main>
      <a routerLink="/">Logout</a>
      <h1>Movie Review System</h1>
      <form (ngSubmit)="add()">
        <input name="name" [(ngModel)]="name" placeholder="Movie name" required>
        <input name="rating" type="number" [(ngModel)]="rating"
          min="1" max="5" required>
        <textarea name="review" [(ngModel)]="review" placeholder="Review" required></textarea>
        <button>Add review</button>
      </form>
      <p *ngIf="error">{{ error }}</p>
      <app-movie-card *ngFor="let movie of movies" [movie]="movie" />
    </main>
  `,
  styles: [`main{max-width:650px;margin:25px auto;font-family:Arial}
    form{display:grid;gap:10px}input,textarea,button{padding:10px}`]
})
export class HomeComponent {
  name = '';
  rating = 5;
  review = '';
  error = '';
  constructor(private service: MovieService) {}
  get movies() { return this.service.getAll(); }
  add() {
    if (!this.name.trim() || !this.review.trim() || this.rating < 1 || this.rating > 5) {
      this.error = 'Enter a movie, a review and a rating from 1 to 5.';
      return;
    }
    this.service.add({ name: this.name, rating: this.rating, review: this.review } as Movie);
    this.name = '';
    this.rating = 5;
    this.review = '';
    this.error = '';
  }
}
