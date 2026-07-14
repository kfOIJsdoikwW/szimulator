function corners(){
  return `<span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>`;
}
function phSVG(){
  return `${corners()}
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="4" width="20" height="16" stroke="#20180c" stroke-width="2"/><circle cx="8" cy="10" r="2" fill="#20180c"/><path d="M3 18l6-6 4 4 3-3 5 5" stroke="#20180c" stroke-width="2"/></svg>`;
}

/* ---- real content for topics 1-3 ---- */
const topicsData = {
  "01": {
    title: "Bírói és ügyészi engedélyhez kötött és nem kötött leplezett eszközök elhatárolása",
    shortDesc: "Hogyan határolható el a bírói és ügyészi engedélyhez kötött, illetve az engedélyhez nem kötött leplezett eszközök köre a nyomozás során.",
    thumb: "1temakor.png",
    explainImg: "1temakor magyarazo.png",
    theory: [
      "A büntetőeljárás során alkalmazott leplezett eszközök olyan különleges bűnüldözési tevékenységek, amelyeket az erre feljogosított szervek az érintett tudta nélkül, alapvető jogok korlátozásával végeznek. Az eljárásjogi garanciák érvényesítése érdekében a törvény a leplezett eszközöket az engedélyezési szintjük alapján három kategóriába sorolja: bírói vagy ügyészi engedélyhez nem kötött, ügyészi engedélyhez kötött, valamint bírói engedélyhez kötött eszközök.",
      "Bírói vagy ügyészi engedélyhez nem kötött eszközök: Ezeket a feljogosított szervek önállóan, saját hatáskörben alkalmazhatják információgyűjtésre vagy -ellenőrzésre. Ide tartozik a titkosan együttműködő személy igénybevétele, a rejtett megfigyelés (figyelés technikai rögzítése), a sérülést nem okozó csapda, vagy a hírközlő eszközök technikai azonosító adatainak titkos megszerzése.",
      "Ügyészi engedélyhez kötött eszközök: Olyan intézkedések, amelyek alkalmazásához az ügyészség előzetes engedélye szükséges. Ide tartozik a fizetési műveletek megfigyelése vagy teljesítésük felfüggesztése, az álvásárlás (színlelt megállapodás dolog megszerzésére), a fedett nyomozó alkalmazása, valamint a fedőokiratok és fedőadatok felhasználása.",
      "Bírói engedélyhez kötött eszközök: A legsúlyosabb alapjog-korlátozással járó eszközök, amelyek kizárólag független bíró előzetes engedélyével, esetenként legfeljebb 90 napra alkalmazhatók. Ide tartozik a lehallgatás (kommunikáció tartalmának rögzítése), a titkos kutatás (lakás, jármű titkos átkutatása), a hely titkos megfigyelése (technikai eszköz elhelyezése lakásban), a küldemény titkos megismerése (postai csomag felbontása) és az információs rendszer titkos megfigyelése."
    ],
    example: "Ha a nyomozó hatóságnak csupán arra van szüksége, hogy megállapítsa egy bűncselekménnyel összefüggésbe hozható mobiltelefon technikai azonosító adatait vagy földrajzi hollétét, azt külön bírói vagy ügyészi engedély nélkül, önállóan is megteheti technikai eszközzel. Ha azonban a nyomozók az adott telefonon zajló beszélgetések vagy üzenetváltások tényleges tartalmát szeretnék titokban megismerni és rögzíteni, ahhoz már kötelezően bírói engedélyt, azaz lehallgatást kell beszerezniük. Amennyiben ugyanebben az ügyben színlelt megállapodással (álvásárlással) akarnak tárgyi bizonyítási eszközt beszerezni az elkövetőktől, úgy ügyészi engedélyért kell folyamodniuk.",
    laws: [
      { ref: "2017. évi XC. törvény (Be.) 214. § (4)", text: "A büntetőeljárásban a) bírói vagy ügyészi engedélyhez nem kötött, b) ügyészi engedélyhez kötött, valamint c) bírói engedélyhez kötött leplezett eszközök alkalmazhatók." },
      { ref: "215. § (5)", text: "A leplezett eszközök alkalmazására feljogosított szerv a bűncselekménnyel kapcsolatba hozható a) személyt, lakást, egyéb helyiséget, bekerített helyet, nyilvános vagy a közönség részére nyitva álló helyet, illetve járművet, vagy b) tárgyi bizonyítási eszközt képező dolgot titokban megfigyelhet, a történtekről információt gyűjthet, valamint az észlelteket technikai eszközzel rögzítheti (a továbbiakban: rejtett figyelés)." },
      { ref: "215. § (9)", text: "A leplezett eszközök alkalmazására feljogosított szerv a bűncselekmény megszakítása, a bűncselekmény elkövetőjének azonosítása, illetve a bizonyítás érdekében elektronikus hírközlő hálózat vagy eszköz útján, illetve információs rendszeren folytatott kommunikáció tényének a megállapításához, az elektronikus hírközlő eszköz vagy információs rendszer azonosításához, illetve hollétének megállapításához szükséges adatokat titokban technikai eszközzel megszerezheti." },
      { ref: "221. §", text: "Az ügyészség engedélyével a) a bűncselekménnyel feltehetően összefüggésbe hozható dolog vagy annak mintája megszerzésére vagy szolgáltatás igénybevételére, b) az eladó bizalmának erősítése céljából a bűncselekményre vonatkozó tárgyi bizonyítási eszközt eredményező dolog megszerzésére vagy szolgáltatás igénybevételére, c) a bűncselekmény elkövetőjének elfogása, illetve tárgyi bizonyítási eszköz biztosítása érdekében dolog megszerzésére vagy szolgáltatás igénybevételére irányuló színlelt megállapodás köthető és teljesíthető." },
      { ref: "222. § (1)", text: "A leplezett eszközök alkalmazására feljogosított szerv a szervhez tartozását, illetve kilétét tartósan leplező, kifejezetten ilyen feladat ellátása érdekében foglalkoztatott tagját (a továbbiakban: fedett nyomozó) a büntetőeljárásban az ügyészség engedélyével alkalmazhatja." },
      { ref: "231. §", text: "A büntetőeljárásban a következő bírói engedélyhez kötött leplezett eszközök alkalmazhatók: a) információs rendszer titkos megfigyelése, b) titkos kutatás, c) hely titkos megfigyelése, d) küldemény titkos megismerése, e) lehallgatás." }
    ]
  },
  "02": {
    title: "Minősített adatok és kármértékek kezelése",
    shortDesc: "A minősített adatok négy szintje és az egyes szintekhez tartozó kármértékek, valamint az érvényességi idő szabályai.",
    thumb: "2temakor.png",
    explainImg: "2temakor magyarazo.png",
    theory: [
      "A közérdekű adatok nyilvánosságát minősítéssel korlátozni csak törvényben meghatározott védhető közérdekek (pl. honvédelem, nemzetbiztonság, bűnüldözés) érdekében, a szükségesség és arányosság elve szerint szabad. A nemzeti minősített adatoknak négy szintje létezik, amelyeket közvetlenül az határoz meg, hogy az adat érvényességi időn belüli illetéktelen megismerése vagy nyilvánosságra kerülése mekkora kárt okoz a védendő közérdeknek.",
      "„Szigorúan titkos!”: Akkor indokolt, ha a biztonsági incidens rendkívül súlyos kárt okoz, azaz közvetlenül és tartósan veszélyezteti Magyarország szuverenitását, területi integritását vagy alkotmányos rendjét. Ilyen kár a nemzeti rejtjeltevékenység titkosítási rendszereinek felfedése vagy a hadműveleti tervek hatékonyságának tartós gyengítése. Maximális érvényességi ideje: 30 év.",
      "„Titkos!”: Akkor alkalmazzák, ha a jogsértés súlyos kárt okoz, például ellehetetleníti vagy lényegesen akadályozza egy állami vagy közfeladatot ellátó szerv rendeltetésszerű működését, vagy az állampolgárok biztonságának komoly sérelmével jár. Maximális érvényességi ideje: 30 év.",
      "„Bizalmas!”: Akkor használatos, ha a fellépő kár ellenintézkedésekkel lényegesen enyhíthető, de az adat kiszivárgása gátolná egy legalább 5 évig terjedő szabadságvesztéssel büntetendő bűncselekmény felderítését, vagy hátráltatná a diplomáciai kapcsolatokat. Maximális érvényességi ideje: 20 év.",
      "„Korlátozott terjesztésű!”: Akkor indokolt, ha az incidens csupán hátrányosan érinti az állam érdekeit, megzavarja a szerv működési rendjét, de ez a hátrány intézkedésekkel könnyen kiküszöbölhető. Maximális érvényességi ideje: 10 év."
    ],
    example: "Egy folyamatban lévő, nemzetközi bűnszervezet felszámolását célzó rendőrségi akció részletes, taktikai és technikai terveit legalább „Bizalmas!” vagy „Titkos!” szinten kell minősíteni, mivel azok idő előtti kiszivárgása súlyosan gátolná a súlyos bűncselekmények felderítését, és veszélyeztetné a műveletben részt vevők életét. Ezzel szemben a nemzeti rejtjelző eljárások és algoritmusok leírása kötelezően „Szigorúan titkos!” minősítést kap, mert a kompromittálódásuk visszafordíthatatlanul megsemmisítené az ország védelmi és hírszerző képességeit.",
    laws: [
      { ref: "2009. évi CLV. törvény (Mavtv.) 5. § (4)", text: "Amennyiben az adat nyilvánosságra hozatala, jogosulatlan megszerzése, módosítása vagy felhasználása, illetéktelen személy részére hozzáférhetővé, valamint az arra jogosult részére hozzáférhetetlenné tétele a) rendkívül súlyosan károsítja a minősítéssel védhető közérdeket, akkor „Szigorúan titkos!”, b) súlyosan károsítja a minősítéssel védhető közérdeket, akkor „Titkos!”, c) károsítja a minősítéssel védhető közérdeket, akkor „Bizalmas!”, d) hátrányosan érinti a minősítéssel védhető közérdeket, akkor „Korlátozott terjesztésű!” minősítési szintű." },
      { ref: "5. § (6)", text: "Az érvényességi idő: a) „Szigorúan titkos!” és „Titkos!” minősítési szintű adat esetén legfeljebb 30 év, b) „Bizalmas!” minősítési szintű adat esetén legfeljebb 20 év, c) „Korlátozott terjesztésű!” minősítési szintű adat esetén legfeljebb 10 év lehet." },
      { ref: "1. számú melléklet 1. pont (Szigorúan titkos kár)", text: "Rendkívül súlyos kárnak minősül […] ha az adat […] nyilvánosságra hozatala […] közvetlenül és tartósan sérti vagy veszélyezteti Magyarország szuverenitását, területi integritását, törvényes rendjét, belső stabilitását. Visszafordíthatatlanul jelentős károkat okoz az ország honvédelmi, nemzetbiztonsági, bűnüldözési […] érdekeiben […] Rendkívül súlyos a kár többek között, ha tartósan gyengíti az ország honvédelmi képességeit, különösen a hadműveleti tervek és fegyverrendszerek hatékonyságát […] felfedi a nemzeti rejtjeltevékenység titkosítási rendszereit…" },
      { ref: "1. számú melléklet 3. pont (Bizalmas kár)", text: "Kárnak minősül […] ha az adat […] érdeksérelem vagy veszélyeztetés ellenintézkedésekkel lényegesen enyhíthető […] gátolja valamely legalább öt évi szabadságvesztéssel büntetendő bűncselekmény felderítését vagy elősegíti valamely ilyen bűncselekmény elkövetését, megzavarja az állami vagy közfeladatot ellátó szerv működési rendjét…" }
    ]
  },
  "03": {
    title: "Tanúkihallgatás és különleges bánásmód szimulációja",
    shortDesc: "A tanúkihallgatás alaki szabályai és a különleges bánásmódot igénylő tanúk, sértettek védelmét szolgáló intézkedések.",
    thumb: "3temakor.png",
    explainImg: "3temakor magyarazo.png",
    theory: [
      "A tanúkihallgatás a büntetőeljárás egyik leggyakoribb, szigorú alaki szabályokhoz kötött bizonyítási cselekménye. A kihallgatás érvényességének elengedhetetlen feltétele a tanúzási figyelmeztetés közlése és rögzítése, amely során tisztázni kell a vallomástétel akadályait (vallomástétel tilalma vagy megtagadása).",
      "Különös figyelmet igényelnek azok a tanúk és sértettek, akik a törvény erejénél fogva különleges bánásmódot igényelnek. Ide tartoznak a kiskorúak, a fogyatékossággal élők, valamint a nemi élet szabadsága elleni bűncselekmények sértettjei. Az eljáró hatóságnak biztosítania kell a kíméletüket és védelmüket szolgáló speciális intézkedéseket:",
      "18 év alatti személyeknél: Lehetőség szerint kép- és hangfelvételt kell készíteni a kihallgatásról, igazságügyi pszichológus szakértő vagy szaktanácsadó vonható be, és a szembesítésük kizárólag a saját hozzájárulásukkal rendelhető el.",
      "14 év alatti személyeknél (kiemelt kímélet): Kihallgatásukra csak legvégső esetben kerülhet sor, ha az attól várható bizonyíték mással nem pótolható. A kihallgatást kifejezetten erre alkalmas (gyermekbarát) helyiségben kell végezni, a nyomozás során végig ugyanannak a személynek kell kihallgatnia, és a kép- és hangfelvétel készítése kötelező. A 14 év alatti tanú szembesítése tilos, a helyszínen pedig a terhelt és a védő személyesen nem lehet jelen.",
      "Nemi erkölcs elleni bűncselekmények sértettjeinél: A nyomozás során a sértettet csak a vele azonos nemű személy hallgathatja ki, és törekedni kell arra, hogy minden alkalommal ugyanaz a vizsgáló járjon el."
    ],
    example: "Ha a vizsgáló egy szexuális kényszerítés bűncselekményét észlelő 11 éves gyermek tanút hallgat ki, a törvény alapján a szituáció azonnali, halasztást nem tűrő különleges bánásmódot von maga után. A vizsgáló nem tervezhet szembesítést a gyermek és az elkövető között, mert azt a törvény abszolút jelleggel tiltja. A kihallgatásról kötelezően videófelvételt kell készíteni, és a gyanúsított védője nem ülhet bent a helyiségben a gyermekkel szemben. Ha a gyermek betöltötte a 15. életévét, a szembesítés elvben elrendelhető, de kizárólag akkor, ha ehhez a kiskorú tanú kifejezetten hozzájárul.",
    laws: [
      { ref: "2017. évi XC. törvény (Be.) 82. §", text: "Külön döntés nélkül különleges bánásmódot igénylő személynek minősül a) a tizennyolcadik életévét be nem töltött személy, b) a fogyatékos személyek […] és c) a nemi élet szabadsága és a nemi erkölcs elleni bűncselekmény sértettje." },
      { ref: "87. § (1)", text: "A bíróság, az ügyészség és a nyomozó hatóság a tizennyolcadik életévét be nem töltött személy részvételét igénylő eljárási cselekmény esetén a) lehetőség szerint kép- és hangfelvételt készít, b) elrendelheti, hogy ba) az eljárási cselekményen igazságügyi pszichológus szakértő is jelen legyen, illetve bb) az eljárási cselekményt […] szaktanácsadó közreműködésével hajtja végre…" },
      { ref: "87. § (3)", text: "A tizennyolcadik életévét be nem töltött tanú szembesítése csak a hozzájárulásával rendelhető el." },
      { ref: "88. § (1)-(2)", text: "Tizennegyedik életévét be nem töltött személy részvételét igénylő eljárási cselekmény esetén a) az eljárási cselekmény elvégzésére csak akkor kerülhet sor, ha az attól várható bizonyíték mással nem pótolható, b) az eljárási cselekményt az erre szolgáló vagy arra alkalmassá tett helyiségben kell elvégezni […] c) […] a nyomozó hatóság biztosítja, hogy az eljárási cselekményt minden alkalommal ugyanazon személy végezze, d) a bíróság, az ügyészség és a nyomozó hatóság az eljárási cselekményről kép- és hangfelvételt készít. (2) Tizennegyedik életévét be nem töltött tanú szembesítése nem rendelhető el." },
      { ref: "89. § (1)", text: "A 82. § c) pontja alapján különleges bánásmódot igénylő sértett esetén a nyomozás során a) a sértettet csak a vele azonos nemű személy hallgathatja ki […] b) a nyomozó hatóság biztosítja, hogy a sértett részvételét igénylő eljárási cselekményt minden alkalommal ugyanazon személy végezze." },
      { ref: "176. § (1)", text: "A tanút […] figyelmeztetni kell arra, hogy a) a tanúvallomást megtagadhatja […] b) ha vallomást tesz, köteles a legjobb tudomása és lelkiismerete szerint az igazat vallani, c) a hamis tanúzást […] a Btk. büntetni rendeli, és d) ha vallomást tesz, vallomása az adott vagy más ügyben bizonyítási eszközként akkor is felhasználható, ha a vallomástételt a későbbiekben megtagadja…" }
    ]
  }
};

