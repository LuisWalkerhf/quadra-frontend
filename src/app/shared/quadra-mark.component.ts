import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * Isotipo de Quadra (la Q de cuatro arcos) en vectores.
 * `mono` lo pinta entero con currentColor, para usarlo sobre el cobre.
 */
@Component({
  selector: 'app-quadra-mark',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 700 700" fill="none" stroke-width="66" stroke-linecap="round" aria-hidden="true">
      <path class="a" d="M47 278A300 300 0 0 1 278 47" />
      <path class="b" d="M402 47A300 300 0 0 1 633 278" />
      <path class="c" d="M278 633A300 300 0 0 1 47 402" />
      <path class="d" d="M633 402A300 300 0 0 1 402 633M550 550L656 656" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
    }
    .a {
      stroke: var(--q-text);
    }
    .b {
      stroke: color-mix(in srgb, var(--q-text) 78%, var(--q-ground));
    }
    .c {
      stroke: var(--q-copper-soft);
    }
    .d {
      stroke: #a85a39;
    }
    :host(.mono) path {
      stroke: currentColor;
    }
  `,
  host: { '[class.mono]': 'mono()' },
})
export class QuadraMarkComponent {
  readonly mono = input(false, { transform: booleanAttribute });
}
