import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  year = new Date().getFullYear();
  services = [
    {
      title: "Portails et Clôtures",
      text: "Conception et fabrication sur mesure de portails battants ou coulissants, classiques ou modernes, garantissant sécurité et esthétique.",
      image: "assets/portail.jpg"
    },
    {
      title: "Escaliers et garde-corps métalliques",
      text: "Réalisation d'escaliers intérieurs et extérieurs, droits, hélicoïdaux ou quart-tournants, alliant design et solidité pour tous types de bâtiments.",
      image: "/assets/escalier.jpg"
    },
    {
      title: "Structures métalliques",
      text: "Conception et fabrication sur mesure de structures métalliques pour vos bâtiments et aménagements : charpentes, bardage...",
      image: "assets/structure.jpg"
    }
    ,
    {
      title: "Divers",
      text: "Réalisation de tous types de petits ouvrages métalliques sur mesure : supports, étagères, éléments décoratifs, mobiliers industriels ou sur-mesure.",
      image: "assets/divers.jpg"
    }
  ];
}