/* ---- quiz questions for topics 1-3 ---- */
const quizData = {
  "01": [
    {
      type: "mc",
      q: "Melyik eszköz tartozik a bírói vagy ügyészi engedélyhez NEM kötött kategóriába?",
      options: ["Lehallgatás", "Rejtett megfigyelés", "Álvásárlás", "Titkos kutatás"],
      correct: 1
    },
    {
      type: "fill",
      q: "A fedett nyomozó alkalmazásához a(z) ______________ engedélye szükséges.",
      answer: "ügyészség",
      accept: ["ügyészi", "az ügyészség"]
    },
    {
      type: "match",
      q: "Párosítsd az eszközöket a hozzájuk tartozó engedélyezési szinttel!",
      pairs: [
        { left: "Lehallgatás", right: "Bírói engedélyhez kötött" },
        { left: "Álvásárlás", right: "Ügyészi engedélyhez kötött" },
        { left: "Rejtett megfigyelés", right: "Engedélyhez nem kötött" }
      ]
    }
  ],
  "02": [
    {
      type: "mc",
      q: "Melyik minősítési szint maximális érvényességi ideje 10 év?",
      options: ["Szigorúan titkos!", "Titkos!", "Bizalmas!", "Korlátozott terjesztésű!"],
      correct: 3
    },
    {
      type: "fill",
      q: "A(z) ______________ minősítés akkor indokolt, ha a biztonsági incidens rendkívül súlyos kárt okoz.",
      answer: "szigorúan titkos",
      accept: ["szigorúan titkos!"]
    },
    {
      type: "match",
      q: "Párosítsd a minősítési szinteket a maximális érvényességi idejükkel!",
      pairs: [
        { left: "Szigorúan titkos!", right: "30 év" },
        { left: "Bizalmas!", right: "20 év" },
        { left: "Korlátozott terjesztésű!", right: "10 év" }
      ]
    }
  ],
  "03": [
    {
      type: "mc",
      q: "Hány éves kor alatti tanú szembesítése tilos abszolút jelleggel?",
      options: ["18 év", "16 év", "14 év", "12 év"],
      correct: 2
    },
    {
      type: "fill",
      q: "A nemi erkölcs elleni bűncselekmények sértettjét kizárólag a vele ______________ nemű személy hallgathatja ki.",
      answer: "azonos"
    },
    {
      type: "match",
      q: "Párosítsd a tanú/sértett kategóriáját a rá vonatkozó szabállyal!",
      pairs: [
        { left: "18 év alatti tanú", right: "Szembesítés csak saját hozzájárulással rendelhető el" },
        { left: "14 év alatti tanú", right: "Gyermekbarát helyiség, szembesítés tilos" },
        { left: "Nemi erkölcs elleni bűncselekmény sértettje", right: "Csak azonos nemű személy hallgathatja ki" }
      ]
    }
  ]
};

