import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n';
import { LANDING } from './landing.content';
import { CIRCLE, COMPANIES, Company, RESULT, bs } from './sample-circle';

/**
 * El mismo círculo visto desde cada cuenta. Sigue las reglas del backend
 * (graph/analysis.py): nombre solo para contrapartes directas, monto solo en las
 * deudas propias y lo cancelado visible para todas.
 */
@Component({
  selector: 'app-privacy-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="intro">
      <h2>{{ copy().title }}</h2>
      <p>{{ copy().text }}</p>
    </div>

    <fieldset>
      <legend>{{ copy().choose }}</legend>
      <div class="options">
        @for (c of companies; track c) {
          <label>
            <input type="radio" name="privacy-view" [value]="c" [checked]="viewer() === c" (change)="viewer.set(c)" />
            <span>{{ content().companies[c].name }}</span>
          </label>
        }
      </div>
    </fieldset>

    <table>
      <thead>
        <tr>
          <th scope="col">{{ copy().debt }}</th>
          <th scope="col">{{ copy().amount }}</th>
          <th scope="col">{{ copy().cancels }}</th>
        </tr>
      </thead>
      <tbody>
        @for (r of rows(); track $index) {
          <tr [class.mine]="r.mine">
            <td>
              <span class="party" [class.hidden]="r.debtor.hidden">{{ r.debtor.label }}</span>
              {{ copy().owes }}
              <span class="party" [class.hidden]="r.creditor.hidden">{{ r.creditor.label }}</span>
            </td>
            <td>
              @if (r.mine) {
                <strong>{{ r.amount }}</strong>
              } @else {
                <span class="private">{{ copy().private }}</span>
              }
            </td>
            <td>{{ r.cancelled }}</td>
          </tr>
        }
      </tbody>
    </table>

    <p class="note">{{ copy().note }}</p>
  `,
  styleUrl: './privacy-view.component.css',
})
export class PrivacyViewComponent {
  private readonly i18n = inject(I18nService);
  protected readonly content = computed(() => LANDING[this.i18n.lang()]);
  protected readonly copy = computed(() => this.content().privacy);

  protected readonly companies = COMPANIES;
  protected readonly viewer = signal<Company>('hardware');

  protected readonly rows = computed(() => {
    const me = this.viewer();
    const lang = this.i18n.lang();
    const own = CIRCLE.filter((d) => d.debtor === me || d.creditor === me);
    const known = new Set(own.flatMap((d) => [d.debtor, d.creditor]));
    const party = (c: Company) => {
      const { name, anonymous } = this.content().companies[c];
      if (c === me) return { label: `${name} (${this.copy().you})`, hidden: false };
      return known.has(c) ? { label: name, hidden: false } : { label: anonymous, hidden: true };
    };
    return CIRCLE.map((d) => ({
      debtor: party(d.debtor),
      creditor: party(d.creditor),
      mine: own.includes(d),
      amount: bs(d.amount, lang),
      cancelled: bs(RESULT.perDebt, lang),
    }));
  });
}
