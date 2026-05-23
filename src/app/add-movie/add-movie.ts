import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css',
})
export class AddMovie {

  movie = {
    title: '',
    synopsis: '',
    year: 0,
    cover: ''
  };

  constructor(private http: HttpClient) {}

  saveMovie() {

    this.http.post(
      'http://127.0.0.1:8001/movies',
      this.movie
    ).subscribe({

      next: (response) => {
        alert('Película guardada correctamente');
        console.log(response);
        window.location.href = '/movies';
      },

      error: (error) => {
        console.error('Error:', error);
      }

    });

  }

}