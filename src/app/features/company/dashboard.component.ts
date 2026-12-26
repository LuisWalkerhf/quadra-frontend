import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth/auth.service';
import { DayPipe, MoneyPipe } from '../../core/format';
import { I18nService, TranslatePipe } from '../../core/i18n';
import {
  Company,
  CompanySummary,
  MyChain,
  Opportunity,
} from '../../core/models';
import { VotesRingComponent } from '../../shared/votes-ring.component';
import { ActaDialogComponent } from './acta-dialog.component';
import { ChainRingComponent } from './chain-ring.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    RouterLink,
    ChainRingComponent,
    VotesRingComponent,
    DayPipe,
    MoneyPipe,
    TranslatePipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  private readonly api = inject(ApiService);
  protected readonly auth = inject(AuthService);
  protected readonly i18n = inject(I18nService);
  private readonly snack = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  readonly sectors = signal<Map<string, string>>(new Map());

  readonly company = signal<Company | null>(null);
  readonly summary = signal<CompanySummary | null>(null);
  readonly chains = signal<MyChain[]>([]);
  readonly opportunities = signal<Opportunity[]>([]);
  readonly expanded = signal<number | null>(null);
  readonly responding = signal<number | null>(null);

  /** Cadenas que todavía se pueden compensar: las ejecutadas o rechazadas no suman. */
  readonly openChains = computed(() =>
    this.chains().filter((c) => c.proposal_status === null || c.proposal_status === 'PENDING'),
  );

  readonly compensableTotal = computed(() =>
    this.openChains().reduce(
      (sum, c) => sum + this.asNumber(c.cancelled_amount),
      0,
    ),
  );

  constructor() {
    this.api.getMyCompany().subscribe((c) => this.company.set(c));
    this.reload();
    this.api.getMyNetwork().subscribe((n) => {
      const map = new Map<string, string>();
      n.nodes.forEach((nd) => {
        if (nd.sector) map.set(nd.label, nd.sector);
      });
      this.sectors.set(map);
    });
  }

  toggleDetail(i: number): void {
    this.expanded.set(this.expanded() === i ? null : i);
  }

  private reload(): void {
    this.api.getMyChains().subscribe((c) => this.chains.set(c));
    this.api.getMySummary().subscribe((s) => this.summary.set(s));
    this.api.getMyOpportunities().subscribe((o) => this.opportunities.set(o));
  }

  respond(chain: MyChain, action: 'accept' | 'reject'): void {
    if (!chain.proposal_id || this.responding() !== null) return;
    this.responding.set(chain.proposal_id);
    this.api.respondToProposal(chain.proposal_id, action).subscribe({
      next: (state) => {
        this.responding.set(null);
        const key =
          action === 'accept'
            ? state.status === 'EXECUTED'
              ? 'dash.snackExecuted'
              : 'dash.snackAccepted'
            : 'dash.snackRejected';
        this.snack.open(this.i18n.t(key), 'OK', { duration: 5000 });
        this.reload();
      },
      error: (err) => {
        this.responding.set(null);
        this.snack.open(err.error?.detail ?? this.i18n.t('dash.snackError'), 'OK', {
          duration: 5000,
        });
        this.reload();
      },
    });
  }

  openActa(chain: MyChain): void {
    if (!chain.proposal_id) return;
    this.api.getActa(chain.proposal_id).subscribe((acta) => {
      this.dialog.open(ActaDialogComponent, { data: acta, width: '720px', maxWidth: '94vw' });
    });
  }

  /** Largo de la barra de un saldo, en % del mayor entre lo que se cobra y lo que se paga. */
  share(value: string, s: CompanySummary): number {
    const top = Math.max(this.asNumber(s.total_receivable), this.asNumber(s.total_payable));
    return top ? (100 * this.asNumber(value)) / top : 0;
  }

  /** Un solo estado por cadena: el de la propuesta si existe y, si no, el de la cadena. */
  statusOf(c: MyChain): { css: string; text: string } {
    switch (c.proposal_status) {
      case 'EXECUTED':
        return { css: 'EXECUTED', text: this.i18n.t('dash.status.executed') };
      case 'REJECTED':
        return { css: 'REJECTED', text: this.i18n.t('dash.status.rejected') };
      case 'STALE':
        return { css: 'STALE', text: this.i18n.t('dash.status.stale') };
      case 'PENDING':
        return {
          css: 'PARTIAL',
          text: this.i18n.t(
            c.my_decision === 'ACCEPTED' ? 'dash.status.waiting' : 'dash.status.myTurn',
          ),
        };
      default:
        return c.status === 'ready'
          ? { css: 'READY', text: this.i18n.t('dash.status.ready') }
          : { css: 'PENDING', text: this.i18n.t('dash.status.comp') };
    }
  }

  chainTitle(c: MyChain): string {
    return this.i18n.t(c.kind === 'cycle' ? 'dash.title.closed' : 'dash.title.open', {
      n: c.length,
    });
  }

  participantsLine(c: MyChain): string {
    const named = c.named_participants.join(', ');
    return c.anonymized_count > 0
      ? `${named} ${this.i18n.t('dash.andMore', { n: c.anonymized_count })}`
      : named;
  }

  positionNote(c: MyChain): string {
    switch (c.my_position) {
      case 'source':
        return this.i18n.t('dash.note.source');
      case 'sink':
        return this.i18n.t('dash.note.sink');
      case 'middle':
        return this.i18n.t('dash.note.middle');
      default:
        return this.i18n.t('dash.note.cycle');
    }
  }

  asNumber(value: string | null | undefined): number {
    return value ? parseFloat(value) : 0;
  }
}
