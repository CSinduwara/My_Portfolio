import { Component } from '@angular/core';
// Import Angular-required modules (like RouterOutlet, CommonModule, etc.)
import { CommonModule } from '@angular/common'; 
import { RouterOutlet } from '@angular/router';

// 1. ADD THESE IMPORTS:
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  
  // 2. ADD COMPONENT CLASS NAMES HERE:
  imports: [
    CommonModule,
    RouterOutlet,
    Navbar, // <--- Add your components here
    Hero,
    About,
    Projects,
    Contact,
    Footer
  ] 
})
export class AppComponent {
  title = 'my-portfolio';
}