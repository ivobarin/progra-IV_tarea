import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-home',
  imports: [Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  h1 = "Programación 4";
  h2 = "Tarea de"
  h3 = "por Ivo Barinstein"
}
