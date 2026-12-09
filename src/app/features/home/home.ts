import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { TranslationService } from '../../core/services/translation.service';
import { AboutComponent } from '../about/about';
import { BusinessCardComponent } from '../business-card/business-card';
import { ContactComponent } from '../contact/contact';
import { EducationComponent } from '../education/education';
import { ExperienceComponent } from '../experience/experience';
import { ProjectsComponent } from '../projects/projects';
import { SkillsComponent } from '../skills/skills';
import { HeroComponent } from './hero';

@Component({
  selector: 'app-home',
  imports: [HeroComponent, AboutComponent, ExperienceComponent, ProjectsComponent, SkillsComponent, EducationComponent, BusinessCardComponent, ContactComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-about />
    <app-experience />
    <app-projects />
    <app-skills />
    <app-education />
    <app-business-card />
    <app-contact />
  `,
})
export class HomeComponent {
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(TranslationService);

  constructor() {
    effect(() => {
      this.i18n.language();
      this.seo.setHome();
    });
  }
}
