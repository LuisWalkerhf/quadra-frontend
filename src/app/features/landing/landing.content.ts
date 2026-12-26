import { Lang } from '../../core/i18n';
import { Company } from './sample-circle';

/**
 * Textos de la landing. Viven aquí y no en core/i18n.ts para que se descarguen
 * solo con esta página y para que TypeScript avise si falta una traducción.
 */
export interface LandingContent {
  /** Nombre de cada empresa, y cómo aparece ante quien no es su contraparte. */
  companies: Record<Company, { name: string; anonymous: string }>;
  hero: { title: string; text: string; register: string; panel: string; demo: string };
  ring: {
    description: string;
    owes: string;
    before: string;
    after: string;
    action: string;
    reset: string;
    settled: string;
    result: string;
    note: string;
  };
  problem: { quote: string; text: string; cause: string };
  how: {
    title: string;
    guide: string;
    steps: { title: string; text: string }[];
    file: string;
    columns: [string, string, string, string];
    collect: string;
    pay: string;
    map: string;
    proposalFor: string;
    cancelled: string;
    forgone: string;
    net: string;
    accept: string;
    reject: string;
    accepted: string;
    pending: string;
    votes: string;
  };
  privacy: {
    title: string;
    text: string;
    choose: string;
    you: string;
    debt: string;
    amount: string;
    cancels: string;
    owes: string;
    private: string;
    note: string;
  };
  acta: {
    title: string;
    text: string;
    sample: string;
    heading: string;
    debtor: string;
    creditor: string;
    before: string;
    cancelled: string;
    residual: string;
    total: string;
    clause: string;
  };
  compare: {
    title: string;
    text: string;
    options: [string, string, string];
    rows: { label: string; values: [string, string, string] }[];
  };
  sectors: {
    title: string;
    text: string;
    owedBy: string;
    owesTo: string;
    rows: { name: string; owedBy: string; owesTo: string }[];
    more: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  why: { vision: string; mission: string };
  close: { title: string; text: string };
  footer: { place: string; guide: string; login: string; register: string; sample: string };
}

const ES: LandingContent = {
  companies: {
    builder: { name: 'Constructora', anonymous: 'Empresa de Construcción' },
    hardware: { name: 'Ferretería', anonymous: 'Empresa de Ferreterías' },
    distributor: { name: 'Distribuidora', anonymous: 'Empresa de Distribución' },
    carrier: { name: 'Transportista', anonymous: 'Empresa de Transporte' },
  },
  hero: {
    title: 'Cancelamos deudas entre empresas sin que circule dinero',
    text: 'Quadra encuentra los círculos de deuda de tu red comercial y los cancela con un acta. Sin préstamos ni intereses.',
    register: 'Registrar mi empresa',
    panel: 'Ir a mi panel',
    demo: 'Explorar la demo',
  },
  ring: {
    description: 'Ejemplo: cuatro empresas que se deben en círculo.',
    owes: '{a} le debe {amount} a {b}',
    before: 'se deben en círculo',
    after: 'quedan por pagar',
    action: 'Compensar',
    reset: 'Volver a empezar',
    settled: 'Cancelada',
    result: '{cancelled} cancelados sin transferir un boliviano',
    note: 'Ejemplo con datos ficticios. A cada deuda se le descuenta el monto menor del círculo: {perDebt}.',
  },
  problem: {
    quote: '«No puedo pagarte hasta que me paguen a mí»',
    text: 'La constructora espera. La ferretería espera. La distribuidora y la transportista también. Las cuatro creen que les falta plata.',
    cause:
      'Lo que falta es información: cada empresa mira solo sus propias cuentas y desde ahí el círculo no se ve.',
  },
  how: {
    title: 'Cómo funciona',
    guide: 'Leer la guía completa',
    steps: [
      {
        title: 'Cargás tus cuentas',
        text: 'Lo que te deben y lo que debés, con el NIT de cada empresa. Una por una o con una planilla CSV.',
      },
      {
        title: 'Quadra arma el mapa',
        text: 'El motor cruza las cuentas de toda la red y marca los círculos y las cadenas que se pueden compensar.',
      },
      {
        title: 'Recibís una propuesta',
        text: 'Dice cuánta deuda se te cancela y cuánto dejás de cobrar. Vos decidís si la aceptás.',
      },
      {
        title: 'Aceptan todas o no se hace',
        text: 'Si una empresa la rechaza, la propuesta no se ejecuta. Si aceptan todas, los saldos bajan en el momento y se emite el acta.',
      },
    ],
    file: 'cuentas-ferreteria.csv',
    columns: ['Tipo', 'NIT', 'Monto', 'Vence'],
    collect: 'cobrar',
    pay: 'pagar',
    map: 'Mapa de deudas de la red con un círculo de cuatro empresas resaltado.',
    proposalFor: 'Propuesta para Ferretería',
    cancelled: 'Se te cancela',
    forgone: 'Dejás de cobrar',
    net: 'Tu posición neta no cambia.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    accepted: 'Aceptó',
    pending: 'Falta responder',
    votes: '3 de 4 aceptaron',
  },
  privacy: {
    title: 'Cada empresa ve solo lo suyo',
    text: 'Es el mismo círculo visto desde cuatro cuentas distintas. Elegí una y mirá qué montos aparecen.',
    choose: 'Ver el círculo como',
    you: 'vos',
    debt: 'Deuda',
    amount: 'Monto',
    cancels: 'Se cancela',
    owes: 'le debe a',
    private: 'Monto privado',
    note: 'Tus contrapartes directas aparecen con nombre. Del resto solo se ve el rubro, y ellas tampoco ven tus datos.',
  },
  acta: {
    title: 'Queda escrito en un acta',
    text: 'Cada compensación emite un acta con las partes, los montos y el saldo que sigue vigente. Es el documento que necesita tu contador.',
    sample: 'Ejemplo',
    heading: 'Acta de compensación multilateral',
    debtor: 'Deudor',
    creditor: 'Acreedor',
    before: 'Saldo previo',
    cancelled: 'Compensado',
    residual: 'Saldo residual',
    total: 'Total compensado',
    clause:
      'Las partes declaran aceptar la compensación de las obligaciones detalladas. El saldo residual, de existir, mantiene sus condiciones originales.',
  },
  compare: {
    title: 'Pedir prestado tapa el hueco. Compensar lo achica.',
    text: 'Tres salidas para la misma deuda vencida.',
    options: ['Préstamo bancario', 'Factoring', 'Quadra'],
    rows: [
      {
        label: 'Lo que debés',
        values: [
          'Lo pagás, y ahora le debés al banco',
          'Lo pagás con el adelanto',
          'Se cancela hasta el monto del círculo',
        ],
      },
      {
        label: 'Lo que te deben',
        values: [
          'Seguís esperando el cobro',
          'Lo cedés con descuento',
          'Baja en el mismo monto que tu deuda',
        ],
      },
      {
        label: 'Lo que te cuesta',
        values: ['Intereses', 'El descuento sobre cada factura', 'Una suscripción mensual fija'],
      },
      {
        label: 'Entra plata a tu cuenta',
        values: ['Sí', 'Sí', 'No. Dejás de necesitarla para esa deuda'],
      },
    ],
  },
  sectors: {
    title: 'Para empresas que venden y compran a crédito',
    text: 'Si te deben y debés, podés estar dentro de un círculo sin saberlo.',
    owedBy: 'Suelen deberle',
    owesTo: 'Suele deber a',
    rows: [
      { name: 'Ferreterías', owedBy: 'Constructoras', owesTo: 'Distribuidoras' },
      {
        name: 'Importadoras de filtros y llantas',
        owedBy: 'Transportistas y talleres',
        owesTo: 'Agencias de carga',
      },
      { name: 'Distribuidoras', owedBy: 'Ferreterías y comercios', owesTo: 'Transportistas' },
      { name: 'Constructoras', owedBy: 'Clientes de obra', owesTo: 'Ferreterías' },
      { name: 'Transportistas', owedBy: 'Distribuidoras', owesTo: 'Importadoras de llantas' },
    ],
    more: 'Y cualquier pyme con deudas cruzadas.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        q: '¿Cuánto cuesta?',
        a: 'Se paga una suscripción mensual fija por empresa, sin comisiones porcentuales ni intereses. Cargar cuentas, recibir propuestas y votar están incluidos.',
      },
      {
        q: '¿Qué pasa si una empresa no acepta?',
        a: 'La propuesta no se ejecuta y todas las deudas siguen como estaban. Si algún saldo cambia durante la votación, la propuesta caduca.',
      },
      {
        q: '¿Y la parte de la deuda que no se compensa?',
        a: 'Sigue vigente con sus condiciones originales. Solo se extingue el monto que figura en el acta.',
      },
      {
        q: '¿Sirve si el círculo no se cierra?',
        a: 'Sí, en parte. En una cadena abierta el primero paga menos y el último cobra menos. Quadra también te muestra qué deuda faltante cerraría el círculo.',
      },
      {
        q: '¿Las otras empresas pueden ver mis cuentas?',
        a: 'No. Cada empresa ve los montos de las deudas donde participa. Las demás aparecen como «Monto privado».',
      },
    ],
  },
  why: {
    vision: 'Que las empresas del mundo crezcan juntas, convirtiendo sus deudas en impulso.',
    mission:
      'Para eso conectamos las cuentas por cobrar y por pagar de toda una red, encontramos las deudas que se anulan entre sí y las cancelamos con respaldo legal, sin mover dinero.',
  },
  close: {
    title: 'Ya se deben. Solo falta que lo sepan.',
    text: 'Registrá tu empresa y cargá tus cuentas. La red empieza a trabajar desde el primer vínculo.',
  },
  footer: {
    place: 'Santa Cruz de la Sierra, Bolivia',
    guide: 'Guía',
    login: 'Ingresar',
    register: 'Registrar empresa',
    sample: 'Las empresas, NIT y montos de esta página son ficticios.',
  },
};