/* ---- tananyag modules (Minta / Rtv. / Be. / Mavtv.) ---- */
function seqOrder(n){
  const arr = [];
  for(let i=1;i<=n;i++) arr.push(String(i).padStart(2,'0'));
  return arr;
}

const tananyagModules = {
  rtv:   { label: "Rtv.",   sub: "13 témakör — Rtv. VII. fejezet (63–75/L. §) — titkos információgyűjtés", topics: rtvTopicsData, order: seqOrder(13), quiz: null, hasQuiz: false },
  be:    { label: "Be.",    sub: "Hamarosan elérhető", topics: {}, order: [], quiz: null, hasQuiz: false },
  mav:   { label: "Mavtv.", sub: "Hamarosan elérhető", topics: {}, order: [], quiz: null, hasQuiz: false },
  minta: { label: "Minta", sub: "3 példa témakör — a tananyag felépítésének mintája", topics: topicsData, order: seqOrder(3), quiz: quizData, hasQuiz: true }
};
let activeTananyagModule = 'rtv';
let currentTopicModule = null;
let currentTopicIdx = null;
let quizState = null;

function shuffleArr(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function renderQuizQuestion(){
  const questions = quizData[quizState.idx];
  const q = questions[quizState.qIndex];
  document.getElementById('quizTitle').textContent = topicsData[quizState.idx].title;
  document.getElementById('quizProgress').textContent = (quizState.qIndex+1) + '. / ' + questions.length + '. kérdés';
  const body = document.getElementById('quizBody');
  let html = `<div class="quiz-q-text">${q.q}</div>`;
  if(q.type === 'mc'){
    html += `<div class="quiz-options">` + q.options.map((opt,i)=>`<button class="quiz-option" data-i="${i}">${opt}</button>`).join('') + `</div>`;
  } else if(q.type === 'fill'){
    html += `<div class="quiz-fill"><input type="text" id="quizFillInput" placeholder="Írd be a választ..."></div>`;
  } else if(q.type === 'match'){
    const rightOptions = q.pairs.map(p => p.right);
    html += q.pairs.map((p,i)=>{
      const opts = shuffleArr(rightOptions).map(r=>`<option value="${r}">${r}</option>`).join('');
      return `<div class="quiz-match-row" data-i="${i}"><div class="left">${p.left}</div><select><option value="">— válassz —</option>${opts}</select></div>`;
    }).join('');
  }
  body.innerHTML = html;

  if(q.type === 'mc'){
    body.querySelectorAll('.quiz-option').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        body.querySelectorAll('.quiz-option').forEach(b=>b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  }

  document.getElementById('quizCheckBtn').classList.add('on');
  document.getElementById('quizNextBtn').classList.remove('on');
}

function checkQuizAnswer(){
  const questions = quizData[quizState.idx];
  const q = questions[quizState.qIndex];
  const body = document.getElementById('quizBody');
  let correct = false;

  if(q.type === 'mc'){
    const sel = body.querySelector('.quiz-option.selected');
    if(!sel) return;
    const i = parseInt(sel.dataset.i, 10);
    correct = (i === q.correct);
    body.querySelectorAll('.quiz-option').forEach((b,i2)=>{
      b.style.pointerEvents = 'none';
      if(i2 === q.correct) b.classList.add('correct');
      else if(b === sel) b.classList.add('incorrect');
    });
  } else if(q.type === 'fill'){
    const input = document.getElementById('quizFillInput');
    const val = input.value.trim().toLowerCase();
    const accepted = [q.answer.toLowerCase()].concat((q.accept||[]).map(a=>a.toLowerCase()));
    correct = accepted.includes(val);
    input.classList.add(correct ? 'correct' : 'incorrect');
    input.disabled = true;
  } else if(q.type === 'match'){
    let allCorrect = true;
    body.querySelectorAll('.quiz-match-row').forEach(row=>{
      const i = parseInt(row.dataset.i, 10);
      const select = row.querySelector('select');
      select.disabled = true;
      const isCorrect = select.value === q.pairs[i].right;
      row.classList.add(isCorrect ? 'correct' : 'incorrect');
      if(!isCorrect) allCorrect = false;
    });
    correct = allCorrect;
  }

  if(correct) quizState.score++;
  document.getElementById('quizCheckBtn').classList.remove('on');
  const nextBtn = document.getElementById('quizNextBtn');
  nextBtn.classList.add('on');
  nextBtn.textContent = (quizState.qIndex < questions.length-1) ? 'Következő' : 'Eredmény';
}

function nextQuizQuestion(){
  const total = quizData[quizState.idx].length;
  quizState.qIndex++;
  if(quizState.qIndex < total){
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
}

function showQuizResult(){
  const total = quizData[quizState.idx].length;
  document.getElementById('quizProgress').textContent = 'Eredmény';
  document.getElementById('quizBody').innerHTML = `<div class="quiz-score">${quizState.score} / ${total} helyes válasz</div>`;
  document.getElementById('quizCheckBtn').classList.remove('on');
  document.getElementById('quizNextBtn').classList.remove('on');
}

function openQuiz(idx){
  quizState = { idx, qIndex: 0, score: 0 };
  document.getElementById('topicModal').classList.remove('on');
  renderQuizQuestion();
  document.getElementById('quizModal').classList.add('on');
}
function closeQuiz(){
  document.getElementById('quizModal').classList.remove('on');
  quizState = null;
}

document.getElementById('modalTesztBtn').addEventListener('click', ()=>{
  if(currentTopicModule === 'minta' && currentTopicIdx && quizData[currentTopicIdx]) openQuiz(currentTopicIdx);
});
document.getElementById('quizCheckBtn').addEventListener('click', checkQuizAnswer);
document.getElementById('quizNextBtn').addEventListener('click', nextQuizQuestion);
document.getElementById('quizCloseBtn').addEventListener('click', closeQuiz);
document.getElementById('quizModal').addEventListener('click', (e)=>{
  if(e.target.id === 'quizModal') closeQuiz();
});

/* ---- build tananyag topic list for the active module ---- */
const topicList = document.getElementById('topicList');

function renderTopicList(moduleKey){
  activeTananyagModule = moduleKey;
  const mod = tananyagModules[moduleKey];
  document.getElementById('tananyagBoardSub').textContent = mod.sub;
  topicList.innerHTML = '';
  const keys = mod.order;
  if(keys.length === 0){
    topicList.innerHTML = `<div class="topic-empty">Ez a modul hamarosan elérhető lesz.</div>`;
    return;
  }
  keys.forEach((idx, i)=>{
    const data = mod.topics[idx];
    const card = document.createElement('div');
    card.className = 'topic-card';
    card.style.animationDelay = (i*0.035)+'s';
    card.innerHTML = `
      <div class="ph-img">${corners()}<img src="${encodeURI(data.thumb)}" alt="${data.title}"></div>
      <div class="txt">
        <div class="ttitle">${idx}. ${data.title}</div>
        <div class="tdesc">${data.shortDesc}</div>
      </div>`;
    card.addEventListener('click', ()=> openTopicModal(moduleKey, idx));
    topicList.appendChild(card);
  });
}

document.querySelectorAll('.tananyag-tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tananyag-tab').forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    renderTopicList(btn.dataset.module);
  });
});

