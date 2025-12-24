import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  image?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with Angular and TypeScript. Features smooth animations, multiple sections, and a professional design.',
      technologies: ['Angular', 'TypeScript', 'CSS3', 'Responsive Design'],
      link: '#',
      featured: true
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with product filtering, shopping cart, and checkout functionality. Implements modern web standards.',
      technologies: ['Angular', 'Node.js', 'MongoDB', 'Express'],
      link: '#',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, user authentication, and project organization features.',
      technologies: ['Angular', 'Firebase', 'Material Design', 'TypeScript'],
      link: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather application that displays current conditions and forecasts. Integrates with real-time weather APIs.',
      technologies: ['Angular', 'REST API', 'Chart.js', 'Bootstrap'],
      link: '#'
    },
    {
      title: 'Blog Platform',
      description: 'Dynamic blog platform with markdown support, categories, tags, and search functionality. SEO optimized.',
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Tailwind CSS'],
      link: '#'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Aggregated social media analytics dashboard displaying metrics from multiple platforms with visual charts.',
      technologies: ['Angular', 'Chart.js', 'Angular Material', 'RxJS'],
      link: '#'
    }
  ];
}