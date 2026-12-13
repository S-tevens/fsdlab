import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

type Task = {
  _id: string;
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed';
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private api = 'http://localhost:5000/api/tasks';
  tasks: Task[] = [];
  title = '';
  description = '';
  message = '';

  constructor(private http: HttpClient) {}
  ngOnInit() { this.load(); }

  load() {
    this.http.get<Task[]>(this.api).subscribe({
      next: (data) => this.tasks = data,
      error: () => this.message = 'Cannot connect to API'
    });
  }

  add() {
    if (!this.title.trim()) return;
    this.http.post(this.api, { title: this.title, description: this.description }).subscribe(() => {
      this.title = '';
      this.description = '';
      this.load();
    });
  }

  changeStatus(task: Task, event: Event) {
    const status = (event.target as HTMLSelectElement).value;
    this.http.put(`${this.api}/${task._id}`, { status }).subscribe(() => this.load());
  }

  remove(id: string) {
    this.http.delete(`${this.api}/${id}`).subscribe(() => this.load());
  }
}