function openTopicModal(moduleKey, idx){
  currentTopicModule = moduleKey;
  currentTopicIdx = idx;
  const mod = tananyagModules[moduleKey];
  const data = mod.topics[idx];
  const modalImg = document.getElementById('modalImg');
  const explainImg = document.getElementById('modalExplainImg');
  const tesztBtn = document.getElementById('modalTesztBtn');
  const lawBtn = document.getElementById('modalLawBtn');
  tesztBtn.classList.toggle('on', mod.hasQuiz && !!mod.quiz[idx]);

  document.getElementById('modalTitle').textContent = idx + '. ' + data.title;
  modalImg.innerHTML = `${corners()}<img src="${encodeURI(data.thumb)}" alt="${data.title}">`;

  const theoryHtml = data.theory.map(p => `<p>${p}</p>`).join('');
  let bodyHtml = `<h4>Elméleti kifejtés</h4>${theoryHtml}`;
  if(data.example){
    bodyHtml += `<h4>Gyakorlati példa</h4><p>${data.example}</p>`;
  }
  if(data.laws){
    const lawsHtml = data.laws.map(l => `<div class="law-quote"><b>${l.ref}</b>${l.text}</div>`).join('');
    bodyHtml += `<h4>Releváns jogszabályi kivonatok</h4>${lawsHtml}`;
  }
  document.getElementById('modalDesc').innerHTML = bodyHtml;

  explainImg.src = encodeURI(data.explainImg);
  explainImg.alt = data.title + ' — szemléltető ábra';
  explainImg.classList.add('on');

  if(data.lawRef){
    lawBtn.textContent = 'Jogszabály megtekintése — ' + STATUTES[data.lawRef.statute].label + ' ' + data.lawRef.label;
    lawBtn.classList.add('on');
    lawBtn.onclick = ()=> jumpToLaw(data.lawRef.statute, data.lawRef.anchor);
  } else {
    lawBtn.classList.remove('on');
    lawBtn.onclick = null;
  }

  document.getElementById('topicModal').classList.add('on');
}

