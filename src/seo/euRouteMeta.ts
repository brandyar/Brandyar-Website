import type { RouteId } from '../i18n/config';

export type EuLocale = 'de' | 'it' | 'es';

export interface EuRouteSeoFields {
  title: string;
  description: string;
  keywords: string;
  h1: string;
  summary: string;
  breadcrumb: string;
}

export type EuRouteSeoMap = Partial<Record<RouteId, Record<EuLocale, EuRouteSeoFields>>>;

export const EU_ROUTE_SEO: EuRouteSeoMap = {
  home: {
    de: {
      title: 'Brandyar – Business-OS für CRM, Lager & Buchhaltung',
      description:
        'Starten Sie mit CRM, Lager oder doppelter Buchführung in einem System. Kostenlos offline starten und später auf Büronetzwerk (LAN) oder Cloud erweitern.',
      keywords:
        'Brandyar, Business-OS, ERP Software offline, CRM Software Deutschland, doppelte Buchführung, Mehrlager Bestandsführung, E-Rechnung PEPPOL, Büronetzwerk LAN Software',
      h1: 'Starten Sie dort, wo heute der größte Engpass liegt. Schalten Sie den Rest jederzeit frei.',
      summary:
        'Von CRM und Vertrieb über Lager, Finanzen bis zum Tagesgeschäft in einem System. Kostenlos offline starten und flexibel auf Büronetzwerk oder Cloud wachsen.',
      breadcrumb: 'Startseite',
    },
    it: {
      title: 'Brandyar – Business OS per CRM, Magazzino e Contabilità',
      description:
        'Inizia dal modulo che ti serve oggi: CRM, magazzino o contabilità in partita doppia. Parti gratis offline ed espandi su rete ufficio (LAN) o Cloud.',
      keywords:
        'Brandyar, gestionale aziendale offline, CRM italiano, contabilità partita doppia, gestione magazzino multi-sede, fatturazione elettronica PEPPOL, gestionale rete locale LAN',
      h1: 'Inizia dal collo di bottiglia che pesa oggi. Attiva il resto quando vuoi.',
      summary:
        'Da CRM e vendite a magazzino, finanza e operazioni quotidiane in un unico sistema. Parti gratis offline e cresci su rete d’ufficio o Cloud.',
      breadcrumb: 'Home',
    },
    es: {
      title: 'Brandyar – Business OS para CRM, Inventario y Contabilidad',
      description:
        'Empieza por el cuello de botella actual: CRM, inventario o contabilidad de partida doble. Comienza gratis sin conexión y escala a red local (LAN) o Cloud.',
      keywords:
        'Brandyar, ERP offline escritorio, software CRM, contabilidad partida doble, inventario multialmacén, facturación electrónica PEPPOL, software red local LAN',
      h1: 'Empieza por el cuello de botella que más duele hoy. Activa el resto cuando quieras.',
      summary:
        'De CRM y ventas a inventario, finanzas y operación diaria en un solo sistema. Comienza gratis offline y crece a red de oficina o Cloud.',
      breadcrumb: 'Inicio',
    },
  },
  'product-overview': {
    de: {
      title: 'Brandyar Produktübersicht – 14 vernetzte Geschäftsmodule',
      description:
        'Entdecken Sie 14 aktivierbare Module, 5 Startvorlagen und den 5-stufigen Ablauf vom Lead bis zur doppelten Buchführung und Provisionsabrechnung.',
      keywords:
        'Brandyar Übersicht, ERP Module, Auftrag bis Rechnung Automatisierung, Produkt- und Dienstleistungsverkauf, Geschäftsvorlagen',
      h1: 'Eine modulare Plattform mit 14 vernetzten Bereichen für Ihr Unternehmen.',
      summary:
        'Eine Auftragsbestätigung aktualisiert Lagerbestand, Lieferprojekte, Rechnung, Buchhaltung und Vertriebsprovisionen in einem Schritt.',
      breadcrumb: 'Produktübersicht',
    },
    it: {
      title: 'Panoramica Brandyar – 14 moduli aziendali connessi',
      description:
        'Scopri 14 moduli attivabili, 5 modelli pronti e il flusso in 5 fasi dal contatto alla partita doppia e al calcolo automatico delle provvigioni.',
      keywords:
        'panoramica Brandyar, software gestionale modulare, automazione ordine fattura, vendita prodotti e servizi, ERP PMI',
      h1: 'Un’unica piattaforma con 14 aree attivabili per tutta l’azienda.',
      summary:
        'Conferma un ordine una sola volta: Brandyar aggiorna magazzino, progetti, fattura, partita doppia e provvigioni in automatico.',
      breadcrumb: 'Panoramica prodotto',
    },
    es: {
      title: 'Resumen de Brandyar – 14 módulos conectados en un sistema',
      description:
        'Descubre 14 áreas activables, 5 plantillas iniciales y el flujo conectado de 5 etapas desde el cliente potencial hasta la contabilidad y comisiones.',
      keywords:
        'resumen Brandyar, software empresarial modular, automatización pedido a factura, venta de productos y servicios, ERP pymes',
      h1: 'Una sola plataforma con 14 áreas activables para todo tu negocio.',
      summary:
        'Confirma un pedido y Brandyar actualiza inventario, proyectos, factura, partida doble y comisiones al instante.',
      breadcrumb: 'Resumen del producto',
    },
  },
  'product-modules': {
    de: {
      title: 'Alle Brandyar Funktionen – CRM, Finanzen, Lager & Shop',
      description:
        'Alle 14 Module im Überblick: Kundenakte 360°, Aufgaben & Kalender, 12 Finanztools, Mehrlager, Projekte, Verträge, Provisionen, Online-Shop und KI.',
      keywords:
        'Brandyar Funktionen, CRM Kundenakte, 12 Finanzmodule, Mehrlager Bestandsführung, Vertragsabrechnung, Provisionsabrechnung, Online-Shop',
      h1: 'Vierzehn verbundene Funktionsbereiche in einer ruhigen Oberfläche.',
      summary:
        'Aktivieren oder deaktivieren Sie jedes Modul jederzeit ohne Datenverlust – von CRM und Finanzen bis zu Lager, HR und Online-Shop.',
      breadcrumb: 'Funktionen',
    },
    it: {
      title: 'Tutte le funzionalità Brandyar – CRM, Finanza, Magazzino',
      description:
        'Esplora i 14 moduli di Brandyar: CRM 360°, Attività e Calendario, 12 strumenti finanziari, magazzino multi-sede, progetti, contratti, HR e negozio online.',
      keywords:
        'funzionalità Brandyar, CRM 360, contabilità partita doppia, magazzino multi-sede, gestione contratti, provvigioni vendita, e-commerce integrato',
      h1: 'Quattordici aree connesse in uno spazio di lavoro ordinato.',
      summary:
        'Attiva o disattiva qualsiasi modulo quando vuoi senza perdere lo storico: da CRM e Finanza a Magazzino, HR e Negozio Online.',
      breadcrumb: 'Funzionalità',
    },
    es: {
      title: 'Todas las funciones de Brandyar – CRM, Finanzas e Inventario',
      description:
        'Explora las 14 áreas de Brandyar: CRM 360°, Tareas y Calendario, 12 herramientas financieras, multialmacén, proyectos, contratos, comisiones y tienda online.',
      keywords:
        'funciones Brandyar, CRM 360, contabilidad partida doble, inventario multialmacén, contratos por hitos, comisiones de ventas, tienda online',
      h1: 'Catorce áreas conectadas en un solo espacio de trabajo.',
      summary:
        'Activa o desactiva cada módulo cuando lo necesites sin perder datos: de CRM y Finanzas a Inventario, RR. HH. y Tienda Online.',
      breadcrumb: 'Funciones',
    },
  },
  'product-automation': {
    de: {
      title: 'Brandyar Automatisierung – 5 Auslöser, Webhooks & Verlauf',
      description:
        'Automatisieren Sie Abläufe mit 5 Ereignis-Auslösern, 3 Aktionen, Webhooks für n8n/Zapier, 1-Klick-Testlauf und vollständigem Ausführungsprotokoll.',
      keywords:
        'Workflow Automatisierung, ERP Webhooks, n8n Integration, Zapier Webhooks, Bestellbestätigung Automatisierung, Mindestbestand Warnung',
      h1: 'Automatische Abläufe zwischen Abteilungen mit 5 Ereignis-Auslösern.',
      summary:
        'Kombinieren Sie direkte Bestell-zu-Buchhaltung-Updates mit eigenen Regeln für Benachrichtigungen, Projektaufgaben und Webhooks.',
      breadcrumb: 'Automatisierung',
    },
    it: {
      title: 'Automazione Brandyar – 5 trigger, webhook e registro esecuzioni',
      description:
        'Automatizza i passaggi ripetitivi con 5 eventi operativi, 3 azioni, webhook verso n8n e Zapier, test in 1 clic e cronologia completa.',
      keywords:
        'automazione workflow aziendale, webhook ERP, integrazione n8n, webhook Zapier, avviso scorte basse, automazione vendite',
      h1: 'Aggiornamenti automatici tra reparti con 5 trigger configurabili.',
      summary:
        'Abbina la sincronizzazione nativa tra vendite e contabilità a regole che inviano avvisi, creano attività o attivano webhook JSON.',
      breadcrumb: 'Automazione',
    },
    es: {
      title: 'Automatización en Brandyar – 5 disparadores y webhooks',
      description:
        'Automatiza tareas repetitivas con 5 eventos reales, 3 acciones, webhooks hacia n8n o Zapier, prueba en 1 clic e historial completo.',
      keywords:
        'automatización de flujos empresariales, webhooks ERP, integración n8n, webhooks Zapier, alertas de stock bajo, reglas automáticas',
      h1: 'Actualizaciones automáticas entre áreas con 5 eventos configurables.',
      summary:
        'Combina la sincronización directa de ventas y finanzas con reglas que envían avisos, crean tareas o disparan webhooks JSON.',
      breadcrumb: 'Automatización',
    },
  },
  'product-ai': {
    de: {
      title: 'Brandyar KI-Copilot (18 Tools) & nativer MCP-Server',
      description:
        'Fragen Sie Kennzahlen ab oder erstellen Sie Angebote und Aufgaben per Chat – mit strenger Einhaltung aller Rollenrechte sowie 6 MCP-Tools.',
      keywords:
        'KI Copilot ERP, KI mit Rollenrechten, MCP Server Software, Claude Desktop Integration, Cursor MCP, KI Buchhaltungsassistent',
      h1: '18 KI-Copilot-Tools und 6 MCP-Tools unter strikter Beachtung Ihrer Rechte.',
      summary:
        'Analysieren Sie offene Posten und Liquidität oder legen Sie Angebote, Deals und Aufgaben direkt per Chat an – protokolliert und sicher.',
      breadcrumb: 'KI & MCP',
    },
    it: {
      title: 'Brandyar AI Copilot (18 strumenti) e Server MCP nativo',
      description:
        'Interroga vendite e cassa o crea preventivi, trattative e attività in linguaggio naturale, nel pieno rispetto dei permessi, con 6 strumenti MCP.',
      keywords:
        'AI Copilot gestionale, intelligenza artificiale con permessi, server MCP, integrazione Claude Desktop, Cursor MCP, assistente AI aziendale',
      h1: '18 strumenti AI Copilot e 6 strumenti MCP nel pieno rispetto dei permessi.',
      summary:
        'Chiedi report in tempo reale o crea preventivi, ordini e attività in chat senza mai aggirare i livelli di accesso del team.',
      breadcrumb: 'AI e MCP',
    },
    es: {
      title: 'Brandyar AI Copilot (18 herramientas) y Servidor MCP',
      description:
        'Consulta métricas o crea presupuestos, negocios y tareas en lenguaje natural respetando siempre los permisos de cada usuario, más 6 herramientas MCP.',
      keywords:
        'AI Copilot empresarial, IA con permisos por rol, servidor MCP, integración Claude Desktop, Cursor MCP, asistente IA ventas y finanzas',
      h1: '18 herramientas de AI Copilot y 6 herramientas MCP respetando cada permiso.',
      summary:
        'Consulta cobros y caja en vivo o crea presupuestos, pedidos y tareas por chat con auditoría completa y sin saltar permisos.',
      breadcrumb: 'IA y MCP',
    },
  },
  'product-integrations': {
    de: {
      title: 'Brandyar Integrationen – Stripe, PayPal, PEPPOL & Webhooks',
      description:
        'Native Stripe- und PayPal-Zahlungslinks, Mehrwährungs-FX, PEPPOL UBL XML, EU Reverse Charge, ZATCA QR, Webhooks und API-Schlüssel.',
      keywords:
        'Stripe Rechnungslink, PayPal Integration, PEPPOL BIS 3.0 UBL XML, EU Reverse Charge Software, Mehrwährungsbuchhaltung, API Schlüssel',
      h1: 'Zahlungslinks, EU-E-Rechnung (PEPPOL), Webhooks und API inklusive.',
      summary:
        'Integrierte Stripe- und PayPal-Zahlungen, PEPPOL/ZATCA-Steuerstandards, granulare API-Schlüssel und Webhooks ohne Zusatz-Plugins.',
      breadcrumb: 'Integrationen',
    },
    it: {
      title: 'Integrazioni Brandyar – Stripe, PayPal, PEPPOL e Webhook',
      description:
        'Link di pagamento Stripe e PayPal, contabilità multivaluta, PEPPOL UBL XML, Reverse Charge UE, ZATCA QR, webhook e chiavi API dedicate.',
      keywords:
        'link pagamento Stripe, integrazione PayPal, PEPPOL BIS 3.0 UBL XML, Reverse Charge UE, contabilità multivaluta, chiavi API',
      h1: 'Pagamenti online, fatturazione PEPPOL, webhook e API integrati.',
      summary:
        'Incassi Stripe e PayPal, conformità PEPPOL/ZATCA, chiavi API con permessi mirati e webhook per collegare i tuoi strumenti.',
      breadcrumb: 'Integrazioni',
    },
    es: {
      title: 'Integraciones Brandyar – Stripe, PayPal, PEPPOL y Webhooks',
      description:
        'Enlaces de pago Stripe y PayPal, contabilidad multidivisa, PEPPOL UBL XML, inversión del sujeto pasivo UE, ZATCA QR, webhooks y claves API.',
      keywords:
        'enlaces de pago Stripe, integración PayPal, PEPPOL BIS 3.0 UBL XML, IVA intracomunitario, contabilidad multidivisa, claves API',
      h1: 'Pagos online, facturación electrónica PEPPOL, webhooks y API incluidos.',
      summary:
        'Cobros nativos con Stripe y PayPal, formatos PEPPOL/ZATCA, claves API con permisos y webhooks listos para usar.',
      breadcrumb: 'Integraciones',
    },
  },
  'solutions-business-type': {
    de: {
      title: 'Brandyar nach Branche – Vertrieb, Handel, Agenturen & Export',
      description:
        'Praxiserprobte Vorlagen für Vertriebsteams mit Provisionen, Groß- und Einzelhandel mit Mehrlager, Agenturen sowie internationale Unternehmen.',
      keywords:
        'CRM für Vertriebsteams, ERP für Großhandel, Agentursoftware Projekte Abrechnung, Einzelhandel Warenwirtschaft, Export Buchhaltung',
      h1: 'Passend zur Arbeitsweise Ihrer Branche.',
      summary:
        'Vier bewährte Branchenlösungen und fünf Startvorlagen sorgen dafür, dass Ihr Team ohne Ballast startet.',
      breadcrumb: 'Nach Branche',
    },
    it: {
      title: 'Soluzioni Brandyar per settore – Vendite, Commercio, Agenzie',
      description:
        'Modelli pronti per team commerciali con provvigioni, commercio all’ingrosso e retail multi-magazzino, agenzie di servizi e aziende internazionali.',
      keywords:
        'CRM per team vendita, gestionale ingrosso B2B, software per agenzie, gestionale negozi retail, software export multivaluta',
      h1: 'Costruito attorno al modo reale in cui lavora il tuo settore.',
      summary:
        'Quattro percorsi di settore e cinque modelli pronti per partire in ordine senza configurazioni inutili.',
      breadcrumb: 'Per settore',
    },
    es: {
      title: 'Soluciones Brandyar por sector – Ventas, Comercio y Agencias',
      description:
        'Plantillas listas para equipos comerciales con comisiones, mayoristas y retail multialmacén, agencias de servicios y empresas internacionales.',
      keywords:
        'CRM para equipos de ventas, ERP mayoristas B2B, software para agencias, gestión tiendas retail, software exportación multidivisa',
      h1: 'Adaptado a cómo funciona realmente tu sector.',
      summary:
        'Cuatro soluciones sectoriales y cinco plantillas iniciales para empezar limpio y sin menús sobrantes.',
      breadcrumb: 'Por sector',
    },
  },
  'solutions-business-need': {
    de: {
      title: 'Brandyar nach Bedarf – Datenschutz, LAN, Buchhaltung & Shop',
      description:
        'Lösen Sie konkrete Engpässe: 3-stufiger Datenschutz im CRM, Offline- & Büronetzwerk-Betrieb, doppelte Buchführung, Direktrechnung und Online-Shop.',
      keywords:
        'CRM Datenschutz 3 Stufen, Offline ERP Büronetzwerk, doppelte Buchführung Software, Direktrechnung ohne Artikelstamm, Online-Shop Warenwirtschaft',
      h1: 'Klare Antworten auf fünf typische Engpässe im Betriebsalltag.',
      summary:
        'Von strikter Vertriebs-Datentrennung und Offline-Unabhängigkeit bis zu 12 Finanzmodulen und integriertem Online-Shop.',
      breadcrumb: 'Nach Bedarf',
    },
    it: {
      title: 'Soluzioni Brandyar per esigenza – Privacy, LAN e Contabilità',
      description:
        'Risolvi i problemi quotidiani: visibilità dati a 3 livelli, lavoro offline e LAN, partita doppia in 12 strumenti, fattura diretta ed e-commerce.',
      keywords:
        'privacy CRM 3 livelli, gestionale offline LAN, contabilità partita doppia, fatturazione manuale diretta, negozio online sincronizzato',
      h1: 'Risposte concrete a cinque esigenze operative quotidiane.',
      summary:
        'Dalla separazione dei dati tra commerciali e lavoro senza internet fino alla partita doppia e al negozio online.',
      breadcrumb: 'Per esigenza',
    },
    es: {
      title: 'Soluciones Brandyar por necesidad – Privacidad, LAN y Finanzas',
      description:
        'Resuelve cuellos de botella reales: privacidad en 3 niveles, trabajo offline y LAN, partida doble en 12 herramientas, factura directa y tienda online.',
      keywords:
        'privacidad CRM 3 niveles, ERP offline red local, contabilidad partida doble, facturación manual directa, tienda online conectada',
      h1: 'Respuestas prácticas a cinco necesidades diarias del negocio.',
      summary:
        'Desde privacidad por comercial y trabajo sin internet hasta contabilidad completa y tienda conectada al stock.',
      breadcrumb: 'Por necesidad',
    },
  },
  'docs-api': {
    de: {
      title: 'Brandyar API, Webhooks & MCP Referenz für Entwickler',
      description:
        'Technische Referenz für Release-Feeds, öffentliche Preis-API, Lead-Formulare, 5 ausgehende Webhook-Ereignisse, API-Schlüssel und 6 MCP-Tools.',
      keywords:
        'Brandyar API Dokumentation, MCP Server Tools, API Schlüssel, CRM Lead API, Webhook Events, Release Feed JSON',
      h1: 'API-, Webhook- und MCP-Referenz für Ihr Entwicklungsteam.',
      summary:
        'Alle Live-Endpunkte, Webhook-Ereignisse, granulare API-Schlüssel und 6 MCP-Tools für sichere Integrationen.',
      breadcrumb: 'API & MCP',
    },
    it: {
      title: 'Riferimento API, Webhook e MCP di Brandyar',
      description:
        'Documentazione tecnica per feed release, API piani pubblici, form lead CRM, 5 eventi webhook in uscita, chiavi API e 6 strumenti MCP.',
      keywords:
        'documentazione API Brandyar, strumenti server MCP, chiavi API, API form lead CRM, eventi webhook, feed release',
      h1: 'Riferimento API, Webhook e MCP per sviluppatori.',
      summary:
        'Endpoint live, eventi webhook, chiavi API con permessi mirati e 6 strumenti MCP pronti per l’integrazione.',
      breadcrumb: 'API e MCP',
    },
    es: {
      title: 'Referencia de API, Webhooks y MCP de Brandyar',
      description:
        'Documentación técnica para feeds de versiones, API pública de planes, formularios de leads, 5 eventos webhook, claves API y 6 herramientas MCP.',
      keywords:
        'documentación API Brandyar, herramientas servidor MCP, claves API, API formularios leads CRM, eventos webhook',
      h1: 'Referencia de API, Webhooks y MCP para desarrolladores.',
      summary:
        'Endpoints en vivo, eventos webhook, claves API con permisos y 6 herramientas MCP para conectar tus sistemas.',
      breadcrumb: 'API y MCP',
    },
  },
  'docs-documentation': {
    de: {
      title: 'Brandyar Einrichtung & Handbuch – Desktop, LAN, Cloud & Rollen',
      description:
        'Schritt-für-Schritt-Anleitungen für Desktop-Start, Büronetzwerk (Pro LAN), Datenübertragung zwischen Desktop und Cloud sowie 3-stufige Rollenrechte.',
      keywords:
        'Brandyar Anleitung, Desktop Installation, Büronetzwerk LAN einrichten, Cloud Offline Migration, Rollenrechte 3 Stufen',
      h1: 'Einrichtungsleitfäden für Desktop, Büronetzwerk und Cloud.',
      summary:
        'Alles für einen schnellen Start – von der lokalen Installation über Pro (LAN) bis zur Datenmigration und Rechtevergabe.',
      breadcrumb: 'Anleitungen',
    },
    it: {
      title: 'Guide di configurazione Brandyar – Desktop, LAN e Cloud',
      description:
        'Guide pratiche per installare Desktop Start, attivare la rete ufficio Pro (LAN), trasferire i dati tra Desktop e Cloud e configurare i permessi.',
      keywords:
        'guida Brandyar, installazione desktop offline, configurazione rete locale LAN, migrazione Cloud Desktop, permessi a 3 livelli',
      h1: 'Guide rapide per Desktop, rete d’ufficio e Cloud.',
      summary:
        'Tutto ciò che serve per partire: installazione locale, condivisione LAN, trasferimento dati e ruoli a 3 livelli.',
      breadcrumb: 'Guide',
    },
    es: {
      title: 'Guías de configuración Brandyar – Escritorio, LAN y Cloud',
      description:
        'Guías paso a paso para instalar Start en escritorio, activar Pro (LAN) en oficina, migrar datos entre Escritorio y Cloud y configurar permisos.',
      keywords:
        'guía Brandyar, instalación escritorio offline, configurar red local LAN, migración Cloud Escritorio, permisos 3 niveles',
      h1: 'Guías de puesta en marcha para Escritorio, LAN y Cloud.',
      summary:
        'Paso a paso desde la instalación local gratuita hasta la red de oficina, migración de datos y control de acceso.',
      breadcrumb: 'Guías',
    },
  },
  'docs-ecosystem': {
    de: {
      title: 'Brandyar Ökosystem – Desktop, Cloud, 5 Shop-Themes & Studio',
      description:
        'Entdecken Sie das Zusammenspiel aus Offline-Desktop, Cloud, 5 integrierten Online-Shop-Themes, Kundenportal, Datei-Archiv und Übersetzungs-Studio.',
      keywords:
        'Brandyar Ökosystem, Online-Shop Themes, Kundenportal, Übersetzungs-Studio, Datei-Archiv S3, Desktop Cloud App',
      h1: 'Ein durchgängiges Ökosystem von Desktop bis Online-Shop.',
      summary:
        'Desktop-App, Cloud-Workspace, 5 Shop-Themes, Kundenportal, Datei-Archiv und Live-Übersetzungsstudio in einem System.',
      breadcrumb: 'Ökosystem',
    },
    it: {
      title: 'Ecosistema Brandyar – Desktop, Cloud, 5 temi Shop e Studio',
      description:
        'Scopri come convivono app Desktop offline, Cloud, 5 temi e-commerce sincronizzati, Portale Clienti, Archivio file e Translation Studio.',
      keywords:
        'ecosistema Brandyar, temi negozio online, portale clienti, Translation Studio, archivio file locale e S3',
      h1: 'Un ecosistema coerente dal Desktop al negozio online.',
      summary:
        'App Desktop, Cloud, 5 temi e-commerce, Portale Clienti, Archivio documenti e Studio Traduzioni nello stesso sistema.',
      breadcrumb: 'Ecosistema',
    },
    es: {
      title: 'Ecosistema Brandyar – Escritorio, Cloud, 5 temas y Studio',
      description:
        'Descubre cómo se conectan la app de escritorio offline, Cloud, 5 temas de tienda online, Portal de Clientes, Archivo de documentos y Translation Studio.',
      keywords:
        'ecosistema Brandyar, temas tienda online, portal de clientes, Translation Studio, archivo de documentos S3',
      h1: 'Un ecosistema integrado desde el escritorio hasta tu tienda online.',
      summary:
        'App de escritorio, Cloud, 5 temas de tienda, Portal de Clientes, Archivo central y Estudio de Traducción en una plataforma.',
      breadcrumb: 'Ecosistema',
    },
  },
  pricing: {
    de: {
      title: 'Brandyar Preise – Start kostenlos, Pro (LAN) & Cloud ab 27 €',
      description:
        'Klare Preise in Euro: Start dauerhaft kostenlos (1 Nutzer), Pro (LAN) für 10–25 Nutzer ab 27 €/Monat, Cloud bis 500 Nutzer ab 45 €/Monat. 2 Monate gratis jährlich.',
      keywords:
        'Brandyar Preise, kostenlose ERP Software, Pro LAN Lizenz, Cloud ERP Preise Euro, Self-Hosted Enterprise, Teamrechner',
      h1: 'Kostenlos lokal starten. Flexibel mit Ihrem Team wachsen.',
      summary:
        'Drei klare Tarife – Start, Pro (LAN) und Cloud – plus Teamrechner und individuelle Self-Hosted-Bereitstellung.',
      breadcrumb: 'Preise',
    },
    it: {
      title: 'Prezzi Brandyar – Start gratis, Pro (LAN) e Cloud da 27 €',
      description:
        'Prezzi chiari in euro: Start gratis per sempre (1 utente), Pro (LAN) 10–25 utenti da 27 €/mese, Cloud fino a 500 utenti da 45 €/mese. 2 mesi gratis con piano annuale.',
      keywords:
        'prezzi Brandyar, gestionale gratis, licenza Pro LAN, prezzi Cloud ERP euro, Self-Hosted Enterprise, calcolatore utenti',
      h1: 'Inizia gratis sul tuo computer. Passa a LAN o Cloud quando cresci.',
      summary:
        'Tre piani trasparenti – Start, Pro (LAN) e Cloud – più calcolatore per team e installazione Self-Hosted su misura.',
      breadcrumb: 'Prezzi',
    },
    es: {
      title: 'Precios Brandyar – Start gratis, Pro (LAN) y Cloud desde 27 €',
      description:
        'Precios claros en euros: Start gratis para siempre (1 usuario), Pro (LAN) 10–25 usuarios desde 27 €/mes, Cloud hasta 500 usuarios desde 45 €/mes. 2 meses gratis anual.',
      keywords:
        'precios Brandyar, ERP gratis escritorio, licencia Pro LAN, precios Cloud ERP euros, Self-Hosted Enterprise, calculadora usuarios',
      h1: 'Empieza gratis en tu equipo. Crece a LAN o Cloud a tu ritmo.',
      summary:
        'Tres planes claros – Start, Pro (LAN) y Cloud – además de calculadora por usuarios e instalación Self-Hosted a medida.',
      breadcrumb: 'Precios',
    },
  },
  about: {
    de: {
      title: 'Über Brandyar – Ruhige Business-Software mit Datenhoheit',
      description:
        'Erfahren Sie, warum wir Brandyar entwickelt haben: eine ruhige Oberfläche kombiniert mit echter doppelter Buchführung, Offline-Betrieb und voller Datenhoheit.',
      keywords:
        'Über Brandyar, Datenhoheit ERP, lokale Unternehmenssoftware, doppelte Buchführung, unabhängige Business-Software',
      h1: 'Ruhige Software für ernsthafte Arbeit – mit voller Hoheit über Ihre Daten.',
      summary:
        'Brandyar vereint Vertrieb, Lager, Projekte und echte Buchhaltung ohne Cloud-Zwang und ohne aufgeblähte Menüs.',
      breadcrumb: 'Über uns',
    },
    it: {
      title: 'Chi siamo – Brandyar, software aziendale con controllo dei dati',
      description:
        'Scopri perché abbiamo creato Brandyar: un’interfaccia pulita unita a vera contabilità in partita doppia, lavoro offline e piena proprietà dei dati.',
      keywords:
        'chi siamo Brandyar, proprietà dei dati aziendali, software gestionale offline, partita doppia, gestionale indipendente',
      h1: 'Software essenziale per lavorare bene, con il pieno controllo dei tuoi dati.',
      summary:
        'Brandyar unisce CRM, magazzino, progetti e contabilità reale senza vincoli al cloud e senza complessità superflue.',
      breadcrumb: 'Chi siamo',
    },
    es: {
      title: 'Sobre Brandyar – Software empresarial claro y soberanía de datos',
      description:
        'Conoce por qué creamos Brandyar: una interfaz clara respaldada por contabilidad real de partida doble, uso sin conexión y control total de tus datos.',
      keywords:
        'sobre Brandyar, soberanía de datos ERP, software empresarial local, contabilidad partida doble, ERP independiente',
      h1: 'Software claro para trabajo serio, con control total sobre tus datos.',
      summary:
        'Brandyar reúne ventas, inventario, proyectos y contabilidad real sin atarte a la nube ni complicar tu día a día.',
      breadcrumb: 'Nosotros',
    },
  },
  download: {
    de: {
      title: 'Brandyar Desktop herunterladen – Windows, macOS & Linux',
      description:
        'Laden Sie die signierte Brandyar Desktop-App für Windows, macOS (Apple Silicon & Intel) und Linux herunter. Start ist für 1 Nutzer dauerhaft kostenlos.',
      keywords:
        'Brandyar Download, Offline ERP Windows, macOS Apple Silicon ERP, Linux AppImage Buchhaltung, kostenlose Desktop CRM App',
      h1: 'Schnelle Offline-Desktop-App für Ihren Computer.',
      summary:
        'Kostenlos für 1 Nutzer auf einem PC. Für 10 bis 25 Personen im Büronetzwerk aktivieren Sie jederzeit eine Pro-(LAN)-Lizenz.',
      breadcrumb: 'Download',
    },
    it: {
      title: 'Scarica Brandyar Desktop – Windows, macOS e Linux',
      description:
        'Scarica l’app Desktop firmata di Brandyar per Windows, macOS (Apple Silicon e Intel) e Linux. Il piano Start è gratuito per sempre per 1 utente.',
      keywords:
        'download Brandyar, gestionale offline Windows, ERP macOS Apple Silicon, gestionale Linux AppImage, app CRM gratis',
      h1: 'App Desktop veloce e offline per il tuo computer.',
      summary:
        'Gratis per sempre per 1 utente in locale. Quando il team cresce, attiva una licenza Pro (LAN) da 10 a 25 utenti in ufficio.',
      breadcrumb: 'Download',
    },
    es: {
      title: 'Descargar Brandyar Escritorio – Windows, macOS y Linux',
      description:
        'Descarga la app de escritorio firmada de Brandyar para Windows, macOS (Apple Silicon e Intel) y Linux. El plan Start es gratis para siempre para 1 usuario.',
      keywords:
        'descargar Brandyar, ERP offline Windows, software macOS Apple Silicon, ERP Linux AppImage, CRM escritorio gratis',
      h1: 'App de escritorio rápida y sin conexión para tu ordenador.',
      summary:
        'Gratis para siempre para 1 usuario en local. Activa una licencia Pro (LAN) cuando tu oficina necesite de 10 a 25 usuarios.',
      breadcrumb: 'Descargar',
    },
  },
  demo: {
    de: {
      title: 'Kontakt & Demo – Pro (LAN) Lizenz & Self-Hosted Beratung',
      description:
        'Sprechen Sie mit unserem Team für eine persönliche Demo, eine Pro-(LAN)-Bürolizenz oder eine individuelle Self-Hosted-Bereitstellung.',
      keywords:
        'Brandyar Kontakt, ERP Demo buchen, Pro LAN Lizenz anfragen, Self-Hosted Beratung, Enterprise Anfrage',
      h1: 'Sprechen Sie mit unserem Team über Demo, Pro (LAN) oder Self-Hosted.',
      summary:
        'Wir unterstützen Sie bei der passenden Einrichtung für Ihr Büro, Ihre Cloud-Umgebung oder eigene Server.',
      breadcrumb: 'Kontakt & Demo',
    },
    it: {
      title: 'Contatti e Demo – Licenza Pro (LAN) e Self-Hosted',
      description:
        'Contatta il team Brandyar per una demo dedicata, una licenza Pro (LAN) per il tuo ufficio o un’installazione Self-Hosted su misura.',
      keywords:
        'contatti Brandyar, richiedi demo ERP, licenza Pro LAN, installazione Self-Hosted, consulenza Enterprise',
      h1: 'Parla con il nostro team per demo, Pro (LAN) o Self-Hosted.',
      summary:
        'Ti aiutiamo a scegliere e configurare la soluzione giusta per ufficio, Cloud o server dedicati.',
      breadcrumb: 'Contatti e Demo',
    },
    es: {
      title: 'Contacto y Demo – Licencia Pro (LAN) y Self-Hosted',
      description:
        'Habla con el equipo de Brandyar para solicitar una demo, activar una licencia Pro (LAN) de oficina o planificar un despliegue Self-Hosted.',
      keywords:
        'contacto Brandyar, solicitar demo ERP, licencia Pro LAN, despliegue Self-Hosted, consulta Enterprise',
      h1: 'Habla con nuestro equipo sobre demo, Pro (LAN) o Self-Hosted.',
      summary:
        'Te ayudamos a elegir y configurar la mejor opción para tu oficina, Cloud o servidores propios.',
      breadcrumb: 'Contacto y Demo',
    },
  },
  changelog: {
    de: {
      title: 'Brandyar Changelog – Neue Funktionen & Releases (v1.0.9)',
      description:
        'Alle Neuerungen in Brandyar: Aufgaben & Kalender, 3-stufiger Datenschutz, Live-Multi-User-Sync, Direktrechnung ohne Katalog und editierbarer Kundenwert.',
      keywords:
        'Brandyar Changelog, Brandyar v1.0.9, Release Notes, neue Funktionen, Updates Desktop ERP',
      h1: 'Offizielle Releases und Produkt-Updates von Brandyar.',
      summary:
        'Transparente Übersicht aller Versionen – von Aufgaben & Kalender und Live-Sync bis zu Buchhaltung und KI-Tools.',
      breadcrumb: 'Changelog',
    },
    it: {
      title: 'Changelog Brandyar – Novità e rilasci ufficiali (v1.0.9)',
      description:
        'Tutte le novità di Brandyar: Attività e Calendario, visibilità a 3 livelli, sincronizzazione live multiutente, fattura manuale diretta e LTV modificabile.',
      keywords:
        'changelog Brandyar, Brandyar v1.0.9, note di rilascio, aggiornamenti gestionale, nuove funzioni',
      h1: 'Rilasci ufficiali e aggiornamenti di prodotto.',
      summary:
        'Cronologia chiara di tutte le versioni di Brandyar, dai miglioramenti LAN e Cloud alle nuove funzioni operative.',
      breadcrumb: 'Changelog',
    },
    es: {
      title: 'Changelog de Brandyar – Novedades y versiones (v1.0.9)',
      description:
        'Todas las novedades de Brandyar: Tareas y Calendario, privacidad en 3 niveles, sincronización en tiempo real, factura directa y LTV editable.',
      keywords:
        'changelog Brandyar, Brandyar v1.0.9, notas de versión, actualizaciones ERP, novedades producto',
      h1: 'Versiones oficiales y mejoras de Brandyar.',
      summary:
        'Historial transparente de lanzamientos, desde Tareas y Calendario hasta mejoras en red local, Cloud y finanzas.',
      breadcrumb: 'Novedades',
    },
  },
  sitemap: {
    de: {
      title: 'Brandyar Sitemap – Alle Seiten, Module, Branchen & Tools',
      description:
        'Vollständiges Verzeichnis aller Brandyar-Seiten: Funktionen, kostenlose Tools, Branchenlösungen, Vergleiche, Dokumentation und Preise.',
      keywords: 'Brandyar Sitemap, Seitenverzeichnis, ERP Module, kostenlose Rechner, Vergleiche',
      h1: 'Alle Seiten und Bereiche von Brandyar im Überblick.',
      summary:
        'Direkter Zugang zu sämtlichen Modulen, Branchenlösungen, Vergleichen, Rechnern und Dokumentationsseiten.',
      breadcrumb: 'Sitemap',
    },
    it: {
      title: 'Mappa del sito Brandyar – Moduli, Soluzioni e Strumenti',
      description:
        'Indice completo di tutte le pagine Brandyar: funzionalità, calcolatori gratuiti, soluzioni per settore, confronti, documentazione e prezzi.',
      keywords: 'mappa del sito Brandyar, indice pagine, moduli ERP, calcolatori gratis, confronti',
      h1: 'Tutte le pagine e le risorse di Brandyar in un unico indice.',
      summary:
        'Accesso diretto a moduli, soluzioni di settore, confronti, strumenti gratuiti e guide tecniche.',
      breadcrumb: 'Mappa del sito',
    },
    es: {
      title: 'Mapa del sitio Brandyar – Módulos, Soluciones y Herramientas',
      description:
        'Directorio completo de todas las páginas de Brandyar: funciones, calculadoras gratuitas, soluciones por sector, comparativas, guías y precios.',
      keywords: 'mapa del sitio Brandyar, índice de páginas, módulos ERP, calculadoras gratis, comparativas',
      h1: 'Todas las páginas y recursos de Brandyar en un vistazo.',
      summary:
        'Acceso directo a todos los módulos, soluciones por industria, comparativas, herramientas gratuitas y documentación.',
      breadcrumb: 'Mapa del sitio',
    },
  },
  tools: {
    de: {
      title: 'Kostenlose Business-Rechner – Provision, MwSt. & SaaS-Ersparnis',
      description:
        'Drei kostenlose Online-Rechner ohne Anmeldung: Vertriebsprovisionen (gestaffelt), Rechnungs- & MwSt.-Rechner sowie Software-Kostenrechner.',
      keywords:
        'Provisionsrechner kostenlos, MwSt Rechner Rechnung, SaaS Kostenrechner, Marge Aufschlag berechnen, Business Tools',
      h1: 'Kostenlose Online-Rechner für Vertrieb, Finanzen und Softwarekosten.',
      summary:
        'Berechnen Sie gestaffelte Provisionen, Netto/Brutto-Rechnungen mit Marge und Ihr Sparpotenzial direkt im Browser.',
      breadcrumb: 'Kostenlose Rechner',
    },
    it: {
      title: 'Calcolatori aziendali gratis – Provvigioni, IVA e Risparmio',
      description:
        'Tre strumenti online gratuiti senza registrazione: calcolatore provvigioni a scaglioni, calcolatore fattura e IVA con margine, e risparmio software.',
      keywords:
        'calcolatore provvigioni gratis, calcolatore IVA fattura, margine e ricarico, calcolatore risparmio SaaS, strumenti PMI',
      h1: 'Calcolatori online gratuiti per vendite, fatture e costi software.',
      summary:
        'Calcola provvigioni a fasce, scorporo IVA e margini o quanto risparmi consolidando gli abbonamenti aziendali.',
      breadcrumb: 'Calcolatori gratis',
    },
    es: {
      title: 'Calculadoras empresariales gratis – Comisiones, IVA y Ahorro',
      description:
        'Tres calculadoras online gratuitas sin registro: comisiones de ventas por tramos, factura e IVA con margen y ahorro al unificar herramientas SaaS.',
      keywords:
        'calculadora comisiones ventas, calculadora IVA factura, margen y recargo, calculadora ahorro SaaS, herramientas gratis pymes',
      h1: 'Calculadoras online gratuitas para ventas, facturas y ahorro SaaS.',
      summary:
        'Calcula comisiones escalonadas, facturas con IVA y margen o el ahorro anual al consolidar tus suscripciones.',
      breadcrumb: 'Calculadoras gratis',
    },
  },
  'tool-commission': {
    de: {
      title: 'Vertriebs-Provisionsrechner – Fest, progressiv & rückwirkend',
      description:
        'Berechnen Sie Vertriebsprovisionen mit Festprozentsatz, progressiven Staffeln oder rückwirkenden Stufen inklusive Grundgehalt und Vorschüssen.',
      keywords:
        'Provisionsrechner Vertrieb, Staffelprovision berechnen, Gehaltsrechner Außendienst, Provisionstabelle',
      h1: 'Rechner für gestaffelte Vertriebsprovisionen.',
      summary:
        'Vergleichen Sie Pauschal-, progressive und rückwirkende Provisionsmodelle in Echtzeit direkt im Browser.',
      breadcrumb: 'Provisionsrechner',
    },
    it: {
      title: 'Calcolatore Provvigioni Vendite – Fisse e a Scaglioni',
      description:
        'Calcola le provvigioni di vendita con aliquota fissa, scaglioni progressivi o retroattivi, incluso stipendio base e anticipi.',
      keywords:
        'calcolatore provvigioni agenti, provvigioni a scaglioni, calcolo compensi venditori, piano provvigionale',
      h1: 'Calcolatore online di provvigioni vendite a scaglioni.',
      summary:
        'Confronta provvigioni fisse, progressive o sull’intero fatturato con riepilogo netto immediato.',
      breadcrumb: 'Calcolatore provvigioni',
    },
    es: {
      title: 'Calculadora de Comisiones de Ventas – Fija y por Tramos',
      description:
        'Calcula comisiones comerciales con porcentaje fijo, tramos progresivos o retroactivos incluyendo salario base y anticipos.',
      keywords:
        'calculadora comisiones ventas, comisiones por tramos, cálculo nómina comercial, plan de incentivos',
      h1: 'Calculadora online de comisiones de ventas por tramos.',
      summary:
        'Simula comisiones fijas, marginales o retroactivas y obtén el neto a pagar al instante.',
      breadcrumb: 'Calculadora de comisiones',
    },
  },
  'tool-invoice-vat': {
    de: {
      title: 'Rechnungs-, MwSt.- & Margenrechner – Netto, Brutto & Aufschlag',
      description:
        'Berechnen Sie Rechnungspositionen, Mehrwertsteuer (inklusive oder exklusive), Rabatte, Bruttomarge und Aufschlag direkt im Browser.',
      keywords:
        'MwSt Rechner, Rechnungsrechner netto brutto, Marge berechnen, Handelsaufschlag Rechner, Umsatzsteuer',
      h1: 'Rechnungs-, Mehrwertsteuer- und Margenrechner.',
      summary:
        'Netto- und Bruttobeträge, MwSt.-Ausweis, Rabatte sowie echte Bruttomarge und Aufschlag auf einen Blick.',
      breadcrumb: 'Rechnungs- & MwSt.-Rechner',
    },
    it: {
      title: 'Calcolatore Fattura, IVA e Margine – Scorporo e Ricarico',
      description:
        'Calcola righe fattura, IVA inclusa o esclusa, sconti, margine lordo e ricarico sui costi in tempo reale senza registrazione.',
      keywords:
        'calcolatore IVA, scorporo IVA fattura, calcolo margine lordo, calcolo ricarico, simulatore fattura',
      h1: 'Calcolatore di fattura, IVA, margine e ricarico.',
      summary:
        'Imponibile, scorporo IVA, sconti, margine lordo e percentuale di ricarico calcolati all’istante.',
      breadcrumb: 'Calcolatore fattura e IVA',
    },
    es: {
      title: 'Calculadora de Factura, IVA y Margen – Neto, Bruto y Recargo',
      description:
        'Calcula líneas de factura, IVA incluido o añadido, descuentos, margen bruto y recargo sobre coste al instante y sin registro.',
      keywords:
        'calculadora IVA factura, desglose IVA, calcular margen bruto, calcular recargo, simulador de facturas',
      h1: 'Calculadora de factura, IVA, margen y recargo.',
      summary:
        'Base imponible, IVA incluido o desglosado, descuentos, margen real y recargo en segundos.',
      breadcrumb: 'Calculadora factura e IVA',
    },
  },
  'tool-stack-savings': {
    de: {
      title: 'SaaS-Kostenrechner – Was sparen Sie durch ein Komplettsystem?',
      description:
        'Vergleichen Sie Ihre laufenden Ausgaben für getrennte CRM-, Buchhaltungs-, Lager- und Shop-Tools mit einem einheitlichen Brandyar-Tarif.',
      keywords:
        'SaaS Kostenrechner, Softwarekonsolidierung Ersparnis, ERP ROI Rechner, Abokosten senken',
      h1: 'Software- & SaaS-Sparrechner für Ihr Team.',
      summary:
        'Sehen Sie sofort, wie viel Budget und manuelle Arbeitszeit Sie durch den Wechsel von Einzellösungen sparen.',
      breadcrumb: 'SaaS-Sparrechner',
    },
    it: {
      title: 'Calcolatore Risparmio SaaS – Unifica gli abbonamenti aziendali',
      description:
        'Confronta il costo annuo di CRM, contabilità, magazzino, progetti ed e-commerce separati rispetto a un unico piano Brandyar.',
      keywords:
        'calcolatore risparmio SaaS, consolidamento software aziendale, calcolo ROI ERP, ridurre costi abbonamenti',
      h1: 'Calcolatore di risparmio sugli abbonamenti software.',
      summary:
        'Scopri quanto risparmi ogni anno in licenze e ore di lavoro manuale passando a una sola piattaforma.',
      breadcrumb: 'Calcolatore risparmio SaaS',
    },
    es: {
      title: 'Calculadora de Ahorro SaaS – Unifica tus suscripciones',
      description:
        'Compara el coste anual de pagar CRM, contabilidad, inventario, proyectos y tienda por separado frente a un solo plan de Brandyar.',
      keywords:
        'calculadora ahorro SaaS, consolidación de software, cálculo ROI ERP, reducir costes suscripciones',
      h1: 'Calculadora de ahorro al unificar tus herramientas SaaS.',
      summary:
        'Descubre cuánto dinero y tiempo ahorras al año sustituyendo varias suscripciones por una plataforma unificada.',
      breadcrumb: 'Calculadora ahorro SaaS',
    },
  },
  free: {
    de: {
      title: 'Kostenlose Unternehmenssoftware – Brandyar Start (Offline)',
      description:
        'Starten Sie dauerhaft kostenlos auf Windows, macOS oder Linux: CRM, Direktrechnung, doppelte Buchführung, Lager und Aufgaben für 1 Nutzer ohne Zeitlimit.',
      keywords:
        'kostenlose Unternehmenssoftware, kostenloses ERP offline, kostenlose Rechnungssoftware, Free Desktop CRM, kostenlose Buchhaltung',
      h1: 'Kostenlose Unternehmenssoftware für Ihren Computer – ohne Zeitlimit.',
      summary:
        'Brandyar Start ist für 1 Nutzer lokal dauerhaft kostenlos: CRM, Finanzen, Lager, Projekte und Aufgaben inklusive.',
      breadcrumb: 'Start (Kostenlos)',
    },
    it: {
      title: 'Gestionale Aziendale Gratis per Sempre – Brandyar Start',
      description:
        'Lavora gratis e offline su Windows, macOS o Linux: CRM, fatturazione, partita doppia, magazzino e attività per 1 utente senza scadenza.',
      keywords:
        'gestionale aziendale gratis, ERP gratuito offline, software fatturazione gratis, CRM desktop gratis, contabilità gratuita',
      h1: 'Software gestionale gratuito per sempre sul tuo computer.',
      summary:
        'Brandyar Start è gratuito senza limiti di tempo per 1 utente locale: CRM, contabilità, magazzino, progetti e attività.',
      breadcrumb: 'Start (Gratis)',
    },
    es: {
      title: 'Software Empresarial Gratis para Siempre – Brandyar Start',
      description:
        'Trabaja gratis y sin conexión en Windows, macOS o Linux: CRM, facturación, partida doble, inventario y tareas para 1 usuario sin caducidad.',
      keywords:
        'software empresarial gratis, ERP gratuito offline, programa facturación gratis, CRM escritorio gratis, contabilidad gratis',
      h1: 'Software empresarial gratis para siempre en tu ordenador.',
      summary:
        'Brandyar Start es gratuito sin límite de tiempo para 1 usuario local: CRM, finanzas, inventario, proyectos y tareas.',
      breadcrumb: 'Start (Gratis)',
    },
  },
  'free-crm': {
    de: {
      title: 'Kostenloses Offline-CRM – Kundenakte, Pipeline & Wiedervorlagen',
      description:
        'Verwalten Sie Kontakte, Verkaufschancen, Kanban-Pipeline und Erinnerungen dauerhaft kostenlos lokal auf Ihrem PC – ohne Kontaktlimit.',
      keywords:
        'kostenloses CRM offline, Desktop CRM Software, Kundenverwaltung kostenlos, Vertriebspipeline Kanban gratis',
      h1: 'Kostenloses Offline-CRM ohne Kontaktlimit.',
      summary:
        'Kundenakte 360°, Kanban-Pipeline, schnelle Follow-ups und Kalender direkt auf Ihrem Rechner – dauerhaft kostenlos.',
      breadcrumb: 'Kostenloses CRM',
    },
    it: {
      title: 'CRM Offline Gratis – Anagrafica 360°, Pipeline e Follow-up',
      description:
        'Gestisci contatti, trattative Kanban, valore cliente e promemoria gratis per sempre sul tuo PC, senza limiti di contatti.',
      keywords:
        'CRM offline gratis, software gestione clienti gratuito, pipeline vendite Kanban gratis, CRM desktop',
      h1: 'CRM offline gratuito senza limiti di contatti.',
      summary:
        'Anagrafica 360°, bacheca trattative, promemoria rapidi e calendario sul tuo computer, gratis per sempre.',
      breadcrumb: 'CRM gratis',
    },
    es: {
      title: 'CRM Offline Gratis – Ficha 360°, Embudo y Seguimientos',
      description:
        'Gestiona clientes, embudo Kanban, valor del cliente y seguimientos gratis para siempre en tu ordenador, sin límite de contactos.',
      keywords:
        'CRM offline gratis, software gestión clientes gratuito, embudo de ventas Kanban gratis, CRM de escritorio',
      h1: 'CRM offline gratuito sin límite de contactos.',
      summary:
        'Ficha 360°, tablero Kanban, seguimientos rápidos y calendario en tu equipo, gratis para siempre.',
      breadcrumb: 'CRM gratis',
    },
  },
  'free-accounting': {
    de: {
      title: 'Kostenlose Buchhaltungssoftware – Doppelte Buchführung & GuV',
      description:
        '12 Finanzmodule dauerhaft kostenlos lokal: Direktrechnungen, Kassen- & Bankbuch, Kontenplan, Hauptbuch, GuV und Bilanz ohne Abo.',
      keywords:
        'kostenlose Buchhaltungssoftware, doppelte Buchführung gratis, Rechnungsprogramm offline kostenlos, GuV Bilanz Software',
      h1: 'Kostenlose doppelte Buchführung – lokal und ohne Abo.',
      summary:
        'Rechnungen, Kasse, Bank, Kontenplan, Hauptbuch, GuV und Bilanz dauerhaft kostenlos auf Ihrem Computer.',
      breadcrumb: 'Kostenlose Buchhaltung',
    },
    it: {
      title: 'Software Contabilità Gratis – Partita Doppia e Bilancio',
      description:
        '12 strumenti finanziari gratis per sempre offline: fatture dirette, prima nota banca e cassa, piano dei conti, conto economico e stato patrimoniale.',
      keywords:
        'software contabilità gratis, partita doppia gratuita offline, programma fatture gratis, bilancio aziendale',
      h1: 'Contabilità in partita doppia gratuita, offline e senza abbonamento.',
      summary:
        'Fatture, tesoreria, piano dei conti, libro mastro, conto economico e stato patrimoniale gratis sul tuo PC.',
      breadcrumb: 'Contabilità gratis',
    },
    es: {
      title: 'Software de Contabilidad Gratis – Partida Doble y Balances',
      description:
        '12 herramientas financieras gratis para siempre sin conexión: facturas directas, tesorería, plan contable, libro mayor, pérdidas y ganancias y balance.',
      keywords:
        'software contabilidad gratis, partida doble gratuita offline, programa facturación gratis, balance general',
      h1: 'Contabilidad de partida doble gratis, sin conexión y sin suscripción.',
      summary:
        'Facturas, bancos, caja, plan contable, libro mayor, cuenta de resultados y balance gratis en tu equipo.',
      breadcrumb: 'Contabilidad gratis',
    },
  },
  'free-inventory': {
    de: {
      title: 'Kostenlose Lagerverwaltung – Artikel, Varianten & Mehrlager',
      description:
        'Verwalten Sie unbegrenzte Artikel, Varianten, mehrere Lagerorte, Bestandsbewegungen und Bestellungen kostenlos offline auf Ihrem PC.',
      keywords:
        'kostenlose Lagerverwaltung, Warenwirtschaft gratis offline, Bestandsführung Software kostenlos, Mehrlager Artikelverwaltung',
      h1: 'Kostenlose Lagerverwaltung ohne Artikellimit.',
      summary:
        'Unbegrenzte SKUs, Varianten, Mehrlager-Bestände, Lagerbuch und Einkaufsbestellungen dauerhaft kostenlos lokal.',
      breadcrumb: 'Kostenlose Lagerverwaltung',
    },
    it: {
      title: 'Gestionale Magazzino Gratis – Articoli, Varianti e Multi-Sede',
      description:
        'Gestisci articoli illimitati, varianti, più magazzini, movimenti di carico/scarico e ordini fornitori gratis offline sul tuo computer.',
      keywords:
        'gestionale magazzino gratis, software inventario gratuito offline, gestione giacenze multi-magazzino, carico scarico',
      h1: 'Gestione magazzino gratuita senza limite di articoli.',
      summary:
        'Articoli e varianti illimitati, giacenze multi-magazzino, movimenti di carico/scarico e ordini d’acquisto gratis.',
      breadcrumb: 'Magazzino gratis',
    },
    es: {
      title: 'Software de Inventario Gratis – Artículos y Multialmacén',
      description:
        'Gestiona productos ilimitados, variantes, varios almacenes, kardex de movimientos y pedidos a proveedores gratis y sin conexión.',
      keywords:
        'software inventario gratis, gestión almacén gratuita offline, control de stock multialmacén, kardex gratis',
      h1: 'Control de inventario gratuito sin límite de productos.',
      summary:
        'Artículos y variantes ilimitados, stock multialmacén, kardex completo y compras a proveedores gratis en local.',
      breadcrumb: 'Inventario gratis',
    },
  },
  'module-crm': {
    de: {
      title: 'CRM & Vertriebspipeline – Kundenakte 360° & 3-Stufen-Datenschutz',
      description:
        'Kundenakte 360°, editierbarer Kundenwert (LTV), Kanban-Pipeline, Aufgaben & Kalender sowie serverseitiger 3-Stufen-Datenschutz (eigen, Abteilung, alle).',
      keywords:
        'CRM Software, Vertriebspipeline Kanban, Kundenakte 360, editierbarer Kundenwert LTV, Datenschutz 3 Stufen CRM',
      h1: 'CRM, Kundenakte 360° und Vertriebspipeline mit klarem Datenschutz.',
      summary:
        'Behalten Sie Kontakte, Deals, Wiedervorlagen und Kundenwert im Blick – mit 3-stufigen Zugriffsrechten für Teams.',
      breadcrumb: 'CRM & Vertrieb',
    },
    it: {
      title: 'CRM e Pipeline Vendite – Anagrafica 360° e Privacy a 3 Livelli',
      description:
        'Scheda cliente 360°, valore cliente (LTV) modificabile, pipeline Kanban, attività e visibilità dati su 3 livelli (personale, reparto, azienda).',
      keywords:
        'software CRM, pipeline vendite Kanban, scheda cliente 360, valore cliente LTV, privacy commerciali 3 livelli',
      h1: 'CRM, anagrafica 360° e trattative con visibilità controllata.',
      summary:
        'Unifica contatti, trattative, promemoria e LTV del cliente con permessi server a 3 livelli per il team commerciale.',
      breadcrumb: 'CRM e Vendite',
    },
    es: {
      title: 'CRM y Embudo de Ventas – Ficha 360° y Privacidad en 3 Niveles',
      description:
        'Ficha de cliente 360°, valor del cliente (LTV) editable, embudo Kanban, tareas y permisos en 3 niveles (propios, departamento o toda la empresa).',
      keywords:
        'software CRM, embudo de ventas Kanban, ficha cliente 360, valor cliente LTV, privacidad ventas 3 niveles',
      h1: 'CRM, ficha 360° y embudo de ventas con control de privacidad.',
      summary:
        'Centraliza contactos, oportunidades, seguimientos y valor del cliente con acceso en 3 niveles enforced en servidor.',
      breadcrumb: 'CRM y Ventas',
    },
  },
  'module-sales-invoicing': {
    de: {
      title: 'Vertrieb & Rechnungen – Kombi-Aufträge & Direktrechnung',
      description:
        'Verkaufen Sie Waren und Dienstleistungen in einem Auftrag oder erstellen Sie Direktrechnungen ohne Produktkatalog – mit automatischer Buchung.',
      keywords:
        'Rechnungssoftware, Direktrechnung ohne Katalog, Kombi-Aufträge Waren Dienstleistungen, Angebote in Rechnungen umwandeln',
      h1: 'Aufträge für Waren & Services sowie Direktrechnungen ohne Katalogzwang.',
      summary:
        'Erstellen Sie Angebote, Aufträge und manuelle Rechnungen, die Lager, Projekte und Buchhaltung automatisch fortschreiben.',
      breadcrumb: 'Vertrieb & Rechnungen',
    },
    it: {
      title: 'Vendite e Fatturazione – Ordini Misti e Fattura Diretta',
      description:
        'Vendi prodotti e servizi nello stesso ordine o emetti fatture manuali dirette senza catalogo prodotti, con aggiornamento automatico di magazzino e conti.',
      keywords:
        'software fatturazione, fattura diretta senza magazzino, ordini prodotti e servizi, preventivi in fattura',
      h1: 'Ordini di prodotti e servizi e fatturazione diretta senza vincoli.',
      summary:
        'Preventivi, ordini ibridi e fatture manuali collegati in automatico a magazzino, progetti e contabilità.',
      breadcrumb: 'Vendite e Fatture',
    },
    es: {
      title: 'Ventas y Facturación – Pedidos Mixtos y Factura Directa',
      description:
        'Vende productos y servicios en un mismo pedido o emite facturas manuales directas sin crear catálogo previo, actualizando stock y contabilidad.',
      keywords:
        'software facturación, factura directa sin catálogo, pedidos productos y servicios, presupuestos a factura',
      h1: 'Pedidos mixtos de producto y servicio, y facturación directa al instante.',
      summary:
        'Crea presupuestos, pedidos híbridos o facturas manuales que actualizan almacén, proyectos y contabilidad juntos.',
      breadcrumb: 'Ventas y Facturación',
    },
  },
  'module-accounting': {
    de: {
      title: 'Doppelte Buchführung & Finanzen – 12 Module, GuV & Bilanz',
      description:
        'Echte doppelte Buchführung statt einfachem Rechnungsprogramm: Bank/Kasse/POS, Kontenplan, Hauptbuch, GuV, Bilanz, Cashflow und Mehrwährung.',
      keywords:
        'doppelte Buchführung Software, Buchhaltungsprogramm KMU, Kontenplan Hauptbuch, GuV Bilanz Cashflow, Treasury Management',
      h1: 'Echte doppelte Buchführung in 12 integrierten Finanzmodulen.',
      summary:
        'Rechnungen, Bank- und Kassenkonten, Schecks, Ausgaben, Lieferantenrechnungen, Hauptbuch, GuV und Bilanz live verbunden.',
      breadcrumb: 'Buchhaltung & Finanzen',
    },
    it: {
      title: 'Contabilità in Partita Doppia – 12 Strumenti, Bilancio e Cassa',
      description:
        'Vera contabilità in partita doppia: fatture, tesoreria banca/cassa/POS, scadenziario, piano dei conti, libro mastro, conto economico e stato patrimoniale.',
      keywords:
        'contabilità partita doppia, software contabile PMI, piano dei conti libro mastro, conto economico stato patrimoniale, tesoreria',
      h1: 'Vera partita doppia in 12 strumenti finanziari integrati.',
      summary:
        'Fatture, banche, cassa, spese, fornitori, libro mastro, conto economico e flusso di cassa aggiornati in tempo reale.',
      breadcrumb: 'Contabilità e Finanza',
    },
    es: {
      title: 'Contabilidad de Partida Doble – 12 Módulos, PyG y Balance',
      description:
        'Contabilidad real de partida doble: facturas, bancos/caja/TPV, plan contable, libro mayor, pérdidas y ganancias, balance general y multidivisa.',
      keywords:
        'software contabilidad partida doble, contabilidad pymes, plan contable libro mayor, balance general PyG, tesorería',
      h1: 'Contabilidad real de partida doble en 12 herramientas conectadas.',
      summary:
        'Facturas, tesorería, gastos, proveedores, libro mayor, cuenta de resultados y flujo de caja siempre cuadrados.',
      breadcrumb: 'Contabilidad y Finanzas',
    },
  },
  'module-inventory': {
    de: {
      title: 'Mehrlager-Bestandsführung, Varianten & Einkauf – Brandyar',
      description:
        'Verwalten Sie Artikel, Varianten, mehrere Lager, Umlagerungen, Mindestbestand-Warnungen, Lagerbuch (Kardex) und Lieferantenbestellungen.',
      keywords:
        'Mehrlager Bestandsführung, Warenwirtschaft Software, Artikelvarianten SKU, Lagerbuch Kardex, Einkaufsbestellungen',
      h1: 'Mehrlager-Bestände, Varianten und Einkauf sauber vernetzt.',
      summary:
        'Behalten Sie verfügbaren, reservierten und tatsächlichen Bestand je Lager im Blick – direkt verbunden mit Verkauf und Shop.',
      breadcrumb: 'Lager & Einkauf',
    },
    it: {
      title: 'Gestione Magazzino Multi-Sede, Varianti e Acquisti – Brandyar',
      description:
        'Gestisci catalogo, varianti, più magazzini, trasferimenti interni, avvisi scorte basse, movimenti di magazzino e ordini fornitori.',
      keywords:
        'gestione magazzino multi-sede, software inventario varianti, trasferimenti magazzino, movimenti carico scarico, ordini fornitori',
      h1: 'Magazzino multi-sede, varianti e acquisti sempre allineati.',
      summary:
        'Controlla giacenza reale, impegnata e disponibile in ogni sede, con collegamento diretto a vendite ed e-commerce.',
      breadcrumb: 'Magazzino e Acquisti',
    },
    es: {
      title: 'Inventario Multialmacén, Variantes y Compras – Brandyar',
      description:
        'Gestiona catálogo, variantes, múltiples almacenes, traspasos, alertas de stock mínimo, kardex de movimientos y pedidos a proveedores.',
      keywords:
        'inventario multialmacén, control de stock variantes, traspasos entre almacenes, kardex movimientos, órdenes de compra',
      h1: 'Inventario multialmacén, variantes y compras en un solo flujo.',
      summary:
        'Controla stock físico, reservado y disponible por almacén, conectado en vivo con tus ventas y tienda online.',
      breadcrumb: 'Inventario y Compras',
    },
  },
  'module-projects-contracts': {
    de: {
      title: 'Projekte, Zeiterfassung & Meilenstein-Verträge – Brandyar',
      description:
        'Kanban, Zeitachse, abrechenbare Stunden per Live-Timer und Verträge mit 1-Klick-Meilensteinrechnung direkt aus bestätigten Aufträgen.',
      keywords:
        'Projektmanagement Zeiterfassung, abrechenbare Stunden, Vertragsverwaltung Meilensteine, Agentur Abrechnung',
      h1: 'Projekte, Zeiterfassung und Verträge direkt mit dem Umsatz verknüpft.',
      summary:
        'Dienstleistungsaufträge erstellen automatisch Projekte; Vertrags-Meilensteine werden mit einem Klick zu Rechnungen.',
      breadcrumb: 'Projekte & Verträge',
    },
    it: {
      title: 'Progetti, Timesheet e Contratti a Scadenze – Brandyar',
      description:
        'Kanban, timeline, timer live per ore fatturabili e contratti con fatturazione per stato avanzamento in un clic.',
      keywords:
        'gestione progetti timesheet, ore fatturabili, gestione contratti scadenze, fatturazione a stato avanzamento',
      h1: 'Progetti, tempi di lavoro e contratti collegati ai ricavi.',
      summary:
        'Gli ordini di servizi aprono progetti in automatico e ogni rata contrattuale diventa fattura in un clic.',
      breadcrumb: 'Progetti e Contratti',
    },
    es: {
      title: 'Proyectos, Control Horario y Contratos por Hitos – Brandyar',
      description:
        'Kanban, cronograma, temporizador en vivo para horas facturables y contratos con facturación por hitos en un clic.',
      keywords:
        'gestión proyectos horas facturables, control horario, gestión contratos hitos, facturación periódica',
      h1: 'Proyectos, control de horas y contratos unidos a tu facturación.',
      summary:
        'Los pedidos de servicios abren proyectos automáticamente y cada hito contractual se factura con un clic.',
      breadcrumb: 'Proyectos y Contratos',
    },
  },
  'module-hr-payroll': {
    de: {
      title: 'HR, Rollenrechte & Provisionsabrechnung – Brandyar',
      description:
        'Personalakten, Urlaub, Vorschüsse, eigene Rollen mit 3-Stufen-Datenschutz und automatische Provisionsabrechnung (fest oder gestaffelt).',
      keywords:
        'Provisionsabrechnung Software, HR Personalverwaltung, Staffelprovision Vertrieb, Rollenrechte RBAC, Gehaltsabrechnung',
      h1: 'Personalverwaltung, Rollenrechte und automatische Vertriebsprovisionen.',
      summary:
        'Berechnen Sie Festgehalt und gestaffelte Provisionen direkt aus bestätigten Aufträgen bis zur druckfertigen Abrechnung.',
      breadcrumb: 'HR & Provisionen',
    },
    it: {
      title: 'HR, Ruoli e Calcolo Provvigioni Vendite – Brandyar',
      description:
        'Anagrafica dipendenti, ferie, anticipi, ruoli personalizzati con privacy a 3 livelli e calcolo automatico delle provvigioni a scaglioni.',
      keywords:
        'calcolo provvigioni vendite, gestione risorse umane PMI, ruoli e permessi, provvigioni a scaglioni, cedolini',
      h1: 'Risorse umane, ruoli e calcolo automatico delle provvigioni.',
      summary:
        'Trasforma gli ordini confermati in provvigioni fisse o a scaglioni con detrazione automatica degli anticipi.',
      breadcrumb: 'HR e Provvigioni',
    },
    es: {
      title: 'RR. HH., Roles y Comisiones de Ventas – Brandyar',
      description:
        'Expedientes de personal, ausencias, anticipos, roles personalizados con privacidad en 3 niveles y cálculo automático de comisiones por tramos.',
      keywords:
        'cálculo comisiones ventas, software RRHH pymes, roles y permisos, comisiones escalonadas, nóminas comerciales',
      h1: 'Recursos humanos, permisos y cálculo automático de comisiones.',
      summary:
        'Convierte pedidos confirmados en comisiones fijas o por tramos con descuento automático de anticipos.',
      breadcrumb: 'RR. HH. y Comisiones',
    },
  },
  'module-storefront': {
    de: {
      title: 'Online-Shop (5 Themes) & Kundenportal ohne Plugins – Brandyar',
      description:
        'Starten Sie Ihren Online-Shop mit 5 fertigen Themes auf eigener Domain – direkt mit Ihrem Lager und der Buchhaltung synchronisiert, inklusive Kundenportal.',
      keywords:
        'Online-Shop mit Warenwirtschaft, E-Commerce ohne Plugins, B2B Bestellportal, Kundenportal Angebote bezahlen',
      h1: 'Ein Online-Shop, der direkt aus Ihrem Lagerbestand lebt.',
      summary:
        'Fünf fertige Themes, eigene Domain, Live-Bestand und ein Kundenportal für Angebotsfreigaben und Online-Zahlungen.',
      breadcrumb: 'Online-Shop',
    },
    it: {
      title: 'Negozio Online (5 Temi) e Portale Clienti Integrato – Brandyar',
      description:
        'Apri il tuo e-commerce sul tuo dominio con 5 temi pronti, senza plugin: giacenze sincronizzate al magazzino, contabilità automatica e Portale Clienti.',
      keywords:
        'negozio online collegato a magazzino, e-commerce senza plugin, catalogo B2B online, portale clienti preventivi',
      h1: 'Un negozio online sincronizzato in tempo reale con il tuo magazzino.',
      summary:
        'Cinque temi integrati, dominio personalizzato, scorte live e Portale Clienti per approvare preventivi e pagare online.',
      breadcrumb: 'Negozio Online',
    },
    es: {
      title: 'Tienda Online (5 Temas) y Portal de Clientes – Brandyar',
      description:
        'Lanza tu tienda en tu dominio con 5 temas integrados y sin plugins: stock sincronizado con almacén, contabilidad automática y Portal de Clientes.',
      keywords:
        'tienda online sincronizada inventario, ecommerce sin plugins, catálogo B2B, portal clientes aprobar presupuestos',
      h1: 'Una tienda online conectada directamente a tu inventario.',
      summary:
        'Cinco temas listos para usar, dominio propio, stock en vivo y Portal de Clientes para aprobar presupuestos y pagar.',
      breadcrumb: 'Tienda Online',
    },
  },
  'module-offline-lan': {
    de: {
      title: 'Offline Desktop-ERP & Büronetzwerk (LAN) ohne Internet – Brandyar',
      description:
        'Arbeiten Sie 100 % offline mit Start (1 Nutzer kostenlos) oder im Team über Ihr Büronetzwerk mit Pro (LAN) für 10–25 Nutzer und Live-Synchronisation.',
      keywords:
        'Offline ERP Software, Büronetzwerk LAN Software, lokale Buchhaltung ohne Cloud, Pro LAN Lizenz, Desktop CRM',
      h1: 'Volle Geschwindigkeit offline – und Live-Sync im Büronetzwerk.',
      summary:
        'Keine Internetabhängigkeit, keine externe Serverinstallation: lokal starten oder mit bis zu 25 Kollegen im LAN zusammenarbeiten.',
      breadcrumb: 'Desktop & LAN',
    },
    it: {
      title: 'Gestionale Offline Desktop e Rete Ufficio (LAN) – Brandyar',
      description:
        'Lavora al 100% offline con Start (1 utente gratis) o in team sulla rete locale d’ufficio con Pro (LAN) da 10 a 25 utenti in tempo reale.',
      keywords:
        'gestionale offline desktop, software rete locale LAN, ERP senza internet, licenza Pro LAN, lavoro in ufficio',
      h1: 'Operatività completa offline e sincronizzazione live sulla rete d’ufficio.',
      summary:
        'Nessun server esterno da configurare: lavora in locale da solo o con 10–25 colleghi sul Wi-Fi dell’ufficio.',
      breadcrumb: 'Desktop e LAN',
    },
    es: {
      title: 'ERP Offline de Escritorio y Red Local de Oficina (LAN) – Brandyar',
      description:
        'Trabaja 100 % sin conexión con Start (1 usuario gratis) o en equipo sobre la red local con Pro (LAN) de 10 a 25 usuarios con sincronización en vivo.',
      keywords:
        'ERP offline escritorio, software red local LAN, gestión sin internet, licencia Pro LAN, trabajo colaborativo oficina',
      h1: 'Trabajo 100 % offline y sincronización en vivo en la red de oficina.',
      summary:
        'Sin servidores complicados ni dependencia de internet: trabaja solo en local o conecta de 10 a 25 compañeros por LAN.',
      breadcrumb: 'Escritorio y LAN',
    },
  },
  'module-global-invoicing': {
    de: {
      title: 'E-Rechnung (PEPPOL UBL), EU-USt., ZATCA QR & Mehrwährung',
      description:
        'Erstellen Sie PEPPOL BIS 3.0 UBL XML, EU Reverse Charge, ZATCA QR und Mehrwährungsrechnungen mit automatischer Kursdifferenz-Buchung.',
      keywords:
        'PEPPOL BIS 3.0 UBL XML, EU Reverse Charge Rechnung, E-Rechnung Software, Mehrwährungsrechnung FX, ZATCA QR',
      h1: 'E-Rechnung (PEPPOL UBL), EU-Steuerlogik und Mehrwährung inklusive.',
      summary:
        'Fakturieren Sie international in EUR, USD, GBP oder AED mit präzisen Wechselkursbuchungen und konformen E-Rechnungsformaten.',
      breadcrumb: 'Globale E-Rechnung',
    },
    it: {
      title: 'Fatturazione Elettronica PEPPOL UBL, IVA UE e Multivaluta',
      description:
        'Genera file PEPPOL BIS 3.0 UBL XML, Reverse Charge UE, QR ZATCA e fatture multivaluta con calcolo automatico di utili e perdite su cambi.',
      keywords:
        'PEPPOL BIS 3.0 UBL XML, Reverse Charge UE, fatturazione internazionale multivaluta, differenze cambio, ZATCA QR',
      h1: 'Fatturazione PEPPOL, fiscalità UE e gestione multivaluta nativa.',
      summary:
        'Emetti fatture in EUR, USD, GBP o AED con registrazioni automatiche delle differenze di cambio e link Stripe/PayPal.',
      breadcrumb: 'Fatturazione globale',
    },
    es: {
      title: 'Facturación Electrónica PEPPOL UBL, IVA UE y Multidivisa',
      description:
        'Genera PEPPOL BIS 3.0 UBL XML, inversión del sujeto pasivo UE, QR ZATCA y facturas multidivisa con asientos automáticos por diferencia de cambio.',
      keywords:
        'PEPPOL BIS 3.0 UBL XML, IVA intracomunitario UE, facturación internacional multidivisa, diferencias de cambio, ZATCA QR',
      h1: 'Facturación electrónica PEPPOL, fiscalidad UE y multidivisa.',
      summary:
        'Factura en EUR, USD, GBP o AED con control exacto de tipos de cambio, enlaces Stripe/PayPal y estándares internacionales.',
      breadcrumb: 'Facturación global',
    },
  },
  security: {
    de: {
      title: 'Sicherheit, 3-Stufen-Datenschutz & volle Datenhoheit – Brandyar',
      description:
        'Serverseitige 3-Stufen-Zugriffsrechte (eigen, Abteilung, Unternehmen), lückenloses Audit-Log, lokale Backups und freier Datenexport jederzeit.',
      keywords:
        'ERP Sicherheit Datenschutz, 3-Stufen Zugriffsrechte, Audit-Log Buchhaltung, Datenhoheit Software, DSGVO freundlich',
      h1: 'Echte Datenhoheit und serverseitig durchgesetzter Datenschutz.',
      summary:
        'Ihre Daten gehören Ihnen – mit 3-stufiger Datensichtbarkeit, vollständigem Änderungsprotokoll und freiem Export.',
      breadcrumb: 'Sicherheit & Datenschutz',
    },
    it: {
      title: 'Sicurezza, Privacy a 3 Livelli e Proprietà dei Dati – Brandyar',
      description:
        'Permessi lato server su 3 livelli (personale, reparto, azienda), registro di audit completo, backup locali e pieno controllo dei tuoi dati.',
      keywords:
        'sicurezza gestionale, privacy dati a 3 livelli, registro audit, proprietà dei dati aziendali, backup locali',
      h1: 'Piena proprietà dei dati e controlli di accesso applicati sul server.',
      summary:
        'Nessun vincolo sui tuoi archivi: visibilità su 3 livelli, audit log dettagliato ed esportazione completa in qualsiasi momento.',
      breadcrumb: 'Sicurezza e Privacy',
    },
    es: {
      title: 'Seguridad, Privacidad en 3 Niveles y Soberanía de Datos – Brandyar',
      description:
        'Permisos aplicados en servidor en 3 niveles (propios, departamento, empresa), registro de auditoría completo, copias locales y exportación libre.',
      keywords:
        'seguridad ERP privacidad, permisos datos 3 niveles, registro auditoría, soberanía de datos, copias de seguridad locales',
      h1: 'Soberanía real sobre tus datos y privacidad aplicada en el servidor.',
      summary:
        'Tus datos nunca quedan cautivos: alcance en 3 niveles, auditoría completa y portabilidad total entre escritorio y nube.',
      breadcrumb: 'Seguridad y Privacidad',
    },
  },
  'deploy-self-hosted': {
    de: {
      title: 'Self-Hosted & Enterprise – Betrieb auf Ihrer eigenen Infrastruktur',
      description:
        'Betreiben Sie Brandyar auf Ihren eigenen Servern oder in einer maßgeschneiderten Unternehmensumgebung – mit persönlicher Einführung und individuellen Konditionen.',
      keywords:
        'Self-Hosted ERP, On-Premise Business Software, Enterprise Bereitstellung, eigene Server Infrastruktur',
      h1: 'Self-Hosted auf Ihren Servern oder exakt nach Ihren Anforderungen.',
      summary:
        'Volle Infrastrukturkontrolle, Mandantentrennung, erweiterte Audits und persönliche Begleitung zu individuellen Konditionen.',
      breadcrumb: 'Self-Hosted & Enterprise',
    },
    it: {
      title: 'Self-Hosted ed Enterprise – Brandyar sui tuoi server dedicati',
      description:
        'Installa Brandyar sulla tua infrastruttura o in un modello dedicato su misura per la tua organizzazione, con supporto diretto e condizioni personalizzate.',
      keywords:
        'ERP Self-Hosted, gestionale On-Premise, installazione server privati, soluzione Enterprise su misura',
      h1: 'Self-Hosted sulla tua infrastruttura o nel modello ideale per la tua azienda.',
      summary:
        'Controllo completo dell’infrastruttura, isolamento multi-azienda, audit avanzati e affiancamento dedicato.',
      breadcrumb: 'Self-Hosted ed Enterprise',
    },
    es: {
      title: 'Self-Hosted y Enterprise – Brandyar en tus propios servidores',
      description:
        'Despliega Brandyar en tu propia infraestructura o en el formato que necesite tu organización, con acompañamiento dedicado y condiciones a medida.',
      keywords:
        'ERP Self-Hosted, software empresarial On-Premise, servidores propios, despliegue Enterprise a medida',
      h1: 'Self-Hosted en tu infraestructura o adaptado a tu organización.',
      summary:
        'Control total del entorno, aislamiento multiempresa, auditoría ampliada y soporte dedicado bajo acuerdo a medida.',
      breadcrumb: 'Self-Hosted y Enterprise',
    },
  },
  'solution-sales-teams': {
    de: {
      title: 'Brandyar für Vertriebsteams – Pipeline, Datenschutz & Provisionen',
      description:
        'Trennen Sie Kundendaten sauber pro Mitarbeiter oder Abteilung, verfolgen Sie Wiedervorlagen im Kalender und rechnen Sie Provisionen automatisch ab.',
      keywords:
        'CRM für Vertriebsteams, Vertriebsprovisionen automatisch, Datenschutz Vertriebsmitarbeiter, Follow-up Kalender',
      h1: 'Gemacht für Vertriebsteams mit klarer Datentrennung und Provisionen.',
      summary:
        'Jeder Vertriebler sieht nur seine Kontakte oder seine Abteilung; bestätigte Aufträge fließen direkt in die Provisionsabrechnung.',
      breadcrumb: 'Für Vertriebsteams',
    },
    it: {
      title: 'Brandyar per Team Commerciali – Pipeline, Privacy e Provvigioni',
      description:
        'Separa i clienti per venditore o reparto, gestisci i follow-up dal calendario e calcola le provvigioni a scaglioni dagli ordini confermati.',
      keywords:
        'CRM per reti vendita, provvigioni agenti automatiche, privacy clienti commerciali, gestione follow-up',
      h1: 'Pensato per team commerciali con privacy chiara e provvigioni automatiche.',
      summary:
        'Ogni venditore vede solo i propri clienti o il proprio reparto, e gli ordini confermati alimentano le provvigioni.',
      breadcrumb: 'Per team vendita',
    },
    es: {
      title: 'Brandyar para Equipos de Ventas – Embudo, Privacidad y Comisiones',
      description:
        'Separa carteras por comercial o departamento, organiza seguimientos en el calendario y calcula comisiones escalonadas desde los pedidos.',
      keywords:
        'CRM para equipos comerciales, comisiones de ventas automáticas, privacidad por comercial, calendario seguimientos',
      h1: 'Diseñado para equipos comerciales con privacidad clara y comisiones.',
      summary:
        'Cada comercial ve solo su cartera o departamento, y los pedidos confirmados calculan sus comisiones automáticamente.',
      breadcrumb: 'Para equipos de ventas',
    },
  },
  'solution-wholesale': {
    de: {
      title: 'Brandyar für Großhandel & B2B – Mehrlager, Katalog & Buchhaltung',
      description:
        'Steuern Sie mehrere Lager, Lieferantenbestellungen, B2B-Bestellkatalog, Teilzahlungen und doppelte Buchführung in einer schnellen Plattform.',
      keywords:
        'ERP Großhandel B2B, Mehrlager Warenwirtschaft, B2B Bestellkatalog, Lieferantenbestellung Buchhaltung',
      h1: 'Großhandel und B2B mit Mehrlager-Bestand und sauberer Buchhaltung.',
      summary:
        'Verbinden Sie Einkauf, Lagerumlagerungen, B2B-Kundenpreise, Rechnungen und Forderungsmanagement ohne Tabellenchaos.',
      breadcrumb: 'Für Großhandel & B2B',
    },
    it: {
      title: 'Brandyar per Ingrosso e B2B – Multi-Magazzino e Catalogo',
      description:
        'Gestisci più magazzini, ordini fornitori, catalogo B2B, scadenze pagamenti e partita doppia in un’unica piattaforma veloce.',
      keywords:
        'gestionale ingrosso B2B, ERP distribuzione multi-magazzino, catalogo B2B online, gestione crediti clienti',
      h1: 'Ingrosso e distribuzione B2B con magazzino multi-sede e conti integrati.',
      summary:
        'Collega acquisti, trasferimenti di stock, ordini B2B, fatture e incassi senza fogli di calcolo sparsi.',
      breadcrumb: 'Per ingrosso e B2B',
    },
    es: {
      title: 'Brandyar para Mayoristas y B2B – Multialmacén y Catálogo',
      description:
        'Controla varios almacenes, compras a proveedores, catálogo B2B, cobros y contabilidad de partida doble en una plataforma ágil.',
      keywords:
        'ERP mayoristas B2B, distribución multialmacén, catálogo pedidos B2B, control de cobros y stock',
      h1: 'Distribución y venta mayorista B2B con multialmacén y finanzas unidas.',
      summary:
        'Conecta compras, traspasos, catálogo B2B, facturas y cuentas por cobrar sin hojas de cálculo duplicadas.',
      breadcrumb: 'Para mayoristas y B2B',
    },
  },
  'solution-agencies': {
    de: {
      title: 'Brandyar für Agenturen & Dienstleister – Projekte, Zeit & Verträge',
      description:
        'Von Anfrage und Angebot über Projektboard, Zeiterfassung und Retainer-Verträge bis zur Direktrechnung – alles für Dienstleistungsteams.',
      keywords:
        'Agentursoftware Projekte Abrechnung, Dienstleister ERP, Zeiterfassung abrechenbar, Retainer Verträge',
      h1: 'Von Angebot und Projekt bis zu Retainer-Rechnungen – für Agenturen.',
      summary:
        'Direktrechnungen ohne Produktkatalog, abrechenbare Stunden, Meilenstein-Verträge und Kundenportal für transparente Zusammenarbeit.',
      breadcrumb: 'Für Agenturen',
    },
    it: {
      title: 'Brandyar per Agenzie e Servizi – Progetti, Ore e Contratti',
      description:
        'Dal preventivo alla consegna: bacheca progetti, timer ore fatturabili, contratti ricorrenti e fatture dirette senza dover creare un catalogo articoli.',
      keywords:
        'software per agenzie, gestione progetti e tempi, fatturazione consulenza, contratti ricorrenti servizi',
      h1: 'Dal preventivo al progetto fino alle fatture a scadenza, per agenzie.',
      summary:
        'Fatturazione diretta senza catalogo, ore fatturabili, contratti a fasi e Portale Clienti in un solo posto.',
      breadcrumb: 'Per agenzie',
    },
    es: {
      title: 'Brandyar para Agencias y Servicios – Proyectos, Horas y Contratos',
      description:
        'Del presupuesto a la entrega: tablero de proyectos, horas facturables, contratos por hitos y facturas directas sin necesidad de catálogo.',
      keywords:
        'software para agencias, gestión proyectos horas facturables, facturación servicios, contratos periódicos',
      h1: 'Del presupuesto al proyecto y la factura por hitos, para agencias.',
      summary:
        'Facturas manuales sin catálogo, seguimiento de horas, contratos recurrentes y Portal de Clientes en una sola herramienta.',
      breadcrumb: 'Para agencias',
    },
  },
  'solution-retail': {
    de: {
      title: 'Brandyar für Einzelhandel & Shops – Bestand, Kasse & Online-Shop',
      description:
        'Halten Sie Ladenbestand und Online-Shop automatisch synchron – inklusive Varianten, Kassenbuch, Retouren und sofortiger Gewinnauswertung.',
      keywords:
        'Einzelhandel Warenwirtschaft, Online-Shop Bestandssynchronisation, Variantenverwaltung Handel, Retouren Gutschriften',
      h1: 'Einzelhandel und Online-Shop auf einem gemeinsamen Bestand.',
      summary:
        'Verkaufen Sie vor Ort und online über dieselbe Artikel- und Lagerbasis mit automatischer Buchhaltung und Retourenabwicklung.',
      breadcrumb: 'Für Einzelhandel',
    },
    it: {
      title: 'Brandyar per Retail e Negozi – Magazzino e Shop Sincronizzati',
      description:
        'Mantieni allineati punto vendita e negozio online con un unico inventario: varianti, prima nota POS, resi e margini sempre aggiornati.',
      keywords:
        'gestionale negozi retail, sincronizzazione negozio online magazzino, varianti taglia colore, gestione resi',
      h1: 'Negozio fisico ed e-commerce su un unico magazzino in tempo reale.',
      summary:
        'Gestisci varianti, incassi, resi e contabilità senza mai vendere articoli esauriti.',
      breadcrumb: 'Per retail e negozi',
    },
    es: {
      title: 'Brandyar para Retail y Tiendas – Stock y Tienda Online Unidos',
      description:
        'Sincroniza tu tienda física y tu tienda online sobre un mismo stock: variantes, caja/TPV, devoluciones y márgenes al día.',
      keywords:
        'software tiendas retail, sincronizar tienda online inventario, variantes talla color, gestión devoluciones',
      h1: 'Tienda física y tienda online compartiendo el mismo inventario.',
      summary:
        'Controla variantes, cobros, devoluciones y contabilidad automática sin desajustes de stock.',
      breadcrumb: 'Para retail y tiendas',
    },
  },
  'solution-international': {
    de: {
      title: 'Brandyar für Export & internationale Firmen – FX, PEPPOL & USt.',
      description:
        'Fakturieren Sie grenzüberschreitend in mehreren Währungen mit automatischen Kursdifferenzen, PEPPOL UBL XML, EU Reverse Charge und Stripe/PayPal.',
      keywords:
        'Export Buchhaltungssoftware, Mehrwährungs-ERP, PEPPOL E-Rechnung, EU Reverse Charge, internationale Fakturierung',
      h1: 'Gebaut für grenzüberschreitenden Handel und mehrere Währungen.',
      summary:
        'Mehrwährungsbuchhaltung, automatische FX-Kursdifferenzen, PEPPOL/ZATCA-Konformität und globale Zahlungslinks.',
      breadcrumb: 'International & Export',
    },
    it: {
      title: 'Brandyar per Aziende Internazionali ed Export – Multivaluta e PEPPOL',
      description:
        'Gestisci vendite internazionali in più valute con calcolo cambi automatico, PEPPOL UBL XML, Reverse Charge UE e pagamenti Stripe o PayPal.',
      keywords:
        'software export multivaluta, ERP internazionale, PEPPOL UBL XML, Reverse Charge UE, differenze di cambio',
      h1: 'Progettato per il commercio internazionale e le operazioni multivaluta.',
      summary:
        'Contabilità multivaluta precisa, conformità fiscale UE/PEPPOL/ZATCA e incassi online globali.',
      breadcrumb: 'Internazionale ed Export',
    },
    es: {
      title: 'Brandyar para Comercio Internacional – Multidivisa y PEPPOL',
      description:
        'Factura en varias divisas con diferencias de cambio automáticas, PEPPOL UBL XML, IVA intracomunitario UE y enlaces Stripe o PayPal.',
      keywords:
        'software exportación multidivisa, ERP internacional, PEPPOL UBL XML, IVA intracomunitario, diferencias de cambio',
      h1: 'Preparado para operar entre países y en múltiples divisas.',
      summary:
        'Contabilidad multidivisa exacta, cumplimiento fiscal UE/PEPPOL/ZATCA y cobros globales integrados.',
      breadcrumb: 'Internacional y Exportación',
    },
  },
  'compare-spreadsheets': {
    de: {
      title: 'Brandyar vs. Excel & Tabellen – Schluss mit doppelter Pflege',
      description:
        'Warum wachsende Teams von fehleranfälligen Excel-Listen auf Brandyar wechseln: eine Buchung aktualisiert Lager, Rechnung, Buchhaltung und Team.',
      keywords:
        'Excel Alternative Unternehmen, Tabellenkalkulation ersetzen ERP, Fehler in Excel vermeiden, Auftragsverwaltung statt Excel',
      h1: 'Wenn Tabellen nicht mehr reichen – ohne komplexe ERP-Einführung.',
      summary:
        'Ersetzen Sie verteilte Excel-Dateien durch ein ruhiges System mit klarer Rechtevergabe, Live-Bestand und Buchhaltung.',
      breadcrumb: 'Excel ersetzen',
    },
    it: {
      title: 'Brandyar vs Excel e Fogli di Calcolo – Basta dati duplicati',
      description:
        'Perché i team in crescita lasciano fogli Excel fragili per Brandyar: una sola registrazione aggiorna magazzino, fatture, contabilità e permessi.',
      keywords:
        'alternativa a Excel gestione aziendale, sostituire fogli di calcolo ERP, errori Excel magazzino, gestionale semplice',
      h1: 'Oltre Excel, senza la pesantezza dei vecchi ERP.',
      summary:
        'Sostituisci file duplicati e formule fragili con un sistema ordinato che collega vendite, magazzino e bilancio.',
      breadcrumb: 'Sostituire Excel',
    },
    es: {
      title: 'Brandyar vs Excel y Hojas de Cálculo – Adiós a datos duplicados',
      description:
        'Por qué los equipos dejan hojas de cálculo frágiles por Brandyar: un solo registro actualiza inventario, facturas, contabilidad y permisos.',
      keywords:
        'alternativa a Excel empresas, sustituir hojas de cálculo ERP, control stock sin Excel, software gestión sencillo',
      h1: 'Deja atrás las hojas de cálculo sin complicarte con un ERP pesado.',
      summary:
        'Sustituye archivos dispersos por un sistema limpio con permisos claros, inventario en vivo y contabilidad real.',
      breadcrumb: 'Sustituir Excel',
    },
  },
  'compare-offline-vs-cloud': {
    de: {
      title: 'Offline Desktop vs. Cloud ERP – Warum Brandyar beides vereint',
      description:
        'Vergleichen Sie Offline-Betrieb, Büronetzwerk (LAN) und Cloud – und erfahren Sie, wie Sie bei Brandyar jederzeit frei zwischen beiden wechseln.',
      keywords:
        'Offline vs Cloud ERP, lokale Software vs SaaS, Büronetzwerk LAN Vorteil, Datenmigration Offline Cloud',
      h1: 'Offline oder Cloud? Mit Brandyar müssen Sie sich nicht festlegen.',
      summary:
        'Starten Sie kostenlos offline, teilen Sie im Büronetzwerk oder wechseln Sie jederzeit inklusive kompletter Historie in die Cloud.',
      breadcrumb: 'Offline vs. Cloud',
    },
    it: {
      title: 'Gestionale Offline vs Cloud – Con Brandyar scegli in libertà',
      description:
        'Confronta lavoro offline su Desktop, rete locale (LAN) e Cloud: con Brandyar passi da una modalità all’altra portando con te tutto lo storico.',
      keywords:
        'gestionale offline vs cloud, software locale vs SaaS, vantaggi rete LAN ufficio, migrazione dati offline cloud',
      h1: 'Offline o Cloud? Con Brandyar puoi cambiare quando vuoi.',
      summary:
        'Parti gratis sul tuo PC, collabora su rete locale d’ufficio o sposta l’intero archivio in Cloud in qualsiasi momento.',
      breadcrumb: 'Offline vs Cloud',
    },
    es: {
      title: 'ERP Offline vs Cloud – Por qué Brandyar te da ambos',
      description:
        'Compara escritorio offline, red local de oficina (LAN) y Cloud: con Brandyar puedes mover tus datos en ambos sentidos cuando lo necesites.',
      keywords:
        'ERP offline vs cloud, software local vs SaaS, ventajas red local LAN, migración escritorio nube',
      h1: '¿Offline o Cloud? Con Brandyar no tienes que renunciar a ninguno.',
      summary:
        'Empieza gratis sin conexión, trabaja en red local o traslada todo tu espacio de trabajo a la nube cuando crezcas.',
      breadcrumb: 'Offline vs Cloud',
    },
  },
  'compare-odoo': {
    de: {
      title: 'Brandyar vs. Odoo – Schneller Start, Offline-App & klare Preise',
      description:
        'Ehrlicher Vergleich zwischen Brandyar und Odoo: keine Modul-Aufpreise, echte Offline- & LAN-Desktop-App, schnellere Einrichtung und transparente Preise.',
      keywords:
        'Brandyar vs Odoo, Odoo Alternative Deutschland, einfachere Odoo Alternative, Offline ERP statt Odoo',
      h1: 'Brandyar vs. Odoo: ein klares System statt Modul-Baukasten.',
      summary:
        'Alle 14 Bereiche ohne Einzelmodul-Preise, echte Offline-Desktop-App und produktiv in Minuten statt Monaten.',
      breadcrumb: 'Brandyar vs. Odoo',
    },
    it: {
      title: 'Brandyar vs Odoo – Avvio rapido, app offline e prezzi chiari',
      description:
        'Confronto diretto tra Brandyar e Odoo: tutti i moduli inclusi senza sorprese, vera app Desktop offline/LAN e configurazione immediata.',
      keywords:
        'Brandyar vs Odoo, alternativa a Odoo, gestionale più semplice di Odoo, ERP offline alternativo',
      h1: 'Brandyar vs Odoo: un’unica piattaforma senza complessità a moduli.',
      summary:
        'Tutte le 14 aree incluse, app Desktop offline e rete ufficio, prezzi prevedibili e avvio in pochi minuti.',
      breadcrumb: 'Brandyar vs Odoo',
    },
    es: {
      title: 'Brandyar vs Odoo – Puesta en marcha rápida y app offline',
      description:
        'Comparativa clara entre Brandyar y Odoo: todas las áreas incluidas, app de escritorio 100 % offline/LAN y precios transparentes sin consultoría.',
      keywords:
        'Brandyar vs Odoo, alternativa a Odoo, ERP más sencillo que Odoo, alternativa offline a Odoo',
      h1: 'Brandyar vs Odoo: todo conectado sin proyectos eternos de implantación.',
      summary:
        'Las 14 áreas listas desde el primer día, app de escritorio offline y LAN, y precios claros por equipo.',
      breadcrumb: 'Brandyar vs Odoo',
    },
  },
  'compare-zoho': {
    de: {
      title: 'Brandyar vs. Zoho – Ein Datenmodell statt getrennter Apps',
      description:
        'Vergleich zwischen Brandyar und Zoho One: ein gemeinsames Datenmodell ohne App-Sync-Brüche, echte Offline-/LAN-Option und klare Preise.',
      keywords:
        'Brandyar vs Zoho, Zoho One Alternative, einheitliches ERP statt Einzellösungen, Offline CRM Buchhaltung',
      h1: 'Brandyar vs. Zoho: ein echtes System statt verbundener Einzel-Apps.',
      summary:
        'Keine Synchronisationsfehler zwischen CRM, Lager und Buchhaltung – plus Offline-Desktop und volle Datenhoheit.',
      breadcrumb: 'Brandyar vs. Zoho',
    },
    it: {
      title: 'Brandyar vs Zoho – Un solo database invece di app separate',
      description:
        'Confronto tra Brandyar e Zoho: un unico motore per CRM, magazzino e partita doppia senza sincronizzazioni fragili, più app Desktop offline.',
      keywords:
        'Brandyar vs Zoho, alternativa a Zoho One, gestionale unificato, CRM e contabilità insieme',
      h1: 'Brandyar vs Zoho: un solo sistema vero invece di decine di app collegate.',
      summary:
        'Zero sincronizzazioni da gestire tra CRM, magazzino e contabilità, con in più lavoro offline e su rete LAN.',
      breadcrumb: 'Brandyar vs Zoho',
    },
    es: {
      title: 'Brandyar vs Zoho – Un solo sistema en lugar de apps separadas',
      description:
        'Comparativa entre Brandyar y Zoho: un único modelo de datos para CRM, inventario y contabilidad sin integraciones frágiles, más modo offline y LAN.',
      keywords:
        'Brandyar vs Zoho, alternativa a Zoho One, ERP unificado sin integraciones, CRM y contabilidad juntos',
      h1: 'Brandyar vs Zoho: una sola plataforma real en vez de apps enlazadas.',
      summary:
        'Sin sincronizaciones rotas entre CRM, stock y contabilidad, con opción de escritorio offline y red local.',
      breadcrumb: 'Brandyar vs Zoho',
    },
  },
};
