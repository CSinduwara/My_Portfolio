import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavLink {
  name: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  currentYear = new Date().getFullYear();

  navLinks: NavLink[] = [
    { name: 'Home', url: '#home' },
    { name: 'About', url: '#about' },
    { name: 'Projects', url: '#projects' },
    { name: 'Contact', url: '#contact' }
  ];

  socialLinks = [
    { name: 'GitHub', url: 'https://github.com/yourprofile', icon: '⚫' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile', icon: '💼' },
    { name: 'Twitter', url: 'https://twitter.com/yourprofile', icon: '𝕏' },
    { name: 'Instagram', url: 'https://instagram.com/yourprofile', icon: '📸' }
  ];

  skills = ['Angular', 'TypeScript', 'Full Stack', 'Web Design', 'API Integration'];
}