function reopenTopicFromLaw(moduleKey, idx, tananyagTab){
  document.querySelectorAll('.tananyag-tab').forEach(b=> b.classList.toggle('active', b.dataset.module === tananyagTab));
  renderTopicList(tananyagTab);
  showScreen('tananyagScreen');
  openTopicModal(moduleKey, idx);
}

document.getElementById('modalClose').addEventListener('click', ()=>{
  document.getElementById('topicModal').classList.remove('on');
});
document.getElementById('topicModal').addEventListener('click', (e)=>{
  if(e.target.id === 'topicModal') document.getElementById('topicModal').classList.remove('on');
});

renderTopicList('rtv');

/* ---- interactive situation content (Gyakorlótér) ---- */
const situationsData = {
  "01": {
    title: "A fázisváltás és a célhoz kötöttség (Rtv. vs. Be. ütközése)",
    tag: "Lehallgatás",
    cover: "1szitu/1szitucover.png",
    intro: "A BRFK V. ker. bűnügyi felderítő osztálya információt kap arról, hogy egy ismert vállalkozó (Mogyoródi Barnabás) illegális fegyverkereskedelmi hálózatot működtet. Mivel még nincs folyamatban büntetőeljárás, a rendőrség az Rtv. VII. fejezete alapján, bírói engedéllyel rendelkező különleges eszközt (pl. telefonlehallgatást) alkalmaz Mogyoródi Barnabás-nal szemben 90 napig. A 60. napon a lehallgatás során olyan konkrét adatok merülnek fel, amelyek alapján elrendelik a nyomozást fegyvercsempészet miatt.",
    focusLaws: [
      "Rtv. 69–71. § (Bírói engedélyhez kötött titkos információgyűjtés)",
      "Be. 214. §, 244–245. § (A leplezett eszközök célhoz kötöttsége és az eredmény felhasználása)"
    ],
    scenes: [
      {
        image: "1szitu/1szitu1.png",
        hotspot: { x: 40, y: 32 },
        question: "Folytatható-e a lehallgatás az Rtv. alapján kiadott bírói engedéllyel a nyomozás elrendelése után, vagy azonnal új engedélyt kell kérni a Be. Hatodik Része (leplezett eszközök) alapján?",
        options: ["Folytatható", "Nem folytatható"],
        correct: 1,
        answerText: "Nem folytatható. A nyomozás elrendelésének pillanatában az Rtv. szerinti titkos információgyűjtést haladéktalanul be kell fejezni, és a megfigyelést már csak a Be. alapján, új engedéllyel lehet folytatni.",
        explanation: "Az Rtv. VII. fejezete szerinti titkos információgyűjtés egy büntetőeljáráson kívüli, bűnmegelőzési vagy felderítési célú eszközrendszer. Amikor a rendőrség hivatalosan elrendeli a nyomozást, az ügy átlép a büntetőeljárási szakaszba (fázisváltás történik).\n\nA rendőrség nem alkalmazhatja párhuzamosan ugyanarra a tényállásra és ugyanarra a személyre vonatkozóan az Rtv. (rendészeti) és a Be. (büntetőeljárási) szabályait.\n\nEmiatt az Rtv. alapján kiadott bírói engedély hatályát veszti. A megfigyelést azonnal meg kell szakítani mindaddig, amíg a nyomozási bíró ki nem bocsátja az új engedélyt a Be. 231. § (1) bekezdés d) pontja (Hírközlési eszköz útján folytatott kommunikáció megfigyelése) alapján."
      },
      {
        image: "1szitu/1szitu2.png",
        hotspot: { x: 27, y: 40 },
        question: "Befolyásolja-e a korábban az Rtv. alapján eltelt 60 nap a Be. alapján kérhető leplezett eszköz alkalmazásának maximális időtartamát? (Összeadódnak-e a napok?)",
        options: ["Összeadódnak a napok", "Nem adódnak össze, tiszta lappal indul"],
        correct: 1,
        answerText: "Nem befolyásolja, és a napok sem adódnak össze. A Be. szerinti határidő teljesen tiszta lappal indul.",
        explanation: "Mivel az Rtv. szerinti titkos információgyűjtés és a Be. szerinti leplezett eszköz alkalmazása két eltérő eljárási szakaszhoz kötődő, más jogszabályi felhatalmazáson alapuló intézkedés, a határidőiket is teljesen különállóan kell számítani.\n\nA Be. 240. § (1) bekezdése alapján a bírói engedélyes leplezett eszköz első alkalommal legfeljebb 90 napra engedélyezhető (amely a nyomozás során egy alkalommal újabb 90 nappal meghosszabbítható).\n\nAz Rtv. alatt korábban eltelt 60 napot nem kell levonni a Be. szerinti 90 napból.\n\nGyakorlati szempont: Bár jogilag nem adódnak össze a napok, a nyomozási bírónak az új engedély elbírálásakor kötelező vizsgálnia a szükségesség és arányosság elvét (Be. 214. § (1) bek.). Ha a célszemélyt korábban már 60 napig megfigyelték az Rtv. alapján, a bírónak alaposan mérlegelnie kell, hogy valóban indokolt-e újabb 90 napra korlátozni a magánélethez és magántitokhoz való jogát."
      },
      {
        image: "1szitu/1szitu3.png",
        hotspot: { x: 32, y: 27 },
        question: "Felhasználhatóak-e bizonyítékként a nyomozás elrendelése előtt, az Rtv. alapján rögzített telefonbeszélgetések a későbbi büntetőperben? Ha igen, milyen feltételekkel (célhoz kötöttség elve)?",
        options: ["Igen, de csak szigorú együttes feltételekkel", "Nem, semmilyen körülmények között"],
        correct: 0,
        answerText: "Igen, felhasználhatóak, de ennek nagyon szigorú, együttes törvényi feltételei vannak.",
        explanation: "Jogi indokolás (a Be. 259. § (1) bekezdése alapján): Az Rtv. alapján (a nyomozást megelőzően) jogszerűen beszerzett adatok büntetőeljárásban való felhasználását nem a leplezett eszközök általános szabályai, hanem kifejezetten a Be. 259. § (1) bekezdése szabályozza. A felhasználhatóság három együttes feltétele:\n\n1. A célhoz kötöttség elve (Be. 259. § (1) bek. a) pont): Az Rtv. során rögzített adatokat csak olyan bűncselekmény bizonyítására szabad felhasználni, amely miatt a Be. alapján is elrendelhető lett volna bírói engedélyes leplezett eszköz (tehát főszabály szerint 5 évnél súlyosabb szabadságvesztéssel büntetendő bűncselekmények, vagy a Be. 234. §-ában nevesített egyéb kiemelt bűncselekmények esetén).\n\n2. A 8 napos határidő (Be. 259. § (1) bek. b) pont): A titkos információgyűjtést végző szervnek az eljárásban felhasználni kívánt adat megszerzését követő 8 napon belül kezdeményeznie kell a büntetőeljárás megindítását (a nyomozás elrendelését vagy a feljelentést). Ez a szabály megakadályozza, hogy a rendőrség korlátlan ideig tartogasson magánál terhelő információkat anélkül, hogy hivatalos eljárást indítana.\n\n3. Eredeti törvényesség: Az Rtv. szerinti adatgyűjtésnek teljesen jogszerűen, az Rtv. 69–71. §-ainak megfelelően, érvényes bírói engedély birtokában kellett végbemennie. Ha az Rtv.-s szakaszban súlyos eljárási hiba történt, az így kapott adat a Be. 167. § (5) bekezdése alapján bizonyítékként értékelhetetlen."
      }
    ]
  }
};