const EN: LandingContent = {
  companies: {
    builder: { name: 'Builder', anonymous: 'Construction company' },
    hardware: { name: 'Hardware store', anonymous: 'Hardware company' },
    distributor: { name: 'Distributor', anonymous: 'Distribution company' },
    carrier: { name: 'Carrier', anonymous: 'Transport company' },
  },
  hero: {
    title: 'We cancel debts between companies without moving money',
    text: 'Quadra finds the debt circles in your trade network and cancels them with a formal deed. No loans, no interest.',
    register: 'Register my company',
    panel: 'Go to my dashboard',
    demo: 'Explore the demo',
  },
  ring: {
    description: 'Example: four companies that owe each other in a circle.',
    owes: '{a} owes {amount} to {b}',
    before: 'owed in a circle',
    after: 'left to pay',
    action: 'Compensate',
    reset: 'Start again',
    settled: 'Cancelled',
    result: '{cancelled} cancelled without a single transfer',
    note: 'Example with fictional data. Each debt drops by the smallest amount in the circle: {perDebt}.',
  },
  problem: {
    quote: '“I can’t pay you until they pay me”',
    text: 'The builder is waiting. The hardware store is waiting. So are the distributor and the carrier. All four think they are short of cash.',
    cause:
      'What they are short of is information: each company only looks at its own books, and the circle does not show from there.',
  },
  how: {
    title: 'How it works',
    guide: 'Read the full guide',
    steps: [
      {
        title: 'You add your accounts',
        text: 'What you are owed and what you owe, with each company’s tax ID. One by one or from a CSV file.',
      },
      {
        title: 'Quadra draws the map',
        text: 'The engine crosses the accounts of the whole network and marks the circles and chains that can be compensated.',
      },
      {
        title: 'You get a proposal',
        text: 'It says how much of your debt is cancelled and how much you stop collecting. You decide whether to accept.',
      },
      {
        title: 'Everyone accepts or nothing happens',
        text: 'If one company rejects it, the proposal does not run. If all accept, balances drop right away and the deed is issued.',
      },
    ],
    file: 'hardware-store-accounts.csv',
    columns: ['Type', 'Tax ID', 'Amount', 'Due'],
    collect: 'collect',
    pay: 'pay',
    map: 'Map of debts in the network with a circle of four companies highlighted.',
    proposalFor: 'Proposal for Hardware store',
    cancelled: 'Your debt drops by',
    forgone: 'You stop collecting',
    net: 'Your net position does not change.',
    accept: 'Accept',
    reject: 'Reject',
    accepted: 'Accepted',
    pending: 'Yet to answer',
    votes: '3 of 4 accepted',
  },
  privacy: {
    title: 'Each company only sees its own side',
    text: 'This is the same circle seen from four different accounts. Pick one and see which amounts show up.',
    choose: 'See the circle as',
    you: 'you',
    debt: 'Debt',
    amount: 'Amount',
    cancels: 'Cancelled',
    owes: 'owes',
    private: 'Private amount',
    note: 'Your direct counterparties appear by name. For the rest you only see the sector, and they cannot see your data either.',
  },
  acta: {
    title: 'It ends in a formal deed',
    text: 'Every compensation issues a deed with the parties, the amounts and the balance that remains. It is the document your accountant needs.',
    sample: 'Sample',
    heading: 'Multilateral compensation deed',
    debtor: 'Debtor',
    creditor: 'Creditor',
    before: 'Previous balance',
    cancelled: 'Compensated',
    residual: 'Remaining',
    total: 'Total compensated',
    clause:
      'The parties accept the compensation of the obligations listed. Any remaining balance keeps its original terms.',
  },
  compare: {
    title: 'Borrowing fills the gap. Compensating shrinks it.',
    text: 'Three ways out of the same overdue debt.',
    options: ['Bank loan', 'Factoring', 'Quadra'],
    rows: [
      {
        label: 'What you owe',
        values: [
          'You pay it, and now you owe the bank',
          'You pay it with the advance',
          'It is cancelled up to the circle’s amount',
        ],
      },
      {
        label: 'What you are owed',
        values: [
          'You are still waiting to collect',
          'You hand it over at a discount',
          'It drops by the same amount as your debt',
        ],
      },
      {
        label: 'What it costs',
        values: ['Interest', 'The discount on each invoice', 'A fixed monthly subscription'],
      },
      {
        label: 'Cash comes in',
        values: ['Yes', 'Yes', 'No. You stop needing it for that debt'],
      },
    ],
  },
  sectors: {
    title: 'For companies that sell and buy on credit',
    text: 'If you are owed and you owe, you may be inside a circle without knowing it.',
    owedBy: 'Often owed by',
    owesTo: 'Often owes',
    rows: [
      { name: 'Hardware stores', owedBy: 'Builders', owesTo: 'Distributors' },
      {
        name: 'Filter and tyre importers',
        owedBy: 'Carriers and workshops',
        owesTo: 'Freight agencies',
      },
      { name: 'Distributors', owedBy: 'Hardware stores and shops', owesTo: 'Carriers' },
      { name: 'Builders', owedBy: 'Construction clients', owesTo: 'Hardware stores' },
      { name: 'Carriers', owedBy: 'Distributors', owesTo: 'Tyre importers' },
    ],
    more: 'And any small business with crossed debts.',
  },
  faq: {
    title: 'Common questions',
    items: [
      {
        q: 'How much does it cost?',
        a: 'Each company pays a fixed monthly subscription, with no percentage fees and no interest. Adding accounts, receiving proposals and voting are included.',
      },
      {
        q: 'What if one company does not accept?',
        a: 'The proposal does not run and every debt stays as it was. If a balance changes during the vote, the proposal expires.',
      },
      {
        q: 'What about the part that is not compensated?',
        a: 'It stays in force under its original terms. Only the amount on the deed is extinguished.',
      },
      {
        q: 'Does it help if the circle does not close?',
        a: 'Yes, in part. In an open chain the first company pays less and the last one collects less. Quadra also shows you which missing debt would close the circle.',
      },
      {
        q: 'Can other companies see my accounts?',
        a: 'No. Each company sees the amounts of the debts it takes part in. The others read “Private amount”.',
      },
    ],
  },
  why: {
    vision: 'A world where companies grow together, turning their debts into momentum.',
    mission:
      'To get there we connect the receivables and payables of a whole network, find the debts that cancel each other out and close them with legal backing, without moving money.',
  },
  close: {
    title: 'They already owe each other. They just don’t know it yet.',
    text: 'Register your company and add your accounts. The network starts working from the first link.',
  },
  footer: {
    place: 'Santa Cruz de la Sierra, Bolivia',
    guide: 'Guide',
    login: 'Sign in',
    register: 'Register company',
    sample: 'The companies, tax IDs and amounts on this page are fictional.',
  },
};

export const LANDING: Record<Lang, LandingContent> = { es: ES, en: EN };

/** Reemplaza {clave} por su valor. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
