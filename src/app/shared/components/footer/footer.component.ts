import { Component, input } from '@angular/core';
import { TeamMember } from '../../../core/models/team-member.model';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.component.scss',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly teamName = input('Angular Quest Team');
  readonly teamGitHubUrl = input('https://github.com/RSsalaa/angular-quest');
  readonly teamMembers = input<TeamMember[]>([]);
  readonly year = input(new Date().getFullYear());
  readonly courseName = input('RS School Angular Course');
  readonly courseUrl = input('https://rs.school/courses/angular');
}