let situState = null;

function loadSituScene(sceneIdx, blurred, animate){
  const data = situationsData[situState.idx];
  const scene = data.scenes[sceneIdx];
  const bg = document.getElementById('situBg');
  if(animate) bg.style.opacity = '0';
  bg.src = encodeURI(scene.image);
  bg.alt = data.title;
  bg.classList.toggle('blurred', !!blurred);
  if(animate){
    requestAnimationFrame(()=> requestAnimationFrame(()=>{ bg.style.opacity = '1'; }));
  } else {
    bg.style.opacity = '1';
  }
  const hotspot = document.getElementById('situHotspot');
  hotspot.style.left = scene.hotspot.x + '%';
  hotspot.style.top = scene.hotspot.y + '%';
  document.getElementById('situHotspotTag').textContent = scene.tag || data.tag;
  hotspot.classList.toggle('on', !blurred);
  document.getElementById('situProgress').textContent = (sceneIdx+1) + '. / ' + data.scenes.length + '. helyszín';
}

function showSituIntro(isHelp){
  const data = situationsData[situState.idx];
  const panel = document.getElementById('situPanel');
  panel.innerHTML = `
    <div class="situ-panel-head">Rendszerüzenet — alaphelyzet</div>
    <div class="situ-panel-body"><p>${data.intro}</p></div>
    <div class="situ-panel-actions">
      <button id="situIntroOk">${isHelp ? 'Bezárás' : 'Rendben, értem'}</button>
    </div>`;
  document.getElementById('situPanelBackdrop').classList.add('on');
  document.getElementById('situIntroOk').addEventListener('click', ()=>{
    document.getElementById('situPanelBackdrop').classList.remove('on');
    if(!isHelp){
      situState.introConfirmed = true;
      document.getElementById('situHelpBtn').classList.add('on');
      document.getElementById('situBg').classList.remove('blurred');
      document.getElementById('situHotspot').classList.add('on');
    }
  });
}

