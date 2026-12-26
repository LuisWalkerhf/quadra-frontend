import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { I18nService } from '../../core/i18n';
import { LANDING, fill } from './landing.content';
import { CIRCLE, RESULT, bs } from './sample-circle';

const RADIUS = 360;
const CENTER = 500;
/** Unidades del viewBox por boliviano: el grosor de cada arco es el monto que se debe. */
const THICKNESS = 98 / 120_000;
const DURATION = 1500;
/** Retraso de cada arco respecto del anterior, para que la cancelación recorra el círculo. */
const STAGGER = 0.12;

const rad = (deg: number) => (deg * Math.PI) / 180;
const point = (deg: number, r: number) => ({
  x: CENTER + r * Math.cos(rad(deg)),
  y: CENTER + r * Math.sin(rad(deg)),
});

function arcPath(from: number, to: number): string {
  const a = point(from, RADIUS);
  const b = point(to, RADIUS);
  const n = (v: number) => v.toFixed(1);
  return `M${n(a.x)} ${n(a.y)}A${RADIUS} ${RADIUS} 0 0 1 ${n(b.x)} ${n(b.y)}`;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * El isotipo de Quadra funcionando: cuatro empresas en los cortes de la Q y una
 * deuda en cada arco. Al compensar, cada arco pierde el monto menor del círculo.
 */
@Component({
  selector: 'app-debt-ring',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './debt-ring.component.html',
  styleUrl: './debt-ring.component.css',
})
export class DebtRingComponent {
  private readonly i18n = inject(I18nService);
  private frame = 0;

  /** 0 = nadie compensó, 1 = círculo compensado. Todo lo que se ve sale de este valor. */
  private readonly progress = signal(0);
  protected readonly settled = signal(false);

  protected readonly copy = computed(() => LANDING[this.i18n.lang()].ring);
  private readonly names = computed(() => LANDING[this.i18n.lang()].companies);

  protected readonly arcs = computed(() => {
    const lang = this.i18n.lang();
    const names = this.names();
    return CIRCLE.map((debt, i) => {
      const start = -90 + 90 * i;
      const span = 1 - STAGGER * (CIRCLE.length - 1);
      const local = Math.min(1, Math.max(0, (this.progress() - STAGGER * i) / span));
      const left = debt.amount - RESULT.perDebt * easeInOut(local);
      const width = left * THICKNESS;
      const mid = point(start + 45, RADIUS);
      return {
        path: arcPath(start + 25, start + 65),
        width,
        settled: left < 1,
        chevron: `translate(${mid.x.toFixed(1)} ${mid.y.toFixed(1)}) rotate(${start + 135}) scale(${(width / 60).toFixed(3)})`,
        amount: left < 1 ? this.copy().settled : bs(left, lang),
        company: names[debt.debtor].name,
        sentence: fill(this.copy().owes, {
          a: names[debt.debtor].name,
          b: names[debt.creditor].name,
          amount: bs(debt.amount, lang),
        }),
        left,
      };
    });
  });

  protected readonly total = computed(() =>
    bs(
      this.arcs().reduce((sum, a) => sum + a.left, 0),
      this.i18n.lang(),
    ),
  );

  protected readonly result = computed(() =>
    fill(this.copy().result, { cancelled: bs(RESULT.cancelled, this.i18n.lang()) }),
  );

  protected readonly note = computed(() =>
    fill(this.copy().note, { perDebt: bs(RESULT.perDebt, this.i18n.lang()) }),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.frame));
  }

  protected toggle(): void {
    this.settled.update((s) => !s);
    this.animateTo(this.settled() ? 1 : 0);
  }

  private animateTo(target: number): void {
    cancelAnimationFrame(this.frame);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.progress.set(target);
      return;
    }
    const from = this.progress();
    // Volver atrás es más corto: no hay nada nuevo que explicar.
    const duration = (target === 1 ? DURATION : DURATION * 0.4) * Math.abs(target - from);
    const start = performance.now();
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      this.progress.set(from + (target - from) * t);
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
}
