import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule, ReactiveFormsModule, FormControl, FormGroup,
  Validators, NgForm
} from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  tdName = '';
  tdEmail = '';
  tdCourse = '';
  registered: string[] = [];

  reactiveForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    course: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  saveTemplate(form: NgForm) {
    if (form.valid) {
      this.registered.push(this.tdName);
      form.resetForm();
    }
  }

  saveReactive() {
    if (this.reactiveForm.valid) {
      this.registered.push(this.reactiveForm.controls.name.value);
      this.reactiveForm.reset();
    }
  }
}
