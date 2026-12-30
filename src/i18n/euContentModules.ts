import type { EuList, EuText } from './euContentCore';

export const EU_MODULES_INVENTORY: Record<
  string,
  {
    name: EuText;
    shortName: EuText;
    tagline: EuText;
    description: EuText;
    subSections: EuList;
    capabilities: EuList;
    editionNote?: EuText;
  }
> = {
  overview: {
    name: {
      de: 'Executive-Dashboard & Übersicht',
      it: 'Dashboard Direzionale',
      es: 'Panel Ejecutivo y Resumen',
    },
    shortName: {
      de: 'Dashboard',
      it: 'Dashboard',
      es: 'Panel Ejecutivo',
    },
    tagline: {
      de: 'Aktuelle Umsätze, Liquidität, fällige Zahlungen und Tagesaufgaben auf einen Blick',
      it: 'Ricavi live, liquidità, scadenze e priorità del giorno in un’unica schermata',
      es: 'Ingresos en vivo, liquidez, próximos vencimientos y prioridades del día',
    },
    description: {
      de: 'Sehen Sie Umsatz, Kontostände, überfällige Rechnungen, niedrige Bestände und heutige Aufgaben auf einem Bildschirm – automatisch gefiltert nach den Rechten jeder Person.',
      it: 'Monitora fatturato, saldi di cassa, fatture scadute, scorte basse e attività odierne in un solo schermo, filtrati automaticamente in base al livello di accesso.',
      es: 'Consulta ingresos, saldos bancarios, facturas vencidas, stock bajo y tareas de hoy en una sola pantalla, filtrados automáticamente por el nivel de acceso.',
    },
    subSections: {
      de: ['Live-Kennzahlen', 'Tagesprioritäten', 'Liquiditätsstatus', 'Mitarbeiter- & Zeitraumfilter'],
      it: ['KPI Live', 'Priorità di oggi', 'Stato liquidità', 'Filtri venditore e periodo'],
      es: ['KPIs en vivo', 'Prioridades de hoy', 'Pulso de liquidez', 'Filtros por comercial y periodo'],
    },
    capabilities: {
      de: [
        'Monatsumsatz, offene Forderungen, laufende Pipeline und Bank-/Kassenstände in Echtzeit',
        'Zentrale Hinweise für fällige Schecks, auslaufende Verträge und Mindestbestände',
        'Kennzahlen folgen dem 3-Stufen-Datenschutz: eigen, Abteilung oder gesamtes Unternehmen',
        '5 fertige Startvorlagen (Service, Handel, Betrieb, Komplett, Individuell) mit sofortigen Schaltern',
      ],
      it: [
        'Fatturato mensile live, crediti scaduti, pipeline aperta e saldi banca/cassa',
        'Un unico punto per assegni in scadenza, contratti in rinnovo e avvisi sottoscorta',
        'Metriche allineate alla visibilità a 3 livelli: proprio, reparto o intera azienda',
        '5 modelli pronti (Servizi, Commercio, Operazioni, Completo, Su misura) attivabili subito',
      ],
      es: [
        'Ingresos del mes en vivo, cobros vencidos, embudo abierto y saldos de banco/caja',
        'Un solo lugar para cheques próximos, contratos por renovar y alertas de stock bajo',
        'Métricas sujetas a privacidad en 3 niveles: propio, departamento o toda la empresa',
        '5 plantillas listas (Servicios, Comercio, Operaciones, Completo, A medida) con activación instantánea',
      ],
    },
  },
  crm: {
    name: { de: 'CRM & Kundenakte 360°', it: 'CRM e Cliente 360°', es: 'CRM y Cliente 360°' },
    shortName: { de: 'CRM & Kunden', it: 'CRM e Clienti', es: 'CRM y Clientes' },
    tagline: {
      de: 'Kundenverzeichnis, bearbeitbarer Kundenwert, Vertriebspipeline und 3-Stufen-Datenschutz',
      it: 'Rubrica clienti, LTV modificabile, pipeline vendite e visibilità a 3 livelli',
      es: 'Directorio de clientes, LTV editable, embudo de ventas y privacidad en 3 niveles',
    },
    description: {
      de: 'Verwalten Sie Leads, Kunden und Lieferanten in einem Verzeichnis. In jeder Kundenakte sehen Sie Anrufe, Wiedervorlagen, Aufträge, Verträge, Zahlungen, Notizen und den bearbeitbaren Kundenwert.',
      it: 'Gestisci lead, clienti e fornitori in un’unica rubrica. Apri qualsiasi scheda per vedere chiamate, follow-up, ordini, contratti, assegni, note e valore cliente modificabile.',
      es: 'Reúne leads, clientes y proveedores en un único directorio. Abre cualquier ficha para ver llamadas, seguimientos, pedidos, contratos, cheques, notas y valor del cliente editable.',
    },
    subSections: {
      de: ['Zentrales Verzeichnis', 'Kanban-Pipeline', 'Akte & bearbeitbarer LTV', 'Schnell-Follow-ups & Merge'],
      it: ['Rubrica Unificata', 'Pipeline Kanban', 'Scheda e LTV modificabile', 'Follow-up rapidi e Unione'],
      es: ['Directorio Unificado', 'Embudo Kanban', 'Ficha y LTV editable', 'Seguimientos y Fusión'],
    },
    capabilities: {
      de: [
        'Drag-and-Drop-Vertriebspipeline mit Umsatzprognose und 1-Klick-Umwandlung in Angebot, Auftrag oder Projekt',
        'Bearbeitbarer Kundenwert (LTV): automatisch aus Rechnungen berechnet oder manuell gepflegt für B2B- und Serviceteams',
        'Vollständige Kundenakte mit mehreren Telefonnummern, Schnell-Wiedervorlagen, Steuerdaten und Verlauf',
        'Dubletten erkennen und zusammenführen ohne Verlust der Buchungshistorie, inklusive CSV-Import/-Export',
        '3-Stufen-Datenschutz (eigen, Abteilung, alle) serverseitig durchgesetzt mit einfacher Neuzuweisung',
      ],
      it: [
        'Pipeline vendite drag-and-drop con previsioni di ricavo e conversione in 1 clic in preventivo, ordine o progetto',
        'Valore Cliente (LTV) modificabile: calcolato dalle fatture o aggiornabile a mano per team B2B e servizi',
        'Scheda cliente completa con più numeri telefonici, follow-up rapidi, dati fiscali e cronologia',
        'Individua e unisci contatti duplicati senza perdere lo storico contabile, con import/export CSV',
        'Visibilità a 3 livelli (proprio, reparto, tutti) applicata lato server con riassegnazione rapida',
      ],
      es: [
        'Embudo de ventas arrastrar y soltar con previsiones y conversión en 1 clic a presupuesto, pedido o proyecto',
        'Valor del Cliente (LTV) editable: calculado de facturas o ajustable manualmente para equipos B2B y servicios',
        'Ficha completa con varios teléfonos, seguimientos rápidos, datos fiscales e historial',
        'Detecta y fusiona contactos duplicados sin perder el historial contable, más importación/exportación CSV',
        'Privacidad en 3 niveles (propio, departamento, todos) aplicada en servidor con reasignación sencilla',
      ],
    },
  },
  tasks: {
    name: {
      de: 'Aufgaben, Wiedervorlagen & Kalender',
      it: 'Attività, Follow-up e Calendario',
      es: 'Tareas, Seguimientos y Calendario',
    },
    shortName: { de: 'Aufgaben & Kalender', it: 'Attività e Calendario', es: 'Tareas y Calendario' },
    tagline: {
      de: 'Liste, Kanban und farbcodierter Kalender mit „Von mir delegiert“ und Folge-Termin',
      it: 'Lista, Kanban e Calendario a colori con «Delegati da me» e follow-up successivo',
      es: 'Lista, Kanban y Calendario por colores con «Delegados por mí» y próximo seguimiento',
    },
    description: {
      de: 'Bündeln Sie tägliche Aufgaben, Kunden-Wiedervorlagen, Deals, Verträge, Rechnungen und Projektarbeit in Liste, Kanban und Kalender. Verfolgen Sie delegierte Aufgaben und verketten Sie Folgetermine in einem Schritt.',
      it: 'Raccogli attività quotidiane, follow-up clienti, trattative, contratti, fatture e progetti in viste Lista, Kanban e Calendario. Segui i compiti delegati e programma il contatto successivo in un solo passaggio.',
      es: 'Centraliza tareas diarias, seguimientos de clientes, oportunidades, contratos, facturas y proyectos en Lista, Kanban y Calendario. Controla lo delegado y encadena el siguiente contacto al instante.',
    },
    subSections: {
      de: ['Listenansicht', 'Kanban-Board', 'Farbkalender', '„Von mir delegiert“', 'Erledigen & Folgetermin'],
      it: ['Vista Lista', 'Bacheca Kanban', 'Calendario a colori', '«Delegati da me»', 'Completa e programma'],
      es: ['Vista Lista', 'Tablero Kanban', 'Calendario por colores', '«Delegados por mí»', 'Completar y agendar'],
    },
    capabilities: {
      de: [
        'Liste, Kanban und farbcodierter Kalender mit klaren Markierungen für Anrufe, Termine, Wiedervorlagen und Überfälliges',
        'Aufgaben oder Wiedervorlagen direkt aus Kundenakte, Deal, Vertrag, Rechnung oder Auftrag anlegen',
        '„Erledigen & Folgetermin“ speichert das Gesprächsergebnis im Verlauf und öffnet sofort den nächsten Termin',
        'Ansicht „Von mir delegiert“ hält übergebene Aufgaben sichtbar – live im Team synchronisiert ohne Neuladen',
        'Serverseitig geprüfte Löschrechte unter Einhaltung des 3-Stufen-Datenschutzes',
      ],
      it: [
        'Lista, Kanban e Calendario a colori con etichette chiare per chiamate, riunioni, follow-up e scadenze',
        'Crea un’attività o un promemoria direttamente da Cliente, Trattativa, Contratto, Fattura o Ordine',
        '«Completa e programma il prossimo» salva l’esito sulla cronologia cliente e apre subito il nuovo follow-up',
        'La scheda «Delegati da me» tiene traccia dei compiti affidati, sincronizzati live senza ricaricare',
        'Eliminazione verificata sul server nel pieno rispetto della visibilità a 3 livelli',
      ],
      es: [
        'Lista, Kanban y Calendario por colores con etiquetas claras para llamadas, reuniones, seguimientos y vencidos',
        'Crea tareas o seguimientos directamente desde Cliente, Oportunidad, Contrato, Factura o Pedido',
        '«Completar y programar siguiente» guarda el resultado en el historial del cliente y abre el próximo seguimiento',
        'La pestaña «Delegados por mí» mantiene visible el trabajo asignado, sincronizado al instante sin recargar',
        'Eliminación verificada en servidor respetando la privacidad en 3 niveles',
      ],
    },
  },
  sales: {
    name: {
      de: 'Kombinierter Vertrieb & Aufträge',
      it: 'Vendite Ibride e Ordini',
      es: 'Ventas Híbridas y Pedidos',
    },
    shortName: { de: 'Vertrieb & Aufträge', it: 'Vendite e Ordini', es: 'Ventas y Pedidos' },
    tagline: {
      de: 'Lagerartikel, Dienstleistungen und freie Positionen in einem einzigen Auftrag verkaufen',
      it: 'Vendi articoli a magazzino, servizi e voci libere in un unico ordine',
      es: 'Vende artículos en stock, servicios y líneas libres en un solo pedido',
    },
    description: {
      de: 'Erstellen oder bestätigen Sie Aufträge, die physische Ware, Services und Sonderpositionen kombinieren. Die Bestätigung aktualisiert Lager, Projekte, Rechnung und Buchhaltung gemeinsam.',
      it: 'Prepara o conferma ordini che combinano merce fisica, servizi e righe personalizzate. La conferma aggiorna insieme magazzino, progetti operativi, fattura e scrittura contabile.',
      es: 'Crea o confirma pedidos que combinan stock físico, servicios y líneas a medida. Al confirmar se actualizan inventario, proyectos de entrega, factura y asiento contable a la vez.',
    },
    subSections: {
      de: ['Kombinierte Aufträge', 'Auslieferungslager', 'Retouren & Gutschriften', 'Umsatz je Mitarbeiter'],
      it: ['Ordini Ibridi', 'Magazzino di spedizione', 'Resi e Note di credito', 'Vendite per venditore'],
      es: ['Pedidos Híbridos', 'Almacén de salida', 'Devoluciones y Abonos', 'Ventas por comercial'],
    },
    capabilities: {
      de: [
        'Physische Produkte, Dienstleistungen und freie Positionen in einem Auftrag bündeln',
        'Bestätigung aktualisiert Bestand, eröffnet Serviceprojekte, erzeugt die Rechnung und bucht den Beleg',
        'Stornos und Retouren mit automatischer Lager-Rückbuchung und Gutschrift',
        'Umsätze nach Vertriebsmitarbeiter filtern und direkt in die Provisionsabrechnung übergeben',
      ],
      it: [
        'Combina prodotti fisici, servizi e righe personalizzate in un solo ordine',
        'La conferma scarica le scorte, crea i progetti di servizio, emette la fattura e registra la partita doppia',
        'Gestisci annullamenti e resi con rientro automatico a magazzino e note di credito',
        'Filtra le vendite per commerciale e trasferisci i totali confermati alle provvigioni',
      ],
      es: [
        'Combina productos físicos, servicios y líneas libres en un mismo pedido',
        'Confirmar actualiza stock, abre proyectos de servicio, emite la factura y registra el asiento contable',
        'Gestiona cancelaciones y devoluciones con reposición automática de stock y notas de crédito',
        'Filtra ventas por comercial y alimenta directamente la nómina de comisiones',
      ],
    },
  },
  finance: {
    name: {
      de: 'Finanzen, Kasse & Doppelte Buchführung',
      it: 'Finanza, Tesoreria e Partita Doppia',
      es: 'Finanzas, Tesorería y Partida Doble',
    },
    shortName: { de: 'Finanzen & Buchhaltung', it: 'Finanza e Contabilità', es: 'Finanzas y Contabilidad' },
    tagline: {
      de: '12 Finanzmodule auf Basis echter doppelter Buchführung',
      it: '12 strumenti finanziari basati su vera contabilità in partita doppia',
      es: '12 herramientas financieras sobre contabilidad real de partida doble',
    },
    description: {
      de: 'Echte doppelte Buchführung in 12 Bereichen: Katalog- oder Direktrechnungen, Bank/Kasse/POS, Scheckverwaltung, PEPPOL- & USt-Konformität, Kursdifferenzen, GuV und Bilanz.',
      it: 'Vera partita doppia in 12 strumenti: fatture da catalogo o dirette, tesoreria banca/cassa/POS, assegni a 6 stati, conformità PEPPOL e IVA, cambi valutari, conto economico e stato patrimoniale.',
      es: 'Contabilidad real de partida doble en 12 herramientas: facturas de catálogo o directas, tesorería banco/caja/TPV, cheques en 6 estados, cumplimiento PEPPOL e IVA, divisas, PyG y Balance.',
    },
    subSections: {
      de: [
        '1. Rechnungen & Zahlungslinks',
        '2. Kasse & Bank (Bank, Kasse, POS, Portokasse)',
        '3. Scheck-Portfolio (6 Status)',
        '4. Steuern & E-Rechnung (PEPPOL / USt / ZATCA)',
        '5. Angebote',
        '6. Gutschriften',
        '7. Wiederkehrende Rechnungen',
        '8. Ausgaben',
        '9. Eingangsrechnungen',
        '10. Kontenrahmen',
        '11. GuV, Bilanz & Cashflow',
        '12. Hauptbuch & Kursdifferenzen',
      ],
      it: [
        '1. Fatture e Link di pagamento',
        '2. Tesoreria (Banca, Cassa, POS, Piccola cassa)',
        '3. Portafoglio Assegni (6 stati)',
        '4. Imposte ed E-Fattura (PEPPOL / IVA / ZATCA)',
        '5. Preventivi',
        '6. Note di credito',
        '7. Fatture ricorrenti',
        '8. Spese',
        '9. Fatture fornitori',
        '10. Piano dei conti',
        '11. Conto Economico, Stato Patrimoniale e Flussi',
        '12. Libro Mastro e Differenze cambio',
      ],
      es: [
        '1. Facturas y Enlaces de pago',
        '2. Tesorería (Banco, Caja, TPV, Caja chica)',
        '3. Cartera de Cheques (6 estados)',
        '4. Impuestos y Factura-e (PEPPOL / IVA / ZATCA)',
        '5. Presupuestos',
        '6. Notas de crédito',
        '7. Facturas recurrentes',
        '8. Gastos',
        '9. Facturas de proveedores',
        '10. Plan contable',
        '11. PyG, Balance y Flujo de caja',
        '12. Libro Mayor y Diferencias de cambio',
      ],
    },
    capabilities: {
      de: [
        'Direktrechnungen ohne vorherige Artikelanlage im Lager – zusätzlich zur Katalog-Fakturierung',
        'Bankkonten, Kassen, Kartenterminals, Nebenkassen und Umbuchungen an einem Ort',
        'Erhaltene und ausgestellte Schecks über 6 Status verfolgen: erfasst, bei Bank, eingelöst, geplatzt, indossiert, storniert',
        'PEPPOL UBL XML, EU Reverse Charge, UAE TRN, ZATCA QR sowie Stripe- und PayPal-Zahlungslinks',
        'Ausgeglichenes Hauptbuch mit centgenauen Kursgewinnen/-verlusten für Live-GuV, Bilanz und Cashflow',
      ],
      it: [
        'Crea fatture dirette senza dover prima caricare articoli a magazzino, accanto alla fatturazione da catalogo',
        'Gestisci conti bancari, casse, terminali POS, piccola cassa e giroconti in una sola tesoreria',
        'Segui assegni ricevuti ed emessi attraverso 6 stati: registrato, in banca, incassato, insoluto, girato, annullato',
        'Genera XML PEPPOL UBL, Reverse Charge UE, UAE TRN, ZATCA QR e link di pagamento Stripe o PayPal',
        'Libro Mastro bilanciato con utili/perdite su cambi al centesimo per bilanci e flussi di cassa live',
      ],
      es: [
        'Emite facturas directas sin crear productos en inventario previamente, junto con la facturación de catálogo',
        'Controla cuentas bancarias, cajas, TPV, caja chica y transferencias en una sola tesorería',
        'Sigue cheques recibidos y emitidos en 6 estados: registrado, en banco, cobrado, devuelto, endosado y anulado',
        'Genera PEPPOL UBL XML, Reverse Charge UE, UAE TRN, ZATCA QR y enlaces de pago con Stripe o PayPal',
        'Libro Mayor equilibrado con diferencias de cambio exactas para PyG, Balance y Flujo de caja en vivo',
      ],
    },
  },
  inventory: {
    name: {
      de: 'Lager, Katalog & Einkauf',
      it: 'Magazzino, Catalogo e Acquisti',
      es: 'Inventario, Catálogo y Compras',
    },
    shortName: { de: 'Lager & Einkauf', it: 'Magazzino e Acquisti', es: 'Inventario y Compras' },
    tagline: {
      de: 'Produktkatalog, Varianten, Mehrlager-Lagerkartei und Lieferantenbestellungen',
      it: 'Catalogo prodotti, varianti, scheda magazzino multi-sede e ordini fornitori',
      es: 'Catálogo de productos, variantes, kárdex multialmacén y órdenes de compra',
    },
    description: {
      de: 'Verwalten Sie physische Artikel, Varianten, Dienstleistungen und digitale Güter in einem Katalog. Prüfen Sie Bestand, Reservierungen und verfügbare Mengen je Lager und steuern Sie Einkäufe durchgängig.',
      it: 'Gestisci articoli fisici, varianti, servizi e prodotti digitali in un solo catalogo. Controlla giacenza reale, impegnata e disponibile per deposito e segui gli ordini fornitori dall’inizio alla fine.',
      es: 'Administra artículos físicos, variantes, servicios y bienes digitales en un solo catálogo. Controla stock físico, reservado y disponible por almacén y gestiona compras de principio a fin.',
    },
    subSections: {
      de: ['Katalog & Varianten', 'Kategorien', 'Lager & Umlagerungen', 'Lagerkartei (Kardex)', 'Einkaufsbestellungen'],
      it: ['Catalogo e Varianti', 'Categorie', 'Depositi e Trasferimenti', 'Scheda Movimenti', 'Ordini Fornitori'],
      es: ['Catálogo y Variantes', 'Categorías', 'Almacenes y Traslados', 'Kárdex de Stock', 'Órdenes de Compra'],
    },
    capabilities: {
      de: [
        'Artikelnummern, Barcodes und Varianten ohne CSV-Upload live mit Ihrem Onlineshop verbunden',
        'Bestand, reservierte und verfügbare Mengen pro Lager inklusive Mindestbestandswarnungen',
        'Vollständiges Bewegungsjournal (Kardex) und strukturierte Umlagerungen zwischen Standorten',
        'Lieferantenbestellungen mit Teil- oder Komplettwareneingang direkt an Eingangsrechnungen gekoppelt',
      ],
      it: [
        'SKU, codici a barre e varianti sincronizzati con lo store online senza caricamenti CSV',
        'Monitora giacenze effettive, impegnate e disponibili per ogni magazzino con avvisi sottoscorta',
        'Registro completo dei movimenti (scheda magazzino) e trasferimenti strutturati tra sedi',
        'Ordini fornitori con ricevimento parziale o totale collegati direttamente alle fatture passive',
      ],
      es: [
        'SKUs, códigos de barras y variantes sincronizados con tu tienda online sin subir archivos CSV',
        'Controla existencias físicas, reservadas y disponibles por almacén con alertas de stock mínimo',
        'Historial completo de movimientos (kárdex) y traslados estructurados entre almacenes',
        'Órdenes de compra con recepción parcial o total vinculadas directamente a facturas de proveedor',
      ],
    },
  },
  projects: {
    name: { de: 'Projekte & Zeiterfassung', it: 'Progetti e Fogli Ore', es: 'Proyectos y Tiempos' },
    shortName: { de: 'Projekte & Zeit', it: 'Progetti e Ore', es: 'Proyectos y Tiempos' },
    tagline: {
      de: 'Kanban, Liste, Zeitachse und abrechenbare Stunden verknüpft mit Aufträgen & Kundenportal',
      it: 'Kanban, Lista, Timeline e ore fatturabili collegati a ordini e Portale Clienti',
      es: 'Kanban, Lista, Cronograma y horas facturables vinculados a pedidos y Portal de Clientes',
    },
    description: {
      de: 'Verbinden Sie die Umsetzung direkt mit dem Vertrieb. Projekte starten automatisch aus bestätigten Serviceaufträgen, erfassen abrechenbare Stunden und zeigen Fortschritte im Kundenportal.',
      it: 'Collega la consegna direttamente alle vendite. I progetti si aprono in automatico dagli ordini confermati, tracciano ore fatturabili e interne e condividono l’avanzamento nel Portale Clienti.',
      es: 'Conecta la ejecución directamente con las ventas. Los proyectos se abren automáticamente desde pedidos confirmados, registran horas facturables y muestran el avance en el Portal de Clientes.',
    },
    subSections: {
      de: ['Kanban-Board', 'Listenansicht', 'Zeitachse', 'Abrechenbare Zeiten'],
      it: ['Bacheca Kanban', 'Vista Lista', 'Vista Timeline', 'Ore Fatturabili'],
      es: ['Tablero Kanban', 'Vista Lista', 'Cronograma', 'Horas Facturables'],
    },
    capabilities: {
      de: [
        'Projekte automatisch aus Serviceaufträgen erstellen oder Deals mit einem Klick umwandeln',
        'Kanban-Board mit Unteraufgaben, Verantwortlichen, Prioritäten und Live-Timer je Aufgabe',
        'Trennung von abrechenbaren und internen Stunden samt Summe offener Leistungen',
        'Übersichtlicher Projektfortschritt für Kunden im Cloud-Kundenportal',
      ],
      it: [
        'Crea progetti in automatico dagli ordini di servizio o converti una trattativa CRM in un clic',
        'Bacheca Kanban con sotto-attività, assegnatari, priorità e timer live su ogni attività',
        'Separa ore fatturabili e interne con riepilogo del valore ancora da fatturare',
        'Condividi l’avanzamento del progetto nel Portale Clienti Cloud',
      ],
      es: [
        'Crea proyectos automáticamente desde pedidos de servicio o convierte una oportunidad CRM en un clic',
        'Tablero Kanban con subtareas, responsables, prioridades y temporizador en vivo por tarea',
        'Separa horas facturables y no facturables con totales pendientes de facturar',
        'Comparte el progreso del proyecto dentro del Portal de Clientes en Cloud',
      ],
    },
  },
  contracts: {
    name: {
      de: 'Verträge & Abschlagsrechnungen',
      it: 'Contratti e Fatturazione a Traguardi',
      es: 'Contratos y Facturación por Hitos',
    },
    shortName: { de: 'Verträge', it: 'Contratti', es: 'Contratos' },
    tagline: {
      de: 'Vertragsstatus, Verlängerungserinnerungen, signierte Dokumente und 1-Klick-Meilensteine',
      it: 'Ciclo contratti, promemoria rinnovo, allegati firmati e fatturazione traguardi in 1 clic',
      es: 'Ciclo de contratos, alertas de renovación, archivos firmados y facturación de hitos en 1 clic',
    },
    description: {
      de: 'Verwalten Sie Rahmen-, Service- und Lieferverträge vom Entwurf bis zur Verlängerung mit flexiblen Abrechnungszyklen und klaren Zahlungsmeilensteinen.',
      it: 'Gestisci contratti ricorrenti, di servizio e fornitura dalla bozza al rinnovo con cicli di fatturazione flessibili e piani di pagamento strutturati.',
      es: 'Gestiona igualas, contratos de servicio y suministro de borrador a renovación con ciclos de cobro flexibles e hitos estructurados.',
    },
    subSections: {
      de: ['6 Vertragsstatus', 'Abrechnungszyklen', 'Zahlungsmeilensteine', 'Signierte Anhänge'],
      it: ['6 Stati Contratto', 'Cicli di Fatturazione', 'Traguardi di Pagamento', 'Allegati Firmati'],
      es: ['6 Estados de Contrato', 'Ciclos de Cobro', 'Hitos de Pago', 'Adjuntos Firmados'],
    },
    capabilities: {
      de: [
        '6 Status: Entwurf, gesendet, aktiv, auslaufend, abgelaufen und gekündigt',
        'Einmalige, monatliche, quartalsweise oder jährliche Zyklen mit Verlängerungs-Erinnerung',
        'Jeden Meilenstein mit einem Klick in eine Rechnung verwandeln – inklusive Vertriebszuordnung',
        'Unterschriebene PDFs und Nachträge direkt im Dateiarchiv anhängen',
      ],
      it: [
        '6 stati: bozza, inviato, attivo, in scadenza, scaduto e terminato',
        'Cicli una tantum, mensili, trimestrali o annuali con avvisi di rinnovo',
        'Trasforma ogni traguardo in fattura con un clic mantenendo il venditore assegnato',
        'Allega PDF firmati e integrazioni direttamente nell’archivio file',
      ],
      es: [
        '6 estados: borrador, enviado, activo, por vencer, vencido y terminado',
        'Ciclos únicos, mensuales, trimestrales o anuales con recordatorios de renovación',
        'Convierte cualquier hito en factura en un clic manteniendo el comercial asignado',
        'Adjunta PDFs firmados y anexos directamente en el Archivo de Documentos',
      ],
    },
  },
  hr: {
    name: {
      de: 'HR, Rollen & Provisionsabrechnung',
      it: 'HR, Ruoli e Provvigioni',
      es: 'RR. HH., Roles y Nómina',
    },
    shortName: { de: 'HR & Provisionen', it: 'HR e Paghe', es: 'RR. HH. y Nómina' },
    tagline: {
      de: 'Personalakten, Urlaub, Vorschüsse, Abrechnungen, Provisionslogik und eigene Rollen',
      it: 'Anagrafiche personale, ferie, anticipi, cedolini, motori provvigionali e ruoli su misura',
      es: 'Personal, ausencias, anticipos, nóminas, motor de comisiones y roles personalizados',
    },
    description: {
      de: 'Verwalten Sie Personaldaten, Abteilungen, Urlaube, Vorschüsse und Vertriebsprovisionen zentral und verknüpfen Sie Rollen direkt mit Modulrechten und Datenschutz.',
      it: 'Gestisci personale, reparti, ferie, anticipi e provvigioni in un unico spazio e collega i ruoli personalizzati ai permessi di modulo e visibilità.',
      es: 'Administra empleados, departamentos, permisos, anticipos y comisiones en un solo lugar, y vincula cada rol personalizado con sus permisos y nivel de privacidad.',
    },
    subSections: {
      de: ['Mitarbeiter', 'Abteilungen', 'Gehalt & Provisionen', 'Urlaub', 'Vorschüsse', 'Rollen & Rechte'],
      it: ['Dipendenti', 'Reparti', 'Paghe e Provvigioni', 'Ferie', 'Anticipi', 'Ruoli e Permessi'],
      es: ['Empleados', 'Departamentos', 'Nómina y Comisiones', 'Ausencias', 'Anticipos', 'Roles y Accesos'],
    },
    capabilities: {
      de: [
        '3 Vergütungsmodelle: Fixgehalt, Fix + Provision oder reine Provision auf bestätigte Verkäufe',
        'Fester Satz, progressive Staffel oder rückwirkende Staffelprovision',
        'Druckfertige Abrechnungen, Urlaubsanträge und automatischer Vorschussabzug',
        'Individuelle Rollen mit Funktionsrechten und 3-Stufen-Datenschutz (eigen, Abteilung, alle)',
      ],
      it: [
        '3 modelli retributivi: Fisso, Fisso + Provvigioni o Solo Provvigioni sugli ordini confermati',
        'Percentuale fissa, scaglioni marginali progressivi o retroattivi',
        'Cedolini stampabili, gestione ferie/malattia/smart working e detrazione automatica anticipi',
        'Ruoli su misura con permessi di funzione e visibilità a 3 livelli (proprio, reparto, tutti)',
      ],
      es: [
        '3 modelos: Fijo, Fijo + Comisión o Solo Comisión ligados a ventas confirmadas',
        'Porcentaje fijo, tramos marginales progresivos o tramos retroactivos',
        'Nóminas imprimibles, control de ausencias y descuento automático de anticipos',
        'Roles personalizados con permisos por módulo y privacidad en 3 niveles',
      ],
    },
  },
  website: {
    name: {
      de: 'Website, 5-Theme-Shop & Kundenportal',
      it: 'Sito Web, Store 5 Temi e Portale Clienti',
      es: 'Web, Tienda de 5 Temas y Portal de Clientes',
    },
    shortName: { de: 'Shop & Portal', it: 'Store e Portale', es: 'Tienda y Portal' },
    tagline: {
      de: 'Onlineshop direkt am Live-Lager, 5 Themes, Blog, SEO und Kundenportal',
      it: 'Store online sincronizzato al magazzino live, 5 temi, blog, SEO e Portale Clienti',
      es: 'Tienda online conectada al stock en vivo, 5 temas, blog, SEO y Portal de Clientes',
    },
    editionNote: {
      de: 'Enthalten in Cloud & Enterprise',
      it: 'Incluso in Cloud ed Enterprise',
      es: 'Incluido en Cloud y Enterprise',
    },
    description: {
      de: 'Starten Sie Website und Onlineshop auf Ihrer eigenen Domain mit 5 fertigen Themes – ganz ohne Plugins. Preise und Bestände kommen live aus dem Lager, und Kunden geben Angebote im Portal frei.',
      it: 'Lancia sito e store sul tuo dominio con 5 temi integrati e zero plugin. Prezzi e giacenze si aggiornano live dal magazzino e i clienti approvano preventivi e pagano dal portale.',
      es: 'Publica tu web y tienda en tu propio dominio con 5 temas integrados y sin plugins. Precios y stock se actualizan en vivo desde Inventario y los clientes aprueban y pagan en su portal.',
    },
    subSections: {
      de: ['5 Themes', 'Seitenbaukasten', 'Live-Lager-Shop', 'Blog & Bewertungen', 'SEO & Domain', 'Kundenportal'],
      it: ['5 Temi', 'Page Builder', 'Store Live Stock', 'Blog e Recensioni', 'SEO e Dominio', 'Portale Clienti'],
      es: ['5 Temas', 'Constructor Web', 'Tienda Stock Live', 'Blog y Reseñas', 'SEO y Dominio', 'Portal Clientes'],
    },
    capabilities: {
      de: [
        '5 integrierte Themes: Minimal Studio, Editorial Retail, B2B-Großhandelskatalog, Luxury Atelier Dark, Artisan & Organic',
        'Jede Online-Bestellung aktualisiert Vertrieb, Lager und Buchhaltung automatisch',
        'Integrierter Blog, verifizierte Kundenbewertungen, technisches SEO und eigene Domains',
        'Kundenportal für Angebotsfreigaben, Auftrags- oder Projektstatus sowie Stripe- und PayPal-Zahlungen',
      ],
      it: [
        '5 temi integrati: Minimal Studio, Editorial Retail, Catalogo B2B, Luxury Atelier Dark, Artisan & Organic',
        'Ogni ordine online aggiorna automaticamente Vendite, Magazzino e Contabilità',
        'Blog integrato, recensioni verificate, metadati SEO tecnici e domini personalizzati',
        'Portale Clienti per approvare preventivi, seguire ordini o progetti e pagare con Stripe o PayPal',
      ],
      es: [
        '5 temas integrados: Minimal Studio, Editorial Retail, Catálogo B2B, Luxury Atelier Dark, Artisan & Organic',
        'Cada pedido online actualiza Ventas, Inventario y Contabilidad automáticamente',
        'Blog integrado, reseñas verificadas, metadatos SEO técnicos y dominios propios',
        'Portal de Clientes para aprobar presupuestos, seguir pedidos o proyectos y pagar con Stripe o PayPal',
      ],
    },
  },
  marketing: {
    name: {
      de: 'Marketing-Kampagnen & Lead-Formulare',
      it: 'Campagne Marketing e Moduli Lead',
      es: 'Campañas de Marketing y Formularios',
    },
    shortName: { de: 'Marketing & Leads', it: 'Marketing e Lead', es: 'Marketing y Leads' },
    tagline: {
      de: 'Kampagnen-ROI messen und Website-Anfragen direkt ins CRM leiten',
      it: 'Misura il ROI delle campagne e porta ogni richiesta web direttamente nel CRM',
      es: 'Mide el retorno de campañas y envía formularios web directo al CRM',
    },
    description: {
      de: 'Bewerten Sie die Leistung Ihrer Kampagnen und binden Sie Lead-Formulare auf Ihrer Website ein, sodass jede Anfrage direkt im CRM landet und eine Nachfassung auslöst.',
      it: 'Valuta le performance delle campagne e integra moduli di contatto sul sito affinché ogni richiesta entri nel CRM e avvii subito un follow-up.',
      es: 'Evalúa el rendimiento de tus campañas e inserta formularios en tu web para que cada consulta llegue al CRM y active un seguimiento inmediato.',
    },
    subSections: {
      de: ['Kampagnen & ROI', 'Lead-Formulare', 'Öffentliche Lead-API', 'Auto-Follow-up'],
      it: ['Campagne e ROI', 'Moduli Lead', 'API Lead pubblica', 'Follow-up automatico'],
      es: ['Campañas y ROI', 'Formularios Lead', 'API de Leads', 'Seguimiento automático'],
    },
    capabilities: {
      de: [
        'Kampagnen, Kanäle und Conversion bis zum gewonnenen Abschluss verfolgen',
        'Kontakt- und Demo-Formulare direkt bereitstellen ohne Drittanbieter-Tools',
        'Jede Einsendung erstellt eine Kundenakte und weist sofort eine Follow-up-Aufgabe zu',
      ],
      it: [
        'Traccia campagne, canali e come le richieste si trasformano in vendite concluse',
        'Ospita moduli di contatto e richiesta demo nativamente senza strumenti esterni',
        'Trasforma ogni invio in un profilo CRM e crea subito l’attività di ricontatto',
      ],
      es: [
        'Rastrea campañas, canales y cómo las consultas se convierten en cierres',
        'Aloja formularios de contacto y demo de forma nativa sin herramientas externas',
        'Convierte cada envío en un perfil CRM y dispara tareas de seguimiento al instante',
      ],
    },
  },
  automation: {
    name: {
      de: 'Workflow-Automatisierung & Webhooks',
      it: 'Automazione Flussi e Webhook',
      es: 'Automatización de Flujos y Webhooks',
    },
    shortName: { de: 'Automatisierung', it: 'Automazioni', es: 'Automatización' },
    tagline: {
      de: '5 Auslöser, 3 Aktionen, 1-Klick-Testlauf und vollständiges Ausführungsprotokoll',
      it: '5 trigger, 3 azioni, test in 1 clic e storico completo delle esecuzioni',
      es: '5 disparadores, 3 acciones, prueba en 1 clic e historial completo de ejecuciones',
    },
    description: {
      de: 'Automatisieren Sie wiederkehrende Übergaben: Bei Auftragsbestätigung, bezahlter Rechnung, niedrigem Bestand oder neuem Lead werden Meldungen, Aufgaben oder Webhooks an n8n, Zapier oder Slack ausgelöst.',
      it: 'Automatizza i passaggi ripetitivi: quando un ordine è confermato, una fattura è pagata, la scorta cala o arriva un lead, invia avvisi, crea attività o lancia webhook verso n8n, Zapier o Slack.',
      es: 'Automatiza traspasos repetitivos: cuando se confirma un pedido, se cobra una factura, baja el stock o entra un lead, envía alertas, crea tareas o dispara webhooks a n8n, Zapier o Slack.',
    },
    subSections: {
      de: ['5 Auslöser', '3 Aktionen', '1-Klick-Testlauf', 'Verlauf'],
      it: ['5 Trigger', '3 Azioni', 'Test 1 clic', 'Storico esecuzioni'],
      es: ['5 Disparadores', '3 Acciones', 'Prueba 1 clic', 'Historial'],
    },
    capabilities: {
      de: [
        '5 Auslöser: order.confirmed, deal.won, invoice.paid, stock.low und lead.captured',
        '3 Aktionen: In-App-Benachrichtigung, Projektaufgabe und JSON-Webhook (n8n, Zapier, Slack)',
        'Jede Regel per Klick testen und die gesamte Ausführungshistorie prüfen',
      ],
      it: [
        '5 trigger: order.confirmed, deal.won, invoice.paid, stock.low e lead.captured',
        '3 azioni: notifica in-app, attività di progetto e webhook JSON (n8n, Zapier, Slack)',
        'Testa ogni regola con un clic e consulta lo storico completo delle esecuzioni',
      ],
      es: [
        '5 disparadores: order.confirmed, deal.won, invoice.paid, stock.low y lead.captured',
        '3 acciones: notificación in-app, tarea de proyecto y webhook JSON (n8n, Zapier, Slack)',
        'Prueba cualquier regla con un clic y revisa su historial completo de ejecuciones',
      ],
    },
  },
  files: {
    name: { de: 'Zentrales Dateiarchiv', it: 'Archivio File Centrale', es: 'Archivo Central de Documentos' },
    shortName: { de: 'Dateiarchiv', it: 'Archivio File', es: 'Archivo de Documentos' },
    tagline: {
      de: 'Strukturierte Ordner und Anhänge verknüpft mit Kunden, Verträgen und Aufträgen',
      it: 'Cartelle ordinate e allegati collegati a clienti, contratti e ordini',
      es: 'Carpetas organizadas y adjuntos vinculados a clientes, contratos y pedidos',
    },
    description: {
      de: 'Bewahren Sie signierte PDFs, Produktbilder, Belege und Kundendokumente zentral auf – lokal auf der Festplatte oder im S3-kompatiblen Objektspeicher.',
      it: 'Conserva PDF firmati, foto prodotto, ricevute e documenti cliente in un unico archivio ordinato, su disco locale o storage compatibile S3.',
      es: 'Guarda PDFs firmados, fotos de productos, recibos y documentos de clientes en un archivo ordenado, en disco local o almacenamiento compatible con S3.',
    },
    subSections: {
      de: ['Ordner & Versionen', 'Datensatz-Anhänge', 'Lokal oder S3'],
      it: ['Cartelle e Versioni', 'Allegati alle schede', 'Disco locale o S3'],
      es: ['Carpetas y Versiones', 'Adjuntos en registros', 'Disco local o S3'],
    },
    capabilities: {
      de: [
        'Dateien direkt an Kundenakten, Verträge, Projekte, Rechnungen und Produkte anhängen',
        'Lokaler Speicher auf Desktop/Self-Hosted und S3-kompatibler Speicher in der Cloud',
        'Jeder Dateidownload berücksichtigt Benutzerrechte und 3-Stufen-Datenschutz',
      ],
      it: [
        'Allega file direttamente a schede CRM, contratti, progetti, fatture e prodotti',
        'Archiviazione locale su Desktop/Self-Hosted e storage S3 in Cloud',
        'Ogni download rispetta permessi utente e visibilità dei dati',
      ],
      es: [
        'Adjunta archivos directo a perfiles CRM, contratos, proyectos, facturas y productos',
        'Almacenamiento local en Escritorio/Self-Hosted y S3 en Cloud',
        'Cada descarga respeta los permisos de usuario y el alcance de datos',
      ],
    },
  },
  'ai-mcp': {
    name: { de: 'KI-Copilot & MCP-Server', it: 'AI Copilot e Server MCP', es: 'AI Copilot y Servidor MCP' },
    shortName: { de: 'KI-Copilot & MCP', it: 'AI Copilot e MCP', es: 'AI Copilot y MCP' },
    tagline: {
      de: 'Fragen stellen und Aktionen im Rahmen Ihrer Rechte ausführen – plus 6 MCP-Tools',
      it: 'Fai domande o esegui azioni nel rispetto dei permessi, più 6 strumenti MCP',
      es: 'Consulta datos o ejecuta acciones dentro de tus permisos, más 6 herramientas MCP',
    },
    editionNote: {
      de: 'KI-Copilot in Cloud · MCP-Server in Enterprise',
      it: 'AI Copilot in Cloud · Server MCP in Enterprise',
      es: 'AI Copilot en Cloud · Servidor MCP en Enterprise',
    },
    description: {
      de: 'Fragen Sie in natürlicher Sprache nach offenen Rechnungen, Kontoständen oder Beständen – oder erstellen Sie Angebote, Deals, Aufträge und Aufgaben. Jede Anfrage hält strikt die Benutzerrechte ein und wird protokolliert.',
      it: 'Chiedi in linguaggio naturale fatture scadute, liquidità o scorte – oppure crea preventivi, trattative, ordini e attività. Ogni operazione rispetta i permessi dell’utente ed è tracciata nel log di audit.',
      es: 'Pregunta en lenguaje natural por facturas vencidas, liquidez o inventario —o crea presupuestos, oportunidades, pedidos y tareas. Cada acción respeta los permisos y queda auditada.',
    },
    subSections: {
      de: ['10 Lese-Werkzeuge', '8 Aktions-Werkzeuge', 'Strikte Rechte', '6-Tool-MCP-Server'],
      it: ['10 Strumenti di lettura', '8 Strumenti operativi', 'Permessi rigorosi', 'Server MCP a 6 strumenti'],
      es: ['10 Herramientas de lectura', '8 Herramientas de acción', 'Permisos estrictos', 'Servidor MCP (6 tools)'],
    },
    capabilities: {
      de: [
        '10 Lese-Tools für Übersicht, Kunden, Deals, Aufträge, Lager, Projekte, Finanzen, Kasse und Verträge',
        '8 Aktions-Tools zum Anlegen von Kunden, Deals, Notizen, Aufgaben, Angeboten, Ausgaben und Aufträgen',
        '3-Stufen-Datenschutz (eigen, Abteilung, alle) gilt für jede KI-Abfrage; jede Aktion wird im Audit-Log erfasst',
        '6-Tool-MCP-Server mit begrenzten API-Schlüsseln für Claude Desktop, Cursor und eigene Agenten',
      ],
      it: [
        '10 strumenti di lettura su dashboard, clienti, trattative, ordini, magazzino, progetti, finanza, tesoreria e contratti',
        '8 strumenti operativi per creare clienti, trattative, note, attività, preventivi, spese e ordini di vendita',
        'La visibilità a 3 livelli si applica a ogni richiesta AI e ogni azione viene registrata nel log di audit',
        'Server MCP a 6 strumenti con chiavi API mirate per Claude Desktop, Cursor e agenti personalizzati',
      ],
      es: [
        '10 herramientas de lectura sobre resumen, clientes, oportunidades, pedidos, stock, proyectos, finanzas y contratos',
        '8 herramientas de acción para crear clientes, oportunidades, notas, tareas, presupuestos, gastos y pedidos',
        'La privacidad en 3 niveles aplica a cada consulta de IA y toda acción se registra en el registro de auditoría',
        'Servidor MCP de 6 herramientas con claves API con permisos para Claude Desktop, Cursor y agentes propios',
      ],
    },
  },
  'settings-platform': {
    name: {
      de: 'Sicherheit, Workspaces & Übersetzungs-Studio',
      it: 'Sicurezza, Workspace e Studio Traduzioni',
      es: 'Seguridad, Espacios y Estudio de Traducción',
    },
    shortName: { de: 'Sicherheit & Studio', it: 'Sicurezza e Studio', es: 'Seguridad y Estudio' },
    tagline: {
      de: 'API-Schlüssel, Audit-Log, E-Mail-Vorlagen und Workspace-Transfer',
      it: 'Chiavi API, log di audit, template email personalizzati e trasferimento workspace',
      es: 'Claves API, registro de auditoría, plantillas de correo y transferencia de espacio',
    },
    description: {
      de: 'Trennen Sie jede Gesellschaft oder Filiale sauber, verfolgen Sie sensible Änderungen im Audit-Log, verwalten Sie API-Schlüssel, wechseln Sie zwischen Desktop und Cloud und passen Sie Begriffe im Übersetzungs-Studio an.',
      it: 'Mantieni separati società e filiali, traccia le modifiche sensibili nel log di audit, gestisci chiavi API, sposta i dati tra Desktop e Cloud e personalizza i testi nello Studio Traduzioni.',
      es: 'Separa limpiamente cada empresa o sucursal, audita cambios sensibles, gestiona claves API, mueve datos entre Escritorio y Cloud y adapta la terminología en el Estudio de Traducción.',
    },
    subSections: {
      de: ['Workspace-Trennung', 'Audit-Log', 'API-Schlüssel', 'Transfer Desktop ↔ Cloud', 'Übersetzungs-Studio'],
      it: ['Isolamento Workspace', 'Log di Audit', 'Chiavi API', 'Trasferimento Desktop ↔ Cloud', 'Studio Traduzioni'],
      es: ['Aislamiento de Espacios', 'Auditoría', 'Claves API', 'Transferencia Escritorio ↔ Cloud', 'Estudio de Traducción'],
    },
    capabilities: {
      de: [
        'Strikte Trennung zwischen Unternehmen und Standorten mit verschlüsselten Zugangsdaten und signierten Sitzungen',
        'Audit-Log protokolliert Rollenänderungen, Buchungen, Scheck-Updates, API-Schlüssel und KI-Aktionen',
        'API-Schlüssel mit klaren Rechten per Klick erstellen oder widerrufen und SMTP-E-Mails anpassen',
        'Live-Übersetzungs-Studio für eigene Begriffe sowie integrierter Desktop ↔ Cloud-Transfer',
      ],
      it: [
        'Separazione rigorosa tra società e filiali con credenziali cifrate e sessioni firmate',
        'Il log di audit registra cambi ruolo, scritture contabili, assegni, chiavi API e azioni AI',
        'Crea o revoca chiavi API con permessi mirati in un clic e personalizza i modelli email SMTP',
        'Studio Traduzioni live per terminologia aziendale e trasferimento integrato Desktop ↔ Cloud',
      ],
      es: [
        'Separación estricta entre empresas y sedes con credenciales cifradas y sesiones firmadas',
        'El registro de auditoría guarda cambios de roles, asientos, cheques, claves API y acciones de IA',
        'Crea o revoca claves API con permisos específicos en un clic y personaliza plantillas SMTP',
        'Estudio de Traducción en vivo para términos propios y transferencia integrada Escritorio ↔ Cloud',
      ],
    },
  },
};

