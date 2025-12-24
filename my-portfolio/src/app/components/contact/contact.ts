import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContactInfo {
  label: string;
  value: string;
  icon: string;
}

interface SocialLink {
  name: string;
  url: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactInfo: ContactInfo[] = [
    {
      label: 'Email',
      value: 'your.email@example.com',
      icon: '✉️'
    },
    {
      label: 'Phone',
      value: '+1 (555) 123-4567',
      icon: '📱'
    },
    {
      label: 'Location',
      value: 'Your City, Country',
      icon: '📍'
    }
  ];

  socialLinks: SocialLink[] = [
    {
      name: 'GitHub',
      url: 'https://github.com/yourprofile',
      icon: '⚫',
      color: '#333'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/yourprofile',
      icon: '💼',
      color: '#0077b5'
    },
    {
      name: 'Facebook',
      url: 'https://facebook.com/yourprofile',
      icon: '👤',
      color: '#1877f2'
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/yourprofile',
      icon: '𝕏',
      color: '#000'
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/1234567890',
      icon: '💬',
      color: '#25d366'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/yourprofile',
      icon: '📸',
      color: '#e4405f'
    }
  ];

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;

  onSubmit() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      this.submitted = true;
      console.log('Form Data:', this.formData);
      // Reset form after 3 seconds
      setTimeout(() => {
        this.formData = { name: '', email: '', subject: '', message: '' };
        this.submitted = false;
      }, 3000);
    }
  }
}