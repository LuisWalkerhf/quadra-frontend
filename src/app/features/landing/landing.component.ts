import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { DemoService } from '../../core/demo.service';
import { I18nService } from '../../core/i18n';
import { QuadraWordmarkComponent } from '../../shared/quadra-wordmark.component';
import { ActaSheetComponent } from './acta-sheet.component';
import { DebtRingComponent } from './debt-ring.component';
import { HowStepsComponent } from './how-steps.component';
import { LANDING } from './landing.content';
import { PrivacyViewComponent } from './privacy-view.component';

@Component({
  selector: 'app-landing',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    ActaSheetComponent,
    DebtRingComponent,
    HowStepsComponent,
    PrivacyViewComponent,
    QuadraWordmarkComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent {
  protected readonly auth = inject(AuthService);
  protected readonly demo = inject(DemoService);
  private readonly i18n = inject(I18nService);

  protected readonly copy = computed(() => LANDING[this.i18n.lang()]);
  protected readonly homeLink = computed(() => (this.auth.isAdmin() ? '/admin' : '/dashboard'));
}
