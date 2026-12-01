import { Component, OnInit } from '@angular/core';
import { ProjectsComponent } from "../projects/projects.component";
import { ExperiencesComponent } from "../experiences/experiences.component";
import { AboutMeComponent } from "../about-me/about-me.component";
import { MyServicesComponent } from "../my-services/my-services.component";
import { ContactMeComponent } from '../../components/contact-me/contact-me.component';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  imports: [ProjectsComponent, ExperiencesComponent, AboutMeComponent, MyServicesComponent, ContactMeComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Minalu Mesele Mengesha | Full-Stack Developer',
      description: 'Minalu Mesele Mengesha builds React and Angular web apps, Node.js APIs, and React Native mobile apps for logistics, education, and commerce.',
      path: '/'
    });
  }
}
