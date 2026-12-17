(() => {
  const handCheck = 'Tommelfingrene op, håndleddene lige og albuerne bløde.';
  const footCheck = 'Fodballen i bøjlen, tæerne naturligt frem og hælene lidt lavere.';
  const positionCheck = handCheck + ' ' + footCheck;
  const handTip = 'Tommelfingre op, bløde albuer.';
  const footTip = 'Tæer naturligt frem, hælene lidt lavere.';
  const rhythmTip = 'Hvis Balina kender det, så giv et par bløde tungeklik i den takt, hun allerede går i.';

  const chapters = [
    ['Opvarmning og opstilling', [
      ['Hej, og velkommen.', 2.5],
      ['Find en lige sti, hvor I kan skridte roligt frem.', 5],
      ['Giv Balina lidt mere tøjle, så hun kan strække halsen.', 1.5],
      ['Og lad hende finde sin egen rytme.', 2],
      ['Skridt bare videre, mens I begge falder til ro.', 60],
      ['Tænk på, hvor du kigger hen.', 2],
      ['Lad blikket glide frem ad stien.', 3],
      ['Tag så en rolig indånding.', 3],
      ['Og mærk, hvordan skuldrene kan falde lidt, når du puster ud.', 25],
      ['Bliv ved med at trække vejret roligt. Lad skuldrene blive tunge.', 30],
      [positionCheck, 12],
      ['Mærk efter, hvor benene ligger. Hvis de er gledet frem, så slip lidt i hoften, og lad dem finde tilbage under dig. Forestil dig, at øre, skulder, hofte og hæl ligger nogenlunde på linje.', 70],
      ['Lad knæene blive bløde, og mærk, hvordan Balinas skridt bevæger dit bækken. Prøv bare at følge med. Læg mærke til, hvordan den ene hofte løfter sig, og så den anden.', 75],
      ['Bliv lidt i den samme rytme. Kig frem, og lad Balina skridte videre, mens du mærker efter, om du kan sidde lidt mere afslappet.', 85],
    ]],
    ['Kropsbevidsthed og balance', [
      ['Når du er klar, kan du tage tøjlen lidt kortere, til du har en blød kontakt. Kig stadig frem. Kan du mærke under sædet, hvornår Balina træder frem med det ene bagben, og hvornår hun træder frem med det andet?', 55, false, handTip],
      ['Bliv ved et øjeblik. Se, om du kan fange rytmen igen, mens skuldrene får lov til at hvile.', 50],
      ['Mærk nu, om benene kan hænge lidt tungere, mens fødderne bliver i bøjlerne. Giv plads i knæene, så hofterne stadig kan følge skridten.', 75, false, footTip],
      ['På en lige, overskuelig strækning kan du prøve at lette dig fra sadlen. Fold lidt i hoften, og find balancen over bøjlerne. Bliv der et øjeblik.', 8],
      ['Sæt dig så stille ned igen, og lad Balina skridte videre, mens du får vejret roligt.', 75],
      ['Find fodballen i bøjlen, og lad hælen synke lidt. Når du er klar, så læn dig lidt frem fra hoften, og løft dig lige fri af sadlen. Se frem ad stien.', 8],
      ['Kom blødt tilbage i sadlen. Mærk efter, om benene falder lidt roligere på plads denne gang.', 90],
    ]],
    ['Tempo og overgange', [
      ['Nu prøver vi at forkorte skridten lidt. Pust ud, ret dig let op, og gør bevægelsen i sædet mindre. Luk blidt om tøjlen, og giv efter, så snart Balina svarer.', 35],
      ['Så må Balina gerne skridte friskere frem. Giv en lille hjælp med læggene, og lad sædet følge.', 50, false, rhythmTip],
      ['Prøv igen. Pust ud, og bed om nogle lidt kortere skridt. Så snart du mærker, at hun svarer, kan du bløde hånden op.', 35],
      ['Og så frem igen. Mærk, hvordan hun træder lidt mere energisk frem under dig.', 60, false, handTip],
      ['Nu kan du selv veksle et par gange. Tag nogle kortere skridt, rid så frem igen, og giv jer tid til at finde rytmen mellem skiftene.', 70],
      ['Hvis stien ligger lige og fri foran jer, og underlaget er godt, så bed let med begge lægge. Du kan sige trave roligt, hvis Balina kender ordet. Find takten i letridningen, og mærk, om den bliver ved med at være jævn, når du beder om lidt mere energi.', 35, true],
      ['Gør klar til skridt igen med en lille halv parade. Pust roligt ud gennem munden, luk kort om tøjlerne, og blødgør hånden, når Balina svarer. Bevar rytmen ind i skridten.', 45, true],
      ['Lad skridten finde sin egen rytme igen, mens du ser efter et bredt stykke af stien.', 65],
    ]],
    ['Schenkelvigning og slalom', [
      ['Når der er god plads, så rid lige frem fra venstre side. Bed Balina om et par skridt skråt frem mod højre med venstre schenkel lidt tilbage og blød støtte på højre tøjle. Ros hende, og fortsæt lige frem.', 40],
      ['Lad os prøve den anden vej. Læg højre schenkel lidt tilbage, og støt blødt med venstre hånd. Bed om et par skridt skråt frem mod venstre, og rid så lige frem igen.', 40],
      ['Hvis stien stadig er fri, så prøv mod højre én gang til. Et par rolige skridt er fint.', 45],
      ['Og én sidste gang mod venstre. Behold rytmen i skridten, og ros hende, når hun træder til siden.', 45],
      ['Til sidst kan I ride et par bløde buer på den brede, frie del af stien. Se derhen, hvor du vil hen, og lad skuldrene følge. Rid ligeud et øjeblik mellem buerne. Tag det i jeres eget tempo.', 95],
    ]],
    ['Afskridtning', [
      ['Nu kan Balina få lange tøjler. Klap hende på halsen, og lad hende skridte roligt videre.', 125],
      ['Mærk lige, hvordan det føles at sidde her nu. Måske er skuldrene faldet lidt, eller sædet følger skridten lettere. Tak for turen, og god vej hjem med Balina.', 0],
    ]],
  ];

  const sentencePause = 1.4;

  function spokenPhrases(words) {
    return words.split(/(?<=[.!?])\s+(?=[A-ZÆØÅ])/u);
  }

  function withPracticeTips(cues) {
    return cues.flatMap(cue => {
      if (!cue.practiceTip) return [cue];
      const firstPause = Math.round(cue.seconds / 2);
      return [
        {...cue, seconds: firstPause},
        {
          title: cue.title, phase: 'Fif undervejs', words: cue.practiceTip,
          seconds: cue.seconds - firstPause, continuous: true,
        },
      ];
    });
  }

  function spaceInstructions(cues) {
    return withPracticeTips(cues).flatMap(cue => {
      const phrases = cue.continuous ? [cue.words] : spokenPhrases(cue.words);
      return phrases.map((words, index) => ({
        title: cue.title,
        words,
        preparation: cue.preparation,
        phase: cue.phase,
        seconds: index === phrases.length - 1 ? cue.seconds : sentencePause,
      }));
    });
  }

  function styleExercisePage(section) {
    const styles = document.createElement('style');
    styles.textContent = `
      #oevelser { --ride-accent:#704a65; --ride-border:#e8dce7; --ride-soft:#f9f4f8; --ride-green:#edf2e8; }
      #oevelser [hidden] { display:none !important; }
      #oevelser .ride-header {
        margin:0 0 16px; padding:15px 18px;text-align:center; border:1px solid var(--ride-border);
        border-radius:20px; background:linear-gradient(115deg,#f3e7f0,#faf5f7 65%,#eef2e9);
      }
      #oevelser .ride-header h2 { color:var(--ride-accent); margin:0 0 4px;font-size:.73rem;letter-spacing:.11em;text-transform:uppercase; }
      #oevelser .ride-header h3 { margin:0 0 4px; font-size:clamp(1.05rem,3vw,1.3rem); color:#463a48; }
      #oevelser .ride-header p { margin:0 auto; max-width:55ch; line-height:1.55; }
      #oevelser .ride-modes { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; margin:0 0 18px; }
      #oevelser .ride-modes button {
        min-height:46px; padding:8px 7px; border:1px solid var(--ride-border); border-radius:12px;
        background:#fff; color:#614b60; line-height:1.25; font-size:.8rem; overflow-wrap:anywhere;
      }
      #oevelser .ride-modes button[aria-pressed="true"] { background:#eee2ed; border-color:#ae88a5; color:#593850; }
      #oevelser .ride-modes button:disabled { cursor:default; opacity:.72; }
      #oevelser .ride-choice-grid { display:grid; grid-template-columns:minmax(0,2fr) minmax(0,1fr); gap:8px 12px; }
      #oevelser .ride-choice-grid > * { min-width:0; }
      #oevelser label { margin:0 0 10px; min-width:0; color:#514553; font-weight:650; }
      #oevelser select, #oevelser input[type="number"] {
        min-width:0; min-height:44px; margin:2px 0 0; border-color:var(--ride-border); border-radius:10px;
        color:var(--ink); background:#fff; font-size:1rem;
      }
      #oevelser input[type="checkbox"], #oevelser input[type="range"] { accent-color:var(--ride-accent); }
      #oevelser .ride-check-label { display:flex;flex-direction:row;align-items:center;gap:8px;min-height:44px; }
      #oevelser .ride-check-label input { width:18px; min-height:0; height:18px; margin:0; flex:0 0 auto; }
      #oevelser .ride-hint { line-height:1.45; margin:2px 0 12px; }
      #oevelser .ride-options {
        min-width:0; margin:10px 0 14px; padding:10px; border:1px solid var(--ride-border); border-radius:14px;
      }
      #oevelser .ride-options legend { color:var(--ride-accent); font-weight:700; font-size:.88rem; padding:0 6px; }
      #oevelser .ride-options-list { display:grid; gap:5px; max-height:330px; overflow-y:auto; overscroll-behavior:contain; padding:2px; }
      #oevelser .ride-exercise-row {
        display:grid; grid-template-columns:minmax(0,1fr) 68px; gap:6px; align-items:center;
        padding:3px 6px 3px 9px; border:1px solid #eee6ed; border-radius:10px; background:#fff;
      }
      #oevelser .ride-exercise-row[data-selected="true"] { background:var(--ride-soft); border-color:#d8bcd1; }
      #oevelser .ride-exercise-row label { margin:0; }
      #oevelser .ride-exercise-row select { width:100%; min-height:40px; margin:0; padding:4px 5px; text-align:center; }
      #oevelser .ride-exercise-row select:disabled { opacity:.58; }
      #oevelser .ride-plan-result {
        margin:2px 0 12px; padding:10px 12px; border:1px solid #e0e8d8; border-radius:12px; background:var(--ride-green);
      }
      #oevelser .ride-plan-result[data-valid="false"] { background:#fbf4eb; border-color:#ecddc7; }
      #oevelser [data-ride-field="estimate"] { margin:0; line-height:1.45; font-weight:650; }
      #oevelser [data-ride-field="order"] { padding-inline-start:20px; margin:6px 0 0; line-height:1.55; }
      #oevelser .ride-player {
        display:grid; gap:9px; margin:8px 0 10px; padding:13px;
        border:1px solid var(--ride-border); border-radius:16px; background:var(--ride-soft);
      }
      #oevelser #rideStatus { margin:0; color:#614b60; font-weight:650; }
      #oevelser .ride-player .actions { display:flex; flex-wrap:wrap; gap:6px; margin:0; }
      #oevelser .ride-player button { min-height:44px; padding:7px 12px; }
      #oevelser .ride-player button:disabled { opacity:.48; cursor:default; }
      #oevelser #ridePlay { flex:1 0 auto; background:var(--ride-accent); border-color:var(--ride-accent); }
      #oevelser .ride-info {
        margin:8px 0 0; padding:0 12px; border:1px solid var(--ride-border); border-radius:12px; background:#fff;
      }
      #oevelser .ride-info > summary { padding:11px 0; min-height:44px; color:var(--ride-accent); font-weight:700; }
      #oevelser .ride-info[open] > summary { border-bottom:1px solid var(--ride-border); margin-bottom:8px; }
      #oevelser .ride-info h4 { margin:12px 0 6px; color:var(--ride-accent); }
      #oevelser .ride-info p { line-height:1.55; }
      #oevelser .ride-info ul { margin:8px 0 12px; padding-inline-start:18px; }
      #oevelser .ride-info li p { margin:2px 0 8px; }
      #oevelser [data-ride-audio="preview"] { min-height:44px; margin:0 0 9px; }
      #oevelser #rideStatus[data-validation="true"] { color:#785030; }
      #oevelser .ride-dialog {
        width:min(420px,calc(100% - 32px)); max-width:none; padding:20px; border:1px solid var(--ride-border);
        border-radius:18px; background:#fffafc; color:var(--ink); box-shadow:0 12px 42px #37223835;
      }
      #oevelser .ride-dialog::backdrop { background:#31233175; }
      #oevelser .ride-dialog h3 { margin:0 0 8px; color:var(--ride-accent); }
      #oevelser .ride-dialog p { margin:0 0 14px; line-height:1.55; }
      #oevelser .ride-dialog-actions { display:flex; flex-wrap:wrap; gap:7px; }
      #oevelser .ride-dialog button { min-height:44px; }
      #oevelser .ride-dialog [data-ride-confirm] { background:var(--ride-accent); border-color:var(--ride-accent); }
      #oevelser :focus-visible { outline:2px solid #79516e; outline-offset:2px; }
      @media(max-width:410px) {
        #oevelser .ride-choice-grid { grid-template-columns:minmax(0,1fr); gap:0; }
        #oevelser .ride-player #ridePlay { flex-basis:100%; }
        #oevelser .ride-player button.secondary { flex:1; }
      }
      #oevelser .ride-modes {padding:4px;gap:3px;background:#f8f4f8;border-radius:16px;margin-bottom:12px}
      #oevelser .ride-modes button:not([aria-pressed="true"]){background:transparent;border-color:transparent}
      #oevelser .ride-modes button[aria-pressed="true"]{border-color:#e3cfe0;box-shadow:0 2px 4px #68355a10}
      #oevelser .ride-info:has(audio){padding:10px 12px;background:linear-gradient(110deg,#f9f4f8,#f5f7f2);border:none}
      #oevelser .ride-info:has(audio) p{margin:0 0 5px;color:#675769;font-size:.8rem}
      #oevelser audio{display:block;width:100%;height:44px}
      #oevelser .ride-check-label:has(#rideIncludeTrot){justify-content:space-between;padding:0 4px}
      #oevelser #rideIncludeTrot{order:1;appearance:none;-webkit-appearance:none;width:42px!important;height:24px;padding:3px;border:0;border-radius:20px;box-sizing:border-box;background:#918696;cursor:pointer}
      #oevelser #rideIncludeTrot:before{content:"";display:block;width:18px;height:18px;border-radius:50%;background:white;box-shadow:0 1px 3px #44223a33}
      #oevelser #rideIncludeTrot:checked{background:#a45580}
      #oevelser #rideIncludeTrot:checked:before{transform:translateX(18px)}
      #oevelser #rideIncludeTrot:focus-visible{outline:2px solid #704a65;outline-offset:3px}
      @media(prefers-reduced-motion:no-preference){#oevelser #rideIncludeTrot:before{transition:transform .18s ease}}
      #oevelser .ride-player .actions:has(#rideStop:disabled) #ridePause:disabled,
      #oevelser .ride-player #rideStop:disabled{display:none}
    `;
    document.head.append(styles);
    const heading = section.querySelector('h2');
    const title = section.querySelector('h3');
    const description = title.nextElementSibling;
    const header = document.createElement('header');
    header.className = 'ride-header';
    heading.before(header);
    header.append(heading, title, description);
  }

  function createTrainingPlanner(section, chapterSelect, includeTrot, transcript, playbackRate, refreshPlayback) {
    const exercises = [
      {id: 'turn', name: 'Drej hesten i skridt', reminder: 'Blik først. Blød støtte på udvendig tøjle.',
        purpose: 'Vi øver at dreje Balina i skridt og beholde den samme takt.',
        aids: 'Kig derhen, hvor du vil hen. Vis retningen med indvendig hånd, hold indvendigt ben let ved gjorden, og lad udvendig tøjle støtte.',
        cues: [
        ['Se til venstre, derhen hvor du vil ride. Lad skuldrene følge, vis Balina vejen med venstre hånd, og behold blød støtte på højre tøjle. Prøv en bue, og rid så lige frem.', 35, 'Find et bredt, frit sted, hvor du kan dreje til venstre i skridt.'],
        ['Kig til højre, vis Balina vejen med højre hånd, og lad venstre hånd støtte blødt. Prøv buen til højre i samme takt.', 35, 'Gør klar til en bue til højre.', 10, rhythmTip],
      ]},
      {id: 'circles', name: 'Stor volte og ligeud', arena: true, reminder: 'Se rundt på volten. Rid ligeud, når du er tilbage på sporet.',
        purpose: 'Vi rider en stor volte og finder tilbage på en lige linje.',
        aids: 'Indvendigt ben bliver ved gjorden. Udvendig hånd støtter buen, og begge hænder følger lige frem, når volten er færdig.',
        cues: [
        ['Følg buen omkring venstre ben, og kig et stykke foran dig. Når du er tilbage ved startpunktet, så rid lige frem igen.', 40, 'Find et sted på banen, hvor der er plads til en stor volte til venstre.', 10, handTip],
        ['Rid samme størrelse volte til højre. Behold en blød indvendig hånd, og rid lige frem igen bagefter.', 40, 'Skift til højre volte, og find et sted med god plads.', 10, rhythmTip],
      ]},
      {id: 'walkTrot', name: 'Skridt – trav – skridt', reminder: 'Find takten før skiftet. Giv efter, når Balina svarer.',
        purpose: 'Vi øver rolige overgange fra skridt til trav og tilbage igen.',
        aids: 'Brug begge lægge let til trav, og lad hånden følge. Til skridt puster du ud og lukker kort om tøjlerne. Giv efter, når Balina svarer.',
        cues: [
        ['Bed let om trav med læggene. Sig trave roligt sammen med hjælpen, hvis Balina kender ordet. Find takten. Når du vil ned i skridt, så pust ud, lav en lille halv parade, og giv efter.', 40, 'Find en fri, lige strækning med fast underlag, og få en aktiv skridt.'],
        ['Prøv en overgang mere. Bed let om trav, giv efter, når Balina svarer, og kom tilbage i skridt, mens rytmen stadig er rolig.', 40],
      ]},
      {id: 'trotWalkTrot', name: 'Overgange mellem trav og skridt', arena: true, reminder: 'Rid seks til otte skridt, før du beder om trav igen.',
        purpose: 'Øv bløde overgange fra trav til skridt og tilbage til trav på begge volter.',
        aids: 'Pust ud, og luk kort fingrene om tøjlerne. Giv efter, når hesten skridter. Bed om trav med et let tryk fra begge lægge.',
        cues: [
        ['Forbered overgangen til skridt. Pust ud, luk fingrene om tøjlerne, og giv efter, når hesten skridter. Rid seks til otte skridt, og bed så blidt om trav igen.', 40, 'Find en rolig trav. Sid højt, sænk skuldrene, og se frem.'],
        ['Skift volte, når du er klar. Gentag overgangen til skridt og tilbage til trav. Find den samme rolige rytme igen. Ros hesten, og giv den en lille skridtpause.', 40],
      ]},
      {id: 'risingTrot', name: 'Letridning og skift af diagonal', arena: true, reminder: 'Rejs dig, når Balinas udvendige forben går frem. Sid ned én takt ekstra for at skifte diagonal.',
        purpose: 'Vi øver letridning på den rigtige diagonal og skifter den, når vi skifter volte.',
        aids: 'Lad benene hvile ved gjorden, og hold hænderne roligt over manken med let støtte på begge tøjler. Rejs dig, når det udvendige forben går frem, og sæt dig, når det går tilbage.',
        cues: [
        ['Rid frem i en rolig trav. Mærk, hvordan du løfter dig i takt med bevægelsen. Find Balinas højre skulder med et kort blik, og se frem igen. Rejs dig, når det højre forben går frem, og sæt dig, når det går tilbage.', 40, 'Start på venstre volte. Du rider mod uret, med banens midte til venstre.', 12, handTip],
        ['Bliv siddende én takt ekstra, og find den nye rytme. Tjek med et kort blik på Balinas venstre skulder, at du rejser dig, når venstre forben går frem, og se så frem igen. Gå tilbage i skridt, når takten har været jævn et stykke tid.', 45, 'Skift til højre volte, når der er plads. Nu rider du med uret, med banens midte til højre.', 20, footTip],
      ]},
      {id: 'canterDepart', name: 'Galopanspring fra trav', arena: true, reminder: 'Indvendigt ben ved gjorden. Udvendigt ben lidt tilbage.',
        purpose: 'Vi øver et roligt galopanspring fra trav på begge volter.',
        aids: 'Galopsidens ben bliver ved gjorden. Det andet ben glider lidt tilbage. Hold en blød støtte på udvendig tøjle, og giv plads frem, når Balina springer an.',
        cues: [
        ['Lad venstre ben blive ved gjorden, og før højre ben lidt tilbage. Bed om anspring. Sig galop roligt sammen med hjælpen, hvis Balina kender ordet. Giv plads frem med hånden, og lad sædet følge. Rid nogle rolige spring, og gå ned via trav til skridt, når I er klar.', 55, 'Når Balina er varm, så find en rolig, aktiv trav på venstre hånd.'],
        ['Lad højre ben blive ved gjorden, og før venstre ben lidt tilbage. Giv en rolig hjælp til anspring. Bliv midt over Balina, og gå tilbage til trav og skridt i dit eget tempo.', 55, 'Skift til højre hånd, når der er ro igen. Find travens takt først.'],
      ]},
      {id: 'walkCanter', name: 'Galopanspring fra skridt', arena: true, advanced: true, reminder: 'Aktiv skridt før anspring. Indvendigt ben ved gjorden, udvendigt ben lidt tilbage.',
        purpose: 'Vi øver galopanspring fra en aktiv skridt.',
        aids: 'Galopsidens ben bliver ved gjorden, og det modsatte glider lidt tilbage. Hold kontakten let, og lad hånden følge anspringet.',
        cues: [
        ['Behold venstre schenkel ved gjorden, og før højre schenkel lidt tilbage. Bed roligt om venstre galop. Hvis Balina kender ordet galop, kan du sige det samtidig. Lad sædet følge, og rid nogle få spring, og gå ned via trav, hvis det giver jer en roligere overgang.', 55, 'På venstre hånd finder du en aktiv, afspændt skridt, når Balina er varm.'],
        ['Højre ben bliver ved gjorden, og venstre kommer lidt tilbage. Bed om højre galop, og giv efter, når hun springer an. Kom roligt tilbage i skridt, og ros hende.', 55, 'Skift til højre hånd. Vent på en aktiv skridt, før du beder igen.'],
      ]},
      {id: 'seat', name: 'Rytterens balance i skridt', reminder: 'Vægt over midten. Bløde knæ, der lader hofterne følge.',
        purpose: 'Vi øver at sidde midt over Balina og følge hendes skridt med sædet.',
        aids: 'Lad benene hænge blødt og lige tungt. Behold en let kontakt, mens albuerne følger skridten.',
        cues: [
        ['Mærk, hvordan Balinas skridt bevæger dit bækken. Blødgør knæene, se frem, og lad hoften følge med nogle skridt.', 40, '', 10, footTip],
        [footCheck + ' Slip spændingen i lårene, og mærk, om du sidder lige tungt på begge sædeben.', 35],
      ]},
      {id: 'hands', name: 'Rolige hænder og blød kontakt', reminder: 'Tommelfingre op, rolig hånd og blød albue.',
        purpose: 'Vi øver en jævn kontakt, mens Balinas hals bevæger sig i skridten.',
        aids: 'Lad benene hvile ved gjorden. Hold hænderne blødt foran dig, og lad bevægelsen gå gennem albuerne.',
        cues: [
        [handCheck + ' Lad albuerne følge Balinas hals, mens hænderne bliver roligt foran dig.', 40, 'Tag tøjlerne op, til du har en let kontakt på begge sider.', 10, handTip],
        ['Pust ud, og slip lidt i fingrene, hvis du mærker, at du holder fast. Prøv at bevare den samme lette kontakt.', 30],
      ]},
      {id: 'halt', name: 'Skridt – parade – skridt', reminder: 'Skridt lige ind. Skridt lige ud.',
        purpose: 'Vi øver parade, så Balina kan standse og skridte lige frem igen.',
        aids: 'Pust ud, og luk kort om begge tøjler. Blødgør hånden, når hun står. Bed om skridt med begge lægge.',
        cues: [
        ['Pust ud, ret dig let op, og bed roligt om parade. Blødgør hånden, når hun står. Vent et øjeblik, og skridt lige frem igen.', 40, 'Find en fri lige strækning, og rid frem i en aktiv skridt.'],
        ['Prøv igen. Mærk efter, om de sidste skridt inden paraden og de første bagefter føles lige rolige.', 35],
      ]},
      {id: 'tempo', name: 'Temposkift i skridt', reminder: 'Skift længden på skridtene. Behold takten.',
        purpose: 'Vi øver kortere og friskere skridt med samme takt.',
        aids: 'Til de kortere skridt giver du en lille halv parade. Pust ud gennem munden, gør sædet roligere, og luk kort om tøjlerne. Blødgør hånden, og lad Balina blive i gang.',
        cues: [
        ['Pust ud, gør sædet lidt roligere, og bed om nogle kortere skridt. Giv efter, når Balina svarer.', 30],
        ['Bed let med læggene om en friskere skridt, og lad sædet følge. Veksl et par gange i dit eget tempo, og behold takten.', 45, '', 10, rhythmTip],
      ]},
      {id: 'bends', name: 'Bløde buer og sporskifte', reminder: 'Bue, ligeud, ny bue.',
        purpose: 'Vi rider bløde buer til begge sider med et lige stykke imellem.',
        aids: 'Se ind i buen. Hold indvendigt ben let ved gjorden, vis vejen med indvendig hånd, og lad udvendig tøjle støtte.',
        cues: [
        ['Kig ind i en blød bue til venstre, og lad Balina følge med. Ret ligeud igen, og mærk, om takten bliver ved med at være jævn.', 30, 'Find et bredt, frit sted til en blød bue.'],
        ['Prøv en lige så stor bue til højre. Rid lige frem igen med den samme bløde kontakt.', 35, '', 10, rhythmTip],
      ]},
      {id: 'poles', name: 'Skridtbomme', arena: true, reminder: 'Sigt efter midten. Samme takt før, over og efter bommene.',
        purpose: 'Vi rider lige over skridtbommene og bevarer takten.',
        aids: 'Hold begge lægge blødt ved gjorden. Lad begge hænder følge frem, så Balina kan se bommene og bruge halsen.',
        cues: [
        ['Sigt efter midten, og lad Balina se bommene og strække halsen. Rid lige frem nogle skridt efter den sidste bom.', 40, 'Find de bomme, der er lagt til skridt. Hvis du rider uden bomme i dag, så brug tiden på en aktiv skridt.'],
        ['Prøv igen fra den anden side, når der er plads. Sigt efter midten, og lad hende selv finde skridtene.', 40, 'Rid rundt i en stor bue, så du kan komme lige på igen. På vej hen til bommene kan du give et par små klik i skridtens takt, hvis Balina er vant til det. Lad hende selv finde skridtene over bommene.'],
      ]},
      {id: 'legYield', name: 'Schenkelvigning', reminder: 'Skråt frem og til siden. Let stillet væk fra den vej, I går.',
        purpose: 'I en schenkelvigning går Balina skråt frem og til siden. Kroppen er næsten lige, med en lille stilling væk fra den vej, hun går.',
        aids: 'Vil du mod højre, flytter venstre ben, venstre tøjle stiller ganske let, og højre tøjle regulerer tempo og skuldre. Mod venstre bytter du om. Husk, at benet flytter, og den modsatte tøjle støtter.',
        cues: [
        ['Stil Balina ganske let til venstre. Bed med venstre schenkel, og støt blødt på højre tøjle. Bed om et par skridt skråt frem mod højre, og ret så ligeud og ros.', 40, 'Find den venstre side af en fri strækning, så I har plads til at flytte jer mod højre.'],
        ['Stil let til højre, og bed med højre schenkel, mens venstre hånd støtter. Tag et par skridt skråt frem mod venstre, og rid ligeud igen.', 40, 'Rid lige frem først, og find den højre side af en fri strækning til næste forsøg.'],
      ]},
      {id: 'shoulderIn', name: 'Versade', arena: true, reminder: 'Forparten ind. Bagparten bliver på sporet.',
        purpose: 'I versade kommer Balinas skuldre ind fra sporet, mens bagparten bliver ude på sporet.',
        aids: 'Indvendigt ben ligger ved gjorden og bevarer bøjningen. Udvendigt ben ligger lidt tilbage og passer på bagparten. Indvendig tøjle viser en let stilling, og udvendig hånd regulerer vinklen.',
        cues: [
        ['Tænk starten på en volte, og før skuldrene ind. Behold bøjningen omkring venstre ben, og støt på højre tøjle. Prøv fem eller seks skridt, og ret ligeud igen.', 45, 'Rid på venstre volte, mod uret, og find langsiden med midten af banen til venstre.'],
        ['Før skuldrene let ind, behold bøjning om højre ben, og støt blødt på venstre tøjle. Tag nogle få skridt, og rid ligeud.', 45, 'Skift til højre volte, med uret, og find langsiden med midten af banen til højre.'],
      ]},
      {id: 'halfPass', name: 'Traversade på diagonalen', arena: true, reminder: 'Bøj ind i bevægelsesretningen. Forparten fører lidt.',
        purpose: 'I traversade går Balina skråt frem og til siden med bøjning den vej, hun går. Forparten fører lidt.',
        aids: 'Benet i bevægelsesretningen bliver ved gjorden. Det modsatte ben ligger lidt tilbage og fører bagparten med. Indvendig hånd beder om en let stilling, og udvendig tøjle støtter skuldrene.',
        cues: [
        ['Behold en let bøjning omkring højre ben. Lad venstre schenkel bede bagparten følge med. Lad forparten føre lidt på diagonalen, og rid ligeud efter nogle få skridt.', 45, 'Find en kort diagonal skråt frem mod højre på banen.'],
        ['Bøj omkring venstre ben, og lad højre schenkel føre bagparten med mod venstre. Ret ligeud efter et par gode skridt, og ros.', 45, 'Rid lige frem først, og find så en kort diagonal skråt frem mod venstre.'],
      ]},
      {id: 'shoulderFore', name: 'Skulder-for i skridt', arena: true, reminder: 'Skuldrene en anelse ind. Behold skridtrytmen.',
        purpose: 'I skulder-for fører vi Balinas skuldre en anelse ind, mens hun bliver ved med at søge frem.',
        aids: 'Indvendigt ben bliver ved gjorden. Bed om en let stilling med indvendig hånd, og brug udvendig tøjle til at holde vinklen lille.',
        cues: [
        ['Før Balinas skuldre en anelse ind fra sporet. Behold den bløde støtte på højre tøjle, og rid ligeud efter nogle få skridt.', 35, 'Rid langs sporet på venstre hånd.'],
        ['Hold vinklen lille, og lad Balina søge frem i samme takt. Rid ligeud, når du har mærket nogle gode skridt.', 35, 'Skift til højre hånd, og find en lige strækning.'],
      ]},
      {id: 'haunchesIn', name: 'Travers langs langsiden', arena: true, advanced: true, reminder: 'Forparten på sporet. Bagparten ind.',
        purpose: 'I travers langs langsiden bliver forparten på sporet, mens bagparten kommer lidt ind.',
        aids: 'Indvendigt ben holder bøjningen ved gjorden. Udvendigt ben ligger lidt tilbage og beder bagparten ind. Udvendig tøjle støtter forparten på sporet.',
        cues: [
        ['Behold en let bøjning til venstre, og bed med højre ben lidt bag gjorden. Lad bagparten komme lidt ind, mens forparten bliver på sporet. Ret ligeud efter nogle få skridt.', 40, 'Find langsiden på venstre hånd.'],
        ['Behold forparten på sporet. Bed med venstre ben om lidt bagpart ind, og hold skridten rolig. Ret ligeud og ros.', 40, 'Skift volte, og find langsiden på højre hånd.'],
      ]},
      {id: 'simpleChange', name: 'Simpelt galopskift via skridt', arena: true, advanced: true, reminder: 'Galop, skridt, ny galop. Find ro i skridten før anspringet.',
        purpose: 'I et simpelt galopskift skifter vi galop gennem skridt.',
        aids: 'Gå ned i skridt med en rolig udånding og en kort anholdning. Blødgør hænderne. Når skridten er tydelig, kommer den nye galopsides ben ved gjorden, og det andet glider tilbage.',
        cues: [
        ['Gå roligt fra venstre galop til skridt. Find nogle tydelige skridt, og bed så om højre galop. Rid nogle få spring, og kom tilbage i skridt i dit eget tempo.', 60, 'Når Balina er varm, finder du en balanceret venstre galop og en fri strækning.'],
        ['Gå fra højre galop til skridt. Vent på ro i skridten, skift hjælperne, og bed om venstre galop. Giv en skridtpause bagefter.', 60, 'Når I er klar, finder du en rolig højre galop til skiftet den anden vej.'],
      ]},
      {id: 'canterTempo', name: 'Temposkift i galop', arena: true, advanced: true, reminder: 'Længere spring, samme takt. Tilbage til grundgaloppen i balance.',
        purpose: 'Vi øver et par længere galopspring og finder tilbage til grundgaloppen.',
        aids: 'Lad sædet følge, og brug begge lægge let til mere fremdrift. På vej tilbage puster du ud og bruger en kort, blød anholdning.',
        cues: [
        ['Bed om nogle få større spring, mens rytmen er jævn. Vend tilbage til grundgaloppen, før Balina mister balancen, og tag en skridtpause, når du er klar.', 45, 'Find en balanceret galop og en fri, lige strækning.'],
        ['Prøv igen på den anden volte. Rid nogle større spring, find tilbage til grundgaloppen med en rolig udånding, og gå ned i skridt.', 45, 'Skift volte, og find en jævn grundgalop igen.'],
      ]},
      {id: 'counterCanter', name: 'Kontragalop', arena: true, advanced: true, reminder: 'Behold samme galop gennem en flad bue og hold rytmen jævn.',
        purpose: 'I kontragalop holder Balina højre galop gennem en bue til venstre, eller venstre galop gennem en bue til højre.',
        aids: 'Benet på galopsiden bliver ved gjorden, og det modsatte bliver lidt tilbage. Behold en let stilling til galopsiden med blød støtte på den anden tøjle gennem buen.',
        cues: [
        ['Spring an i højre galop med højre ben ved gjorden og venstre lidt tilbage. Når takten er jævn, så rid en flad bue mod venstre. Behold benenes placering, og støt blødt på venstre tøjle. Gå ned i trav og skridt, når du har redet buen.', 55, 'Når Balina er varm, gør du klar på højre volte, med uret. Find god plads til at ride en flad bue mod venstre.'],
        ['Spring an i venstre galop med venstre ben ved gjorden og højre lidt tilbage. Rid en flad bue mod højre, når galoppen er lige så rolig som før. Støt blødt med højre hånd. Gå ned i trav og skridt bagefter.', 55, 'Skridt, til I er klar igen. Skift til venstre volte, mod uret, og find plads til en bue mod højre.'],
      ]},
      {id: 'changes', name: 'Changementer', arena: true, advanced: true, reminder: 'Lige og balanceret først. Skift hjælperne roligt, og rid lige frem bagefter.',
        purpose: 'I et changement skifter Balina galop i ét galopspring, mens hun er i luften.',
        aids: 'Sid midt over Balina med bløde hænder. Det nye galopben kommer ved gjorden, og det andet glider lidt tilbage og giver en let hjælp.',
        cues: [
        ['Spring an i højre galop. Når galoppen er lige og i balance, så forbered med en lille halv parade og blødgør hånden. Før venstre ben frem til gjorden og højre lidt tilbage, og bed om ét skift. Rid nogle spring lige frem, og gå ned i skridt.', 55, 'Når Balina er varm, gør du klar til højre galop. Find en fri linje, hvor du kan ride lige frem før og efter skiftet.'],
        ['Spring an i venstre galop. Når galoppen er lige og i balance, så forbered med en lille halv parade. Hold hænderne bløde, før højre ben frem til gjorden og venstre lidt tilbage, og bed om ét skift. Rid lige frem, og gå ned i skridt og ros Balina.', 55, 'Skridt, til I er klar igen. Gør så klar til venstre galop og en fri, lige linje.'],
      ]},
    ];
    const focusOptions = [
      ['Hestens balance', ['bends', 'halt', 'legYield']],
      ['Bagpart og overlinje', ['halt', 'tempo', 'poles', 'legYield']],
      ['Overgange og takt', ['halt', 'tempo', 'bends']],
      ['Smidighed og ligeudretning', ['bends', 'legYield', 'shoulderIn']],
      ['Rytterens balance og sæde', ['seat', 'bends', 'tempo']],
      ['Rytterens hænder og kontakt', ['hands', 'seat', 'halt']],
    ];

    const title = section.querySelector('h3');
    const description = title.nextElementSibling;
    const trailDescription = 'Ca. 30–35 min. Vælg, hvor du vil starte, og hold appen åben under oplæsningen.';
    const chapterLabel = chapterSelect.parentElement;
    const trotLabel = includeTrot.parentElement;
    const warmupPanel = document.createElement('div');
    warmupPanel.className = 'ride-info';
    warmupPanel.innerHTML = `
      <p class="small">AI-stemme fra elevenlabs.io</p>
      <audio controls preload="none" style="max-width:100%" aria-label="Opvarmning og opstilling · AI-stemme fra elevenlabs.io">
        <source src="audio/opvarmning-og-opstilling.m4a" type="audio/mp4">
      </audio>`;
    chapterLabel.after(warmupPanel);
    const warmupAudio = warmupPanel.querySelector('audio');
    window.addEventListener('hashchange', () => {
      if (location.hash !== '#oevelser') warmupAudio.pause();
    });
    const modeGroup = document.createElement('div');
    modeGroup.className = 'ride-modes';
    modeGroup.setAttribute('role', 'group');
    modeGroup.setAttribute('aria-label', 'Vælg træningsform');
    modeGroup.innerHTML = `
      <button type="button" value="trail">Dressur i skoven</button>
      <button type="button" value="single">Øv én ting</button>
      <button type="button" value="custom">Sammensæt et pas</button>`;
    section.querySelector('.ride-header').after(modeGroup);
    const modeButtons = [...modeGroup.querySelectorAll('button')];
    let mode = 'trail';
    const panel = document.createElement('div');
    panel.hidden = true;
    panel.innerHTML = `
      <label>Hvor rider du?
        <select data-ride-field="place"><option value="trail">I skoven</option><option value="arena">På bane eller i ridehus</option></select>
      </label>
      <div class="ride-choice-grid" data-ride-field="singleControls" hidden>
        <label>Vælg én øvelse <select data-ride-field="singleExercise"></select></label>
        <label>Gentagelser <select data-ride-field="singleRepetitions"></select></label>
      </div>
      <div data-ride-field="recording" hidden>
        <p class="small"></p>
        <audio controls preload="none" style="max-width:100%"></audio>
        <p class="small"><a>Åbn lydfilen direkte</a></p>
      </div>
      <div data-ride-field="customSelection">
      <label>Træningsfokus <select data-ride-field="focus"><option value="">Jeg vælger selv</option></select></label>
      <p class="small muted ride-hint">Vælg i riderækkefølge, eller tilpas forslaget fra dit træningsfokus.</p>
      <fieldset class="ride-options">
        <legend>Øvelser og gentagelser</legend>
        <div class="ride-options-list" tabindex="0" role="group" aria-label="Vælg øvelser" data-ride-field="options"></div>
        <p class="small muted ride-hint">En gentagelse omfatter begge sider, hvor det er relevant.</p>
      </fieldset>
      </div>
      <div class="ride-choice-grid">
      <label>Skridtpause mellem runder
        <select data-ride-field="interval"><option value="15">15 sek.</option><option value="30" selected>30 sek.</option><option value="45">45 sek.</option><option value="60">60 sek.</option><option value="90">90 sek.</option></select>
      </label>
      <div data-ride-field="durationControls">
      <label>Samlet tid i minutter
        <input data-ride-field="duration" type="number" min="8" max="90" step="1" inputmode="numeric" aria-describedby="rideDurationHint" placeholder="Automatisk">
      </label>
      <p class="small muted ride-hint" id="rideDurationHint">Ekstra tid bruges til rolig skridt.</p>
      </div>
      </div>
      <div class="ride-plan-result" data-ride-field="result">
        <p data-ride-field="estimate" class="small" role="status"></p>
        <ol data-ride-field="order" class="small"></ol>
      </div>
      <details class="ride-info" data-ride-field="reminders" hidden>
        <summary>Huskeregler</summary>
        <p data-ride-field="position" class="small"></p>
        <ul data-ride-field="reminderList" class="small"></ul>
      </details>`;
    trotLabel.after(panel);
    const fields = Object.fromEntries([...panel.querySelectorAll('[data-ride-field]')]
      .map(element => [element.dataset.rideField, element]));
    const recording = fields.recording.querySelector('audio');
    const recordingTitle = fields.recording.querySelector('p');
    const recordingLink = fields.recording.querySelector('a');
    const recordings = new Map([
      ['turn', 'audio/drej-hesten-i-skridt.m4a'],
      ['circles', 'audio/stor-volte-og-ligeud.m4a'],
      ['trotWalkTrot', 'audio/overgange-mellem-trav-og-skridt.m4a'],
      ['hands', 'audio/rolige-haender-og-bloed-kontakt.m4a'],
      ['halt', 'audio/skridt-parade-skridt.m4a'],
      ['bends', 'audio/bloede-buer-og-sporskifte.m4a'],
      ['shoulderIn', 'audio/versade.m4a'],
      ['shoulderFore', 'audio/skulder-for-i-skridt.m4a'],
      ['legYield', 'audio/schenkelvigning.m4a'],
      ['poles', 'audio/skridtbomme.m4a'],
      ['seat', 'audio/rytterens-balance-i-skridt.m4a'],
      ['walkTrot', 'audio/skridt-trav-skridt.m4a'],
    ]);
    window.addEventListener('hashchange', () => {
      if (location.hash !== '#oevelser') recording.pause();
    });
    fields.position.textContent = positionCheck;
    transcript.before(fields.reminders);
    const practiceTranscript = document.createElement('details');
    practiceTranscript.hidden = true;
    practiceTranscript.className = 'ride-info';
    const summary = document.createElement('summary');
    summary.textContent = 'Læs dit træningspas';
    const practiceText = document.createElement('div');
    practiceTranscript.append(summary, practiceText);
    transcript.after(practiceTranscript);
    const selected = new Map();
    const exerciseControls = new Map();
    const canterIds = ['canterDepart', 'walkCanter', 'canterTempo', 'simpleChange', 'counterCanter', 'changes'];
    const singleGroups = [
      ['Grundridning', ['turn', 'circles', 'walkTrot', 'trotWalkTrot', 'risingTrot', 'seat', 'hands', 'halt', 'tempo', 'bends', 'poles']],
      ['Schenkelvigning og sidebevægelser', ['legYield', 'shoulderFore', 'shoulderIn', 'haunchesIn', 'halfPass']],
      ['Galoparbejde', canterIds],
    ];
    const availableAtVenue = exercise => !exercise.arena || fields.place.value === 'arena';

    function listSingleExercises() {
      const current = fields.singleExercise.value;
      fields.singleExercise.replaceChildren(new Option('Vælg en øvelse', ''));
      for (const [label, ids] of singleGroups) {
        const group = document.createElement('optgroup');
        group.label = label;
        for (const id of ids) {
          const exercise = exercises.find(item => item.id === id);
          if (availableAtVenue(exercise)) group.append(new Option(exercise.name, id));
        }
        if (group.childElementCount) fields.singleExercise.append(group);
      }
      const previous = exercises.find(exercise => exercise.id === current);
      if (previous && availableAtVenue(previous)) fields.singleExercise.value = current;
    }
    for (let count = 1; count <= 4; count++) fields.singleRepetitions.add(new Option(count + ' ×', count));
    for (const [label, ids] of focusOptions) fields.focus.add(new Option(label, ids.join(',')));
    for (const exercise of exercises) {
      const row = document.createElement('div');
      row.className = 'ride-exercise-row';
      const label = document.createElement('label');
      label.className = 'ride-check-label';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      const exerciseName = document.createElement('span');
      exerciseName.textContent = exercise.name;
      label.append(checkbox, exerciseName);
      const repetitions = document.createElement('select');
      repetitions.setAttribute('aria-label', 'Antal gentagelser for ' + exercise.name);
      for (let count = 1; count <= 4; count++) repetitions.add(new Option(count + ' ×', count));
      repetitions.disabled = true;
      row.append(label, repetitions);
      fields.options.append(row);
      exerciseControls.set(exercise.id, {row, checkbox, repetitions});
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) selected.set(exercise.id, Number(repetitions.value));
        else selected.delete(exercise.id);
        fields.focus.value = '';
        renderPlan();
      });
      repetitions.addEventListener('change', () => {
        selected.set(exercise.id, Number(repetitions.value));
        renderPlan();
      });
    }

    function getSelection() {
      if (mode !== 'single') return selected;
      return new Map(fields.singleExercise.value
        ? [[fields.singleExercise.value, Number(fields.singleRepetitions.value)]] : []);
    }

    function buildPlan() {
      const single = mode === 'single';
      const selection = getSelection();
      if (!selection.size) return {
        title: 'Vælg en øvelse',
        message: single ? 'Vælg en øvelse for at starte.' : 'Vælg et træningsfokus, eller sæt flueben ved mindst én øvelse.',
        field: single ? fields.singleExercise : fields.focus,
        fixLabel: single ? 'Gå til øvelsesvalg' : 'Gå til træningsfokus',
      };
      const hasCanter = canterIds.some(id => selection.has(id));
      const cues = single ? [] : [
        {title: 'Opvarmning', words: 'Start i en frisk, rolig skridt. Giv Balina lidt længere tøjle, kig frem, og pust ud. Mærk, om du sidder over midten med bløde knæ og hænder. Lad hende varme op i sit eget tempo.', seconds: 210, flexible: true},
      ];
      if (hasCanter && !single) cues.push({
        title: 'Opvarmning inden galop', seconds: 210, flexible: true,
        words: 'Brug de næste minutter til let trav på begge volter og lidt almindelig galop, hvis Balina er klar. Vælg et roligt tempo. Hvis hun stadig har brug for at blive varm, så sæt lydpasset på pause, til I er klar.',
      });
      const rounds = [...selection].flatMap(([id, repetitions]) => {
        const exercise = exercises.find(item => item.id === id);
        return Array.from({length: repetitions}, (_, index) => ({exercise, repeat: index > 0}));
      });
      rounds.forEach(({exercise, repeat}, index) => {
        if (repeat) {
          cues.push({
            title: exercise.name, phase: 'Huskeregel', words: 'Tag en runde mere, når I er klar. ' + exercise.reminder,
            seconds: 3, continuous: true,
          });
        } else {
          const introduction = [
            ['Hvad øver vi?', exercise.purpose, 2],
            ['Ben og tøjler', exercise.aids, 3],
            ['Nulstilling', 'Træk roligt vejret ind.', 3],
            ['Nulstilling', 'Pust langsomt ud, slip skuldrene, og kig frem mellem Balinas ører.', 4],
            ['Nulstilling', positionCheck, 8],
          ];
          introduction.forEach(([phase, words, seconds]) => {
            cues.push({title: exercise.name, phase, words, seconds, continuous: true});
          });
        }
        exercise.cues.forEach(([words, seconds, prepare, preparationSeconds = exercise.advanced ? 18 : 10, practiceTip], cueIndex) => {
          if (cueIndex === (repeat ? 0 : 1)) cues.push({
            title: exercise.name, phase: 'Tjek opstillingen',
            words: index % 2 === 0 ? 'Tommelfingre op, bløde albuer.' : 'Tæer frem, tunge hæle.',
            seconds: 3, continuous: true,
          });
          if (prepare) cues.push({
            title: exercise.name, phase: 'Gør klar', words: prepare, seconds: preparationSeconds, continuous: true, preparation: true,
          });
          cues.push({title: exercise.name, phase: 'Rid øvelsen', words, seconds, continuous: true, practiceTip});
        });
        if (index < rounds.length - 1) cues.push({
          title: 'Skridtpause', words: index % 2 === 0 ? 'Lad Balina skridte roligt frem et øjeblik.' : 'Skridt videre, og gør klar til næste runde.',
          seconds: Number(fields.interval.value),
        });
      });
      if (single) {
        cues.push({title: 'Afslutning', words: 'Rid roligt videre i skridt, og ros Balina. Øvelsen er slut.', seconds: 0});
      } else cues.push(
        {title: 'Afskridtning', words: 'Giv Balina længere tøjle, og lad hende skridte roligt videre. Mærk, om dine skuldre og hænder er blevet blødere undervejs.', seconds: 125, flexible: true},
        {title: 'Afskridtning', words: 'Tak for i dag. Ros Balina, og skridt videre, så længe I har brug for.', seconds: 0},
      );
      const wordsPerSecond = 2.25 * playbackRate() / 0.94;
      const baseline = spaceInstructions(cues).reduce((total, cue) =>
        total + cue.seconds + cue.words.split(/\s+/).length / wordsPerSecond, 0);
      if (single) return {cues, message: `Ca. ${Math.max(1, Math.round(baseline / 60))} min. · ${rounds.length} × ${rounds[0].exercise.name}`};
      if (fields.duration.validity.badInput || !fields.duration.validity.valid) {
        return {
          title: 'Ret den samlede tid',
          message: 'Skriv et helt antal minutter mellem 8 og 90, eller lad feltet stå tomt for automatisk tid.',
          field: fields.duration,
          fixLabel: 'Ret tiden',
        };
      }
      const minutes = Number(fields.duration.value);
      if (minutes && minutes * 60 < baseline) {
        const minimumMinutes = Math.ceil(baseline / 60);
        return {
          title: 'Der mangler tid til øvelserne',
          message: `Du har valgt ${minutes} min. Passet kræver ca. ${minimumMinutes} min. med de valgte øvelser, gentagelser og pauser.`,
          minimumMinutes,
          field: fields.duration,
          fixLabel: 'Ret tiden',
        };
      }
      if (minutes) {
        const flexible = cues.filter(cue => cue.flexible);
        const extra = minutes * 60 - baseline;
        flexible.forEach((cue, index) => {
          cue.seconds += Math.floor(extra * (index + 1) / flexible.length) - Math.floor(extra * index / flexible.length);
        });
      }
      return {cues, message: `Ca. ${minutes || Math.round(baseline / 60)} min. med opvarmning og afskridtning. ${rounds.length} øvelsesrunder.`};
    }

    let plan;
    function renderPlan() {
      const exerciseId = fields.singleExercise.value;
      const source = mode === 'single' ? recordings.get(exerciseId) : null;
      fields.recording.hidden = !source;
      if (!source) {
        recording.pause();
      } else if (recording.getAttribute('src') !== source) {
        const name = exercises.find(exercise => exercise.id === exerciseId).name;
        recording.pause();
        recording.src = source;
        recordingTitle.textContent = name + ' · AI-stemme fra elevenlabs.io';
        recording.setAttribute('aria-label', recordingTitle.textContent);
        recordingLink.textContent = 'Åbn ' + recordingTitle.textContent;
        recordingLink.href = source;
      }
      for (const exercise of exercises) {
        const {row, checkbox, repetitions} = exerciseControls.get(exercise.id);
        const available = availableAtVenue(exercise);
        row.hidden = !available;
        if (!available) selected.delete(exercise.id);
        checkbox.checked = selected.has(exercise.id);
        row.dataset.selected = String(checkbox.checked);
        repetitions.disabled = !checkbox.checked;
        repetitions.value = selected.get(exercise.id) || 1;
      }
      plan = buildPlan();
      const reminders = [...getSelection().keys()].map(id => {
        const exercise = exercises.find(item => item.id === id);
        const item = document.createElement('li');
        const name = document.createElement('strong');
        name.textContent = exercise.name;
        const aids = document.createElement('p');
        aids.textContent = exercise.aids;
        item.append(name, ' · ' + exercise.reminder, aids);
        return item;
      });
      fields.reminderList.replaceChildren(...reminders);
      fields.reminders.hidden = !reminders.length;
      fields.reminders.open = mode === 'single';
      fields.estimate.textContent = plan.message;
      if (plan.field === fields.duration) fields.duration.setAttribute('aria-invalid', 'true');
      else fields.duration.removeAttribute('aria-invalid');
      fields.result.dataset.valid = String(Boolean(plan.cues));
      fields.order.replaceChildren(...[...selected].map(([id, repetitions]) => {
        const item = document.createElement('li');
        item.textContent = `${exercises.find(exercise => exercise.id === id).name} · ${repetitions} ×`;
        return item;
      }));
      practiceText.replaceChildren(...withPracticeTips(plan.cues || []).map(cue => {
        const paragraph = document.createElement('p');
        const pauseLabel = cue.preparation ? 'til at gøre klar' : 'før næste instruktion';
        if (cue.phase) {
          const phase = document.createElement('strong');
          phase.textContent = cue.phase + ' · ';
          paragraph.append(phase);
        }
        paragraph.append(cue.words + (cue.seconds ? ` (${cue.seconds} sek. ${pauseLabel})` : ''));
        return paragraph;
      }));
      practiceTranscript.hidden = mode === 'trail' || !plan.cues;
    }

    function applyFocus(keepRepetitions = false) {
      const previous = new Map(selected);
      selected.clear();
      for (const id of fields.focus.value.split(',').filter(Boolean)) {
        selected.set(id, keepRepetitions ? (previous.get(id) || 1) : 1);
      }
    }
    function syncWarmupRecording() {
      warmupPanel.hidden = mode !== 'trail' || chapterSelect.value !== '0';
      if (warmupPanel.hidden) warmupAudio.pause();
    }

    chapterSelect.addEventListener('change', () => {
      syncWarmupRecording();
      refreshPlayback();
    });
    function syncMode() {
      syncWarmupRecording();
      const trail = mode === 'trail';
      const single = mode === 'single';
      modeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.value === mode)));
      panel.hidden = trail;
      chapterLabel.hidden = !trail;
      trotLabel.hidden = !trail;
      transcript.hidden = !trail;
      fields.singleControls.hidden = !single;
      fields.customSelection.hidden = single;
      fields.durationControls.hidden = single;
      fields.order.hidden = single;
      title.textContent = trail ? 'Dressur i skoven' : single ? 'Øv én ting' : 'Dit træningspas';
      description.textContent = trail ? trailDescription
        : single ? 'Vælg en enkelt øvelse og få den læst op med øvepauser. Hav appen åben under oplæsningen.'
        : 'Vælg øvelser og lyt til dit guidede pas. Hav appen åben under oplæsningen.';
    }
    function updatePlan() {
      renderPlan();
      refreshPlayback();
    }
    fields.duration.addEventListener('input', updatePlan);
    fields.interval.addEventListener('change', updatePlan);
    fields.singleExercise.addEventListener('change', updatePlan);
    fields.singleRepetitions.addEventListener('change', updatePlan);
    fields.focus.addEventListener('change', () => {
      applyFocus();
      renderPlan();
      refreshPlayback();
    });
    fields.place.addEventListener('change', () => {
      listSingleExercises();
      if (fields.focus.value) applyFocus(true);
      renderPlan();
      refreshPlayback();
    });
    panel.addEventListener('change', refreshPlayback);
    for (const button of modeButtons) button.addEventListener('click', () => {
      mode = button.value;
      syncMode();
      renderPlan();
      refreshPlayback();
    });
    const linkedExercise = location.hash === '#oevelser' &&
      new URLSearchParams(location.search).get('exercise');
    if (recordings.has(linkedExercise)) {
      mode = 'single';
      fields.place.value = 'arena';
    }
    listSingleExercises();
    if (recordings.has(linkedExercise)) fields.singleExercise.value = linkedExercise;
    syncMode();
    renderPlan();
    return {
      warmupSelected: () => !warmupPanel.hidden,
      recording: () => !warmupPanel.hidden ? warmupAudio : fields.recording.hidden ? null : recording,
      usesPlanner: () => mode !== 'trail',
      cues: () => plan.cues,
      issue: () => mode !== 'trail' && !plan.cues ? plan : null,
      useMinimumTime(minutes) {
        fields.duration.value = minutes <= Number(fields.duration.max) ? String(minutes) : '';
        renderPlan();
      },
      refresh: renderPlan,
      lock(locked) {
        modeButtons.forEach(button => { button.disabled = locked; });
        panel.inert = locked;
        warmupPanel.inert = locked;
        if (locked) {
          recording.pause();
          warmupAudio.pause();
        }
      },
    };
  }

  const chapterSelect = document.getElementById('rideChapter');
  const includeTrot = document.getElementById('rideIncludeTrot');
  const play = document.getElementById('ridePlay');
  const pause = document.getElementById('ridePause');
  const stop = document.getElementById('rideStop');
  const section = document.getElementById('oevelser');
  styleExercisePage(section);
  const status = document.getElementById('rideStatus');
  const transcript = document.getElementById('rideTranscript');
  transcript.classList.add('ride-info');
  includeTrot.setAttribute('role','switch');
  includeTrot.parentElement.classList.add('ride-check-label');
  const player = document.createElement('div');
  player.className = 'ride-player';
  const actions = play.parentElement;
  const guidedPlay = document.createElement('button');
  guidedPlay.type = 'button';
  guidedPlay.className = 'secondary';
  guidedPlay.textContent = 'Start guidet tur';
  guidedPlay.hidden = true;
  actions.append(guidedPlay);
  actions.before(player);
  player.append(status, actions);
  const musicToggle = document.createElement('label');
  musicToggle.className = 'small ride-check-label';
  const musicCheckbox = document.createElement('input');
  musicCheckbox.type = 'checkbox';
  musicCheckbox.disabled = !window.AudioContext && !window.webkitAudioContext;
  musicToggle.append(musicCheckbox, ' Rolig baggrundsmusik');
  const audioSettings = document.createElement('details');
  audioSettings.className = 'ride-info';
  audioSettings.innerHTML = `
    <summary>Lydindstillinger</summary>
    <div class="ride-choice-grid">
    <label>Dansk stemme <select data-ride-audio="voice"></select></label>
    <label>Tempo for oplæsning
      <select data-ride-audio="pace"><option value="0.82">Ekstra roligt</option><option value="0.92" selected>Roligt</option><option value="1">Almindeligt</option></select>
    </label>
    </div>
    <label>Musikstyrke <input data-ride-audio="volume" type="range" min="0" max="100" value="65"></label>
    <button class="secondary" type="button" data-ride-audio="preview">Prøv stemmen</button>`;
  const information = document.createElement('div');
  player.after(information);
  information.append(audioSettings, transcript);
  audioSettings.querySelector('summary').after(musicToggle);
  const audioFields = Object.fromEntries([...audioSettings.querySelectorAll('[data-ride-audio]')]
    .map(element => [element.dataset.rideAudio, element]));
  const playbackRate = () => Number(audioFields.pace.value);
  const speech = window.speechSynthesis;

  chapters.forEach(([title, cues], index) => {
    chapterSelect.add(new Option(title, index));
    const heading = document.createElement('h4');
    heading.textContent = title;
    transcript.append(heading);
    const chapterCues = cues.map(([words, seconds, trot, practiceTip]) => ({words, seconds, trot, practiceTip}));
    for (const cue of withPracticeTips(chapterCues)) {
      const paragraph = document.createElement('p');
      const prefix = cue.phase ? cue.phase + ' · ' : cue.trot ? 'Valgfri trav. ' : '';
      paragraph.textContent = prefix + cue.words + (cue.seconds ? ` (${cue.seconds} sek. øvetid)` : '');
      transcript.append(paragraph);
    }
  });

  const startDialog = document.createElement('dialog');
  startDialog.className = 'ride-dialog';
  startDialog.setAttribute('aria-labelledby', 'rideStartDialogTitle');
  startDialog.setAttribute('aria-describedby', 'rideStartDialogMessage');
  startDialog.innerHTML = `
    <h3 id="rideStartDialogTitle"></h3>
    <p id="rideStartDialogMessage"></p>
    <div class="ride-dialog-actions">
      <button type="button" class="secondary" data-ride-edit>Luk</button>
      <button type="button" data-ride-confirm hidden></button>
    </div>`;
  section.append(startDialog);
  const dialogTitle = startDialog.querySelector('h3');
  const dialogMessage = startDialog.querySelector('p');
  const editPlan = startDialog.querySelector('[data-ride-edit]');
  const confirmTime = startDialog.querySelector('[data-ride-confirm]');
  const hasSpeech = Boolean(speech && window.SpeechSynthesisUtterance);
  // Use the phone's media controls for recorded exercises.
  if ('mediaSession' in navigator) {
    const session = navigator.mediaSession;
    let active = null;
    function action(name, handler) {
      try { session.setActionHandler(name, handler); } catch {}
    }
    function clearSession(audio) {
      if (active !== audio) return;
      active = null;
      session.metadata = null;
      session.playbackState = 'none';
      action('play', null);
      action('pause', null);
    }
    for (const audio of section.querySelectorAll('audio')) {
      audio.addEventListener('playing', () => {
        if (active && active !== audio) active.pause();
        active = audio;
        const title = (audio.getAttribute('aria-label') || 'Rideøvelse').split(' · ')[0];
        if ('MediaMetadata' in window) {
          session.metadata = new MediaMetadata({
            title, artist: 'Balina', album: 'Rideøvelser',
            artwork: [192, 512].map(size => ({
              src: 'icon-' + size + '.png', sizes: size + 'x' + size, type: 'image/png'
            }))
          });
        }
        session.playbackState = 'playing';
        action('pause', () => audio.pause());
        action('play', () => playRecording(audio));
      });
      audio.addEventListener('pause', () => {
        if (active === audio) session.playbackState = 'paused';
      });
      for (const event of ['ended', 'emptied', 'error']) {
        audio.addEventListener(event, () => clearSession(audio));
      }
    }
    window.addEventListener('hashchange', () => {
      if (active && location.hash !== '#oevelser') clearSession(active);
    });
  }
  const speechUnavailable = 'Oplæsning er ikke tilgængelig her. Du kan læse øvelserne nedenfor.';

  function showStartIssue(issue) {
    if (typeof startDialog.showModal !== 'function') {
      window.alert(issue.message);
      issue.field?.focus();
      return;
    }
    dialogTitle.textContent = issue.title;
    dialogMessage.textContent = issue.message;
    editPlan.textContent = issue.fixLabel || 'Luk';
    editPlan.onclick = () => {
      startDialog.close();
      issue.field?.focus();
    };
    confirmTime.hidden = !issue.minimumMinutes;
    confirmTime.textContent = issue.minimumMinutes > 90
      ? 'Brug automatisk tid og start'
      : `Brug ${issue.minimumMinutes} min. og start`;
    confirmTime.onclick = () => {
      startDialog.close();
      planner.useMinimumTime(issue.minimumMinutes);
      startRide();
    };
    startDialog.showModal();
  }

  const planner = createTrainingPlanner(section, chapterSelect, includeTrot, transcript, playbackRate, () => {
    if (hasSpeech) updateControls();
    else updateRecordingOnlyControls();
  });

  function updateRecordingOnlyControls() {
    const recording = planner.recording();
    play.textContent = recording ? 'Start indtalt lyd' : 'Start lydpas';
    status.textContent = recording ? 'Klar til at starte.' : speechUnavailable;
  }

  function playRecording(recording) {
    recording.play().catch(() => {
      status.textContent = 'Lydfilen kunne ikke afspilles. Prøv igen eller åbn lydfilen direkte.';
    });
  }

  if (!hasSpeech) {
    audioSettings.hidden = true;
    updateRecordingOnlyControls();
    play.disabled = false;
    play.addEventListener('click', () => {
      const recording = planner.recording();
      if (recording) playRecording(recording);
      else showStartIssue({title: 'Oplæsning er ikke tilgængelig', message: speechUnavailable});
    });
    return;
  }

  let voices = [];
  function refreshVoices() {
    const chosen = audioFields.voice.value;
    voices = speech.getVoices().filter(candidate => /^da(?:[-_]|$)/i.test(candidate.lang));
    audioFields.voice.replaceChildren(new Option('Vælg automatisk', ''), ...voices.map(voice => new Option(voice.name, voice.voiceURI)));
    if (voices.some(voice => voice.voiceURI === chosen)) audioFields.voice.value = chosen;
  }
  refreshVoices();
  speech.addEventListener('voiceschanged', refreshVoices);

  let queue = [];
  let previewing = false;
  let running = false;
  let timer;
  let deadline = 0;
  let remaining = 0;
  let utterance;
  let generation = 0;
  let audioContext;
  let musicGain;
  let musicTimer;
  let chordIndex = 0;
  const chords = [[130.81, 196, 261.63, 329.63], [110, 164.81, 220, 261.63],
    [87.31, 130.81, 174.61, 220], [98, 146.83, 196, 293.66]];

  function playChord() {
    const start = audioContext.currentTime;
    const chord = chords[chordIndex++ % chords.length];
    chord.forEach((frequency, index) => {
      const note = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      const onset = start + index * 0.18;
      note.frequency.value = frequency;
      envelope.gain.setValueAtTime(0, onset);
      envelope.gain.linearRampToValueAtTime(0.13, onset + 1.6);
      envelope.gain.exponentialRampToValueAtTime(0.001, onset + 6.6);
      envelope.gain.linearRampToValueAtTime(0, onset + 7);
      note.connect(envelope).connect(musicGain);
      note.start(onset);
      note.stop(onset + 7);
    });
  }

  function adjustMusicVolume(speaking) {
    if (!musicGain || !musicCheckbox.checked || !running) return;
    const gain = Number(audioFields.volume.value) / 100 * (speaking ? 0.095 : 0.25);
    musicGain.gain.setTargetAtTime(gain, audioContext.currentTime, 0.25);
  }

  function updateMusic() {
    if (!running || !musicCheckbox.checked) {
      clearInterval(musicTimer);
      musicTimer = undefined;
      if (musicGain) musicGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.15);
      return;
    }
    if (musicTimer !== undefined) return;
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      musicGain = audioContext.createGain();
      musicGain.gain.value = 0;
      musicGain.connect(audioContext.destination);
    }
    audioContext.resume().catch(() => {});
    adjustMusicVolume(Boolean(utterance));
    playChord();
    musicTimer = setInterval(playChord, 5600);
  }

  musicCheckbox.addEventListener('change', updateMusic);
  audioFields.volume.addEventListener('input', () => adjustMusicVolume(Boolean(utterance)));
  audioFields.pace.addEventListener('change', () => {
    planner.refresh();
    updateControls();
  });

  function updateControls() {
    const recording = planner.recording();
    const recordingPlaying = Boolean(recording && !recording.paused && !recording.ended);
    play.disabled = running || recordingPlaying;
    if (!queue.length) {
      const issue = planner.issue();
      if (issue) status.textContent = issue.title + '.';
      else if (status.dataset.validation === 'true') status.textContent = 'Klar til at starte.';
      status.dataset.validation = String(Boolean(issue));
    }
    play.textContent = queue.length ? 'Fortsæt' : recording ? 'Start indtalt lyd' : 'Start lydpas';
    guidedPlay.hidden = !planner.warmupSelected() || Boolean(queue.length);
    guidedPlay.disabled = recordingPlaying;
    pause.disabled = !running && !recordingPlaying;
    stop.disabled = !queue.length && !recordingPlaying && !(recording?.currentTime > 0 && !recording.ended);
    chapterSelect.disabled = Boolean(queue.length);
    includeTrot.disabled = Boolean(queue.length);
    planner.lock(Boolean(queue.length));
    audioFields.preview.disabled = Boolean(queue.length);
    audioFields.voice.disabled = Boolean(queue.length);
    audioFields.pace.disabled = Boolean(queue.length);
  }

  function suspend(message) {
    generation++;
    if (timer !== undefined) {
      remaining = Math.max(0, deadline - performance.now());
      clearTimeout(timer);
      timer = undefined;
    }
    running = false;
    updateMusic();
    speech.cancel();
    utterance = undefined;
    status.textContent = message;
    updateControls();
  }

  function next() {
    queue.shift();
    remaining = 0;
    runCue();
  }

  function waitForPractice() {
    adjustMusicVolume(false);
    const {title, seconds, preparation} = queue[0];
    const label = preparation ? 'Tid til at gøre klar' : seconds <= 5 ? 'Talepause' : 'Øvetid';
    status.textContent = `${title} · ${label} ${seconds.toLocaleString('da-DK')} sek.`;
    deadline = performance.now() + remaining;
    timer = setTimeout(() => {
      timer = undefined;
      next();
    }, remaining);
  }

  function runCue() {
    if (!queue.length) {
      suspend(previewing ? 'Lydprøven er færdig.' : 'Lydpasset er færdigt.');
      previewing = false;
      return;
    }
    if (remaining > 0) {
      waitForPractice();
      return;
    }
    const {title, words, seconds, phase} = queue[0];
    status.textContent = `${title} · ${phase === 'Fif undervejs' ? phase : 'Læser op'}`;
    const currentGeneration = generation;
    utterance = new SpeechSynthesisUtterance(words);
    utterance.lang = 'da-DK';
    utterance.rate = playbackRate();
    const voice = voices.find(candidate => candidate.voiceURI === audioFields.voice.value)
      || voices.find(candidate => /enhanced|premium|natural|forbedret/i.test(candidate.name))
      || voices.find(candidate => candidate.default)
      || voices[0];
    if (voice) utterance.voice = voice;
    utterance.onend = () => {
      if (currentGeneration !== generation) return;
      utterance = undefined;
      remaining = seconds * 1000;
      if (remaining) waitForPractice();
      else next();
    };
    utterance.onerror = () => {
      if (currentGeneration === generation) suspend('Oplæsningen blev afbrudt. Tryk Fortsæt for at prøve igen, eller læs øvelserne nedenfor.');
    };
    adjustMusicVolume(true);
    speech.speak(utterance);
  }

  function startRide({guided = false} = {}) {
    const recording = planner.recording();
    if (!guided && recording && !queue.length) {
      playRecording(recording);
      return;
    }
    if (!queue.length) {
      const issue = planner.issue();
      if (issue) {
        showStartIssue(issue);
        return;
      }
      const cues = planner.usesPlanner() ? planner.cues() : chapters.slice(Number(chapterSelect.value)).flatMap(([title, cues]) =>
        cues.filter(([, , trot]) => !trot || includeTrot.checked)
          .map(([words, seconds, , practiceTip]) => ({title, words, seconds, practiceTip})));
      queue = spaceInstructions(cues);
    }
    startPlayback();
  }
  play.addEventListener('click', () => startRide());
  guidedPlay.addEventListener('click', () => startRide({guided: true}));
  audioFields.preview.addEventListener('click', () => {
    previewing = true;
    queue = chapters[0][1].slice(0, 3).map(([words, seconds], index) => ({
      title: 'Lydprøve', words, seconds: index === 2 ? 0 : seconds,
    }));
    startPlayback();
  });

  function startPlayback() {
    delete status.dataset.validation;
    running = true;
    updateMusic();
    updateControls();
    runCue();
  }
  for (const recording of section.querySelectorAll('audio')) {
    for (const event of ['play', 'pause', 'ended']) {
      recording.addEventListener(event, updateControls);
    }
  }
  pause.addEventListener('click', () => {
    const recording = planner.recording();
    if (recording && !queue.length) recording.pause();
    else suspend('På pause. Tryk Fortsæt, når du er klar.');
  });
  stop.addEventListener('click', () => {
    const recording = planner.recording();
    if (recording && !queue.length) {
      recording.pause();
      recording.currentTime = 0;
      updateControls();
      return;
    }
    queue = [];
    previewing = false;
    suspend('Lydpasset er stoppet.');
    remaining = 0;
  });
  window.addEventListener('hashchange', () => {
    if (running && location.hash !== '#oevelser') suspend('På pause. Tryk Fortsæt, når du er klar.');
  });
  status.textContent = 'Klar til at starte.';
  updateControls();
})();
