import { Routes } from '@angular/router';
import { EducationPageComponent } from './pages/education-page.component';
import { HomePageComponent } from './pages/home-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { ProjectDetailPageComponent } from './pages/project-detail-page.component';
import { ProjectsPageComponent } from './pages/projects-page.component';
import { SkillsPageComponent } from './pages/skills-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPageComponent, title: 'Login | Manikanta' },
  { path: 'home', component: HomePageComponent, title: 'Home | Manikanta' },
  { path: 'projects', component: ProjectsPageComponent, title: 'Projects | Manikanta' },
  { path: 'projects/:slug', component: ProjectDetailPageComponent, title: 'Project Details | Manikanta' },
  { path: 'skills', component: SkillsPageComponent, title: 'Skills | Manikanta' },
  { path: 'education', component: EducationPageComponent, title: 'Education | Manikanta' },
  { path: '**', redirectTo: 'login' }
];
