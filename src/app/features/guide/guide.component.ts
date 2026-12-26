import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n';
import { environment } from '../../../environments/environment';
import { GUIDE } from './guide.content';

@Component({
  selector: 'app-guide',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './guide.component.html',
  styleUrl: './guide.component.css',
})
export class GuideComponent {
  private readonly i18n = inject(I18nService);
  protected readonly demoMode = environment.demoMode;
  protected readonly copy = computed(() => GUIDE[this.i18n.lang()]);

  protected readonly index = computed(() => {
    const c = this.copy();
    return [
      { id: 'problema', title: c.problem.title },
      { id: 'como-funciona', title: c.steps.title },
      { id: 'conceptos', title: c.concepts.title },
      { id: 'pantallas', title: c.tour.title },
      { id: 'privacidad', title: c.privacy.title },
      { id: 'preguntas', title: c.faq.title },
    ];
  });

  constructor() {
    // El encabezado es fijo: los saltos del índice tienen que frenar antes de quedar tapados.
    inject(ViewportScroller).setOffset([0, 96]);
  }
}
