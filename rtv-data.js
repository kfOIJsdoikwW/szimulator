/* ---- Rtv. VII. fejezet (63-75/L. §) — 13 témakör a "rtv tananyag.docx" alapján ---- */
const rtvTopicsData = {
  "01": {
    title: "A titkos információgyűjtés alapjai és céljai",
    shortDesc: "Mi a titkos információgyűjtés, milyen alapjogokat korlátoz, és milyen célokból indítható a rendőrség részéről.",
    thumb: "RTV/rtv1cover.jpg",
    explainImg: "RTV/rtv1.png",
    theory: [
      "Alapvetések (Mi az a titkos információgyűjtés?) — 63. §: A titkos információgyűjtés olyan különleges rendőrségi tevékenység, amely az érintett tudta nélkül zajlik, és alapvető jogokat korlátoz (a magánlakás sérthetetlensége, a magántitok, a levéltitok és a személyes adatok védelme). Két fő típusa van: a bírói engedélyhez nem kötött és a bírói engedélyhez kötött eszközök. A legfőbb korlát, hogy a szükségesség és arányosság elvét fokozottan kell érvényesíteni. Bűncselekmények felderítésére és bizonyítására kizárólag a büntetőeljárási törvény (Be.) szabályai szerint lehet leplezett eszközöket alkalmazni — a rendőrségi törvény (Rtv.) elsősorban a megelőzésre és egyéb speciális feladatokra vonatkozik.",
      "Mikor és milyen célból indítható? — 64–65. §: A rendőrség nem gyűjthet titokban információt „csak úgy”; ehhez pontosan meghatározott törvényi ok (cél) és megalapozott feltételezés szükséges. A legfontosabb esetek: bűnmegelőzés (ha megalapozottan feltehető, hogy az adatok elemzésével feltárhatók és megakadályozhatók a bűncselekmények); körözés (eltűnt vagy körözött személyek megtalálására); személy- és létesítményvédelem (védett személyek vagy kijelölt épületek elleni erőszakos bűncselekmények megelőzésére); saját források és munkatársak védelme (fedett nyomozók és fedőintézmények lelepleződésének megakadályozása, valamint titkos együttműködők védelme és az általuk adott információk ellenőrzése); továbbá megbízhatósági vizsgálat a rendőri szervek belső ellenőrzése során, kizárólag szigorú ügyészségi jóváhagyással és részletes terv alapján."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-63", label: "63–65. §" }
  },
  "02": {
    title: "Szigorú tiltások a titkos nyomozásban",
    shortDesc: "Azok az esetek, amikor a rendőrség soha nem alkalmazhat bírói engedélyhez kötött, súlyos jogkorlátozással járó eszközöket.",
    thumb: "RTV/rtv2cover.png",
    explainImg: "RTV/rtv2.png",
    theory: [
      "Ez a szakasz határozza meg, hogy a rendőrség mely esetekben nem alkalmazhat súlyos jogkorlátozással járó, bírói engedélyhez kötött eszközöket (pl. titkos kutatás, telefonlehallgatás, lakás megfigyelése) — még akkor sem, ha egyébként indokoltnak tűnne.",
      "Belső megbízhatósági vizsgálatoknál — (1) bekezdés: Amikor a rendőrség belső elhárítása (a Nemzeti Védelmi Szolgálat) azt teszteli, hogy a rendőrök vagy tisztviselők korrumpálhatóak-e, ezekben a vizsgálatokban tilos bírói engedélyes titkos eszközöket bevetni; csak olyan módszerek használhatók, amikhez nem kell bírói jóváhagyás.",
      "Körözött tanúk felkutatásakor — (2) bekezdés: Amikor egy büntetőeljárásban a tanút azért körözik, hogy megállapítsák a kilétét vagy a tartózkodási helyét, mivel a tanú nem gyanúsított, hanem csak egy fontos információval bíró állampolgár, a felkutatására nem lehet bírói engedélyhez kötött titkos megfigyelést vagy lehallgatást indítani.",
      "Titkos informátorok kapcsán — (3) bekezdés: A rendőrséggel titokban együttműködő személyek (informátorok, besúgók) beszervezése, védelme, ellenőrzése, illetve az általuk hozott információk valódiságának tesztelése során szigorúan tilos bírói engedélyhez kötött eszközt alkalmazni — például nem lehet bírói engedéllyel lehallgatni a saját informátort azért, hogy ellenőrizzék, hazudik-e."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-65a", label: "65/A. §" }
  },
  "03": {
    title: "Bírói engedély nélkül bevethető eszközök",
    shortDesc: "Az öt alapvető titkos módszer, amelyet a rendőrség bírói engedély nélkül, saját hatáskörben alkalmazhat.",
    thumb: "RTV/rtv3cover.png",
    explainImg: "RTV/rtv3.png",
    theory: [
      "Az 5 alapvető titkos módszer (bírói engedély nélkül) — (1) bekezdés: A rendőrség az alábbi módszereket vetheti be az információgyűjtés során: informátorok (titkos együttműködők) igénybevétele; álruhás rendőr vagy fedett nyomozó küldése, aki eltitkolja, hogy a rendőrségnek dolgozik; személyek, lakások, járművek, üzletek vagy közterületek titkos megfigyelése és kép-/hangrögzítése; személycsere (beugró rendőr), ha valakinek az élete vagy testi épsége veszélyben van; valamint kommunikációs adatok (nem a beszélgetés tartalmának) kikérése — vagyis hívásadatok és helyszíni adatok, de a beszélgetés tartalmának lehallgatása nélkül.",
      "Hazugságvizsgáló az informátoroknál — (1a) bekezdés: Ha a rendőrség ellenőrizni akarja a saját informátora által hozott információkat, műszeres ellenőrzést (hazugságvizsgálót/poligráfot) alkalmazhat nála, de ehhez az informátornak önként hozzá kell járulnia. Szigorú tilalom, hogy 18 év alatti (fiatalkorú) informátort tilos hazugságvizsgáló alá vetni, még akkor is, ha ő maga beleegyezett volna.",
      "Speciális szabályok a belső ellenőrzésnél (megbízhatósági vizsgálat) — (2) bekezdés: Amikor a rendőrség belső elhárítása (NVSZ) ellenőrzi a saját állományát (pl. korrupció gyanúja miatt indított mesterséges élethelyzetben), korlátlan technikai megfigyelést folytathat: a célszemély munkahelyén, szolgálati gépjárművében és a teszt helyszínén bárhova titkos kamerákat és poloskákat helyezhetnek el, és rögzíthetik a célszemély, illetve a tesztben résztvevők minden mozdulatát és szavait."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-66", label: "66. §" }
  },
  "04": {
    title: "A fedett nyomozók és a titkos segítők szabályai",
    shortDesc: "A fedett nyomozók büntetlenségének korlátai, a kárfelelősség szabályai, és hogy hova tilos beépülni.",
    thumb: "RTV/rtv4cover.png",
    explainImg: "RTV/rtv4.png",
    theory: [
      "A fedett nyomozók mentessége és határai — 66/A. §: A fedett nyomozónak (beépített ügynöknek) a munkája során néha törvényt kell sértenie, hogy ne bukjon le — a törvény védi őt, de szigorú korlátok között. Nem büntethető, ha a bűncselekményt vagy szabálysértést azért követte el, mert az kellett az akció sikeréhez, csak így tudta elkerülni a lelepleződést és megvédeni a saját életét, vagy egy másik, súlyosabb bűncselekményt akart ezzel megelőzni vagy megszakítani. Amit viszont soha nem tehet meg: nem olthatja ki szándékosan más életét, nem okozhat szándékosan maradandó fogyatékosságot vagy súlyos egészségromlást, és nem lehet felbujtó — nem vehet rá másokat bűncselekmény elkövetésére, és nem terelheti az érintettet súlyosabb bűnbe, mint amit eredetileg elkövetni tervezett.",
      "Mi történik, ha a fedett nyomozó kárt okoz?: Ha az ügynök az akció során kárt okoz, de a fentiek miatt nem büntethető, az államot terheli a kár, illetve a sérelemdíj megtérítése; a rendőrség titoktartási megállapodást köt az áldozattal. Ha bíróságra kerül az ügy, a bíróság automatikusan elfogadja, hogy a kár megtörtént — a rendőrség hivatalos nyilatkozatot ad a bíróságnak, de abból semmilyen adat nem derülhet ki, amiből az ügynök kilétére lehetne következtetni.",
      "Titkos informátorok és a „beépülés” szabályai — 67. §: A rendőrség titkos szerződést köthet magánszemélyekkel vagy cégekkel a közös munkára, és az informátoroknak a munkájukért anyagi ellenszolgáltatást adhat. A rendőrség azt is elintézheti, hogy a beépített embere vagy informátora rendes munkaviszonyt kapjon bizonyos cégeknél vagy szerveknél. Ha a titkos informátor a feladata teljesítése közben kárt okoz, ugyanazok a szabályok vonatkoznak rá, mint a fedett nyomozóra: az állam kifizeti, de a nevét és kilétét a bíróság előtt is titokban kell tartani.",
      "Ahova tilos beépülni — 67. § (3) bekezdés: A rendőrség nem létesíthet titkos ügynöki vagy informátori munkaviszonyt a legfőbb állami, igazságszolgáltatási és ellenőrző szerveknél: a bíróságoknál és az Országos Bírósági Hivatalnál, az ügyészségeknél, az Alkotmánybíróságnál, az Állami Számvevőszéknél, a Nemzeti Adatvédelmi és Információszabadság Hatóságnál, az Alapvető Jogok Biztosának Hivatalánál, a Sándor-palotánál, valamint az Országgyűlés Hivatalánál és az Országgyűlési Őrségnél."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-66a", label: "66/A–67. §" }
  },
  "05": {
    title: "Álruhák és álcégek – Fedőokiratok és fedőintézmények",
    shortDesc: "Hogyan hozhat létre a rendőrség hamis papírokat és fedőcégeket, és hol húzódik ennek törvényes határa.",
    thumb: "RTV/rtv5cover.png",
    explainImg: "RTV/rtv5.png",
    theory: [
      "A rendőrségi „legális hamisítás” eszközei — (1)–(2) bekezdés: A rendőrök, az informátorok és az akciók védelme érdekében a rendőrség fedőokiratokat készíthet és használhat — olyan igazolványokat, közokiratokat (pl. személyi igazolvány, jogosítvány, diploma), amelyekben szándékosan valótlan adatok szerepelnek. Fedőintézményeket (fedőcégeket) is létrehozhat és működtethet, amelyek mögé bújva a nyomozók dolgozhatnak. Ahhoz, hogy a hamis személyi vagy a fedőcég ne bukjon le egy ellenőrzésen, a rendőrség fiktív adatokat (fedőadatokat) jegyeztethet be a hivatalos állami nyilvántartásokba, például a lakcímnyilvántartásba vagy a cégjegyzékbe.",
      "Hol van a határ? — (3) bekezdés: Állami intézmény nem lehet fedőcég — költségvetési szervet (pl. iskolát, kórházat, polgármesteri hivatalt) szigorúan tilos fedőintézményként létrehozni. Ha egy másik rendvédelmi szervet (pl. a NAV-ot, a titkosszolgálatokat vagy a Parlamenti Őrséget) akarnak fedőcégként vagy fedőokirat forrásaként használni, azt nem lehet titokban tenni: kötelező értesíteni a felügyelő minisztert és az adott szerv országos vezetőjét (illetve a Parlamenti Őrség esetén a házelnököt).",
      "A „takarítás” szabálya — (4) bekezdés: Amikor az akciónak vége, és már nincs szükség a leplezésre, a hamis okmányokat kötelező megsemmisíteni, a fiktív adatokat pedig véglegesen ki kell törölni a hivatalos állami nyilvántartásokból."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-68", label: "68. §" }
  },
  "06": {
    title: "Adatkérés a háttérből – Ügyészi engedélyes adatszolgáltatás",
    shortDesc: "Mikor kérhet a rendőrség ügyészi engedéllyel (vagy kivételesen anélkül) adatokat bankoktól, szolgáltatóktól, hatóságoktól.",
    thumb: "RTV/rtv6cover.png",
    explainImg: "RTV/rtv6.png",
    theory: [
      "Főszabály: csak ügyészi engedéllyel kérhető ki — (1)–(2) bekezdés: Bűnmegelőzésről, körözésről vagy az ügynökök védelméről lévén szó, a rendőrség titkos egysége ügyészi jóváhagyással kérhet be titkos adatokat az adó- és vámhatóságtól (NAV), a távközlési és internetszolgáltatóktól (híváslisták, cellainformációk), a postától, bankoktól és biztosítóktól (banktitkok, számlatörténet, utalások), valamint egészségügyi intézményektől (orvosi adatok, kórtörténet). Az érintett cégek és szervek ingyen és kötelezően kötelesek megadni az adatokat a megszabott határidőre.",
      "A kivétel: amikor egyáltalán nem kell ügyészi engedély — (4) bekezdés: Két eset van, amikor a rendőrség titkos szervének vezetője saját hatáskörben, ügyészi jóváhagyás nélkül is kikérhet adatokat, mert ezek még nem sértik olyan mélyen a magánszférát: ki a telefon vagy a bankszámla tulajdonosa (csak az azonosító adatok), illetve a központi bankszámla-nyilvántartásból lekérhető, hogy egy adott személynek melyik banknál van számlája. Ha viszont a rendőrség már azt is látni akarja, hogy mennyi pénz van a számlán és hova utaltak róla, ahhoz már kell az ügyészi engedély.",
      "A „sürgősségi gomb”: amikor utólag is ráér az engedély — (3) bekezdés: Ha olyan adatra van szükség, amihez kellene ügyészi engedély (pl. azonnali telefonkövetés vagy konkrét banki utalások), de minden perc számít (pl. emberrablás vagy terrorveszély esetén), a rendőrség az ügyész jóváhagyása nélkül is kikérheti az adatot — a bank vagy a szolgáltató ezt nem tagadhatja meg a papír hiánya miatt. Az adatkérés után azonnal be kell nyújtani a papírokat az ügyészségnek utólagos jóváhagyásra; ha az ügyészség mégsem adja meg az engedélyt, a megszerzett adatokat azonnal és véglegesen törölni kell."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-69", label: "69. §" }
  },
  "07": {
    title: "A bíróság pecsétje alá tartozó öt nehézfegyver",
    shortDesc: "Az öt bírói engedélyhez kötött, legsúlyosabb jogkorlátozással járó titkos eszköz és alkalmazásuk feltételei.",
    thumb: "RTV/rtv7cover.png",
    explainImg: "RTV/rtv7.png",
    theory: [
      "Mikor engedélyezheti a bíró? — 70. § (1) bekezdés: A bíró csak akkor adja meg az engedélyt, ha a kérés megfelel a „hármas szabálynak”: az információ végső eszközként elengedhetetlenül szükséges és más, enyhébb módszerrel nem szerezhető meg (végső eszköz); a megfigyelés nem okoz nagyobb jogsértést az érintettnek, mint amilyen fontos a cél (arányosság); és megalapozottan feltehető, hogy a módszer valóban eredményre fog vezetni (valószínű siker).",
      "Az öt „nehéz” eszköz és gyakorlati jelentésük — 71. §: Ha a bíró engedélyez, a rendőrség az alábbi, magánszférát durván sértő eszközöket alkalmazhatja titokban: titkos kutatás (magánlakás, iroda, zárt telek vagy magánautó titkos átkutatása és a talált dolgok rögzítése); hely titkos megfigyelése — azaz poloskázás (lehallgatók és rejtett kamerák elhelyezése magánlakásokban, irodákban, magánautókban); küldemény titkos megismerése (postai levelek, csomagok vagy zárt küldemények titkos felbontása, elolvasása, lemásolása); lehallgatás (telefonbeszélgetések, e-mailek, chatek és egyéb online kommunikáció tartalmának megismerése és rögzítése); valamint információs rendszer titkos megfigyelése — azaz hekkelés (számítógépek, telefonok, szerverek feltörése és kémszoftverek elhelyezése rajtuk).",
      "Szigorú korlátok és különleges esetek — 72. §: Bűnmegelőzésnél bírói engedélyes eszköz kizárólag szervezett bűnözéssel vagy bűnözői csoportokkal kapcsolatban vethető be — hétköznapi, magányos elkövetőknél megelőzésre ez nem használható. A belső elhárítás (NVSZ) is alkalmazhatja ezeket a súlyos eszközöket a saját kollégái ellen megelőzésként, ha felmerül a gyanú, hogy valaki kívülről próbálja befolyásolni a rendőrség működését. Külföldi hatóság megkeresésére csak akkor teljesíthető, ha a külföldi állam joga szerint is legális az adott módszer; telefon- vagy internetlehallgatásnál és hekkelésnél feltétel, hogy a célszemély Magyarországon legyen, vagy — ha külföldön van is — a lehallgatáshoz magyar szolgáltató közreműködése vagy Magyarországon lévő technikai eszköz kelljen."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-70", label: "70–72. §" }
  },
  "08": {
    title: "Hogyan zajlik a bírói engedélyezés és a vészhelyzet?",
    shortDesc: "Ki dönt, mit kell tartalmaznia a kérelemnek, és mi történik halaszthatatlan, vészhelyzeti esetekben.",
    thumb: "RTV/rtv8cover.png",
    explainImg: "RTV/rtv8.png",
    theory: [
      "Ki dönt és ki kérheti? — 73–74. §: Nem bármelyik bíró határozhat: a titkos megfigyeléseket az érintett rendőri szerv székhelye szerint illetékes járásbíróság kifejezetten erre kijelölt bírája engedélyezheti. A kérelmet kizárólag a rendőrség titkos információgyűjtésre feljogosított szervének vezetője nyújthatja be.",
      "Mit kell tartalmaznia a rendőrségi kérelemnek? — 74. §: A rendőrség nem kérhet általános felhatalmazást; pontosan meg kell határoznia az akció kereteit. A kérelemben kötelező leírni a megfigyelni kívánt személy adatait, az akció tervezett kezdő és befejező időpontját napra és órára pontosan, a részletes jogi indoklást (miért elengedhetetlen az eszköz, és miért nem szerezhető be máshogy az információ), valamint a célpont egyértelmű azonosítóit (a megfigyelendő lakást, autót, számítógépes rendszert, a felbontandó levél feladóját/címzettjét, vagy a lehallgatandó telefont/IP-címet).",
      "Hogyan dönt a bíró? — 75. §: A bírónak a kérelem benyújtásától számítva legfeljebb 72 órája van, hogy indokolt végzéssel döntsön — engedélyezi vagy elutasítja a kérelmet. Az engedélyben a bíró órára pontosan rögzíti, hogy mettől meddig és pontosan milyen eszközzel figyelhet a rendőrség.",
      "A „vészhelyzeti gomb” (halaszthatatlan esetek) — 75/A. §: Ha a bírói engedélyre való várakozás (akár csak pár óra is) teljesen tönkretenné az akciót, a rendőrségi szerv vezetője saját hatáskörben azonnal elrendelheti a titkos kutatást vagy megfigyelést, legfeljebb 72 órára a bíró döntéséig. Ezzel egy időben kötelező benyújtani a rendes kérelmet a bíróságnak az utólagos engedélyezés érdekében. A bíróság utólag is elutasítja a kérelmet, ha a rendőrség elkésett a papírok benyújtásával, vagy kiderül, hogy valójában nem is volt vészhelyzet. Ha a bíró utólag jóváhagyja, a hivatalos megfigyelési időszak a vészhelyzeti elrendelés órájától kezdve ketyeg; ha elutasítja, a rendőrség ugyanabból az okból nem rendelheti el újra az azonnali megfigyelést."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-73", label: "73–75/A. §" }
  },
  "09": {
    title: "Időkorlátok, hosszabbítások és a bíró ellenőrzése",
    shortDesc: "Meddig tarthat a titkos megfigyelés, hogyan hosszabbítható meg, és hogyan ellenőrzi a bíró az akció közben a törvényességet.",
    thumb: "RTV/rtv9cover.png",
    explainImg: "RTV/rtv9.png",
    theory: [
      "Időkorlátok: meddig tarthat a titkos megfigyelés? — 75/B. §: A rendőrség nem figyelhet meg senkit a végtelenségig. A főszabály, hogy egy engedély egyszerre legfeljebb 90 napra szólhat, ami újabb kérelmekkel, alkalmanként szintén legfeljebb 90 nappal meghosszabbítható — de a törvény abszolút plafont szab a különböző feladatoknak: általános alapidő esetén 90 naponként hosszabbítható a lenti korlátokig; bűnmegelőzésnél összesen legfeljebb 360 nap (1 év); terrorelhárításnál összesen legfeljebb 180 nap (fél év); poloska vagy technika be-, illetve kiszerelésénél összesen legfeljebb 90 nap; körözés, személyvédelem és ügynökvédelem esetén összesen legfeljebb 360 nap (utána csak új tény vagy körülmény esetén folytatható); külföldi hatóság megkeresésénél pedig a külföldi céltól függően, a fenti korlátok szerint. A hosszabbítás szabálya, hogy a kérelmet a lejárat előtt legalább 5 nappal korábban be kell nyújtani a bírónak, és az addig összegyűjtött iratokat és bizonyítékokat is meg kell mutatni neki.",
      "Bírósági ellenőrzés és a „bukta” — 75/C. §: A bíró nemcsak az elején dönt, hanem az akció közben is bármikor tarthat egy szúrópróbaszerű ellenőrzést, hogy megnézze, mindent törvényesen csinál-e a rendőrség. Ha a bíró bekéri a jelentéseket, a rendőrségnek 8 napon belül kötelező bemutatnia az összes addig megszerzett titkos adatot és hanganyagot. A bíróságnak kötelező azonnal leállítania a titkos megfigyelést, ha a rendőrség kicsúszik a 8 napos határidőből és nem mutatja be az adatokat, ha túllépte az engedély kereteit, vagy ha a megfigyelést bármilyen más módon törvénysértően végezte."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-75b", label: "75/B–75/C. §" }
  },
  "10": {
    title: "Az akció lezárása és a célszemély értesítése",
    shortDesc: "Mikor kell azonnal leállítani a megfigyelést, és a célszemély megtudja-e utólag, hogy megfigyelték.",
    thumb: "RTV/rtv10cover.png",
    explainImg: "RTV/rtv10.png",
    theory: [
      "Mikor kell azonnal leállítani a megfigyelést? — 75/D. §: A rendőrség titkos szervének vezetője köteles haladéktalanul lefújni az akciót, ha az bármely eszköznél elérte célját, vagy nyilvánvalóvá vált, hogy a további megfigyeléstől már nem várható eredmény. A bírói engedélyes eszközöknél (lehallgatás, házkutatás stb.) emellett akkor is, ha lejárt a bíró által engedélyezett határidő, nyilvánvaló, hogy a bíró által megszabott keretek között már nem lehet folytatni az akciót, a bíró utólag nem hagyta jóvá a vészhelyzeti elrendelést, vagy a bíróság szabálytalanság miatt korábban visszavonta az engedélyt. Belső ellenőrzésnél (megbízhatósági vizsgálat) pedig akkor, ha lejárt az ügyészség által jóváhagyott tervben meghatározott határidő. A bírói engedélyes megfigyelések leállításáról a rendőrségnek kötelező hivatalosan tájékoztatnia a bíróságot.",
      "Megtudja-e a célszemély, hogy lehallgatták? — (5) bekezdés: Főszabály szerint igen, de van egy fontos kivétel. A szabály szerint a bírói engedélyes megfigyelés leállítása után az érintett személyt kötelező tájékoztatni arról, hogy titokban megfigyelték vagy lehallgatták. A kivétel — ami miatt ez ritkán történik meg azonnal —, hogy nem kell őt értesíteni, ha a tájékoztatás veszélyeztetné bármilyen más folyamatban lévő titkos információgyűjtést (akár a rendőrség, a NAV vagy a titkosszolgálatok részéről), vagy egy éppen folyamatban lévő büntetőeljárás eredményességét.",
      "A nyomok eltávolítása: poloskák és kémprogramok — 75/E. §: Miután az akciót leállították, nem maradhatnak bent a megfigyelő eszközök. A lakásokba, autókba rejtett poloskákat, kamerákat, valamint a számítógépekre, telefonokra telepített kémszoftvereket haladéktalanul el kell távolítani. Ha az eszközhöz épp nem lehet hozzáférni (pl. a gyanúsított bezárta a lakást és elutazott), az akadály megszűnése után kell azonnal kiszerelni vagy törölni."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-75d", label: "75/D–75/E. §" }
  },
  "11": {
    title: "Ki hajtja végre és kinek kötelező segíteni?",
    shortDesc: "Ki végzi a technikai megfigyelést, és mely szolgáltatók kötelesek együttműködni a rendőrséggel.",
    thumb: "RTV/rtv11cover.png",
    explainImg: "RTV/rtv11.png",
    theory: [
      "Ki végzi el a konkrét megfigyelést? — (1)–(2) bekezdés: A nyomozást vezető rendőrség nem mindig maga végzi a technikai munkát. Három opció van: a rendőrség saját titkos egysége hajtja végre az akciót; bevonhatnak egy kijelölt társhatóságot közreműködőként; vagy igénybe vehetik a Nemzetbiztonsági Szakszolgálatot (NBSZ), amely professzionális szinten, külön szolgáltatásként biztosítja a lehallgatásokat és technikai megfigyeléseket az állami szerveknek. Ha a megfigyelés a titkosszolgálatok vagy a Terrorelhárítási Központ (TEK) működését érinti, felkérésre nekik kötelező közreműködniük és segíteniük a rendőrség munkáját.",
      "Kik kötelesek „beépített háttértámogatást” adni? — (3) bekezdés: A telekommunikációs cégek (mobil- és internetszolgáltatók), a postai szolgáltatók és futárcégek, valamint az adatkezelő/szerverüzemeltető cégek szigorúan kötelesek együttműködni a rendőrséggel, és biztosítaniuk kell a technikai feltételeket ahhoz, hogy a rendőrség titokban felbonthassa a leveleket, lehallgathassa a telefonokat, vagy megfigyelhesse az informatikai rendszereket. Gyakorlatban ez azt jelenti, hogy a szolgáltatóknak saját költségükön olyan rendszereket és hozzáféréseket kell fenntartaniuk, amelyekre a hatóságok — a megfelelő bírói engedéllyel — rá tudnak csatlakozni."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-75f", label: "75/F. §" }
  },
  "12": {
    title: "Titoktartás, adatkezelés és a felesleges infók törlése",
    shortDesc: "Ki láthatja a titkos adatokat, mikor kell törölni az ártatlanok adatait, és hogyan lesz a titkos lehallgatásból nyílt nyomozás.",
    thumb: "RTV/rtv12cover.png",
    explainImg: "RTV/rtv12.png",
    theory: [
      "Ki láthatja a titkos adatokat? — 75/G. §: Mivel ezek az információk nagyon érzékenyek, szigorú zárt láncban kell tartani őket — az adatok minősített adattá nyilváníthatók, hogy illetéktelenek ne láthassák. Csak az láthat bele a megszerzett anyagokba, akinek közvetlenül köze van az ügyhöz: a rendőrség erre kijelölt titkos egysége, az ügyben eljáró konkrét ügyész és bíró (és a főnökeik), valamint a nemzetbiztonsági szolgálatok, ha az a dolgukhoz kell. Az ügyben dolgozó nyomozóknak, ügyészeknek és bíróknak nem kell külön nemzetbiztonsági átvilágításon átesniük ahhoz, hogy elolvassák ezeket az aktákat — a beosztásuk miatt automatikusan joguk van hozzá.",
      "A „takarítás” szabályai: mikor kell törölni az adatokat? — 75/H. §: A lehallgatások során óhatatlanul képbe kerülnek teljesen ártatlan emberek is (például a célszemély felhívja a nagymamáját). Az ő védelmükben szigorú törlési szabályok vannak: a teljesen ártatlan kívülálló adatait és beszélgetéseit azonnal törölni kell, amint kiderül, hogy semmi köze az ügyhöz; az ügy szempontjából érdektelen adatokat az akció befejezése után 8 napon belül; ha pedig a rendőrség hibázott, vagy a bíró utólag megtiltotta az akciót, akkor azonnal mindent törölni kell, és semmi nem használható fel. Kivétel, hogy ha a begyűjtött adatokat bizonyítékként fel akarják használni a bíróságon, akkor az ártatlanok/érdektelenek adatait csak azután törlik, hogy hivatalosan eldöntötték, mi lesz a konkrét bírósági bizonyíték.",
      "Hogyan lesz a titkos lehallgatásból nyílt nyomozás? — 75/I. §: Ha a titkos megfigyelés olyan bizonyítékot hoz, ami alapján le lehet tartóztatni az elkövetőt vagy meg lehet indítani a hivatalos eljárást, a rendőrség nem ücsöröghet a megszerzett infókon: a bűncselekményt igazoló hanganyag vagy adat megszerzését követő 8 napon belül a rendőrség vezetőjének meg kell indítania a hivatalos büntetőeljárást. Ahhoz, hogy a bíróságon a védőügyvéd ne tudjon belekötni abba, hogy a lehallgatás illegális volt, a rendőrségnek be kell szereznie egy hivatalos igazolást a törvényszék elnökétől arról, hogy az akcióra volt érvényes bírói engedély — erre a bíróságnak 3 napja van, és ezt a papírt csatolni kell a büntetőfeljelentéshez."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-75g", label: "75/G–75/I. §" }
  },
  "13": {
    title: "A titkos nyomozás sajátos pénzügyei és az ügynökök adózása",
    shortDesc: "Hogyan könyvelik el és ellenőrzik a titkos akciók kiadásait, és hogyan adóznak a beépített ügynökök és informátorok.",
    thumb: "RTV/rtv13cover.png",
    explainImg: "RTV/rtv13.png",
    theory: [
      "A „titkos kassza” és a kamucégek — 75/J. § (1)–(3) bek. és 75/K. §: A titkos nyomozások kiadásait teljesen máshogy kell könyvelni, mint egy átlagos állami szerv költségvetését: a rendőrségnek nem kell tételesen nyilvánossá tennie a titkos akciók költségeit, ezeket a „speciális működési kiadásokat” egyetlen összevont összegként tüntetik fel a költségvetésben, és a rendőrség korlátozás nélkül tarthat és használhat külföldi valutát ezekhez az akciókhoz. A fedőintézményeket a rendőrség saját titkos kasszájából alapítja és tartja fenn; mivel ezek nem valódi állami szervek, nem vonatkozik rájuk az államháztartási törvény, és ha a kamucég megszűnik, a megmaradt vagyon visszaszáll a rendőrségre.",
      "Hogyan adóznak a beépített zsaruk és az informátorok? — 75/J. § (4)–(5) bek.: A beépített ügynök (fedett nyomozó) jövedelméből az éves adótábla legmagasabb adókulcsával vonják le az adót; ezt nem kell beszámítani az összevont adóalapba és nem kell bevallani, a rendőrség pedig nem küldhet személyre szóló adatot a NAV-nak, és az ügynök nem kap adóigazolást, hogy ne maradjon írásos nyoma az ügynökmúltnak. A titkos informátor (civil segítő) díjazásából fix 20%-os forrásadót von le a rendőrség; ezt sem kell bevallania, és ő sem kap semmilyen igazolást vagy papírt a kifizetésről.",
      "Ki ellenőrizheti a titkos kiadásokat? — 75/L. §: Az állami pénzeket természetesen ellenőrizni kell, de itt a nemzetbiztonsági érdek felülírja a klasszikus ellenőrzési jogköröket: a külső ellenőrök csak azt vizsgálhatják, hogy a költés törvényes volt-e, azt nem, hogy célszerű vagy eredményes volt-e. Az ellenőrzést végző külső szervek (beleértve a könyvvizsgálókat) semmilyen olyan adatot nem kaphatnak meg, amiből kiderülhetne, hogy ki a titkos információ forrása, milyen titkos módszert alkalmaztak, vagy milyen titkos információ keletkezett. A titoktartás és a hivatalos adatszolgáltatások (pl. társadalombiztosítás, levéltár, adózás) összehangolása érdekében a rendőrség az érintett társhatóságokkal egyedi, zárt megállapodásokban szabályozza a részleteket."
    ],
    lawRef: { statute: "rtv", anchor: "rtv-75j", label: "75/J–75/L. §" }
  }
};