export const EU_FAQ_ITEMS: Record<string, { question: EuText; answer: EuText }> = {
  'cloud-free-trial': {
    question: {
      de: 'Was ist der Unterschied zwischen Start, Pro (LAN) und Cloud?',
      it: 'Qual è la differenza tra Start, Pro (LAN) e Cloud?',
      es: '¿Cuál es la diferencia entre Start, Pro (LAN) y Cloud?',
    },
    answer: {
      de: 'Start ist dauerhaft kostenlos für 1 lokalen Platz. Pro (LAN) ist eine dauerhafte Einmalzahlung für 10 bis 25 Personen im Büronetzwerk (inkl. 1 Jahr Updates & Support, danach optional 25 %/Jahr) ohne Sperrung. Cloud (10–500 Plätze) ist ein monatliches/jährliches Abo; Cloud-Sync, KI-Copilot und Onlineshop sind separate Add-ons.',
      it: 'Start è gratis per sempre per 1 utente locale. Pro (LAN) è una licenza perpetua una tantum per 10–25 colleghi in ufficio (1 anno di aggiornamenti incl., poi rinnovo opzionale 25%/anno) che non si blocca mai. Cloud (10–500 utenti) è un abbonamento; sincronizzazione cloud, AI e store online sono servizi separati.',
      es: 'Start es gratis para siempre para 1 usuario local. Pro (LAN) es una licencia perpetua de pago único para 10–25 puestos en red local (1 año de actualizaciones incl., luego 25 %/año opcional) que nunca se bloquea. Cloud (10–500) es suscripción; sincronización cloud, IA y tienda son independientes.',
    },
  },
  'offline-db': {
    question: {
      de: 'Ist die Desktop-Version wirklich kostenlos und offline nutzbar?',
      it: 'La versione Desktop è davvero gratuita e utilizzabile offline?',
      es: '¿La versión de escritorio es realmente gratis y funciona sin internet?',
    },
    answer: {
      de: 'Ja. Start läuft lokal auf Windows, macOS und Linux ohne Internetverbindung und ohne Zeitlimit für 1 Benutzer. Für Teams im Büro gibt es die dauerhafte Pro (LAN)-Lizenz für 10 bis 25 Plätze. Bestehende v1.0.9-Installationen mit 2–3 Benutzern behalten ihren Bestandsschutz.',
      it: 'Sì. Start funziona in locale su Windows, macOS e Linux senza internet e senza limiti di tempo per 1 utente. Per i team in ufficio è disponibile la licenza perpetua Pro (LAN) da 10 a 25 posti. Le installazioni v1.0.9 esistenti con 2–3 utenti mantengono i propri posti acquisiti.',
      es: 'Sí. Start funciona en local en Windows, macOS y Linux sin conexión a internet ni límite de tiempo para 1 usuario. Para equipos de oficina está la licencia perpetua Pro (LAN) de 10 a 25 usuarios. Las instalaciones existentes de v1.0.9 con 2–3 usuarios mantienen sus plazas.',
    },
  },
  'office-lan': {
    question: {
      de: 'Wie funktioniert Pro (LAN) – und was passiert ohne Verlängerung?',
      it: 'Come funziona Pro (LAN) e cosa succede senza rinnovo?',
      es: '¿Cómo funciona Pro (LAN) y qué ocurre si no renuevo?',
    },
    answer: {
      de: 'Aktivieren Sie Ihre dauerhafte Pro (LAN)-Lizenz auf einem Büro-PC und schalten Sie den Host-Modus ein. Bis zu 25 Teammitglieder arbeiten über lokales WLAN oder Ethernet ohne Internet zusammen. Nach Jahr 1 ist die Verlängerung für Updates & Support (25 %/Jahr) optional – ohne Verlängerung laufen App und LAN dauerhaft auf dieser Version weiter.',
      it: 'Attiva la licenza perpetua Pro (LAN) su un PC d’ufficio e abilita la modalità Host. Fino a 25 colleghi lavorano su Wi-Fi o cavo locale senza internet. Dopo il primo anno il rinnovo per aggiornamenti e supporto (25%/anno) è opzionale: senza rinnovo app e rete LAN restano attive per sempre.',
      es: 'Activa tu licencia perpetua Pro (LAN) en un equipo de oficina y enciende el modo anfitrión. Hasta 25 compañeros trabajan en red local sin internet. Tras el primer año la renovación de actualizaciones y soporte (25 %/año) es opcional: si no renuevas, la app y la red LAN siguen funcionando para siempre.',
    },
  },
  'cloud-offline-migration': {
    question: {
      de: 'Kann ich meine Daten später zwischen Desktop und Cloud übertragen?',
      it: 'Posso spostare i dati tra Desktop e Cloud in un secondo momento?',
      es: '¿Puedo mover mis datos entre Escritorio y Cloud más adelante?',
    },
    answer: {
      de: 'Ja. Über die integrierte Transfer-Funktion in den Einstellungen verschieben Sie Ihren gesamten Arbeitsbereich – Kunden, Aufträge, Buchhaltung, Lager und Dateien – jederzeit zwischen Desktop und Cloud.',
      it: 'Sì. Gli strumenti di trasferimento integrati nelle Impostazioni ti permettono di spostare l’intero workspace – clienti, ordini, contabilità, magazzino e file – tra Desktop e Cloud quando vuoi.',
      es: 'Sí. Las herramientas de transferencia integradas en Configuración permiten mover todo tu espacio —clientes, pedidos, contabilidad, inventario y archivos— entre Escritorio y Cloud en cualquier momento.',
    },
  },
  'row-level-privacy': {
    question: {
      de: 'Kann ich Vertriebsmitarbeiter und Abteilungsleiter auf ihre eigenen Daten beschränken?',
      it: 'Posso limitare venditori e responsabili di reparto ai propri dati?',
      es: '¿Puedo restringir a comerciales y jefes de departamento a sus propios datos?',
    },
    answer: {
      de: 'Ja. Legen Sie pro Rolle oder Mitarbeiter fest, ob nur eigene Datensätze, die eigene Abteilung oder das gesamte Unternehmen sichtbar sind. Das gilt serverseitig für Listen, Aufgaben, Suche, Exporte und den KI-Copilot.',
      it: 'Sì. Imposta per ogni ruolo o collaboratore la visibilità sui soli record propri, sul proprio reparto o sull’intera azienda. Il controllo è applicato lato server su elenchi, attività, ricerca, export e AI Copilot.',
      es: 'Sí. Configura cada rol o miembro para ver solo sus registros, su departamento o toda la empresa. Se aplica en servidor en listas, tareas, búsqueda, exportaciones y AI Copilot.',
    },
  },
  'tasks-calendar': {
    question: {
      de: 'Bietet Brandyar Aufgaben und einen Kalender für Kunden-Wiedervorlagen?',
      it: 'Brandyar include attività e calendario per i follow-up clienti?',
      es: '¿Brandyar incluye tareas y calendario para seguimientos de clientes?',
    },
    answer: {
      de: 'Ja. Das Aufgabenmodul vereint tägliche To-dos, Kunden-Wiedervorlagen, Deals, Verträge und Projektaufgaben in Liste, Kanban und einem farbcodierten Kalender – inklusive „Von mir delegiert“ und Echtzeit-Sync.',
      it: 'Sì. Il modulo Attività riunisce compiti giornalieri, follow-up clienti, trattative, contratti e progetti in Lista, Kanban e Calendario a colori – con vista «Delegati da me» e sincronizzazione live.',
      es: 'Sí. Tareas reúne pendientes diarios, seguimientos de clientes, oportunidades, contratos y proyectos en Lista, Kanban y un Calendario por colores, con «Delegados por mí» y sincronización en vivo.',
    },
  },
  'double-entry-accounting': {
    question: {
      de: 'Enthält Brandyar echte doppelte Buchführung oder nur Rechnungserstellung?',
      it: 'Include una vera contabilità in partita doppia o solo fatturazione?',
      es: '¿Incluye contabilidad real de partida doble o solo facturación?',
    },
    answer: {
      de: 'Vollständige doppelte Buchführung in 12 Werkzeugen: Kontenrahmen, Hauptbuch, Bank-/Kassen-/POS-Verwaltung, Schecks in 6 Status, Eingangsrechnungen, Ausgaben, GuV, Bilanz und Cashflow – plus Direktrechnungen ohne Produktkatalog.',
      it: 'Partita doppia completa in 12 strumenti: piano dei conti, libro mastro, tesoreria banca/cassa/POS, assegni a 6 stati, fatture fornitori, spese, conto economico, stato patrimoniale e flussi di cassa – oltre alla fatturazione diretta senza catalogo.',
      es: 'Contabilidad completa de partida doble en 12 herramientas: plan contable, libro mayor, tesorería banco/caja/TPV, cheques en 6 estados, facturas de proveedor, gastos, PyG, Balance y Flujo de caja, más facturación directa sin catálogo.',
    },
  },
  'tax-compliance': {
    question: {
      de: 'Wie werden Fremdwährungen, EU-USt, PEPPOL und internationale Standards unterstützt?',
      it: 'Come gestisce multi-valuta, IVA europea, PEPPOL e standard internazionali?',
      es: '¿Cómo gestiona multidivisa, IVA europeo, PEPPOL y normas internacionales?',
    },
    answer: {
      de: 'Brandyar unterstützt centgenaue Fremdwährungen mit automatischen Kursdifferenzen, EU-PEPPOL UBL XML, Reverse Charge, UAE TRN, KSA ZATCA QR sowie integrierte Stripe- und PayPal-Zahlungslinks.',
      it: 'Brandyar gestisce il multi-valuta al centesimo con differenze cambio automatiche, XML PEPPOL UE, Reverse Charge, UAE TRN, ZATCA QR e link di pagamento Stripe e PayPal integrati.',
      es: 'Brandyar admite multidivisa exacta con diferencias de cambio automáticas, XML PEPPOL UE, inversión del sujeto pasivo, UAE TRN, ZATCA QR y enlaces de pago Stripe y PayPal integrados.',
    },
  },
  'module-toggling': {
    question: {
      de: 'Wirkt die Oberfläche überladen, wenn ich nur wenige Module brauche?',
      it: 'L’interfaccia diventa affollata se mi servono solo pochi moduli?',
      es: '¿Resulta recargado si solo necesito unos pocos módulos?',
    },
    answer: {
      de: 'Nein. Wählen Sie beim Start eine von 5 Vorlagen und schalten Sie einzelne Module jederzeit ein oder aus, ohne dass Daten verloren gehen.',
      it: 'No. Scegli uno dei 5 modelli iniziali durante la configurazione e attiva o nascondi i singoli moduli quando vuoi senza perdere alcun dato.',
      es: 'No. Elige una de las 5 plantillas al empezar y activa o desactiva módulos individuales cuando quieras sin perder tus registros.',
    },
  },
  'storefront-no-plugins': {
    question: {
      de: 'Benötigt der Onlineshop WordPress oder zusätzliche Sync-Plugins?',
      it: 'Lo store online richiede WordPress o plugin di sincronizzazione?',
      es: '¿La tienda online necesita WordPress o plugins de sincronización?',
    },
    answer: {
      de: 'Nein. Der integrierte 5-Theme-Shop enthält Blog, Bewertungen, SEO und eigene Domains – direkt mit Lager und Buchhaltung synchronisiert, komplett ohne Plugins.',
      it: 'No. Lo store integrato a 5 temi include blog, recensioni, SEO e domini personalizzati, sincronizzato direttamente con magazzino e contabilità senza alcun plugin.',
      es: 'No. La tienda integrada de 5 temas incluye blog, reseñas, SEO y dominio propio, sincronizada directamente con tu inventario y contabilidad sin plugins.',
    },
  },
  'hr-commission': {
    question: {
      de: 'Wie funktioniert die Berechnung der Vertriebsprovisionen?',
      it: 'Come funziona il calcolo delle provvigioni di vendita?',
      es: '¿Cómo funciona el cálculo de comisiones de ventas?',
    },
    answer: {
      de: 'Definieren Sie Fixgehalt, Fix + Provision oder reine Provision mit festen oder gestaffelten Sätzen. Die Auszahlungen werden automatisch aus bestätigten Aufträgen für die Monatsabrechnung berechnet.',
      it: 'Imposta piani a stipendio fisso, fisso + provvigioni o solo provvigioni con aliquote fisse o a scaglioni. Gli importi si calcolano automaticamente dagli ordini confermati nei cedolini mensili.',
      es: 'Configura planes de fijo, fijo + comisión o solo comisión con tasas fijas o escalonadas. Los pagos se calculan automáticamente sobre pedidos confirmados en las nóminas mensuales.',
    },
  },
  'ai-security': {
    question: {
      de: 'Kann der KI-Copilot auf gesperrte Daten zugreifen?',
      it: 'L’AI Copilot può vedere dati riservati o non autorizzati?',
      es: '¿Puede el AI Copilot ver registros restringidos?',
    },
    answer: {
      de: 'Niemals. Alle 18 KI-Werkzeuge laufen exakt mit den Berechtigungen und dem 3-Stufen-Datenschutz des angemeldeten Benutzers, und jede Aktion wird protokolliert.',
      it: 'Mai. Tutti i 18 strumenti AI operano esattamente con i permessi e la visibilità a 3 livelli dell’utente connesso e ogni azione viene registrata.',
      es: 'Nunca. Las 18 herramientas de IA operan exactamente con los permisos y la privacidad en 3 niveles del usuario conectado, y cada acción queda registrada.',
    },
  },
  'api-mcp-selfhosted': {
    question: {
      de: 'Können wir Brandyar auf unserer eigenen Infrastruktur betreiben (Self-Hosted)?',
      it: 'Possiamo installare Brandyar sulla nostra infrastruttura (Self-Hosted)?',
      es: '¿Podemos alojar Brandyar en nuestra propia infraestructura (Self-Hosted)?',
    },
    answer: {
      de: 'Ja. Die Enterprise-Edition unterstützt Self-Hosted- oder individuelle Bereitstellungen samt maßgeschneiderten Integrationen. Kontaktieren Sie uns, um Ihre Anforderungen zu besprechen.',
      it: 'Sì. L’edizione Enterprise supporta installazioni self-hosted o personalizzate sulla tua infrastruttura insieme a integrazioni dedicate. Contattaci per valutare la soluzione migliore.',
      es: 'Sí. Enterprise permite despliegue propio o a medida adaptado a tu organización junto con integraciones personalizadas. Contáctanos para revisar tu caso.',
    },
  },
};
