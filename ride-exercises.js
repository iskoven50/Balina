(() => {
  const chapters = [
    ['Opvarmning og opstilling', [
      ['Hej, og velkommen. Find en lige sti, hvor I kan skridte roligt frem. Giv Balina lidt mere tøjle, så hun kan strække halsen, og lad hende finde sin egen rytme. Skridt bare videre, mens I begge falder til ro.', 105],
      ['Tænk på, hvor du kigger hen. Lad blikket glide frem ad stien. Tag så en rolig indånding, og mærk, hvordan skuldrene kan falde lidt, når du puster ud.', 75],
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
    if (musicGain) musicGain.gain.setTargetAtTime(speaking ? 0.025 : 0.055, audioContext.currentTime, 0.25);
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
    utterance.rate = 0.94;
    const danishVoices = speech.getVoices().filter(candidate => /^da(?:[-_]|$)/i.test(candidate.lang));
    const voice = danishVoices.find(candidate => /enhanced|premium|natural|forbedret/i.test(candidate.name))
      || danishVoices.find(candidate => candidate.default)
      || danishVoices[0];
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
      queue = chapters.slice(Number(chapterSelect.value)).flatMap(([title, cues]) =>
        cues.filter(([, , trot]) => !trot || includeTrot.checked)
          .map(([words, seconds]) => ({title, words, seconds})));
    }
    running = true;
    updateMusic();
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
