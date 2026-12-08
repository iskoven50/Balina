(() => {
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
      ['Mærk efter, hvor benene ligger. Hvis de er gledet frem, så slip lidt i hoften, og lad dem finde tilbage under dig. Forestil dig, at øre, skulder, hofte og hæl ligger nogenlunde på linje.', 70],
      ['Lad knæene blive bløde, og mærk, hvordan Balinas skridt bevæger dit bækken. Prøv bare at følge med. Læg mærke til, hvordan den ene hofte løfter sig, og så den anden.', 75],
      ['Bliv lidt i den samme rytme. Kig frem, og lad Balina skridte videre, mens du mærker efter, om du kan sidde lidt mere afslappet.', 85],
    ]],
    ['Kropsbevidsthed og balance', [
      ['Når du er klar, kan du tage tøjlen lidt kortere, til du har en blød kontakt. Kig stadig frem. Kan du mærke under sædet, hvornår Balina træder frem med det ene bagben, og hvornår hun træder frem med det andet?', 55],
      ['Bliv ved et øjeblik. Se, om du kan fange rytmen igen, mens skuldrene får lov til at hvile.', 50],
      ['Mærk nu, om benene kan hænge lidt tungere, mens fødderne bliver i bøjlerne. Giv plads i knæene, så hofterne stadig kan følge skridten.', 75],
      ['På en lige, overskuelig strækning kan du prøve at lette dig fra sadlen. Fold lidt i hoften, og find balancen over bøjlerne. Bliv der et øjeblik.', 8],
      ['Sæt dig så stille ned igen, og lad Balina skridte videre, mens du får vejret roligt.', 75],
      ['Når du er klar, prøver vi én gang til. Læn dig lidt frem fra hoften, og løft dig lige fri af sadlen. Se frem ad stien.', 8],
      ['Kom blødt tilbage i sadlen. Mærk efter, om benene falder lidt roligere på plads denne gang.', 90],
    ]],
    ['Tempo og overgange', [
      ['Nu prøver vi at forkorte skridten lidt. Pust ud, ret dig let op, og gør bevægelsen i sædet mindre. Luk blidt om tøjlen, og giv efter, så snart Balina svarer.', 35],
      ['Så må hun gerne skridte lidt mere frem igen. Giv en lille hjælp med læggene, og lad hofterne følge de friskere skridt.', 50],
      ['Prøv igen. Pust ud, og bed om nogle lidt kortere skridt. Så snart du mærker, at hun svarer, kan du bløde hånden op.', 35],
      ['Og så frem igen. Mærk, hvordan hun træder lidt mere energisk frem under dig.', 60],
      ['Nu kan du selv veksle et par gange. Tag nogle kortere skridt, rid så frem igen, og giv jer tid til at finde rytmen mellem skiftene.', 70],
      ['Hvis stien ligger lige og fri foran jer, og underlaget er godt, så tag en kort trav. Find takten i letridningen, og mærk, om den bliver ved med at være jævn, når du beder om lidt mere energi.', 35, true],
      ['Gør klar til skridt igen. Pust ud, og luk blidt om tøjlen. Giv efter, når Balina skridter.', 45, true],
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

  function spaceInstructions(cues) {
    return cues.flatMap(cue => {
      const phrases = spokenPhrases(cue.words);
      return phrases.map((words, index) => ({
        title: cue.title,
        words,
        seconds: index === phrases.length - 1 ? cue.seconds : sentencePause,
      }));
    });
  }

  function createTrainingPlanner(chapterSelect, includeTrot, transcript, playbackRate, refreshPlayback) {
    const exercises = [
      {id: 'turn', name: 'Drej hesten i skridt', cues: [
        ['Vælg en bred, fri strækning. Kig mod venstre, hvor du vil hen, og lad skuldrene følge. Vis Balina vejen med venstre hånd, og hold en blød kontakt på højre tøjle. Rid ligeud igen.', 35],
        ['Prøv mod højre. Se først, hvor du vil hen. Bed om en rolig bue med højre hånd, og lad venstre hånd følge og støtte. Mærk, om skridten beholder den samme rytme.', 35],
      ]},
      {id: 'circles', name: 'Stor volte og ligeud', arena: true, cues: [
        ['Rid en stor volte til venstre. Kig et stykke foran dig på volten. Lad Balina følge buen omkring venstre ben, og rid lige frem, når du er tilbage på sporet.', 40],
        ['Prøv en lige så stor volte til højre. Mærk, om du kan holde takt og størrelse på buen uden at trække med indvendige hånd.', 40],
      ]},
      {id: 'walkTrot', name: 'Skridt – trav – skridt', cues: [
        ['Find god plads og fast underlag. Rid en aktiv skridt. Bed om nogle rolige travtrin, find takten i letridningen, og gå tilbage til skridt, mens Balina stadig er i balance.', 40],
        ['Prøv endnu en overgang. Sørg for, at skridten har fundet takten, før du beder om trav igen. Giv efter, så snart Balina svarer.', 40],
      ]},
      {id: 'risingTrot', name: 'Letridning og skift af diagonal', arena: true, cues: [
        ['Rid frem i en rolig trav. Mærk, hvordan du løfter dig i takt med bevægelsen. Find den udvendige skulders rytme med et kort blik, og se frem igen.', 35],
        ['Skift volte. Bliv nede én takt ekstra for at skifte diagonal, og find den nye rytme. Gå tilbage i skridt, når du har mærket, at takten er jævn.', 40],
      ]},
      {id: 'canterDepart', name: 'Galopanspring fra trav', arena: true, cues: [
        ['Når Balina er varm, så find en rolig, aktiv trav på venstre hånd. Giv plads med venstre hånd, behold venstre ben ved gjorden, og før højre ben lidt tilbage. Bed om venstre galop. Rid nogle rolige spring, og gå tilbage i trav og skridt.', 55],
        ['Når der er ro igen, så prøv på højre hånd. Højre ben bliver ved gjorden, venstre ben kommer lidt tilbage, og du bliver siddende midt over Balina. Rid tilbage i trav og skridt i dit eget tempo.', 55],
      ]},
      {id: 'walkCanter', name: 'Galopanspring fra skridt', arena: true, advanced: true, cues: [
        ['Find en aktiv, afspændt skridt på venstre hånd. Behold venstre schenkel ved gjorden, før højre schenkel lidt tilbage, og bed roligt om venstre galop. Rid videre i nogle få spring, og gå ned via trav, hvis det giver en bedre overgang.', 55],
        ['Prøv fra skridt på højre hånd, når Balina er klar. Højre ben bliver ved gjorden, mens venstre ben går lidt tilbage. Giv efter, når hun springer an. Kom roligt tilbage i skridt og ros hende.', 55],
      ]},
      {id: 'seat', name: 'Rytterens balance i skridt', cues: [
        ['Mærk, hvordan sadlen bevæger sig under dig. Kig frem, og lad knæene være bløde, så dit bækken kan følge skridten.', 40],
        ['Tjek, om begge fødder hviler lige i bøjlerne. Giv slip i lårene, og mærk, om du kan sidde lige blødt til begge sider.', 35],
      ]},
      {id: 'hands', name: 'Rolige hænder og blød kontakt', cues: [
        ['Tag blød kontakt til begge tøjler. Lad albuerne følge Balinas hals i skridten, mens hænderne bliver foran dig.', 40],
        ['Pust ud, og mærk, om du kan beholde den samme lette kontakt over nogle skridt. Slip spændingen i fingrene, hvis du kommer til at holde fast.', 30],
      ]},
      {id: 'halt', name: 'Skridt – parade – skridt', cues: [
        ['Rid lige frem i en aktiv skridt. Pust ud, ret dig let op, og bed roligt om parade. Stå et øjeblik, blødgør hånden, og rid frem igen.', 40],
        ['Prøv igen, når der er plads. Sigt efter, at de sidste skridt inden paraden og de første bagefter føles lige rolige.', 35],
      ]},
      {id: 'tempo', name: 'Temposkift i skridt', cues: [
        ['Pust ud, og gør bevægelsen i sædet lidt mindre. Bed om nogle kortere skridt med en let anholdning, og giv efter, når Balina svarer.', 30],
        ['Bed om en friskere skridt, og lad hofterne følge bevægelsen. Prøv at veksle et par gange i jeres eget tempo, mens skridten bliver ved med at være taktfast.', 45],
      ]},
      {id: 'bends', name: 'Bløde buer og sporskifte', cues: [
        ['Hvor der er plads, rider du en blød bue til venstre. Kig derhen, hvor du vil hen, og rid lige frem igen, inden du vender til den anden side.', 30],
        ['Prøv en lige så stor bue til højre. Mærk, om du kan beholde rytmen og den bløde kontakt hele vejen rundt.', 35],
      ]},
      {id: 'poles', name: 'Skridtbomme', arena: true, cues: [
        ['Brug et par bomme, der allerede er lagt til skridt. Rid lige på midten i en rolig takt, og lad Balina se bommene og strække halsen.', 40],
        ['Rid lige frem efter bommene, og kom rundt i en stor bue. Prøv fra den anden side, når I har god plads. Har du ingen bomme lagt ud, så fortsæt i en aktiv skridt.', 40],
      ]},
      {id: 'legYield', name: 'Schenkelvigning', cues: [
        ['Find god plads. Bed om et par skridt skråt frem mod højre. Stil Balina ganske let til venstre, giv venstre schenkel lidt bag gjorden, og støt blødt på højre tøjle. Ret ligeud og ros hende.', 40],
        ['Prøv mod venstre. Stil hende let til højre, og bed med højre schenkel, mens venstre hånd støtter. Tag et par skridt sidelæns og frem, og rid ligeud igen.', 40],
      ]},
      {id: 'shoulderIn', name: 'Versade', arena: true, cues: [
        ['På venstre volte rider du langs langsiden. Tænk begyndelsen af en volte, og før skuldrene lidt inden for sporet. Behold bøjningen omkring venstre ben ved gjorden, støt på højre tøjle, og rid et par skridt ligeud igen.', 45],
        ['Skift volte, når det passer. På højre hånd fører du skuldrene let ind, bøjer omkring højre ben og holder en blød støtte på venstre tøjle. Tag nogle få skridt, og ret ligeud.', 45],
      ]},
      {id: 'halfPass', name: 'Traversade på diagonalen', arena: true, cues: [
        ['Find en kort diagonal mod højre. Behold en let højrebøjning omkring højre schenkel. Venstre schenkel beder bagparten følge med. Lad forparten føre lidt, og ret ligeud efter nogle få skridt.', 45],
        ['Prøv på en kort diagonal til venstre. Bøj omkring venstre schenkel, og lad højre schenkel føre bagparten med. Rid lige frem igen, så snart du har et par gode skridt.', 45],
      ]},
      {id: 'shoulderFore', name: 'Skulder-for i skridt', arena: true, cues: [
        ['Rid på venstre hånd. Før Balinas skuldre ganske lidt ind fra sporet. Behold skridtrytmen og en let støtte på højre tøjle. Rid ligeud igen efter nogle få skridt.', 35],
        ['Prøv på højre hånd. Hold vinklen lille. Mærk, om højre bagben kan træde frem under kroppen, mens Balina bliver ved med at søge frem.', 35],
      ]},
      {id: 'haunchesIn', name: 'Travers langs langsiden', arena: true, advanced: true, cues: [
        ['Rid på venstre hånd. Hold forparten på sporet, og bed ganske let med højre ben bag gjorden, så bagparten kommer lidt indenfor. Behold bøjningen til venstre. Ret ligeud efter nogle få skridt.', 40],
        ['Prøv på højre hånd. Forparten bliver på sporet, mens venstre ben beder bagparten lidt ind. Bevar en rolig skridt, og ret ligeud og ros.', 40],
      ]},
      {id: 'simpleChange', name: 'Simpelt galopskift via skridt', arena: true, advanced: true, cues: [
        ['I en rolig venstre galop forbereder du en overgang til skridt. Når Balina skridter afslappet, så skift hjælperne og bed om højre galop. Brug den tid, I har brug for i skridten.', 60],
        ['Prøv den anden vej, hvis overgangen føles rolig. Fra højre galop til skridt, og derefter anspring til venstre. Rid ud af øvelsen og giv en skridtpause.', 60],
      ]},
      {id: 'canterTempo', name: 'Temposkift i galop', arena: true, advanced: true, cues: [
        ['Find en god, rolig grundgalop. På en lige strækning kan du bede om lidt større spring. Vend roligt tilbage til grundgaloppen, mens takten stadig er jævn.', 45],
        ['Gentag på den anden volte. Prøv nogle få større spring, og find tilbage til grundgaloppen med en rolig udånding. Gå ned i skridt og giv Balina en pause.', 45],
      ]},
      {id: 'counterCanter', name: 'Kontragalop', arena: true, advanced: true, cues: [
        ['Når Balina er varm og i balance, så prøv en flad bue i højre galop. Behold galophjælperne, og hold buen så stor, at rytmen bliver ved med at være jævn. Gå tilbage til trav og skridt i dit eget tempo.', 55],
        ['Når I er klar, så prøv en flad bue i venstre galop. Sid roligt, og behold venstre galop gennem buen. Rid ud af øvelsen og ned i skridt, mens balancen stadig er god.', 55],
      ]},
      {id: 'changes', name: 'Changementer', arena: true, advanced: true, cues: [
        ['Når galoppen er lige, rolig og klar til et skift, kan du prøve ét changement fra højre til venstre. Forbered med en lille halv parade, skift hjælperne roligt, og rid lige frem bagefter. Skridt, når I er klar.', 55],
        ['Prøv ét skift den anden vej, hvis galoppen er lige og energisk. Sid midt over Balina, skift hjælperne roligt, og rid lige frem. Gå ned i skridt og ros hende.', 55],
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

    const section = document.getElementById('oevelser');
    const title = section.querySelector('h3');
    const description = title.nextElementSibling;
    const trailDescription = description.textContent;
    const chapterLabel = chapterSelect.parentElement;
    const trotLabel = includeTrot.parentElement;
    const modeLabel = document.createElement('label');
    modeLabel.innerHTML = 'Træningspas <select><option value="trail">Dressur i skoven</option><option value="single">Øv én ting</option><option value="custom">Sammensæt dit eget pas</option></select>';
    chapterLabel.before(modeLabel);
    const mode = modeLabel.querySelector('select');
    const panel = document.createElement('div');
    panel.hidden = true;
    panel.innerHTML = `
      <label>Hvor rider du?
        <select data-ride-field="place"><option value="trail">I skoven</option><option value="arena">På bane eller i ridehus</option></select>
      </label>
      <div data-ride-field="singleControls" hidden>
        <label>Vælg én øvelse <select data-ride-field="singleExercise"></select></label>
        <label>Gentagelser <select data-ride-field="singleRepetitions"></select></label>
        <p class="small muted">Start, når I er klar til øvelsen. Du kan sætte lydguiden på pause undervejs.</p>
      </div>
      <div data-ride-field="customSelection">
      <label>Træningsfokus <select data-ride-field="focus"><option value="">Jeg vælger selv</option></select></label>
      <p class="small muted">Vælg øvelser i den rækkefølge, du vil ride dem. Et fokus vælger et forslag, du selv kan tilpasse.</p>
      <fieldset style="border:1px solid var(--line);border-radius:12px;padding:12px;margin:12px 0;min-width:0">
        <legend>Øvelser og gentagelser</legend>
        <div data-ride-field="options"></div>
        <p class="small muted">Én gentagelse går gennem hele øvelsen, inklusive begge sider, hvor det er relevant.</p>
      </fieldset>
      </div>
      <label>Skridtpause mellem øvelser og gentagelser
        <select data-ride-field="interval"><option value="15">15 sek.</option><option value="30" selected>30 sek.</option><option value="45">45 sek.</option><option value="60">60 sek.</option><option value="90">90 sek.</option></select>
      </label>
      <div data-ride-field="durationControls">
      <label>Ønsket samlet varighed i minutter
        <input data-ride-field="duration" type="number" min="8" max="90" step="1" inputmode="numeric" placeholder="Automatisk ud fra øvelserne">
      </label>
      <p class="small muted">Ved valgt varighed lægger appen ekstra rolig skridt ind. Oplæsningshastigheden kan flytte den samlede tid lidt.</p>
      </div>
      <p data-ride-field="estimate" class="small" role="status"></p>
      <ol data-ride-field="order" class="small"></ol>`;
    trotLabel.after(panel);
    const fields = Object.fromEntries([...panel.querySelectorAll('[data-ride-field]')]
      .map(element => [element.dataset.rideField, element]));
    const practiceTranscript = document.createElement('details');
    practiceTranscript.hidden = true;
    const summary = document.createElement('summary');
    summary.textContent = 'Læs dit træningspas';
    const practiceText = document.createElement('div');
    practiceTranscript.append(summary, practiceText);
    transcript.after(practiceTranscript);
    const selected = new Map();
    const exerciseControls = new Map();
    const singleGroups = [
      ['Grundridning', ['turn', 'circles', 'walkTrot', 'risingTrot', 'seat', 'hands', 'halt', 'tempo', 'bends', 'poles']],
      ['Schenkelvigning og sidebevægelser', ['legYield', 'shoulderFore', 'shoulderIn', 'haunchesIn', 'halfPass']],
      ['Galoparbejde', ['canterDepart', 'walkCanter', 'canterTempo', 'simpleChange', 'counterCanter', 'changes']],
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
      row.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) minmax(88px,auto);gap:8px;align-items:center;margin-bottom:6px';
      const label = document.createElement('label');
      label.style.cssText = 'flex-direction:row;align-items:center;margin:0';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.style.cssText = 'width:auto;min-height:0';
      label.append(checkbox, exercise.name);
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

    function buildPlan() {
      const single = mode.value === 'single';
      const selection = single ? new Map(fields.singleExercise.value
        ? [[fields.singleExercise.value, Number(fields.singleRepetitions.value)]] : []) : selected;
      if (!selection.size) return {message: single ? 'Vælg en øvelse for at starte.' : 'Vælg et fokus eller mindst én øvelse.'};
      const hasAdvanced = exercises.some(exercise => exercise.advanced && selection.has(exercise.id));
      const cues = single ? [] : [
        {title: 'Opvarmning', words: 'Start i en frisk, rolig skridt. Giv Balina lidt længere tøjle, kig frem, og pust ud. Mærk, om du sidder over midten med bløde knæ og hænder. Lad hende varme op i sit eget tempo.', seconds: 210, flexible: true},
      ];
      if (hasAdvanced && !single) cues.push({
        title: 'Opvarmning inden galop', seconds: 210, flexible: true,
        words: 'Brug de næste minutter til let trav på begge volter og lidt almindelig galop, hvis Balina er klar. Vælg et roligt tempo. Hvis hun stadig har brug for at blive varm, så sæt lydpasset på pause, til I er klar.',
      });
      const rounds = [...selection].flatMap(([id, repetitions]) => {
        const exercise = exercises.find(item => item.id === id);
        return Array.from({length: repetitions}, (_, index) => ({exercise, repeat: index > 0}));
      });
      rounds.forEach(({exercise, repeat}, index) => {
        exercise.cues.forEach(([words, seconds], cueIndex) => {
          cues.push({title: exercise.name, words: repeat && cueIndex === 0 ? 'Tag en runde mere, når I er klar. ' + words : words, seconds});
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
        return {message: 'Skriv et helt antal minutter mellem 8 og 90.'};
      }
      const minutes = Number(fields.duration.value);
      if (minutes && minutes * 60 < baseline) {
        return {message: `Øvelserne tager ca. ${Math.ceil(baseline / 60)} min. med de valgte gentagelser og pauser. Vælg længere tid, færre gentagelser eller kortere skridtpauser.`};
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
      for (const exercise of exercises) {
        const {row, checkbox, repetitions} = exerciseControls.get(exercise.id);
        const available = availableAtVenue(exercise);
        row.style.display = available ? 'grid' : 'none';
        if (!available) selected.delete(exercise.id);
        checkbox.checked = selected.has(exercise.id);
        repetitions.disabled = !checkbox.checked;
        repetitions.value = selected.get(exercise.id) || 1;
      }
      plan = buildPlan();
      fields.estimate.textContent = plan.message;
      fields.order.replaceChildren(...[...selected].map(([id, repetitions]) => {
        const item = document.createElement('li');
        item.textContent = `${exercises.find(exercise => exercise.id === id).name} · ${repetitions} ×`;
        return item;
      }));
      practiceText.replaceChildren(...(plan.cues || []).map(cue => {
        const paragraph = document.createElement('p');
        paragraph.textContent = cue.words + (cue.seconds ? ` (${cue.seconds} sek. før næste instruktion)` : '');
        return paragraph;
      }));
      practiceTranscript.hidden = mode.value === 'trail' || !plan.cues;
    }

    function applyFocus(keepRepetitions = false) {
      const previous = new Map(selected);
      selected.clear();
      for (const id of fields.focus.value.split(',').filter(Boolean)) {
        selected.set(id, keepRepetitions ? (previous.get(id) || 1) : 1);
      }
    }
    function syncMode() {
      const trail = mode.value === 'trail';
      const single = mode.value === 'single';
      panel.hidden = trail;
      chapterLabel.style.display = trail ? '' : 'none';
      trotLabel.style.display = trail ? 'flex' : 'none';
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
    mode.addEventListener('change', () => {
      syncMode();
      renderPlan();
      refreshPlayback();
    });
    listSingleExercises();
    syncMode();
    renderPlan();
    return {
      usesPlanner: () => mode.value !== 'trail',
      cues: () => plan.cues,
      refresh: renderPlan,
      lock(locked) {
        mode.disabled = locked;
        panel.inert = locked;
      },
    };
  }

  const chapterSelect = document.getElementById('rideChapter');
  const includeTrot = document.getElementById('rideIncludeTrot');
  const play = document.getElementById('ridePlay');
  const pause = document.getElementById('ridePause');
  const stop = document.getElementById('rideStop');
  const musicToggle = document.createElement('label');
  musicToggle.style.cssText = 'flex-direction:row;align-items:center';
  musicToggle.className = 'small';
  const musicCheckbox = document.createElement('input');
  musicCheckbox.type = 'checkbox';
  musicCheckbox.style.cssText = 'width:auto;min-height:0';
  musicCheckbox.disabled = !window.AudioContext && !window.webkitAudioContext;
  musicToggle.append(musicCheckbox, ' Rolig baggrundsmusik');
  includeTrot.parentElement.after(musicToggle);
  const audioSettings = document.createElement('details');
  audioSettings.open = true;
  audioSettings.innerHTML = `
    <summary>Lydindstillinger</summary>
    <label>Dansk stemme <select data-ride-audio="voice"></select></label>
    <label>Tempo for oplæsning
      <select data-ride-audio="pace"><option value="0.82">Ekstra roligt</option><option value="0.92" selected>Roligt</option><option value="1">Almindeligt</option></select>
    </label>
    <label>Musikstyrke <input data-ride-audio="volume" type="range" min="0" max="100" value="65"></label>
    <button class="secondary" type="button" data-ride-audio="preview">Prøv stemmen</button>`;
  musicToggle.after(audioSettings);
  const audioFields = Object.fromEntries([...audioSettings.querySelectorAll('[data-ride-audio]')]
    .map(element => [element.dataset.rideAudio, element]));
  const playbackRate = () => Number(audioFields.pace.value);
  const status = document.getElementById('rideStatus');
  const transcript = document.getElementById('rideTranscript');
  const speech = window.speechSynthesis;

  chapters.forEach(([title, cues], index) => {
    chapterSelect.add(new Option(title, index));
    const heading = document.createElement('h4');
    heading.textContent = title;
    transcript.append(heading);
    for (const [words, seconds, trot] of cues) {
      const paragraph = document.createElement('p');
      paragraph.textContent = [trot ? 'Valgfri trav. ' : '', words, seconds ? ` (${seconds} sek. øvetid)` : ''].join('');
      transcript.append(paragraph);
    }
  });

  const hasSpeech = Boolean(speech && window.SpeechSynthesisUtterance);
  const planner = createTrainingPlanner(chapterSelect, includeTrot, transcript, playbackRate, () => {
    if (hasSpeech) updateControls();
  });

  if (!hasSpeech) {
    audioSettings.hidden = true;
    status.textContent = 'Oplæsning er ikke tilgængelig her. Du kan læse øvelserne nedenfor.';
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
    play.disabled = running || (!queue.length && planner.usesPlanner() && !planner.cues());
    play.textContent = queue.length ? 'Fortsæt' : 'Start lydpas';
    pause.disabled = !running;
    stop.disabled = !queue.length;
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
    const {title, seconds} = queue[0];
    const label = seconds <= 5 ? 'Talepause' : 'Øvetid';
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
    const {title, words, seconds} = queue[0];
    status.textContent = `${title} · Læser op`;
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

  play.addEventListener('click', () => {
    if (!queue.length) {
      const cues = planner.usesPlanner() ? planner.cues() : chapters.slice(Number(chapterSelect.value)).flatMap(([title, cues]) =>
        cues.filter(([, , trot]) => !trot || includeTrot.checked)
          .map(([words, seconds]) => ({title, words, seconds})));
      queue = spaceInstructions(cues);
    }
    startPlayback();
  });
  audioFields.preview.addEventListener('click', () => {
    previewing = true;
    queue = chapters[0][1].slice(0, 3).map(([words, seconds], index) => ({
      title: 'Lydprøve', words, seconds: index === 2 ? 0 : seconds,
    }));
    startPlayback();
  });

  function startPlayback() {
    running = true;
    updateMusic();
    updateControls();
    runCue();
  }
  pause.addEventListener('click', () => suspend('På pause. Tryk Fortsæt, når du er klar.'));
  stop.addEventListener('click', () => {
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
