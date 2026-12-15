import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { TranslationService } from './core/services/translation.service';
import { FooterComponent } from './layouts/footer';
import { NavbarComponent } from './layouts/navbar';
import { BackToTopComponent } from './shared/components/back-to-top';
import { CursorComponent } from './shared/components/cursor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BackToTopComponent, CursorComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly theme = inject(ThemeService);
  readonly i18n = inject(TranslationService);
}
