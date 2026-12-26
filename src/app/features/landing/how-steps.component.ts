import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n';
import { VotesRingComponent } from '../../shared/votes-ring.component';
import { LANDING } from './landing.content';
import { CIRCLE, COMPANIES, RESULT, bs } from './sample-circle';

/** Posición de cada empresa del ejemplo en el mapa, con su nombre del lado de afuera del círculo. */
const CIRCLE_NODES = [
  { x: 300, y: 70, label: { dx: 0, dy: -28, anchor: 'middle' } },
  { x: 410, y: 170, label: { dx: 26, dy: 6, anchor: 'start' } },
  { x: 300, y: 270, label: { dx: 0, dy: 40, anchor: 'middle' } },
  { x: 190, y: 170, label: { dx: -26, dy: 6, anchor: 'end' } },
];

/** Resto de la red: solo contexto visual. */
const OTHER_NODES = [
  [70, 70], [104, 288], [28, 226], [186, 28], [506, 60],
  [572, 104], [548, 262], [436, 318], [196, 326], [410, 26],
];
const OTHER_EDGES = [
  [70, 70, 190, 170], [104, 288, 190, 170], [104, 288, 28, 226], [186, 28, 300, 70], [70, 70, 186, 28],
  [410, 26, 300, 70], [506, 60, 410, 170], [506, 60, 572, 104], [410, 26, 506, 60], [548, 262, 410, 170],
  [436, 318, 300, 270], [548, 262, 436, 318], [196, 326, 300, 270], [104, 288, 196, 326],
];

@Component({
  selector: 'app-how-steps',
  imports: [RouterLink, VotesRingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './how-steps.component.html',
  styleUrl: './how-steps.component.css',
})
export class HowStepsComponent {
  private readonly i18n = inject(I18nService);
  protected readonly content = computed(() => LANDING[this.i18n.lang()]);
  protected readonly copy = computed(() => this.content().how);

  protected readonly otherNodes = OTHER_NODES;
  protected readonly otherEdges = OTHER_EDGES;

  /** Planilla de la ferretería: las dos cuentas del círculo y tres más. */
  protected readonly rows = computed(() => {
    const [fromBuilder, toDistributor] = CIRCLE;
    return [
      { collect: true, nit: '3365120015', amount: fromBuilder.amount, due: '18/11/2026' },
      { collect: false, nit: '2874510019', amount: toDistributor.amount, due: '30/11/2026' },
      { collect: true, nit: '1029384021', amount: 15_000, due: '04/12/2026' },
      { collect: false, nit: '4410072018', amount: 8_900, due: '15/12/2026' },
      { collect: true, nit: '5127730016', amount: 22_400, due: '20/12/2026' },
    ].map((r) => ({ ...r, amount: bs(r.amount, this.i18n.lang()) }));
  });

  protected readonly map = computed(() =>
    COMPANIES.map((company, i) => {
      const from = CIRCLE_NODES[i];
      const to = CIRCLE_NODES[(i + 1) % CIRCLE_NODES.length];
      const length = Math.hypot(to.x - from.x, to.y - from.y);
      const ux = (to.x - from.x) / length;
      const uy = (to.y - from.y) / length;
      // La línea termina antes del nodo para que se vea la punta de la flecha.
      const line = {
        x1: from.x + ux * 20,
        y1: from.y + uy * 20,
        x2: to.x - ux * 30,
        y2: to.y - uy * 30,
      };
      return { ...from, name: this.content().companies[company].name, line };
    }),
  );

  protected readonly perDebt = computed(() => bs(RESULT.perDebt, this.i18n.lang()));

  protected readonly votes = computed(() =>
    COMPANIES.map((company, i) => ({
      name: this.content().companies[company].name,
      accepted: i !== COMPANIES.length - 1,
    })),
  );

  protected readonly acceptedCount = computed(() => this.votes().filter((v) => v.accepted).length);
}
