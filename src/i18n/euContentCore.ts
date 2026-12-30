import type { PlatformKey } from '../types/brandyar';

export type EuLang = 'de' | 'it' | 'es';
export type EuText = Record<EuLang, string>;
export type EuList = Record<EuLang, string[]>;

export const EU_PLATFORM_META: Record<
  PlatformKey,
  {
    name: EuText;
    shortName: EuText;
    arch: EuText;
    requirement: EuText;
  }
> = {
  'windows-x86_64': {
    name: { de: 'Windows 64-Bit', it: 'Windows 64-bit', es: 'Windows 64 bits' },
    shortName: { de: 'Windows', it: 'Windows', es: 'Windows' },
    arch: { de: '64-Bit Setup (.exe)', it: 'Installer 64-bit (.exe)', es: 'Instalador 64 bits (.exe)' },
    requirement: {
      de: 'Windows 10 / 11 (64-Bit)',
      it: 'Windows 10 / 11 (64-bit)',
      es: 'Windows 10 / 11 (64 bits)',
    },
  },
  'darwin-aarch64': {
    name: { de: 'macOS (Apple Silicon)', it: 'macOS (Apple Silicon)', es: 'macOS (Apple Silicon)' },
    shortName: { de: 'macOS M1–M4', it: 'macOS M1–M4', es: 'macOS M1–M4' },
    arch: { de: 'M1 / M2 / M3 / M4 (.dmg)', it: 'M1 / M2 / M3 / M4 (.dmg)', es: 'M1 / M2 / M3 / M4 (.dmg)' },
    requirement: {
      de: 'macOS 12+ (Apple Silicon)',
      it: 'macOS 12+ (Apple Silicon)',
      es: 'macOS 12+ (Apple Silicon)',
    },
  },
  'darwin-x86_64': {
    name: { de: 'macOS (Intel)', it: 'macOS (Intel)', es: 'macOS (Intel)' },
    shortName: { de: 'macOS Intel', it: 'macOS Intel', es: 'macOS Intel' },
    arch: { de: 'Intel x86_64 (.dmg)', it: 'Intel x86_64 (.dmg)', es: 'Intel x86_64 (.dmg)' },
    requirement: { de: 'macOS 12+ (Intel)', it: 'macOS 12+ (Intel)', es: 'macOS 12+ (Intel)' },
  },
  'linux-x86_64': {
    name: { de: 'Linux (AppImage)', it: 'Linux (AppImage)', es: 'Linux (AppImage)' },
    shortName: { de: 'Linux', it: 'Linux', es: 'Linux' },
    arch: { de: 'amd64 AppImage', it: 'AppImage amd64', es: 'AppImage amd64' },
    requirement: {
      de: 'Ubuntu / Debian / Fedora (x64)',
      it: 'Ubuntu / Debian / Fedora (x64)',
      es: 'Ubuntu / Debian / Fedora (x64)',
    },
  },
};

export const EU_ARCHITECTURE_STATS: { value: EuText; label: EuText }[] = [
  {
    value: { de: '14 Module', it: '14 Moduli', es: '14 Módulos' },
    label: {
      de: 'Jederzeit ein- oder ausschaltbar ohne Datenverlust',
      it: 'Attivabili o disattivabili in qualsiasi momento senza perdere dati',
      es: 'Actívalos o desactívalos cuando quieras sin perder datos',
    },
  },
  {
    value: { de: '12 Finanztools', it: '12 Strumenti Finanza', es: '12 Herramientas Financieras' },
    label: {
      de: 'Doppelte Buchführung, Kasse/Bank, Schecks & Steuern',
      it: 'Partita doppia, tesoreria, assegni e conformità fiscale',
      es: 'Partida doble, tesorería, cheques y cumplimiento fiscal',
    },
  },
  {
    value: { de: '4 Editionen', it: '4 Edizioni', es: '4 Ediciones' },
    label: {
      de: 'Start, Pro (LAN), Cloud oder Self-Hosted',
      it: 'Start, Pro (LAN), Cloud o Self-Hosted',
      es: 'Start, Pro (LAN), Cloud o Self-Hosted',
    },
  },
  {
    value: { de: 'Dauerhaft kostenlos', it: 'Gratis per sempre', es: 'Gratis para siempre' },
    label: {
      de: '1-Platz-Desktop-App + 30 Tage Cloud-Test',
      it: 'App desktop 1 utente + 30 giorni di prova Cloud',
      es: 'App de escritorio para 1 usuario + 30 días de prueba Cloud',
    },
  },
];

export const EU_REPLACED_TOOLS: Record<
  string,
  { category: EuText; fragmentedBefore: EuText; unifiedAfter: EuText }
> = {
  'crm-stack': {
    category: { de: 'CRM & Vertrieb', it: 'CRM e Vendite', es: 'CRM y Ventas' },
    fragmentedBefore: {
      de: 'Verteilte Tabellen und Vertriebler, die die Kunden der Kollegen einsehen.',
      it: 'Fogli sparsi e venditori che vedono i clienti gli uni degli altri.',
      es: 'Hojas de cálculo dispersas y comerciales viendo los clientes de otros.',
    },
    unifiedAfter: {
      de: 'Zentrale Kundenakte mit bearbeitbarem Kundenwert, Dubletten-Zusammenführung und 3-Stufen-Datenschutz.',
      it: 'Anagrafica unica con valore cliente modificabile, unione duplicati e visibilità su 3 livelli.',
      es: 'Directorio único con valor del cliente editable, fusión de duplicados y privacidad en 3 niveles.',
    },
  },
  'inventory-stack': {
    category: { de: 'Lager & Einkauf', it: 'Magazzino e Acquisti', es: 'Inventario y Compras' },
    fragmentedBefore: {
      de: 'Bestandslisten, die nach jedem Verkauf oder jeder Retoure nicht mehr stimmen.',
      it: 'Fogli di giacenza che si disallineano dopo ogni vendita o reso.',
      es: 'Hojas de stock que se descuadran tras cada venta o devolución.',
    },
    unifiedAfter: {
      de: 'Mehrlager-Lagerkartei, Umlagerungen, Einkaufsbestellungen und automatischer Abzug bei Auftragsbestätigung.',
      it: 'Scheda magazzino multi-sede, trasferimenti, ordini fornitori e scarico automatico alla conferma ordine.',
      es: 'Kárdex multialmacén, traslados, órdenes de compra y descuento automático en cada pedido confirmado.',
    },
  },
  'accounting-stack': {
    category: { de: 'Buchhaltung & Finanzen', it: 'Contabilità e Tesoreria', es: 'Contabilidad y Finanzas' },
    fragmentedBefore: {
      de: 'Separate Buchhaltungssoftware, in die Rechnungen und Zahlungen abends erneut abgetippt werden.',
      it: 'Software contabile separato dove reinserire a mano fatture e incassi ogni sera.',
      es: 'Software contable aparte donde vuelves a teclear facturas y pagos cada tarde.',
    },
    unifiedAfter: {
      de: '12 Finanzmodule mit echter doppelter Buchführung, Kasse/Bank, Fremdwährung und Live-Abschlüssen.',
      it: '12 strumenti finanziari con vera partita doppia, tesoreria, cambi valutari e bilanci in tempo reale.',
      es: '12 herramientas financieras con partida doble real, tesorería, divisas e informes en tiempo real.',
    },
  },
  'project-stack': {
    category: { de: 'Projekte & Verträge', it: 'Progetti e Contratti', es: 'Proyectos y Contratos' },
    fragmentedBefore: {
      de: 'Getrennte Aufgaben-Apps und statische Vertragsdateien ohne Verbindung zu Zeiten und Rechnungen.',
      it: 'App di attività separate e contratti statici scollegati da ore fatturabili e fatture.',
      es: 'Apps de tareas aisladas y contratos estáticos desconectados de las horas facturables.',
    },
    unifiedAfter: {
      de: 'Projekte starten automatisch aus Serviceaufträgen – mit Kanban, Zeiterfassung und 1-Klick-Abschlagsrechnungen.',
      it: 'I progetti si aprono in automatico dagli ordini, con Kanban, fogli ore e fatturazione traguardi in un clic.',
      es: 'Los proyectos se abren automáticamente desde pedidos de servicio, con Kanban, tiempos y facturación por hitos.',
    },
  },
  'payroll-stack': {
    category: { de: 'HR & Provisionen', it: 'HR e Provvigioni', es: 'RR. HH. y Comisiones' },
    fragmentedBefore: {
      de: 'Fehleranfällige Monatsend-Tabellen für gestaffelte Vertriebsprovisionen und Vorschüsse.',
      it: 'Fogli di fine mese soggetti a errori per provvigioni a scaglioni e anticipi.',
      es: 'Hojas de cálculo propensas a errores para comisiones escalonadas y anticipos.',
    },
    unifiedAfter: {
      de: 'Feste oder gestaffelte Provisionen direkt aus bestätigten Verkäufen in druckfertige Abrechnungen.',
      it: 'Provvigioni fisse o a scaglioni calcolate dagli ordini confermati direttamente nei cedolini.',
      es: 'Comisiones fijas o escalonadas calculadas desde ventas confirmadas directo a nóminas imprimibles.',
    },
  },
  'storefront-stack': {
    category: { de: 'Onlineshop & Portal', it: 'Storefront e Portale', es: 'Tienda Online y Portal' },
    fragmentedBefore: {
      de: 'Plugin-überladene Shops mit fehlerhaftem Lagerabgleich und manuellem Rechnungsversand.',
      it: 'Siti pieni di plugin con giacenze non sincronizzate e invio manuale delle fatture.',
      es: 'Tiendas llenas de plugins con stock desincronizado y envío manual de facturas.',
    },
    unifiedAfter: {
      de: 'Onlineshop mit 5 Themes in Echtzeit am Lager plus Kundenportal für Angebotsfreigabe und Online-Zahlung.',
      it: 'Store con 5 temi collegato al magazzino live, più un portale dove i clienti approvano preventivi e pagano online.',
      es: 'Tienda con 5 temas conectada a tu inventario, más un portal donde los clientes aprueban presupuestos y pagan online.',
    },
  },
};

