// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileHeader } from './components/profile-header/profile-header';
import { SocialLinks } from './components/social-links/social-links';
import { LinkCardComponent } from './components/link-card/link-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProfileHeader, SocialLinks, LinkCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  profile = {
    name: 'Lucas Galindo',
    title: 'Dev Sênior · Código que vende',
    bio: 'Checkout, segurança e tecnologia aplicada a vendas.',
    image: 'assets/foto.jpg',
    company: 'The NorthScale',
    companyLogo: 'assets/northscale.png',
    companyLink: 'https://bio.thenorthscales.com/'
  };

  links = [
    {
      icon: 'bi-instagram',
      title: 'Siga no Instagram',
      subtitle: '@dev.lucasgalindo · dicas, análises e bastidores',
      url: 'https://www.instagram.com/dev.lucasgalindo',
      highlight: true
    },
    {
      icon: 'bi-globe2',
      title: 'The NorthScale',
      subtitle: 'Onde eu trabalho hoje como Dev Sênior',
      url: 'https://bio.thenorthscales.com/',
      highlight: false
    },
    {
      icon: 'bi-whatsapp',
      title: 'Vamos conversar',
      subtitle: 'Parcerias, contato profissional e dúvidas',
      url: 'https://api.whatsapp.com/send?phone=5588981092374',
      highlight: false
    }
  ];
}
