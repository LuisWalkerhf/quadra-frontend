import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '../../core/i18n';
import { QuadraMarkComponent } from '../../shared/quadra-mark.component';

/** Marco de las pantallas de ingreso y registro: marca a la izquierda, formulario a la derecha. */
@Component({
  selector: 'app-auth-layout',
  imports: [QuadraMarkComponent, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside>
      <app-quadra-mark mono class="mark" />
      <p class="claim">{{ 'auth.claim' | t }}</p>
      <ul>
        @for (key of points(); track key) {
          <li>{{ key | t }}</li>
        }
      </ul>
    </aside>
    <div class="content">
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      min-height: calc(100svh - var(--q-header));
    }
    aside {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 56px clamp(32px, 4vw, 64px) 56px var(--auth-edge);
      background: var(--q-copper);
      color: var(--q-on-copper);
      overflow: hidden;
      --auth-edge: max(var(--q-gutter), calc((100vw - var(--q-measure)) / 2));
    }
    .mark {
      position: absolute;
      top: -14%;
      right: -22%;
      width: min(84%, 560px);
      color: var(--q-copper-deep);
    }
    .claim {
      position: relative;
      max-width: 11em;
      margin: 0;
      font-size: clamp(2rem, 3.3vw, 3.25rem);
      font-weight: 650;
      font-stretch: 110%;
      letter-spacing: -0.03em;
      line-height: 1.02;
      text-wrap: balance;
    }
    ul {
      position: relative;
      display: grid;
      gap: 8px;
      max-width: 44ch;
      margin: 28px 0 0;
      padding: 0;
      list-style: none;
      color: var(--q-on-copper-muted);
      font-size: 1.0625rem;
      line-height: 1.45;
    }
    .content {
      display: grid;
      align-content: center;
      justify-items: center;
      padding: 48px var(--q-gutter);
    }
    @media (max-width: 900px) {
      :host {
        grid-template-columns: minmax(0, 1fr);
      }
      aside {
        display: none;
      }
      .content {
        align-content: start;
        padding-block: 32px 56px;
      }
    }
  `,
})
export class AuthLayoutComponent {
  /** Claves de traducción de los argumentos que acompañan a la marca. */
  readonly points = input.required<string[]>();
}