export const EU_ONBOARDING_TEMPLATES: Record<
  string,
  { name: EuText; audience: EuText; includedModules: EuText }
> = {
  service: {
    name: { de: 'Agenturen & Dienstleister', it: 'Servizi e Agenzie', es: 'Servicios y Agencias' },
    audience: {
      de: 'Agenturen, Beratungen, Studios & Dienstleister',
      it: 'Agenzie, studi di consulenza, software house e professionisti',
      es: 'Agencias, consultoras, estudios y contratistas',
    },
    includedModules: {
      de: 'CRM, Vertrieb, Projekte & Zeit, Verträge, Finanzen, Dateien & HR',
      it: 'CRM, Vendite, Progetti e Ore, Contratti, Finanza, File e HR',
      es: 'CRM, Ventas, Proyectos y Tiempos, Contratos, Finanzas, Archivos y RR. HH.',
    },
  },
  commerce: {
    name: { de: 'Handel & E-Commerce', it: 'Commercio e Retail', es: 'Comercio y Retail' },
    audience: {
      de: 'Einzelhändler, Großhändler, Distributoren & Marken',
      it: 'Negozi, grossisti, distributori e brand',
      es: 'Tiendas, mayoristas, distribuidores y marcas',
    },
    includedModules: {
      de: 'CRM, Vertrieb, Lager & Einkauf, Finanzen, Onlineshop & Marketing',
      it: 'CRM, Vendite, Magazzino, Finanza, Store Online e Marketing',
      es: 'CRM, Ventas, Inventario, Finanzas, Tienda Online y Marketing',
    },
  },
  operations: {
    name: { de: 'Betrieb & Logistik', it: 'Operazioni e Logistica', es: 'Operaciones y Logística' },
    audience: {
      de: 'Montage-, Beschaffungs-, Lager- & Außendienstteams',
      it: 'Team di fornitura, installazione, logistica e assistenza tecnica',
      es: 'Equipos de suministro, instalación, almacén y campo',
    },
    includedModules: {
      de: 'Vertrieb, Lager & Bestellungen, Projekte, Verträge, Dateien & Automatisierung',
      it: 'Vendite, Magazzino e Ordini, Progetti, Contratti, File e Automazioni',
      es: 'Ventas, Inventario y Compras, Proyectos, Contratos, Archivos y Automatización',
    },
  },
  full: {
    name: { de: 'Komplettpaket', it: 'Suite Completa', es: 'Suite Completa' },
    audience: {
      de: 'Unternehmen, die sowohl Produkte als auch Dienstleistungen anbieten',
      it: 'Aziende che vendono sia prodotti fisici sia servizi',
      es: 'Empresas que venden tanto productos como servicios',
    },
    includedModules: {
      de: 'Alle 14 Module vom ersten Tag an aktiviert',
      it: 'Tutti i 14 moduli attivi fin dal primo giorno',
      es: 'Los 14 módulos activados desde el primer día',
    },
  },
  custom: {
    name: { de: 'Individuell', it: 'Personalizzato', es: 'A medida' },
    audience: {
      de: 'Teams, die zunächst nur mit ausgewählten Modulen starten möchten',
      it: 'Team che vogliono partire solo con alcuni moduli essenziali',
      es: 'Equipos que empiezan solo con unos pocos módulos',
    },
    includedModules: {
      de: 'Einzelne Module jederzeit ohne Datenverlust aktivieren oder ausblenden',
      it: 'Attiva o disattiva i singoli moduli in qualsiasi momento senza perdere dati',
      es: 'Activa o desactiva módulos individuales cuando quieras sin perder datos',
    },
  },
};

export const EU_CONNECTED_FLOW_STEPS: Record<
  string,
  { title: EuText; shortLabel: EuText; summary: EuText; highlights: EuList; windowLabel: EuText }
