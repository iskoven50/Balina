(() => {
  const chapters = [
    ['Opvarmning og opstilling', [
      ['Velkommen til Dressur i skoven. Rid Balina frem i en frisk, rolig skridt på en lige sti. Giv hende lang eller halvlang tøjle, så hun kan strække halsen.', 105],
      ['Træk vejret dybt ind, og pust langsomt ud. Lad skuldrene synke, og kig langt frem ad stien. Mærk, hvordan du sidder, når du holder blikket fremme.', 75],
      ['Tjek din lodrette linje fra øre gennem skulder og hofte til hæl. Lad benene hvile under dig. Hvis et ben glider frem, så slip spændingen i hoften, og lad benet falde på plads.', 70],
      ['Slip spændingen i knæ og inderlår. Lad bækkenet følge Balinas skridt. Mærk, hvordan højre og venstre hofte bevæger sig på skift.', 75],
      ['Tjek igen. Blødt blik frem, rolige skuldre og lange ben. Fortsæt i samme skridt, mens Balina bliver varm.', 85],
    ]],
    ['Kropsbevidsthed og balance', [
      ['Kort tøjlen lidt til en blød kontakt. Hold blikket fremme, og mærk under dine sædeben. Kan du fornemme, hvornår Balinas højre bagben træder frem, og hvornår det venstre gør?', 55],
      ['Prøv igen. Slip skuldrene, kig frem, og mærk rytmen under højre og venstre sædeben.', 50],
      ['Behold fødderne i stigbøjlerne. Gør benene lange, og lad dem hænge tungt langs siden. Mærk, om du kan følge skridten, mens knæene forbliver bløde.', 75],
      ['Find en lige, overskuelig strækning. Læn dig lidt frem fra hoften, og løft dig lige fri af sadlen i let sæde. Hold balancen over stigbøjlerne med bløde knæ.', 8],
      ['Sæt dig blødt ned igen. Tag et par rolige vejrtrækninger i skridt.', 75],
      ['Gentag. Læn dig lidt frem fra hoften, løft dig i let sæde, og hold blikket fremme.', 8],
      ['Sæt dig blødt ned igen. Mærk, om benene ligger roligere under dig.', 90],
    ]],
    ['Tempo og overgange', [
      ['Gør dig klar til at forkorte skridten. Ret dig lidt op, pust ud, og gør bevægelsen i dit sæde mindre. Luk let om tøjlen, og giv efter, så snart Balina svarer.', 35],
      ['Bed om en friskere skridt. Lad hofterne følge bevægelsen, og giv en let hjælp med begge lægge.', 50],
      ['Gentag. Pust ud, gør sædet roligt, og bed om nogle kortere skridt. Giv efter, når Balina svarer.', 35],
      ['Rid frem i en frisk skridt igen. Lad hofterne følge, og mærk, hvordan hun træder frem under dig.', 60],
      ['Gentag skiftet i dit eget tempo. Et par kortere skridt, og derefter frem i frisk skridt.', 70],
      ['Hvis stien er fri, lige og med godt underlag, så rid frem i en kort, rolig trav. Rid letridning, og mærk, om du kan bevare en jævn takt, når du beder om lidt mere energi.', 35, true],
      ['Gå roligt tilbage i skridt. Pust ud, og brug en let anholdning. Giv efter, når Balina skridter.', 45, true],
      ['Bliv i en afslappet, frisk skridt, og find en bred strækning til næste øvelse.', 65],
    ]],
    ['Schenkelvigning og slalom', [
      ['Find en bred, fri strækning. Rid lige frem fra venstre side, og bed om et par skridt skråt frem mod højre. Læg venstre schenkel lidt tilbage, og støt let på højre tøjle. Ros Balina, og rid lige frem igen.', 40],
      ['Prøv til venstre. Læg højre schenkel lidt tilbage, og støt let på venstre tøjle. Bed om et par skridt skråt frem, ros, og rid ligeud.', 40],
      ['Gentag til højre, hvis der stadig er fri plads. Bed om et par rolige skridt, og rid lige frem igen.', 45],
      ['Gentag til venstre. Hold rytmen i skridt, og ros, når Balina flytter sig.', 45],
      ['Rid bløde slalombuer, hvor stien er bred og fri. Se i den retning, du vil, lad skuldrene følge, og find tilbage til ligeud mellem buerne. Fortsæt i dit eget tempo.', 95],
    ]],
    ['Afskridtning', [
      ['Giv Balina lange tøjler, klap hende på halsen, og lad hende strække sig i afslappet skridt.', 125],
      ['Mærk, hvordan du sidder nu. Bløde skuldre, lange ben og en rolig vejrtrækning. Dressurpasset er slut. God tur videre med Balina.', 0],
    ]],
  ];

  const chapterSelect = document.getElementById('rideChapter');
  const includeTrot = document.getElementById('rideIncludeTrot');
  const play = document.getElementById('ridePlay');
  const pause = document.getElementById('ridePause');
  const stop = document.getElementById('rideStop');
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

  if (!speech || !window.SpeechSynthesisUtterance) {
    status.textContent = 'Oplæsning er ikke tilgængelig her. Du kan læse øvelserne nedenfor.';
    return;
  }

  let queue = [];
  let running = false;
  let timer;
  let deadline = 0;
  let remaining = 0;
  let utterance;
  let generation = 0;

  function updateControls() {
    play.disabled = running;
    play.textContent = queue.length ? 'Fortsæt' : 'Start lydpas';
    pause.disabled = !running;
    stop.disabled = !queue.length;
    chapterSelect.disabled = Boolean(queue.length);
    includeTrot.disabled = Boolean(queue.length);
  }

  function suspend(message) {
    generation++;
    if (timer !== undefined) {
      remaining = Math.max(0, deadline - performance.now());
      clearTimeout(timer);
      timer = undefined;
    }
    running = false;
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
    const {title} = queue[0];
    status.textContent = `${title} · Øvetid ${Math.ceil(remaining / 1000)} sek.`;
    deadline = performance.now() + remaining;
    timer = setTimeout(() => {
      timer = undefined;
      next();
    }, remaining);
  }

  function runCue() {
    if (!queue.length) {
      suspend('Lydpasset er færdigt.');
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
    utterance.rate = 0.9;
    const voice = speech.getVoices().find(candidate => /^da(?:[-_]|$)/i.test(candidate.lang));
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
    speech.speak(utterance);
  }

  play.addEventListener('click', () => {
    if (!queue.length) {
      queue = chapters.slice(Number(chapterSelect.value)).flatMap(([title, cues]) =>
        cues.filter(([, , trot]) => !trot || includeTrot.checked)
          .map(([words, seconds]) => ({title, words, seconds})));
    }
    running = true;
    updateControls();
    runCue();
  });
  pause.addEventListener('click', () => suspend('På pause. Tryk Fortsæt, når du er klar.'));
  stop.addEventListener('click', () => {
    queue = [];
    suspend('Lydpasset er stoppet.');
    remaining = 0;
  });
  window.addEventListener('hashchange', () => {
    if (running && location.hash !== '#oevelser') suspend('På pause. Tryk Fortsæt, når du er klar.');
  });
  status.textContent = 'Klar til at starte.';
  updateControls();
})();
