# SafeStep

**Chi c'è davvero dall'altra parte?**

> «Allena il tuo intuito digitale, confrontati in anonimato e trova il coraggio di chiedere aiuto, un passo alla volta»

SafeStep è un'app che allena i ragazzi di **14–17 anni** a riconoscere **adescamento online** e **deepfake**, con quiz e simulazioni a livelli su foto, profili e chat. Le storie anonime dei coetanei e un aiuto sempre visibile li accompagnano, se serve, fino a un adulto di cui si fidano.

Progetto del corso di **Fondamenti di HCI** · Politecnico di Milano · a.a. 2026/27
Team **Tether Space**

🌐 [Sito del progetto](https://ing-chan.github.io/progettoHCI/) · 🎨 [Prototipo Figma](https://www.figma.com/design/k9aigNzxDn4HPZTE686pwp/SafeStep-%E2%80%93-Prototipo--Tether-Space-?node-id=182-928) · 🧠 [Board di brainstorming (FigJam)](https://www.figma.com/board/h5qeOUDtYmo8IXP3xXTvIt/brainstorming?node-id=0-1)

---

## Indice

- [Il problema](#il-problema)
- [La soluzione](#la-soluzione)
- [Per chi: le personas](#per-chi-le-personas)
- [Task analizzati](#task-analizzati)
- [Il prototipo](#il-prototipo)
- [Processo e consegne](#processo-e-consegne)
- [Struttura del repository](#struttura-del-repository)
- [Team](#team)

---

## Il problema

Adescamento online e deepfake si incontrano nello stesso posto: le chat e i social che i ragazzi usano ogni giorno.

- **Adescamento (grooming)**: un adulto, spesso fingendosi coetaneo, costruisce online un rapporto di fiducia con un minore. Procede per fasi: lusinghe, segretezza, passaggio a un'app più privata, richiesta di foto, fino a pressione o ricatto.
- **Deepfake**: foto, video o audio generati o modificati con l'IA. Tra coetanei circolano soprattutto montaggi di immagini reali, usati per deridere, umiliare o ricattare.

### Cosa è emerso dal needfinding

| Evidenza | Fonte |
|---|---|
| **3 su 4** si sentono capaci di riconoscere un profilo falso o una foto IA, ma davanti a un dubbio **la metà non fa niente** | Questionario (104 ragazzi, 14–17 anni) |
| **62%** non saprebbe come agire se una foto falsa di sé iniziasse a circolare | Questionario |
| **35%** considera un deepfake di un coetaneo «un semplice scherzo» (dal 9% a 14 anni al 50% a 17) | Questionario |
| **17 su 96** non parlerebbe con nessuno di una conversazione che lo mette a disagio | Questionario |
| **6,6/10** la capacità dichiarata di riconoscere un falso, ma solo **53%** di risposte corrette al livello più difficile (contro il 93% dei livelli 0–1) | Focus group (23 studenti, 5 squadre) |
| Fiducia costruita nel tempo al posto della verifica: «se lo conosco da un po' ci può stare» | Chat analysis |

**Sentirsi capaci non basta.** SafeStep lavora nello spazio tra sicurezza percepita e competenza reale.

## La soluzione

Tre sezioni, più un aiuto sempre raggiungibile da ogni schermata.

| | Sezione | Cosa fa | Bisogni |
|---|---|---|---|
| 🎯 | **Allenati** | Quiz e simulazioni a livelli su foto, profili e chat. Si dichiara quanto ci si sente sicuri *prima*, si confronta con il risultato *dopo*, e ogni errore è seguito da una spiegazione e dalle conseguenze reali | B3+B6, B4+B9 |
| 📖 | **Leggi le storie** | Forum di storie anonime dei coetanei e di come sono andate a finire. Reazioni sì, commenti solo se moderati | B2, B8 |
| 🆘 | **Chiedi aiuto** | Sempre visibile: 112, contatti (adulto di fiducia, sportello psicologico, Telefono Azzurro, Polizia Postale), script su cosa dire, assistente «Passo» che indica a chi rivolgersi | B5+B7 |

**Principi trasversali:** spiegazione subito dopo l'errore · badge sì, classifica no · anonimato e moderazione · ogni livello si chiude con le conseguenze reali.

### Cosa SafeStep *non* fa

- non decide al posto tuo se una foto è falsa
- non legge le chat
- non avvisa i genitori

### Alternative scartate

| Idea | Perché no |
|---|---|
| Solo forum | Sicuro e fattibile, ma da solo non allena |
| Solo simulatore IA | Piace, ma senza storie e supporto lascia soli |
| Blocco automatico dei profili fake | Serve accesso alle piattaforme e toglie al ragazzo la scelta (e l'occasione di imparare) |
| Smartwatch, assistente vocale, visore VR/AR, bot dentro le chat | Schermo troppo piccolo / non allena l'occhio / costoso e poco diffuso / decide al posto del ragazzo |

### Perché un'app mobile (e non un sito)

1. Ci si allena **dove avviene il rischio**: lo smartphone, spesso letto di fretta e su schermo piccolo
2. Testimonianze in stile social, da scorrere come su TikTok o Instagram
3. Il touch abilita la manipolazione diretta: livelli, feedback immediato, «riprova il livello»
4. Microfono e chiamata integrati per registrare la propria storia e contattare l'aiuto

Una versione webapp (stesse sei sezioni, sidebar al posto della tab bar) è stata wireframata e confrontata, ma allenarsi su monitor grande crea un falso senso di sicurezza.

## Per chi: le personas

| Persona | Età | Bisogno | Scenario |
|---|---|---|---|
| **Sofia** *(primaria)* | 16 | **B3+B6** Capire chi c'è davvero dall'altra parte | Andrea le scrive da settimane, hanno amici in comune, le chiede di vedersi in Duomo da sola |
| **Tommaso** | 15 | **B4+B9** Avere un'idea realistica di quanto sa riconoscere un falso | Si dà 9/10, ma sui livelli difficili sbaglia spesso |
| **Chiara** | 17 | **B5+B7** Chiedere aiuto senza paura | Una compagna di banco è ricattata e le chiede di non dire nulla |
| **Lorenzo** | 17 | **B8** Capire quando una foto modificata smette di essere uno scherzo | Pubblica una foto IA di un compagno; la foto inizia a girare |

B1 (imparare facendo) e B2 (leggere le storie dei coetanei in anonimato) sono requisiti trasversali.

## Task analizzati

Analisi con HTA (Hierarchical Task Analysis), knowledge-based analysis e Task Description Hierarchy.

| # | Task | Complessità | Bisogni |
|---|---|---|---|
| 01 | Allenarsi a riconoscere adescamento e deepfake | Semplice | B3+B6, B4+B9 |
| 02 | Leggere le storie dei coetanei e interagire | Moderato | B2, B8 |
| 03 | Pubblicare la propria esperienza (form, anche con testimonianza) | Complesso | B2, B5+B7, B8 |
| 04 | Chiedere aiuto a un adulto o a un servizio di supporto | Extra | B5+B7 |

Paradigmi di interazione: **navigazione fluida** (forum a card, form a passi), **manipolazione diretta** (quiz touch), **linguaggio naturale** (assistente Passo).

## Il prototipo

Prototipo realizzato in **Figma**, con schermate per:

**Home · Allenati · Sfida foto · Sfida chat · Storie · Racconta · Chiedi aiuto**

- 🎨 [File di design](https://www.figma.com/design/k9aigNzxDn4HPZTE686pwp/SafeStep-%E2%80%93-Prototipo--Tether-Space-?node-id=182-928)
- ▶️ [Prototipo interattivo](https://www.figma.com/proto/k9aigNzxDn4HPZTE686pwp/SafeStep-%E2%80%93-Prototipo--Tether-Space-?node-id=3-3&p=f&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=3%3A3&show-proto-sidebar=1&page-id=0%3A1)
- 🧠 [Brainstorming e FigJam](https://www.figma.com/board/h5qeOUDtYmo8IXP3xXTvIt/brainstorming?node-id=0-1)

**Come provarlo:** apri il prototipo e naviga come farebbe un ragazzo di 15 anni: scegli un percorso in *Allenati*, apri una storia in *Storie*, compila il form in *Racconta*. Il pulsante *Aiuto* è sempre presente.

## Processo e consegne

Approccio **User-Centered Design**, dalla ricerca al prototipo.

| # | Tappa | Data | Stato |
|---|---|---|---|
| 1 | **Needfinding**: questionario (104 risposte), intervista di gruppo a 5 studentesse, intervista a un docente, analisi tematica | 12 ott 2026 | ✅ |
| 2 | **Refinement e focus**: focus group in classe (AI-made test, chat analysis, co-design), bisogni definitivi, personas, nome e value proposition | 26 ott 2026 | ✅ |
| 3 | **Task, storyboard e prototipi low-fidelity**: HTA, storyboard, wireframe app e webapp, scelta dell'app | 16 nov 2026 | ✅ |
| 4 | **Raffinamento del prototipo**: prototipo interattivo a media fedeltà, documento sulle scelte di design, guida per i valutatori | 9 dic 2026 | 🔄 in corso |
| 5 | **Valutazione euristica**: valutazione da parte di un altro gruppo con le euristiche di Nielsen | — | ⏳ |
| 6 | **Prototipo finale** | — | ⏳ |

### Metodi usati

Questionario online · interviste semi-strutturate · focus group · co-design (framework *tell–make–enact*, Akach, Osanjo e Maina, 2021) · analisi tematica · initial mapping · personas e scenari · HTA · storyboard · wireframing · brainstorming con voto e metodo delle quattro categorie.

## Struttura del repository

```
progettoHCI/
├── Consegna 12 ottobre/     # Needfinding (presentazione + analisi dati)
├── Consegna 26 ottobre/     # Refinement e focus (presentazione, esercizi in classe, analisi tematica)
├── Consegna 16 novembre/    # Task, storyboard e prototipi low-fidelity
├── consegna 9 dicembre/     # Raffinamento del prototipo
└── README.md
```

## Team

**Tether Space** · studenti di Ingegneria Informatica, Politecnico di Milano

Nicolò Diana · Miriam Awad · Daniele Di Girolamo · Margherita Nerozzi · Roberto Fasano · Samuele Celedi

---

*Progetto didattico per il corso di Fondamenti di HCI (Politecnico di Milano, a.a. 2026/27). Tutte le persone e le storie citate sono personas e scenari di design, non persone reali.*