> = {
  lead: {
    title: {
      de: 'Leads erfassen mit klarer Zuständigkeit',
      it: 'Acquisisci lead con responsabilità chiare',
      es: 'Capta leads con responsables claros',
    },
    shortLabel: {
      de: 'Lead & Kundenakte 360°',
      it: 'Lead e Cliente 360°',
      es: 'Lead y Cliente 360°',
    },
    summary: {
      de: 'Anrufe und Webformulare landen direkt in der Kundenakte, werden dem passenden Mitarbeiter zugewiesen und halten jede Wiedervorlage fest.',
      it: 'Chiamate e moduli web confluiscono in un’unica anagrafica, assegnati subito al referente giusto con ogni follow-up collegato.',
      es: 'Llamadas y formularios web llegan a un solo directorio, asignados al comercial adecuado con cada seguimiento vinculado.',
    },
    highlights: {
      de: [
        'Ein Verzeichnis für Leads, Kunden und Lieferanten mit bearbeitbarem LTV und Dubletten-Merge',
        '360°-Kundenakte mit Wiedervorlagen, Deals, Aufträgen, Verträgen, Rechnungen und Schecks',
        '3-Stufen-Datenschutz (eigen, Abteilung, alle) in Listen, Aufgaben, Suche, Exporten und KI',
      ],
      it: [
        'Un’unica rubrica per lead, clienti e fornitori con LTV modificabile e unione duplicati',
        'Scheda 360° completa di follow-up rapidi, trattative, ordini, contratti, fatture e assegni',
        'Visibilità a 3 livelli (proprio, reparto, azienda) su elenchi, attività, ricerca, export e AI',
      ],
      es: [
        'Un solo directorio para leads, clientes y proveedores con LTV editable y fusión de duplicados',
        'Ficha 360° con seguimientos rápidos, oportunidades, pedidos, contratos, facturas y cheques',
        'Privacidad en 3 niveles (propio, departamento, todos) en pantallas, tareas, búsqueda, exportación e IA',
      ],
    },
    windowLabel: {
      de: 'CRM · Pipeline & Kunden',
      it: 'CRM · Pipeline e Clienti',
      es: 'CRM · Embudo y Clientes',
    },
  },
  'quote-order': {
    title: {
      de: 'Angebote und Produkt- + Serviceaufträge',
      it: 'Preventivi e ordini di prodotti + servizi',
      es: 'Presupuestos y pedidos de productos + servicios',
    },
    shortLabel: {
      de: 'Angebot & Auftrag',
      it: 'Preventivo e Ordine',
      es: 'Presupuesto y Pedido',
    },
    summary: {
      de: 'Kunden geben Angebote im Portal frei oder Ihr Team wandelt Deals mit einem Klick in Aufträge um – inklusive Lagerware, Services und freien Positionen.',
      it: 'I clienti approvano i preventivi dal portale oppure il team converte la trattativa in ordine combinando articoli a magazzino, servizi e voci libere.',
      es: 'Los clientes aprueban presupuestos en su portal o el equipo convierte la oportunidad en pedido combinando artículos, servicios y líneas personalizadas.',
    },
    highlights: {
      de: [
        'Kanban-Vertriebspipeline mit Umsatzprognose und 1-Klick-Umwandlung in Angebot, Auftrag oder Vertrag',
        'Lagerartikel, Dienstleistungen und individuelle Positionen in einem einzigen Auftrag kombinieren',
        'Stornos und Retouren buchen Bestände automatisch zurück und erstellen Gutschriften',
      ],
      it: [
        'Pipeline Kanban con previsioni di vendita e conversione in un clic in preventivo, ordine o contratto',
        'Combina articoli a magazzino, servizi e righe personalizzate nello stesso ordine',
        'Annullamenti e resi ripristinano in automatico le giacenze ed emettono note di credito',
      ],
      es: [
        'Embudo Kanban con previsiones y conversión en un clic a presupuesto, pedido o contrato',
        'Combina productos en stock, servicios y líneas libres en un mismo pedido',
        'Cancelaciones y devoluciones reponen el stock automáticamente y emiten abonos',
      ],
    },
    windowLabel: { de: 'Vertrieb · Aufträge', it: 'Vendite · Ordini', es: 'Ventas · Pedidos' },
  },
  operations: {
    title: {
      de: 'Automatischer Lagerabgang und Projektstart',
      it: 'Scarico magazzino e apertura progetti',
      es: 'Descuento de stock y creación de proyectos',
    },
    shortLabel: { de: 'Lager & Projekte', it: 'Magazzino e Progetti', es: 'Stock y Proyectos' },
    summary: {
      de: 'Bei Auftragsbestätigung wird der Bestand im gewählten Lager abgebucht und für Services direkt ein verknüpftes Projekt mit Kanban und Zeiterfassung eröffnet.',
      it: 'Alla conferma dell’ordine il magazzino si aggiorna subito e per i servizi si apre automaticamente un progetto con Kanban e fogli ore.',
      es: 'Al confirmar un pedido se descuenta el stock del almacén elegido y se abre automáticamente un proyecto vinculado con Kanban y control horario.',
    },
    highlights: {
      de: [
        'Sofortiger Lagerabgang, lückenlose Lagerkartei (Kardex) und Mindestbestandswarnungen',
        'Kanban, Liste, Zeitachse und abrechenbare Zeiterfassung je Kunde',
        'Vertragsmeilensteine mit einem Klick als Rechnung fakturieren',
      ],
      it: [
        'Scarico immediato, storico movimenti (scheda magazzino) e avvisi sottoscorta',
        'Vista Kanban, Lista, Timeline e tracciamento ore fatturabili per cliente',
        'Traguardi contrattuali trasformabili in fattura con un solo clic',
      ],
      es: [
        'Descuento inmediato de stock, historial kárdex y alertas de stock mínimo',
        'Kanban, Lista, Cronograma y registro de horas facturables por cliente',
        'Hitos de contrato que se convierten en factura con un clic',
      ],
    },
    windowLabel: {
      de: 'Lager & Projekte',
      it: 'Magazzino e Progetti',
      es: 'Inventario y Proyectos',
    },
  },
  finance: {
    title: {
      de: 'Rechnungen, Kasse/Bank & doppelte Buchführung',
      it: 'Fatture, tesoreria e partita doppia',
      es: 'Facturas, tesorería y partida doble',
    },
    shortLabel: {
      de: 'Rechnung & Buchhaltung',
      it: 'Fatture e Contabilità',
      es: 'Facturas y Libros',
    },
    summary: {
      de: 'Versenden Sie Rechnungen mit Stripe- oder PayPal-Link und PEPPOL-XML, während ausgeglichene Buchungssätze GuV und Bilanz live fortschreiben.',
      it: 'Invia fatture con link Stripe o PayPal e XML PEPPOL mentre le scritture in partita doppia aggiornano conto economico e stato patrimoniale in tempo reale.',
      es: 'Envía facturas con enlaces de Stripe o PayPal y XML PEPPOL mientras los asientos de partida doble actualizan PyG y Balance automáticamente.',
    },
    highlights: {
      de: [
        '12 Finanzmodule inklusive Direktrechnung ohne Katalog, Bank/Kasse/POS und Scheck-Tracking',
        'PEPPOL UBL XML, EU-USt & Reverse Charge, UAE TRN, ZATCA QR und automatische Kursdifferenzen',
        'Ausgeglichene doppelte Buchführung mit aktueller GuV, Bilanz und Summen- und Saldenliste',
      ],
      it: [
        '12 strumenti finanziari tra cui fatturazione diretta senza catalogo, banca/cassa/POS e assegni a 6 stati',
        'PEPPOL UBL XML, IVA UE e Reverse Charge, UAE TRN, ZATCA QR e differenze cambio automatiche',
        'Scritture in partita doppia bilanciate per conto economico, stato patrimoniale e bilancio di verifica live',
      ],
      es: [
        '12 herramientas financieras incluyendo factura directa sin catálogo, tesorería banco/caja/TPV y cheques',
        'PEPPOL UBL XML, IVA UE e inversión del sujeto pasivo, UAE TRN, ZATCA QR y diferencias de cambio',
        'Asientos equilibrados de partida doble que actualizan PyG, Balance y Sumas y Saldos al instante',
      ],
    },
    windowLabel: {
      de: 'Finanzen & Hauptbuch',
      it: 'Finanza e Libro Mastro',
      es: 'Finanzas y Contabilidad',
    },
  },
  'commission-payroll': {
    title: {
      de: 'Vertriebsprovisionen direkt in die Abrechnung',
      it: 'Provvigioni vendite direttamente in busta paga',
      es: 'Comisiones de ventas directo a la nómina',
    },
    shortLabel: {
      de: 'Provision & Gehalt',
      it: 'Provvigioni e Paghe',
      es: 'Comisiones y Nómina',
    },
    summary: {
      de: 'Kein Tabellen-Chaos am Monatsende: Feste oder gestaffelte Provisionen werden direkt aus bestätigten Verkäufen berechnet, Vorschüsse abgezogen und Belege gedruckt.',
      it: 'Addio fogli di calcolo a fine mese: le provvigioni fisse o a scaglioni si calcolano dagli ordini confermati, scalano gli anticipi e generano cedolini puliti.',
      es: 'Olvida las hojas de fin de mes: las comisiones fijas o escalonadas se calculan sobre ventas confirmadas, descuentan anticipos y generan nóminas listas para imprimir.',
    },
    highlights: {
      de: [
        'Fixgehalt, Fixgehalt + Provision oder reine Provisionsmodelle',
        'Fester Prozentsatz, progressive oder rückwirkende Provisionsstaffeln',
        'Automatischer Vorschussabzug, Urlaubsverwaltung und druckfertige Abrechnungen',
      ],
      it: [
        'Stipendio fisso, fisso + provvigioni o solo provvigioni',
        'Percentuale fissa, scaglioni marginali progressivi o retroattivi',
        'Detrazione automatica anticipi, gestione ferie e cedolini stampabili',
      ],
      es: [
        'Salario fijo, fijo + comisión o solo comisión',
        'Porcentaje fijo, tramos marginales progresivos o retroactivos',
        'Descuento automático de anticipos, control de ausencias y nóminas imprimibles',
      ],
    },
    windowLabel: { de: 'HR · Abrechnung', it: 'HR · Paghe', es: 'RR. HH. · Nómina' },
  },
};

export const EU_DEPLOYMENT_MODES: Record<
  string,
  { eyebrow: EuText; title: EuText; subtitle: EuText; description: EuText; points: EuList; ctaLabel: EuText }
