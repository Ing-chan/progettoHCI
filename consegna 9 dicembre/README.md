# SafeStep – Tether Space

## 1. Cos'è SafeStep

SafeStep è un'app pensata per ragazze e ragazzi dai 14 ai 17 anni, con l'obiettivo di aiutarli a riconoscere situazioni di adescamento online e contenuti modificati con l'intelligenza artificiale (IA), e a capire cosa fare quando una situazione online li mette a disagio.

L'app è organizzata in quattro aree:

- **Home:** mostra l'allenamento in corso, i badge e gli accessi rapidi alle storie e all'aiuto.
- **Allenati:** propone sfide a livelli su foto, profili social e chat simulate, con feedback sulle risposte e un confronto tra la sicurezza dichiarata e il risultato ottenuto.
- **Storie:** uno spazio anonimo e moderato in cui leggere esperienze di coetanei, esplorare testimonianze, anche in formato Reel, e condividere la propria esperienza.
- **Chiedi aiuto:** permette di trovare contatti utili, prepararsi a parlare con una persona di fiducia e ricevere suggerimenti da Passo, l'agente conversazionale dell'app.

## 2. Come accedere al prototipo

**Link al prototipo Figma:** [https://www.figma.com/proto/8mL7eEVe9fvsyogPsS2mOR/SafeStep-%E2%80%93-Prototipo--Tether-Space-?node-id=3-3&p=f&t=aX5jmZYpAQjDtDaP-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A3&show-proto-sidebar=1]

Aprire il prototipo e partire dalla Home. Per spostarsi tra le aree si può utilizzare la barra di navigazione in basso; nelle schermate interne è presente una freccia per tornare indietro. Il pulsante rosso «aiuto» permette di raggiungere l'area di supporto anche durante gli altri task.

Quando si accede a Chiedi aiuto viene mostrato un messaggio iniziale rassicurante, che è possibile saltare tramite il pulsante «Skip».

**Demo di Passo:** nel prototipo Figma è presente una chat di esempio statica. Per interagire realmente con l'agente conversazionale, cliccare sull'apposito pulsante nella schermata di Passo, che apre la demo esterna. Nell'app finale l'agente sarebbe integrato direttamente nell'applicazione.

Per informazioni più dettagliate in merito al progetto e all'utilizzo del prototipo vi rimandiamo alla documentazione euristica e alla documentazione dell'app:
- [Scarica Documento Valutazione Euristica (PDF)](Documento_valutazione_euristica.pdf?raw=true)
- [Scarica Documentazione Prototipo SafeStep (PDF)](documentazione_prototipo_SafeStep.pdf?raw=true)


## 3. Task sviluppati

### Task 01 – Allenarsi a riconoscere adescamento e deepfake (semplice)

**Scenario:** hai dieci minuti liberi e vuoi riprendere l'allenamento sulle foto da dove l'avevi lasciato.

**Obiettivo:** svolgere il livello 4 del percorso Foto, provare anche i percorsi Chat e Profili (livello 2) e confrontare la sicurezza iniziale con il risultato.

**Percorso:** Home → «Riprendi» → livello 4 → selezionare la sicurezza da 1 a 10 → «Inizia il livello» → selezionare e confermare la risposta → visualizzare il feedback e il risultato. Per gli altri due percorsi, accedere ad Allenati, scegliere Chat o Profili e svolgere il livello 2, indicando prima la propria sicurezza.

**Schermata finale:** Risultato.

### Task 02 – Leggere le storie dei coetanei e interagire (moderato)

**Scenario:** un ragazzo conosciuto online dice di avere amici in comune con te e ti chiede di non parlarne con i tuoi genitori. Vuoi sapere se è successo anche ad altri.

**Obiettivo:** trovare una storia sull'adescamento, leggere com'è andata a finire, lasciare una reazione ed esplorare le testimonianze.

**Percorso:** Storie → filtro «Adescamento» → storia «Aveva amici in comune, mi fidavo» → leggere «Com'è andata a finire» → lasciare una reazione («mi è successo» o «grazie»). Tornare alle storie, scegliere il filtro «Deepfake» e aprire una testimonianza. È possibile esplorare anche SafeStep Reels.

**Schermata finale:** dettaglio di una storia o di una testimonianza.

### Task 03 – Pubblicare la propria esperienza (complesso)

**Scenario:** qualche mese fa ti è successa una situazione simile e ne sei uscito. Vuoi raccontarla per aiutare altre persone, senza farti riconoscere.

**Obiettivo:** inviare una storia anonima alla moderazione, pubblicare una testimonianza audio o video e controllare lo stato dei propri contenuti.

**Percorso:** Storie → «Racconta la tua storia» → accettare le regole → scegliere categoria e piattaforma, indicare il periodo e compilare il racconto di esempio → controllare l'anteprima anonima → «Invia alla moderazione».

Accedere poi alla pubblicazione di una testimonianza, scegliere Audio o Video, decidere se collegarla a una storia già scritta e inviarla alla moderazione. I due percorsi di pubblicazione sono indipendenti. Accedere infine alla schermata dei propri racconti, dove sono riportati gli stati dei contenuti e le eventuali note del moderatore.

**Schermata finale:** riepilogo dei propri racconti.

### Task 04 – Chiedere aiuto (extra)

**Scenario:** la situazione descritta nel task 02 sta succedendo a te e non sai a chi dirlo.

**Obiettivo:** capire a chi chiedere aiuto e prepararsi a parlarne, oppure raggiungere un servizio di supporto con l'aiuto di Passo.

**Percorso:** accedere a «Chiedi aiuto» dalla barra di navigazione o dal pulsante rosso «aiuto» e selezionare «Per me». Da qui si possono esplorare due percorsi:

- **A chi rivolgersi:** le card permettono di trovare contatti diretti oppure di prepararsi a parlare con una persona di fiducia. Attraverso «Prepara cosa dire» si sceglie il destinatario (ad esempio mamma, papà o professore), si leggono le tre frasi suggerite, si può cambiare destinatario e utilizzare «Copia le frasi».
- **Passo:** selezionare «Scrivi a Passo» e, nella chat di esempio, «Parla con Telefono Azzurro». Si apre un pannello con le opzioni «Chiama il 19696» e «Scrivi in chat», la scelta se portare con sé un riepilogo e la possibilità di annullare. Per provare l'agente conversazionale è disponibile il pulsante che apre la demo interattiva esterna.

**Schermata finale:** pannello con le opzioni di contatto di Telefono Azzurro oppure «Ho parlato con un adulto».

## 4. Limiti del prototipo

Durante la valutazione è importante tenere presente che alcune funzionalità sono simulate:

| Funzionalità | Cosa si può provare nel prototipo |
| --- | --- |
| Allenamento | Sono rappresentati Foto livello 4, Chat livello 2 e Profili livello 2, a partire dall'ultima scelta di ciascun livello. Nell'app ogni livello prevede 10 elementi da riconoscere. Gli altri livelli non sono completamente sviluppati. |
| Sicurezza e risultati | Il selettore da 1 a 10 è utilizzabile in tutti e tre i percorsi. I punteggi sono simulati: il risultato varia in base alla sicurezza selezionata, mentre il numero di foto riconosciute è fisso. |
| Storie e Reel | I filtri Tutte, Adescamento e Deepfake utilizzano contenuti di esempio. La ricerca non è collegata a un archivio reale e i Reel non hanno un sistema reale di riproduzione. |
| Scrittura e testimonianze | Il testo del racconto è già compilato. L'inserimento libero di testo non è verificabile. Registrazione, alterazione della voce e oscuramento del volto sono simulati; il collegamento a una storia utilizza opzioni di esempio. |
| Anonimato e moderazione | Sono simulati attraverso anteprime, stati dei contenuti e note del moderatore. |
| Passo | Chat di esempio statica in Figma; demo conversazionale interattiva accessibile tramite l'apposito pulsante. |
| Contatti di supporto | Il passaggio al contatto è simulato: durante la valutazione non vengono effettuate chiamate reali. |

---

Documenti di riferimento: *Documentazione prototipo SafeStep* e *Documento valutazione euristica – Tether Space*.