function showSituQuestion(){
  const data = situationsData[situState.idx];
  const scene = data.scenes[situState.sceneIndex];
  const panel = document.getElementById('situPanel');
  panel.innerHTML = `
    <div class="situ-panel-head">${scene.tag || data.tag}</div>
    <div class="situ-panel-body">
      <div class="situ-q">${scene.question}</div>
      <div class="situ-choice-row">${scene.options.map((o,i)=>`<button class="situ-choice" data-i="${i}">${o}</button>`).join('')}</div>
    </div>`;
  document.getElementById('situPanelBackdrop').classList.add('on');
  panel.querySelectorAll('.situ-choice').forEach(btn=>{
    btn.addEventListener('click', ()=> answerSituQuestion(parseInt(btn.dataset.i, 10)));
  });
}

function answerSituQuestion(i){
  const data = situationsData[situState.idx];
  const scene = data.scenes[situState.sceneIndex];
  const correct = (i === scene.correct);
  if(correct) situState.score++;
  situState.answered[situState.sceneIndex] = true;

  const panel = document.getElementById('situPanel');
  panel.querySelectorAll('.situ-choice').forEach((btn, i2)=>{
    btn.style.pointerEvents = 'none';
    if(i2 === scene.correct) btn.classList.add('correct');
    else if(i2 === i) btn.classList.add('incorrect');
  });

  const isLast = situState.sceneIndex === data.scenes.length - 1;
  setTimeout(()=>{
    const explainHtml = scene.explanation.split('\n\n').map(p=>`<p>${p}</p>`).join('');
    panel.innerHTML = `
      <div class="situ-panel-head">${scene.tag || data.tag} — értékelés</div>
      <div class="situ-panel-body">
        <span class="situ-verdict ${correct ? 'good' : 'bad'}">${correct ? 'Helyes válasz' : 'Nem helyes válasz'}</span>
        <p><b>${scene.answerText}</b></p>
        <div class="situ-explain-title">Jogi indokolás</div>
        ${explainHtml}
      </div>
      <div class="situ-panel-actions">
        <button id="situContinueBtn">${isLast ? 'Eredmény' : 'Tovább'}</button>
      </div>`;
    document.getElementById('situContinueBtn').addEventListener('click', ()=>{
      document.getElementById('situPanelBackdrop').classList.remove('on');
      if(isLast){
        showSituResult();
      } else {
        situState.sceneIndex++;
        loadSituScene(situState.sceneIndex, false, true);
      }
    });
  }, 350);
}