> = {
  'free-solo': {
    eyebrow: {
      de: 'Dauerhaft kostenlos · 1 Platz',
      it: 'Gratis per sempre · 1 utente',
      es: 'Gratis para siempre · 1 usuario',
    },
    title: { de: 'Start', it: 'Start', es: 'Start' },
    subtitle: {
      de: 'Windows, macOS & Linux · Einzelplatz',
      it: 'Windows, macOS e Linux · Singolo PC',
      es: 'Windows, macOS y Linux · Un solo PC',
    },
    description: {
      de: 'Läuft lokal auf einem Computer ohne Internet oder Server-Einrichtung. Ideal für Selbstständige, Freelancer und Einzelbetriebe.',
      it: 'Funziona in locale su un solo computer senza internet né server da configurare. Ideale per liberi professionisti e attività individuali.',
      es: 'Funciona en local en un ordenador sin internet ni configuración de servidor. Ideal para autónomos, freelancers y negocios de una persona.',
    },
    points: {
      de: [
        '1 aktiver Benutzer auf einem lokalen PC (ohne LAN-Freigabe)',
        'Lokale Datenspeicherung mit 1-Klick-Backup und Wiederherstellung',
        'Kernmodule: CRM, Vertrieb, Lager, Finanzen & Aufgaben',
      ],
      it: [
        '1 utente attivo su un singolo PC locale (senza rete LAN)',
        'Archiviazione locale con backup e ripristino in un clic',
        'Moduli essenziali: CRM, Vendite, Magazzino, Finanza e Attività',
      ],
      es: [
        '1 usuario activo en un PC local (sin red LAN)',
        'Base de datos local con copia de seguridad y restauración en un clic',
        'Módulos base: CRM, Ventas, Inventario, Finanzas y Tareas',
      ],
    },
    ctaLabel: {
      de: 'Desktop kostenlos laden',
      it: 'Scarica Desktop Gratis',
      es: 'Descargar escritorio gratis',
    },
  },
  'pro-lan': {
    eyebrow: {
      de: 'Einmalzahlung · Dauerhaft · 10–25 Plätze',
      it: 'Pagamento unico · Perpetua · 10–25 utenti',
      es: 'Pago único · Perpetua · 10–25 usuarios',
    },
    title: { de: 'Pro (LAN)', it: 'Pro (LAN)', es: 'Pro (LAN)' },
    subtitle: {
      de: 'Dauerhaftes lokales Eigentum · Büronetz (LAN)',
      it: 'Proprietà locale perpetua · Rete d’ufficio (LAN)',
      es: 'Propiedad local perpetua · Red de oficina (LAN)',
    },
    description: {
      de: 'Für Büros und Lager, in denen 10 bis 25 Mitarbeiter über lokales WLAN oder Ethernet live zusammenarbeiten – ohne Sperrung nach Jahr 1.',
      it: 'Per uffici e magazzini dove da 10 a 25 persone lavorano insieme su Wi-Fi o cavo locale, senza alcun blocco dopo il primo anno.',
      es: 'Para oficinas y almacenes donde de 10 a 25 personas trabajan juntas en red local, sin bloqueos tras el primer año.',
    },
    points: {
      de: [
        '10 Basisplätze (bis 25) · 1 Gerät pro Benutzer',
        'Einmalzahlung + 1 Jahr kostenlose Updates & Support',
        'Optionale Verlängerung 25 %/Jahr · läuft ohne Verlängerung dauerhaft weiter',
      ],
      it: [
        '10 utenti base (fino a 25) · 1 dispositivo per utente',
        'Licenza perpetua una tantum + 1 anno di aggiornamenti e supporto gratis',
        'Rinnovo opzionale 25%/anno · funziona per sempre anche senza rinnovo',
      ],
      es: [
        '10 usuarios incluidos (hasta 25) · 1 dispositivo por usuario',
        'Licencia perpetua de pago único + 1 año de actualizaciones y soporte gratis',
        'Renovación opcional 25 %/año · sigue activa para siempre sin renovar',
      ],
    },
    ctaLabel: {
      de: 'Dauerlizenz kaufen',
      it: 'Acquista licenza perpetua',
      es: 'Comprar licencia perpetua',
    },
  },
  'pro-cloud': {
    eyebrow: {
      de: 'Am beliebtesten · 10–500 Plätze',
      it: 'Più scelto · 10–500 utenti',
      es: 'Más popular · 10–500 usuarios',
    },
    title: { de: 'Cloud', it: 'Cloud', es: 'Cloud' },
    subtitle: {
      de: 'my.brandyar.com · In 1 Minute startklar',
      it: 'my.brandyar.com · Pronto in 1 minuto',
      es: 'my.brandyar.com · Listo en 1 minuto',
    },
    description: {
      de: 'Arbeiten Sie von überall mit Onlineshop (5 Themes), Kundenportal, Zahlungslinks, 18 KI-Tools und Zwei-Wege-Wechsel zum Desktop.',
      it: 'Lavora ovunque con lo store a 5 temi, Portale Clienti, link di pagamento, 18 strumenti AI e trasferimento bidirezionale con il Desktop.',
      es: 'Trabaja desde cualquier lugar con tienda online de 5 temas, Portal de Clientes, enlaces de pago, 18 herramientas de IA y sincronización con escritorio.',
    },
    points: {
      de: [
        '10 Basisplätze (bis 500) · 2 Geräte pro Benutzer',
        'Monatliche oder jährliche Abrechnung (2 Monate gratis jährlich) + Live-Sync',
        'Onlineshop, Kundenportal, Stripe/PayPal & 18 KI-Tools',
      ],
      it: [
        '10 utenti base (fino a 500) · 2 dispositivi per utente',
        'Fatturazione mensile o annuale (2 mesi gratis sull’annuale) + sync live',
        'Store Online, Portale Clienti, Stripe/PayPal e 18 strumenti AI',
      ],
      es: [
        '10 usuarios incluidos (hasta 500) · 2 dispositivos por usuario',
        'Pago mensual o anual (2 meses gratis al año) + sincronización en vivo',
        'Tienda Online, Portal de Clientes, Stripe/PayPal y 18 herramientas de IA',
      ],
    },
    ctaLabel: {
      de: 'Mit Cloud starten',
      it: 'Inizia con Cloud',
      es: 'Empezar con Cloud',
    },
  },
  enterprise: {
    eyebrow: { de: 'Individuell · Enterprise', it: 'Su misura · Enterprise', es: 'A medida · Enterprise' },
    title: { de: 'Self-Hosted', it: 'Self-Hosted', es: 'Self-Hosted' },
    subtitle: {
      de: 'Auf Ihr Unternehmen zugeschnitten',
      it: 'Progettato per la tua organizzazione',
      es: 'Adaptado a tu organización',
    },
    description: {
      de: 'Für Unternehmen, die eigenes Hosting, Mandanten- und Filialverwaltung, individuelle Schnittstellen und begleitete Einführung wünschen.',
      it: 'Per aziende che richiedono installazione dedicata, gestione multi-sede, integrazioni personalizzate e affiancamento nell’avvio.',
      es: 'Para organizaciones que necesitan despliegue propio, gestión multisede, integraciones a medida y acompañamiento en la puesta en marcha.',
    },
    points: {
      de: [
        'Flexible Kapazität für mehrere Teams und Standorte',
        'Eigenes Hosting oder jedes gewünschte Betriebsmodell',
        'Individuelle Schnittstellen, Mehr-Mandanten-Steuerung & Audit-Logs',
      ],
      it: [
        'Capacità flessibile per più team, filiali e società',
        'Installazione self-hosted o qualsiasi architettura richiesta',
        'Integrazioni su misura, gestione multi-workspace e log di audit',
      ],
      es: [
        'Capacidad flexible para múltiples equipos y sucursales',
        'Despliegue propio o el modelo que tu empresa necesite',
        'Integraciones a medida, control multiespacio y registros de auditoría',
      ],
    },
    ctaLabel: { de: 'Kontakt aufnehmen', it: 'Contattaci', es: 'Contáctanos' },
  },
};

export const EU_DEPLOYMENT_MATRIX: Record<
  string,
  { attribute: EuText; free: EuText; proLan: EuText; cloud: EuText; enterprise: EuText }
