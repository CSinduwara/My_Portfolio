import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Education {
  degree: string;
  field: string;
  institution: string;
  year: string;
  details?: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  education: Education[] = [
    {
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      institution: 'Your University Name',
      year: '2020 - 2024',
      details: 'Focused on software development, web technologies, and software engineering principles.'
    },
    {
      degree: 'Diploma',
      field: 'Information Technology',
      institution: 'Your Institute Name',
      year: '2018 - 2020',
      details: 'Foundational knowledge in IT and programming.'
    }
  ];

  aboutText = `I'm a passionate full-stack developer with a strong foundation in modern web technologies. 
  With expertise in Angular, TypeScript, and responsive design, I create engaging and functional web applications. 
  I'm committed to writing clean, maintainable code and continuously learning new technologies to stay ahead in the industry.`;
}