function showSituResult(){
  const data = situationsData[situState.idx];
  const total = data.scenes.length;
  document.getElementById('situProgress').textContent = 'Szituáció lezárva';
  document.getElementById('situHotspot').classList.remove('on');
  const panel = document.getElementById('situPanel');
  panel.innerHTML = `
    <div class="situ-panel-head">Összegzés</div>
    <div class="situ-panel-body">
      <div class="situ-result-score">${situState.score} / ${total} helyes válasz</div>
      <div class="situ-explain-title">Fókuszban lévő jogszabályhelyek</div>
      ${data.focusLaws.map(l=>`<div class="situ-law-focus">${l}</div>`).join('')}
    </div>
    <div class="situ-panel-actions">
      <button id="situFinishBtn">Kilépés a szituációból</button>
    </div>`;
  document.getElementById('situPanelBackdrop').classList.add('on');
  document.getElementById('situFinishBtn').addEventListener('click', closeSituation);
}

function openSituation(idx){
  const data = situationsData[idx];
  if(!data) return;
  situState = { idx, sceneIndex: 0, introConfirmed: false, answered: data.scenes.map(()=>false), score: 0 };
  document.getElementById('situTopTitle').textContent = data.title;
  document.getElementById('situHelpBtn').classList.remove('on');
  loadSituScene(0, true, false);
  document.getElementById('situPlayer').classList.add('on');
  showSituIntro(false);
}

function closeSituation(){
  document.getElementById('situPanelBackdrop').classList.remove('on');
  document.getElementById('situPlayer').classList.remove('on');
  situState = null;
}

document.getElementById('situHotspot').addEventListener('click', ()=>{
  if(!situState) return;
  if(situState.answered[situState.sceneIndex]) return;
  showSituQuestion();
});
document.getElementById('situHelpBtn').addEventListener('click', ()=>{
  if(!situState) return;
  showSituIntro(true);
});
document.getElementById('situExitBtn').addEventListener('click', closeSituation);

/* ---- build 5 gyakorlótér situation cards ---- */
const situList = document.getElementById('situList');
const situTags = ["Kihallgatás","Helyszínelés","Adatkezelés","Jegyzőkönyv","Intézkedés"];
for(let i=1;i<=5;i++){
  const idx = String(i).padStart(2,'0');
  const card = document.createElement('div');
  card.className = 'situ-card';
  card.style.animationDelay = (i*0.06)+'s';
  const situ = situationsData[idx];
  if(situ){
    card.innerHTML = `
      <div class="ph-img">${corners()}<img src="${encodeURI(situ.cover)}" alt="${situ.title}"></div>
      <div class="stitle">${idx}. ${situ.title}</div>
      <span class="stag">${situ.tag}</span>`;
    card.addEventListener('click', ()=> openSituation(idx));
  } else {
    card.innerHTML = `
      <div class="ph-img">${phSVG()}</div>
      <div class="stitle">${idx}. Szituáció placeholder</div>
      <span class="stag">${situTags[i-1]}</span>`;
  }
  situList.appendChild(card);
}

/* ---- random poster variant (eredeti / este / reggel) ---- */
const bgBlur = document.getElementById('bgBlur');
(function pickPosterVariant(){
  const variants = ['este.png', 'reggel.png'];
  const pick = variants[Math.floor(Math.random() * (variants.length + 1))];
  if(pick){
    document.getElementById('posterImg').src = encodeURI(pick);
    bgBlur.style.backgroundImage = `url('${encodeURI(pick)}')`;
  }
})();

/* ---- screen navigation ---- */

function showScreen(name){
  bgBlur.classList.add('on');
  document.getElementById(name).classList.add('on');
}
function hideScreen(name){
  document.getElementById(name).classList.remove('on');
  bgBlur.classList.remove('on');
}

const info = {
  ellenorzes: "ELLENŐRZÉS modul — önálló, pontozott tesztek, hibalista témakörönként, exportálható eredményjelentés oktatóknak.",
  haladas: "HALADÁSOM modul — egyéni statisztika, teljesített fejezetek, elért szintek/jelvények.",
  sugo: "SÚGÓ modul — rövid bevezető az irányításhoz: hotspotok, döntések, pontozás magyarázata."
};

document.querySelectorAll('.menu-item').forEach(el=>{
  el.addEventListener('click', ()=>{
    document.querySelectorAll('.menu-item').forEach(b=>b.classList.remove('active'));
    el.classList.add('active');
    const key = el.dataset.key;
    if(key === 'tananyag'){ showScreen('tananyagScreen'); return; }
    if(key === 'gyakorlo'){ showScreen('gyakorloScreen'); return; }
    if(key === 'jogszabaly'){ lawReturnContext = null; openLawScreen('rtv'); return; }
    document.getElementById('infostrip').innerHTML = `<b>Előnézet</b>${info[key]}`;
  });
});

document.querySelectorAll('[data-close]').forEach(btn=>{
  btn.addEventListener('click', ()=> hideScreen(btn.dataset.close));
});