> = {
  database: {
    attribute: { de: 'Datenspeicherung', it: 'Archiviazione dati', es: 'Almacenamiento' },
    free: { de: 'Lokal auf Ihrem PC', it: 'Locale sul tuo PC', es: 'Local en tu PC' },
    proLan: { de: 'Lokal auf Host-PC', it: 'Locale sul PC host', es: 'Local en PC servidor' },
    cloud: { de: 'Verwaltete Cloud', it: 'Cloud gestito', es: 'Nube gestionada' },
    enterprise: { de: 'Dediziert / Individuell', it: 'Dedicato / Su misura', es: 'Dedicado / A medida' },
  },
  internet: {
    attribute: { de: 'Internet erforderlich', it: 'Internet richiesto', es: 'Requiere internet' },
    free: { de: 'Nein (Offline)', it: 'No (Offline)', es: 'No (Sin conexión)' },
    proLan: { de: 'Nein (Büronetzwerk LAN)', it: 'No (Rete LAN ufficio)', es: 'No (Red LAN oficina)' },
    cloud: { de: 'Ja (Web & Desktop)', it: 'Sì (Web e Desktop)', es: 'Sí (Web y Escritorio)' },
    enterprise: { de: 'Privates Netz oder Cloud', it: 'Rete privata o Cloud', es: 'Red privada o Cloud' },
  },
  'lan-sharing': {
    attribute: { de: 'Büronetzwerk-Freigabe', it: 'Condivisione LAN ufficio', es: 'Uso en red de oficina' },
    free: { de: 'Nein (Einzel-PC)', it: 'No (Singolo PC)', es: 'No (Un solo PC)' },
    proLan: { de: 'Ja (Lokale Lizenz)', it: 'Sì (Licenza locale)', es: 'Sí (Licencia local)' },
    cloud: { de: 'Überall per Cloud', it: 'Ovunque via Cloud', es: 'Desde cualquier lugar' },
    enterprise: { de: 'Cloud & Intranet', it: 'Cloud e Intranet', es: 'Cloud e Intranet' },
  },
  seats: {
    attribute: { de: 'Inklusive / Max. Plätze', it: 'Utenti inclusi / Max', es: 'Usuarios incluidos / Máx.' },
    free: { de: '1 Platz kostenlos', it: '1 utente gratis', es: '1 usuario gratis' },
    proLan: { de: '10 inkl. (bis 25)', it: '10 inclusi (fino a 25)', es: '10 incluidos (hasta 25)' },
    cloud: { de: '10 inkl. (bis 500)', it: '10 inclusi (fino a 500)', es: '10 incluidos (hasta 500)' },
    enterprise: { de: 'Individuell', it: 'Su misura', es: 'A medida' },
  },
  devices: {
    attribute: { de: 'Geräte pro Benutzer', it: 'Dispositivi / Utente', es: 'Dispositivos / Usuario' },
    free: { de: '1', it: '1', es: '1' },
    proLan: { de: '1', it: '1', es: '1' },
    cloud: { de: '2', it: '2', es: '2' },
    enterprise: { de: 'Individuell', it: 'Su misura', es: 'A medida' },
  },
  billing: {
    attribute: { de: 'Eigentum & Abrechnung', it: 'Proprietà e fatturazione', es: 'Propiedad y facturación' },
    free: { de: 'Dauerhaft kostenlos', it: 'Gratis per sempre', es: 'Gratis para siempre' },
    proLan: {
      de: 'Einmalzahlung · Dauerhaft (25 %/Jahr Updates optional)',
      it: 'Una tantum · Perpetua (25%/anno opzionale)',
      es: 'Pago único · Perpetua (25 %/año opcional)',
    },
    cloud: {
      de: 'Monatlich / Jährlich (2 Mon. gratis)',
      it: 'Mensile / Annuale (2 mesi gratis)',
      es: 'Mensual / Anual (2 meses gratis)',
    },
    enterprise: { de: 'Individuell', it: 'Su misura', es: 'A medida' },
  },
  'core-erp': {
    attribute: {
      de: 'Kern: CRM, Vertrieb, Lager, Finanzen & Aufgaben',
      it: 'Base: CRM, Vendite, Magazzino, Finanza e Attività',
      es: 'Base: CRM, Ventas, Inventario, Finanzas y Tareas',
    },
    free: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    proLan: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
  },
  'team-erp': {
    attribute: {
      de: 'Team-Module: Projekte, HR & Automatisierung',
      it: 'Moduli team: Progetti, HR e Automazioni',
      es: 'Módulos de equipo: Proyectos, RR. HH. y Automatización',
    },
    free: { de: '—', it: '—', es: '—' },
    proLan: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
  },
  'data-scope': {
    attribute: {
      de: '3-Stufen-Datenschutz (Eigen, Abteilung, Alle)',
      it: 'Visibilità a 3 livelli (Proprio, Reparto, Tutti)',
      es: 'Privacidad en 3 niveles (Propio, Depto., Todos)',
    },
    free: { de: '—', it: '—', es: '—' },
    proLan: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
  },
  lan: {
    attribute: {
      de: 'Echtzeit-Synchronisierung für Teams',
      it: 'Sincronizzazione live multiutente',
      es: 'Sincronización multiusuario en tiempo real',
    },
    free: { de: '—', it: '—', es: '—' },
    proLan: { de: 'Enthalten (Büronetz LAN)', it: 'Incluso (Rete LAN)', es: 'Incluido (Red LAN)' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
  },
  storefront: {
    attribute: {
      de: 'Onlineshop (5 Themes) & eigene Domain',
      it: 'Store Online (5 temi) e dominio proprio',
      es: 'Tienda Online (5 temas) y dominio propio',
    },
    free: { de: '—', it: '—', es: '—' },
    proLan: { de: '—', it: '—', es: '—' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: {
      de: 'Enthalten + Multi-Workspace',
      it: 'Incluso + Multi-Workspace',
      es: 'Incluido + Multiespacio',
    },
  },
  'portal-payments': {
    attribute: {
      de: 'Kundenportal & Zahlungslinks',
      it: 'Portale Clienti e link di pagamento',
      es: 'Portal de Clientes y enlaces de pago',
    },
    free: { de: '—', it: '—', es: '—' },
    proLan: { de: '—', it: '—', es: '—' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
  },
  'ai-mcp': {
    attribute: {
      de: 'KI-Copilot & MCP-Server',
      it: 'AI Copilot e Server MCP',
      es: 'AI Copilot y Servidor MCP',
    },
    free: { de: '—', it: '—', es: '—' },
    proLan: { de: '—', it: '—', es: '—' },
    cloud: { de: 'Enthalten', it: 'Incluso', es: 'Incluido' },
    enterprise: {
      de: 'Enthalten + eigene Integrationen',
      it: 'Incluso + integrazioni dedicate',
      es: 'Incluido + integraciones a medida',
    },
  },
  migration: {
    attribute: {
      de: 'Transfer Cloud ↔ Lokal',
      it: 'Trasferimento Cloud ↔ Locale',
      es: 'Transferencia Cloud ↔ Local',
    },
    free: { de: 'Backup / Import', it: 'Backup / Importa', es: 'Copia / Importar' },
    proLan: { de: 'Backup / Import', it: 'Backup / Importa', es: 'Copia / Importar' },
    cloud: { de: '1-Klick-Transfer', it: 'Trasferimento 1 clic', es: 'Transferencia en 1 clic' },
    enterprise: { de: 'Voll-Backup & Transfer', it: 'Backup completo e trasferimento', es: 'Copia completa y transferencia' },
  },
  platforms: {
    attribute: { de: 'Plattformen', it: 'Piattaforme', es: 'Plataformas' },
    free: { de: 'Windows, macOS, Linux', it: 'Windows, macOS, Linux', es: 'Windows, macOS, Linux' },
    proLan: { de: 'Windows, macOS, Linux', it: 'Windows, macOS, Linux', es: 'Windows, macOS, Linux' },
    cloud: { de: 'Web & Desktop', it: 'Web e Desktop', es: 'Web y Escritorio' },
    enterprise: {
      de: 'Self-Hosted + Web & Desktop',
      it: 'Self-Hosted + Web e Desktop',
      es: 'Self-Hosted + Web y Escritorio',
    },
  },
};

export const EU_AUDIENCE_TABS: Record<
  string,
  { label: EuText; headline: EuText; painPoint: EuText; description: EuText; capabilities: EuList; modulesUsed: EuList }
> = {
  'sales-teams': {
    label: { de: 'Vertriebsteams', it: 'Team Vendite', es: 'Equipos de Ventas' },
    headline: {
      de: 'Klare Kundentrennung und automatische Provisionen.',
      it: 'Privacy commerciale chiara e provvigioni automatiche.',
      es: 'Privacidad por comercial y comisiones automáticas.',
    },
    painPoint: {
      de: 'Wenn mehrere Vertriebler in einer Pipeline arbeiten, sorgen überschneidende Kundenlisten und manuelle Provisionstabellen schnell für Reibung.',
      it: 'Quando più venditori condividono la stessa pipeline, clienti sovrapposti e fogli provvigioni a fine mese diventano subito un problema.',
      es: 'Cuando varios comerciales comparten el mismo embudo, los clientes solapados y las hojas de comisiones se vuelven un dolor de cabeza.',
    },
    description: {
      de: 'Legen Sie pro Rolle fest, ob Mitarbeiter nur eigene Datensätze, ihre Abteilung oder das gesamte Unternehmen sehen – inklusive Aufgaben, Suche und KI. Am Monatsende landen Provisionen direkt in der Abrechnung.',
      it: 'Imposta per ogni ruolo l’accesso ai soli record propri, di reparto o aziendali – su elenchi, attività, ricerca e AI. A fine mese le provvigioni fisse o a scaglioni passano nei cedolini.',
      es: 'Define por rol si ven solo sus registros, su departamento o toda la empresa —en listas, tareas, búsqueda e IA. A fin de mes, las comisiones pasan directo a la nómina.',
    },
    capabilities: {
      de: [
        'Serverseitig durchgesetzter 3-Stufen-Datenschutz (eigen, Abteilung, gesamt)',
        'Zentrale Wiedervorlagen und Kalender mit Ansicht „Von mir delegiert“',
        'Feste oder gestaffelte Provisionen direkt in die Lohnabrechnung',
        'Vertriebsfilter, Umsatzprognosen und 1-Klick-Umwandlung in Angebote',
      ],
      it: [
        'Visibilità lato server per utente, reparto o intera azienda',
        'Follow-up centrali e calendario con vista «Delegati da me»',
        'Provvigioni fisse o a scaglioni calcolate direttamente in busta paga',
        'Filtri per venditore, previsioni di vendita e conversione rapida in preventivo',
      ],
      es: [
        'Visibilidad aplicada en servidor: propios, departamento o toda la empresa',
        'Seguimientos centrales y calendario con pestaña «Delegados por mí»',
        'Comisiones fijas o escalonadas calculadas directo en nómina',
        'Filtros por comercial, previsiones y conversión en un clic a presupuesto',
      ],
    },
    modulesUsed: {
      de: ['CRM & Kunden', 'Aufgaben & Kalender', 'Kundenaufträge', 'Provisionsabrechnung'],
      it: ['CRM e Clienti', 'Attività e Calendario', 'Ordini di Vendita', 'Provvigioni'],
      es: ['CRM y Clientes', 'Tareas y Calendario', 'Pedidos de Venta', 'Nómina y Comisiones'],
    },
  },
  'commerce-warehousing': {
    label: { de: 'Handel & Großhandel', it: 'Retail e Ingrosso', es: 'Comercio y Mayoristas' },
    headline: {
      de: 'Mehrlager-Bestand, Einkauf, Finanzen und Onlineshop in einem System.',
      it: 'Magazzino multi-sede, acquisti, finanza e store online in un unico posto.',
      es: 'Stock multialmacén, compras, finanzas y tienda online en un solo lugar.',
    },
    painPoint: {
      de: 'Onlineshops verkaufen nicht vorrätige Ware, Zahlungen werden manuell abgeglichen und echte Margen bleiben versteckt.',
      it: 'Gli store online vendono merce esaurita, i pagamenti vanno riconciliati a mano e i margini reali restano sparsi tra più strumenti.',
      es: 'Las tiendas online venden sin stock, los cobros se revisan a mano y el margen real queda oculto entre herramientas.',
    },
    description: {
      de: 'Der integrierte 5-Theme-Shop liest den echten Lagerbestand in Echtzeit. Jede Bestellung bucht Ware ab, erzeugt doppelte Buchungssätze und überwacht Zahlungen.',
      it: 'Lo storefront integrato a 5 temi legge le giacenze reali in tempo reale. Ogni ordine scarica il magazzino, genera scritture in partita doppia e traccia gli incassi.',
      es: 'La tienda integrada de 5 temas lee el inventario real al instante. Cada pedido descuenta stock, registra asientos de partida doble y controla los cobros.',
    },
    capabilities: {
      de: [
        'Artikelnummern, Barcodes und Varianten live in 5 Shop-Themes synchronisiert',
        'Mehrlager-Umlagerungen, Lagerkartei (Kardex), Mindestbestände & Bestellungen',
        'Scheck- und Zahlungsstatus neben Bank-, Kassen- und POS-Konten',
        'Retouren mit automatischer Rückbuchung ins Lager und Gutschrift',
      ],
      it: [
        'SKU, codici a barre e varianti sincronizzati live su 5 temi storefront',
        'Trasferimenti tra depositi, scheda movimenti, avvisi sottoscorta e ordini fornitori',
        'Gestione assegni a 6 stati insieme a banca, cassa e terminali POS',
        'Resi che ripristinano in automatico le scorte ed emettono note di credito',
      ],
      es: [
        'SKUs, códigos de barras y variantes sincronizados en vivo con 5 temas de tienda',
        'Traslados entre almacenes, kárdex, alertas de stock mínimo y órdenes de compra',
        'Control de cheques en 6 estados junto con bancos, cajas y TPV',
        'Devoluciones que reponen inventario automáticamente y generan abonos',
      ],
    },
    modulesUsed: {
      de: ['Mehrlager-Bestand', '5-Theme-Shop', 'Kasse & Finanzen', 'Einkauf'],
      it: ['Magazzino Multi-Sede', 'Store 5 Temi', 'Tesoreria e Assegni', 'Acquisti'],
      es: ['Stock Multialmacén', 'Tienda 5 Temas', 'Tesorería y Cheques', 'Compras'],
    },
  },
  'service-agencies': {
    label: { de: 'Agenturen & Services', it: 'Agenzie e Servizi', es: 'Agencias y Servicios' },
    headline: {
      de: 'Meilenstein-Verträge, verknüpfte Projekte, Zeiterfassung und Abo-Rechnungen.',
      it: 'Contratti a traguardi, progetti collegati, fogli ore e fatture ricorrenti.',
      es: 'Contratos por hitos, proyectos vinculados, tiempos y facturación recurrente.',
    },
    painPoint: {
      de: 'Verträge liegen in Ordnern, Projektarbeit in einer anderen App und abrechenbare Stunden oder Raten gehen verloren.',
      it: 'I contratti restano nelle cartelle, i lavori in un’altra app e ore fatturabili o rate mensili rischiano di sfuggire.',
      es: 'Los contratos quedan en carpetas, las tareas en otra app y las horas facturables o hitos se escapan.',
    },
    description: {
      de: 'Bestätigen Sie einen Serviceauftrag und das Projekt öffnet sich automatisch. Erfassen Sie Stunden auf Kanban oder Zeitachse und fakturieren Sie Meilensteine mit einem Klick.',
      it: 'Conferma un ordine di servizio e il progetto si apre in automatico. Registra le ore su Kanban o Timeline e fattura traguardi o canoni ricorrenti con un clic.',
      es: 'Confirma un pedido de servicio y el proyecto se crea solo. Registra horas en Kanban o Cronograma y factura hitos o cuotas mensuales en un clic.',
    },
    capabilities: {
      de: [
        'Direktrechnung ohne Produktkatalog plus bearbeitbarer Kundenwert (LTV)',
        'Vertragslebenszyklus vom Entwurf bis zur Verlängerung mit 1-Klick-Abschlägen',
        'Automatische Projekte mit Kanban, Liste, Zeitachse und abrechenbaren Timern',
        'Kundenportal für Projektfortschritt, Anhänge und wiederkehrende Rechnungen',
      ],
      it: [
        'Fatturazione diretta senza catalogo prodotti e valore cliente (LTV) modificabile',
        'Ciclo di vita dei contratti dalla bozza al rinnovo con fatture a traguardi in un clic',
        'Progetti automatici con Kanban, Lista, Timeline e timer per ore fatturabili',
        'Portale Clienti per stato avanzamento, file allegati e fatture ricorrenti',
      ],
      es: [
        'Factura directa sin catálogo de productos y valor del cliente (LTV) editable',
        'Ciclo de contratos de borrador a renovación con facturación de hitos en un clic',
        'Proyectos automáticos con Kanban, Lista, Cronograma y temporizadores facturables',
        'Portal de Clientes para avances, archivos adjuntos y facturas recurrentes',
      ],
    },
    modulesUsed: {
      de: ['Verträge', 'Projekte & Zeit', 'Abo-Rechnungen', 'Kundenportal'],
      it: ['Contratti', 'Progetti e Ore', 'Fatture Ricorrenti', 'Portale Clienti'],
      es: ['Contratos', 'Proyectos y Tiempos', 'Facturación Recurrente', 'Portal de Clientes'],
    },
  },
  'multi-entity': {
    label: { de: 'International & Konzern', it: 'Internazionale e Gruppi', es: 'Internacional y Grupos' },
    headline: {
      de: 'Fremdwährungen, E-Rechnung und Steuerung mehrerer Gesellschaften.',
      it: 'Multi-valuta, conformità fiscale europea e controllo multi-società.',
      es: 'Multidivisa, facturación electrónica y control multiempresa.',
    },
    painPoint: {
      de: 'Internationale Teams kämpfen mit Rundungsfehlern bei Fremdwährungen, regionalen E-Rechnungsformaten und getrennten Filialen.',
      it: 'I team internazionali affrontano errori di cambio, formati fiscali regionali diversi e sedi scollegate tra loro.',
      es: 'Los equipos internacionales lidian con errores de cambio, formatos fiscales locales y sedes desconectadas.',
    },
    description: {
      de: 'Fakturieren Sie in EUR, USD, GBP, CHF, AED und mehr mit centgenauen Kursgewinnen/-verlusten, EU-PEPPOL XML, Reverse Charge, Stripe und PayPal.',
      it: 'Fattura in EUR, USD, GBP, AED e altre valute con differenze cambio al centesimo, XML PEPPOL UE, Reverse Charge, UAE TRN, ZATCA QR e link Stripe o PayPal.',
      es: 'Factura en EUR, USD, GBP, AED y más con diferencias de cambio exactas, XML PEPPOL UE, inversión del sujeto pasivo, UAE TRN, ZATCA QR y enlaces Stripe o PayPal.',
    },
    capabilities: {
      de: [
        'Mehrwährungs-Fakturierung mit automatischer Buchung realisierter Kursdifferenzen',
        'EU-PEPPOL UBL XML, Reverse Charge, UAE TRN und KSA ZATCA QR',
        'Stripe- & PayPal-Zahlungen, Mandantenwechsel und Übersetzungs-Studio',
        'Self-Hosted oder individuelles Hosting mit API-Schlüsseln und Webhooks',
      ],
      it: [
        'Fatturazione multi-valuta con registrazione automatica di utili/perdite su cambi',
        'PEPPOL UBL XML UE, Reverse Charge, UAE TRN e ZATCA QR',
        'Pagamenti Stripe e PayPal, cambio rapido tra società e Studio Traduzioni',
        'Deployment self-hosted o personalizzato con chiavi API e webhook',
      ],
      es: [
        'Facturación multidivisa con asiento automático de ganancias o pérdidas por cambio',
        'PEPPOL UBL XML UE, Reverse Charge, UAE TRN y ZATCA QR',
        'Cobros con Stripe y PayPal, cambio entre empresas y Estudio de Traducción',
        'Despliegue propio o a medida con claves API con permisos y webhooks',
      ],
    },
    modulesUsed: {
      de: ['Mehrwährung FX', 'PEPPOL & USt', 'Stripe & PayPal', 'Multi-Workspace'],
      it: ['Multi-Valuta FX', 'PEPPOL e IVA', 'Stripe e PayPal', 'Multi-Workspace'],
      es: ['Multidivisa FX', 'PEPPOL e IVA', 'Stripe y PayPal', 'Multiespacio'],
    },
  },
};

export const EU_BUSINESS_NEEDS_MENU: Record<string, { label: EuText; shortDesc: EuText }> = {
  'sales-privacy': {
    label: { de: '3-Stufen-Datenschutz', it: 'Visibilità a 3 livelli', es: 'Privacidad en 3 niveles' },
    shortDesc: {
      de: 'Eigen, Abteilung & Unternehmen',
      it: 'Proprio, reparto e azienda',
      es: 'Propio, depto. y empresa',
    },
  },
  'offline-lan': {
    label: { de: 'Lokal & Büronetz (LAN)', it: 'Locale e Rete LAN', es: 'Local y Red LAN' },
    shortDesc: {
      de: 'Live-Sync im lokalen WLAN',
      it: 'Sync live su Wi-Fi locale',
      es: 'Sync en vivo en red local',
    },
  },
  'double-entry': {
    label: { de: 'Buchhaltung & Finanzen', it: 'Contabilità e Tesoreria', es: 'Contabilidad y Tesorería' },
    shortDesc: {
      de: 'Doppelte Buchführung & FX',
      it: 'Partita doppia, assegni e FX',
      es: 'Partida doble, cheques y FX',
    },
  },
  'hybrid-ops': {
    label: { de: 'Aufträge, Lager & Gehalt', it: 'Ordini, Stock e Paghe', es: 'Pedidos, Stock y Nómina' },
    shortDesc: {
      de: 'Auto-Lager, Projekte & Provision',
      it: 'Stock, progetti e provvigioni',
      es: 'Stock, proyectos y comisiones',
    },
  },
  'storefront-portal': {
    label: { de: 'Onlineshop & Portal', it: 'Storefront e Portale', es: 'Tienda y Portal' },
    shortDesc: {
      de: 'Live-Shop & Kundenportal',
      it: 'Store live e portale fatture',
      es: 'Tienda en vivo y portal',
    },
  },
};

export const EU_STOREFRONT_THEMES: Record<string, { name: EuText; style: EuText; bestFor: EuText }> = {
  'minimal-studio': {
    name: { de: 'Minimal Studio', it: 'Minimal Studio', es: 'Minimal Studio' },
    style: {
      de: 'Klares weißes Layout mit viel Weißraum',
      it: 'Layout bianco essenziale con ampi spazi',
      es: 'Diseño blanco limpio con espacios amplios',
    },
    bestFor: {
      de: 'Moderne Marken, Studios & Technik',
      it: 'Brand moderni, studi creativi e hardware',
      es: 'Marcas modernas, estudios y tecnología',
    },
  },
  'editorial-retail': {
    name: { de: 'Editorial Retail', it: 'Editorial Retail', es: 'Editorial Retail' },
    style: {
      de: 'Lookbook-Bildsprache, Banner & Kollektionen',
      it: 'Immagini editoriali, banner e collezioni',
      es: 'Fotografía editorial, banners y colecciones',
    },
    bestFor: {
      de: 'Mode, Wohnen & Online-Handel',
      it: 'Abbigliamento, casa e retail online',
      es: 'Moda, hogar y comercio minorista',
    },
  },
  'b2b-supply': {
    name: { de: 'B2B-Großhandelskatalog', it: 'Catalogo B2B Ingrosso', es: 'Catálogo Mayorista B2B' },
    style: {
      de: 'Artikelnummern-Tabellen, Live-Bestand & Schnellbestellung',
      it: 'Tabelle SKU, giacenze live e ordini rapidi all’ingrosso',
      es: 'Tablas de SKU, stock en vivo y pedidos rápidos al por mayor',
    },
    bestFor: {
      de: 'Distributoren, Ersatzteile & Großhandel',
      it: 'Distributori, ricambi e commercio all’ingrosso',
      es: 'Distribuidores, repuestos y mayoristas',
    },
  },
  'luxury-atelier': {
    name: { de: 'Luxury Atelier Dark', it: 'Luxury Atelier Dark', es: 'Luxury Atelier Dark' },
    style: {
      de: 'Dunkle Galerie-Optik mit starkem Kontrast',
      it: 'Estetica galleria scura ad alto contrasto',
      es: 'Estética oscura de galería y alto contraste',
    },
    bestFor: {
      de: 'Schmuck, Architektur & Maßanfertigungen',
      it: 'Gioielleria, architettura e prodotti su misura',
      es: 'Joyería, arquitectura y piezas a medida',
    },
  },
  'artisan-organic': {
    name: { de: 'Artisan & Organic', it: 'Artisan & Organic', es: 'Artisan & Organic' },
    style: {
      de: 'Warme Farbpalette mit Markengeschichte & Blog',
      it: 'Palette calda con storia del brand e blog',
      es: 'Paleta cálida con historia de marca y blog',
    },
    bestFor: {
      de: 'Kaffee, Feinkost & Handwerk',
      it: 'Caffè, alimentare artigianale e manifattura',
      es: 'Café, alimentación gourmet y artesanía',
    },
  },
};

export const EU_AI_COPILOT_TOOLS: Record<string, EuText> = {
  get_workspace_overview: {
    de: 'Live-Übersicht zu Umsatz, Liquidität, Aufträgen & Tagesaufgaben',
    it: 'Riepilogo live di vendite, cassa, ordini e attività di oggi',
    es: 'Resumen en vivo de ventas, liquidez, pedidos y tareas del día',
  },
  search_workspace: {
    de: 'Durchsucht alle Datensätze im Rahmen der Benutzerrechte',
    it: 'Cerca in tutto il workspace nel rispetto dei permessi utente',
    es: 'Busca en todos los registros respetando los permisos del usuario',
  },
  list_parties: {
    de: 'Filtert Kunden, Leads und Lieferanten',
    it: 'Filtra clienti, lead e fornitori',
    es: 'Filtra clientes, leads y proveedores',
  },
  list_deals: {
    de: 'Prüft offene Verkaufschancen und Pipeline-Phasen',
    it: 'Controlla trattative aperte e fasi della pipeline',
    es: 'Revisa oportunidades abiertas y etapas del embudo',
  },
  list_sales_orders: {
    de: 'Listet Aufträge nach Status, Datum und Vertriebsmitarbeiter',
    it: 'Elenca ordini per stato, data e venditore',
    es: 'Lista pedidos por estado, fecha y comercial',
  },
  list_inventory_items: {
    de: 'Prüft Bestände, Varianten und Artikel mit niedrigem Bestand',
    it: 'Verifica giacenze, varianti e articoli sottoscorta',
    es: 'Consulta existencias, variantes y artículos con bajo stock',
  },
  list_projects_and_tasks: {
    de: 'Zeigt Projekte, überfällige Aufgaben und erfasste Zeiten',
    it: 'Mostra progetti, attività scadute e ore registrate',
    es: 'Revisa proyectos, tareas vencidas y horas registradas',
  },
  get_finance_summary: {
    de: 'Umsatz, Ausgaben, überfällige Rechnungen & GuV',
    it: 'Ricavi, spese, fatture scadute e conto economico',
    es: 'Ingresos, gastos, facturas vencidas y resultados',
  },
  get_treasury_overview: {
    de: 'Bank-, Kassen- und POS-Salden sowie fällige Schecks',
    it: 'Saldi banca, cassa, POS e assegni in scadenza',
    es: 'Saldos de bancos, cajas, TPV y próximos cheques',
  },
  list_contracts: {
    de: 'Aktive oder auslaufende Verträge und Zahlungsmeilensteine',
    it: 'Contratti attivi o in scadenza e rate previste',
    es: 'Contratos activos, por vencer e hitos de pago',
  },
  create_party: {
    de: 'Legt einen neuen Kunden, Lead oder Lieferanten an',
    it: 'Crea un nuovo cliente, lead o fornitore',
    es: 'Crea un nuevo cliente, lead o proveedor',
  },
  create_deal: {
    de: 'Erstellt eine neue Verkaufschance in der Pipeline',
    it: 'Apre una nuova trattativa nella pipeline',
    es: 'Crea una nueva oportunidad en el embudo',
  },
  add_party_note: {
    de: 'Speichert Gesprächsnotizen direkt in der Kundenakte',
    it: 'Registra una nota o sintesi chiamata sulla scheda cliente',
    es: 'Registra una nota de llamada en la ficha del cliente',
  },
  create_project_task: {
    de: 'Erstellt eine Projektaufgabe mit Verantwortlichem und Frist',
    it: 'Aggiunge un’attività di progetto con assegnatario e scadenza',
    es: 'Añade una tarea con responsable y fecha límite',
  },
  create_quote: {
    de: 'Erstellt ein mehrzeiliges Angebot für einen Kunden',
    it: 'Prepara un preventivo multiriga per un cliente',
    es: 'Redacta un presupuesto multilínea para un cliente',
  },
  create_expense: {
    de: 'Erfasst eine kategorisierte Ausgabe in den Finanzen',
    it: 'Registra una spesa categorizzata nella sezione Finanza',
    es: 'Registra un gasto categorizado en Finanzas',
  },
  create_sales_order: {
    de: 'Legt einen Kundenauftrag mit Berechtigungsprüfung an',
    it: 'Crea un ordine di vendita con verifica dei permessi',
    es: 'Crea un pedido de venta validando permisos',
  },
  navigate_workspace: {
    de: 'Springt direkt zu jedem Datensatz oder Bereich',
    it: 'Apre direttamente qualsiasi scheda o schermata',
    es: 'Abre directamente cualquier registro o pantalla',
  },
};

export const EU_MCP_TOOLS: Record<string, EuText> = {
  crm_list_deals: {
    de: 'Offene Deals und Phasenwerte auslesen',
    it: 'Legge trattative aperte e valori per fase',
    es: 'Consulta oportunidades abiertas y valores por etapa',
  },
  crm_create_party: {
    de: 'Leads oder Kunden aus KI-Agenten anlegen',
    it: 'Crea lead o clienti da agenti AI esterni',
    es: 'Crea leads o clientes desde agentes de IA',
  },
  sales_create_order: {
    de: 'Kundenaufträge sicher über JSON-RPC anlegen',
    it: 'Crea ordini di vendita in sicurezza via JSON-RPC',
    es: 'Crea pedidos de venta de forma segura vía JSON-RPC',
  },
  projects_list_tasks: {
    de: 'Aktive Projektaufgaben abrufen',
    it: 'Recupera le attività di progetto attive',
    es: 'Obtiene tareas activas de proyectos',
  },
  finance_summary: {
    de: 'Aktuelle Umsätze, Forderungen & Liquidität abfragen',
    it: 'Interroga ricavi, crediti e liquidità in tempo reale',
    es: 'Consulta ingresos, cuentas por cobrar y liquidez en vivo',
  },
  workspace_search: {
    de: 'Kunden, Aufträge & Artikel durchsuchen',
    it: 'Cerca tra clienti, ordini e articoli',
    es: 'Busca en clientes, pedidos y artículos',
  },
};

export const EU_AUTOMATION_TRIGGERS: Record<string, { title: EuText; description: EuText }> = {
  'order.confirmed': {
    title: { de: 'Auftrag bestätigt', it: 'Ordine confermato', es: 'Pedido confirmado' },
    description: {
      de: 'Startet bei Auftragsbestätigung, um Warnungen zu senden, Aufgaben zu erstellen oder Webhooks auszulösen.',
      it: 'Si attiva alla conferma dell’ordine per inviare avvisi, creare attività o lanciare webhook.',
      es: 'Se ejecuta al confirmar un pedido para enviar alertas, crear tareas o disparar webhooks.',
    },
  },
  'deal.won': {
    title: { de: 'Deal gewonnen', it: 'Trattativa vinta', es: 'Oportunidad ganada' },
    description: {
      de: 'Informiert das Umsetzungsteam und erstellt Onboarding-Aufgaben, sobald ein Abschluss gelingt.',
      it: 'Avvisa il team operativo e crea le attività di avvio non appena una trattativa si chiude con successo.',
      es: 'Notifica al equipo de entrega y crea tareas de inicio cuando se cierra una venta.',
    },
  },
  'invoice.paid': {
    title: { de: 'Rechnung bezahlt', it: 'Fattura pagata', es: 'Factura pagada' },
    description: {
      de: 'Benachrichtigt Versand oder externe Tools direkt nach vollständigem Zahlungseingang.',
      it: 'Dopo il saldo completo avvisa la spedizione o aggiorna gli strumenti esterni.',
      es: 'Se activa tras el cobro completo para avisar a envíos o herramientas externas.',
    },
  },
  'stock.low': {
    title: { de: 'Niedriger Bestand', it: 'Scorta bassa', es: 'Stock bajo' },
    description: {
      de: 'Warnt den Einkauf, sobald der verfügbare Bestand unter den Meldebestand fällt.',
      it: 'Avvisa gli acquisti quando la giacenza disponibile scende sotto la soglia minima.',
      es: 'Alerta a compras cuando el stock disponible cae por debajo del punto de reposición.',
    },
  },
  'lead.captured': {
    title: { de: 'Lead erfasst', it: 'Lead acquisito', es: 'Lead captado' },
    description: {
      de: 'Erstellt bei neuen Formularanfragen sofort eine Rückrufaufgabe oder sendet einen Webhook.',
      it: 'A ogni nuovo modulo compilato assegna subito un follow-up o invia un webhook.',
      es: 'Ante un nuevo formulario asigna inmediatamente una tarea de seguimiento o lanza un webhook.',
    },
  },
};

export const EU_AUTOMATION_ACTIONS: Record<string, { title: EuText; description: EuText }> = {
  create_notification: {
    title: { de: 'Benachrichtigung senden', it: 'Crea notifica', es: 'Enviar notificación' },
    description: {
      de: 'Sendet Echtzeit-Benachrichtigungen in der App an Manager, Zuständige oder bestimmte Rollen.',
      it: 'Invia notifiche in-app in tempo reale a responsabili, titolari o ruoli specifici.',
      es: 'Entrega notificaciones en tiempo real dentro de la app a responsables o roles concretos.',
    },
  },
  create_task: {
    title: { de: 'Projektaufgabe erstellen', it: 'Crea attività di progetto', es: 'Crear tarea de proyecto' },
    description: {
      de: 'Erzeugt automatisch eine zugewiesene Aufgabe mit Priorität und Fälligkeitsdatum.',
      it: 'Genera automaticamente un’attività assegnata con priorità e data di scadenza.',
      es: 'Genera automáticamente una tarea asignada con prioridad y fecha de vencimiento.',
    },
  },
  webhook: {
    title: { de: 'JSON-Webhook auslösen', it: 'Invia Webhook JSON', es: 'Disparar Webhook JSON' },
    description: {
      de: 'Sendet strukturierte JSON-Daten an n8n, Zapier, Slack oder interne APIs inklusive 1-Klick-Testlauf.',
      it: 'Invia payload JSON strutturati a n8n, Zapier, Slack o API interne con test in un clic.',
      es: 'Envía datos JSON estructurados a n8n, Zapier, Slack o APIs internas con prueba en un clic.',
    },
  },
};

export const EU_PLAN_HIGHLIGHTS: Record<string, EuList> = {
  free: {
    de: [
      '1 Benutzer auf einem lokalen Computer (ohne LAN)',
      'Lokale Datenspeicherung, funktioniert komplett offline',
      'CRM, Vertrieb & Rechnungen, Lager, Finanzen & Aufgaben',
      'Lokale Backups und einfacher Wechsel zu Pro (LAN) oder Cloud',
    ],
    it: [
      '1 utente su un singolo computer locale (senza LAN)',
      'Archiviazione locale integrata, funziona offline',
      'CRM, Vendite e Fatture, Magazzino, Finanza e Attività',
      'Backup locali e passaggio semplice a Pro (LAN) o Cloud',
    ],
    es: [
      '1 usuario en un ordenador local (sin LAN)',
      'Almacenamiento local integrado, funciona sin conexión',
      'CRM, Ventas y Facturación, Inventario, Finanzas y Tareas',
      'Copias locales y actualización sencilla a Pro (LAN) o Cloud',
    ],
  },
  pro_lan: {
    de: [
      '10 Basisplätze (bis 25) mit Live-Synchronisierung im Büronetzwerk (LAN)',
      'Dauerlizenz – läuft ohne Sperrung dauerhaft weiter',
      '1 Jahr kostenlose Updates & Support + optional 25 %/Jahr',
      'Projekte, HR, Automatisierung & 3-Stufen-Datenschutz',
      'Cloud-Sync, KI-Copilot & Onlineshop sind separate Add-ons',
    ],
    it: [
      '10 utenti base (fino a 25) con sincronizzazione live su rete LAN',
      'Licenza perpetua: non si blocca mai dopo il primo anno',
      '1 anno di aggiornamenti e supporto gratis + rinnovo opzionale 25%',
      'Progetti, HR, Automazioni e visibilità a 3 livelli',
      'Cloud, AI Copilot e store online sono abbonamenti separati',
    ],
    es: [
      '10 usuarios incluidos (hasta 25) con sincronización LAN en tiempo real',
      'Licencia perpetua: nunca se bloquea tras el primer año',
      '1 año de actualizaciones y soporte gratis + renovación opcional 25 %',
      'Proyectos, RR. HH., Automatización y privacidad en 3 niveles',
      'Cloud, IA y tienda online son suscripciones independientes',
    ],
  },
  pro: {
    de: [
      '10 Basisplätze (bis 500) · 2 Geräte pro Benutzer',
      'Web- & Desktop-Zugriff von überall mit Live-Synchronisierung',
      'Onlineshop mit 5 Themes, eigene Domain & Kundenportal',
      'KI-Copilot mit 18 Werkzeugen sowie Stripe- & PayPal-Zahlungslinks',
      'Zwei-Wege-Transfer Cloud ↔ Desktop + priorisierter Support',
    ],
    it: [
      '10 utenti base (fino a 500) · 2 dispositivi per utente',
      'Accesso Web e Desktop ovunque con sincronizzazione in tempo reale',
      'Storefront a 5 temi, dominio personalizzato e Portale Clienti',
      'AI Copilot con 18 strumenti e link di pagamento Stripe e PayPal',
      'Trasferimento bidirezionale Cloud ↔ Desktop + supporto prioritario',
    ],
    es: [
      '10 usuarios incluidos (hasta 500) · 2 dispositivos por usuario',
      'Acceso Web y Escritorio desde cualquier lugar con sincronización en vivo',
      'Tienda de 5 temas, dominio propio y Portal de Clientes',
      'AI Copilot con 18 herramientas y enlaces de pago Stripe y PayPal',
      'Transferencia bidireccional Cloud ↔ Escritorio + soporte prioritario',
    ],
  },
  enterprise: {
    de: [
      'Flexible Kapazität für Filialen und mehrere Arbeitsbereiche',
      'Self-Hosted oder maßgeschneiderter Betrieb für Ihr Team',
      'Individuelle Schnittstellen zu bestehenden Systemen',
      'Erweiterte Audit-Logs, dedizierter Speicher & begleitetes Onboarding',
    ],
    it: [
      'Capacità flessibile per filiali e più workspace aziendali',
      'Self-hosted o architettura personalizzata per il tuo team',
      'Integrazioni su misura con i sistemi già in uso',
      'Log di audit estesi, spazio dedicato e affiancamento iniziale',
    ],
    es: [
      'Capacidad flexible para sucursales y múltiples espacios de trabajo',
      'Despliegue propio o configuración adaptada a tu equipo',
      'Integraciones a medida con tus sistemas actuales',
      'Auditoría extendida, almacenamiento dedicado e implantación guiada',
    ],
  },
};
