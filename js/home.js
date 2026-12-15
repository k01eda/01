const monthNames = ['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const weekdayNames = ['Nedelja','Ponedeljek','Torek','Sreda','Četrtek','Petek','Sobota'];
const shortWeekdays = ['Ned','Pon','Tor','Sre','Čet','Pet','Sob'];
const calendarStart = new Date(2026, 11, 1);
calendarStart.setHours(0, 0, 0, 0);
// SLIKA IN STRAN ZGODBE ZA POSAMEZEN DATUM
// Fotografiji shrani v mapo images z natanko takima imenoma.
const dateContent = {
  '2026-12-10': { image: 'images/leaves.jpg', story: 'js/story/story10122026.html' },
  '2026-12-11': { image: 'images/lantern.jpg', story: 'js/story/story11122026.html' },
  '2026-12-12': { image: 'images/cabin.jpg', story: 'js/story/story12122026.html' }
};

// Vsak dan dobi svoj datumski box. Nove datume dodaj v dateContent.
const posts = [
{ id: 'date', type: 'date' },
  { id: 'proverb-20261209', type: 'proverb', date: '2026-12-09', text: 'Če volkovi tulijo in se približujejo hišam, prihaja mraz.', source: '- latvijski' },
  { id: 'proverb-20261210', type: 'proverb', date: '2026-12-10', text: 'Rdeče nebo ob sončnem zahodu napoveduje veter in sneg.', source: '- madžarski' },
  { id: 'proverb-20261211', type: 'proverb', date: '2026-12-11', text: 'Kdor drugemu jamo koplje, sam vanjo pade.', source: '- slovenski pregovor' },
  { id: 'proverb-20261212', type: 'proverb', date: '2026-12-12', text: 'Grudna mraz in sneg, žita dosti prek in prek.', source: '- slovenski' },
  { id: 'proverb-20261213', type: 'proverb', date: '2026-12-13', text: 'Kakršni so dnevi od Lucije do božiča, taki bodo meseci prihodnjega leta.', source: '- slovenski' },
  { id: 'proverb-20261214', type: 'proverb', date: '2026-12-14', text: 'Kadar v adventu jug hladi, drugo leto dosti sadja rodi.', source: '- slovenski' },
  { id: 'proverb-20261215', type: 'proverb', date: '2026-12-15', text: 'Grom in blisk o zimskih kvatrih, huda zima bo pri vratih.', source: '- slovenski' },
  { id: 'proverb-20261216', type: 'proverb', date: '2026-12-16', text: 'Tančica svete Albíne prekrije doline – napoveduje slano in zmrzal.', source: '- slovaški' },
  { id: 'proverb-20261217', type: 'proverb', date: '2026-12-17', text: 'Zima rada z repom bije, če dolgo sonce sije.', source: '- slovenski' },
  { id: 'proverb-20261218', type: 'proverb', date: '2026-12-18', text: 'Ako se zmrzlina grudna ne otaja, še prosinca hujši mraz postaja.', source: '- slovenski' },
  { id: 'proverb-20261219', type: 'proverb', date: '2026-12-19', text: 'Mrzel december in veliko snega obetata rodovitno leto.', source: '- poljski' },
  { id: 'proverb-20261220', type: 'proverb', date: '2026-12-20', text: 'Če je na Makarejev dan lepo vreme, bo ves januar hladen.', source: '- poljski' },
  { id: 'proverb-20261221', type: 'proverb', date: '2026-12-21', text: 'O Tomažu vetra suho petje, suha pomlad, sušno poletje.', source: '- slovenski' },
  { id: 'proverb-20261222', type: 'proverb', date: '2026-12-22', text: 'Kakršno je vreme na Hanko do večera, takšna bo zima do pomladi.', source: '- ukrajinski' },
  { id: 'proverb-20261223', type: 'proverb', date: '2026-12-23', text: 'Veliko dežja pred božičem, po sv. Janezu ne bo kruha.', source: '- nemški' },
  { id: 'proverb-20261224', type: 'proverb', date: '2026-12-24', text: 'Če na sveti večer voda kaplja s strehe, se bo zima še dolgo vlekla.', source: '- poljski' },
  { id: 'proverb-20261225', type: 'proverb', date: '2026-12-25', text: 'Zelen božič, bela velika noč.', source: '- slovenski' },
  { id: 'proverb-20261226', type: 'proverb', date: '2026-12-26', text: 'Če Štefana burja prinese, vinogradniku pridelek odnese.', source: '- slovenski' },
  {
    id: 'tradition-20261214',
    type: 'tradition',
    date: '2026-12-14',
    image: 'images/berries.jpg',
    title: 'Drugi dan Lucijinega opazovanja',
    text: 'Po enem od ljudskih verovanj naj bi vreme tega dne napovedovalo vreme v februarju prihodnjega leta.'
  },
];

// Lunine faze po datumskem seznamu, ki ga je posredovala uporabnica.
// Vmesni razponi so koledarsko-poenostavljeni; astronomski trenutki so prehodi faz.
const moonPhaseRanges = [
 ['2026-12-10','2026-12-16','🌒','Mladi srp','2mladisrp.png'],
 ['2026-12-17','2026-12-17','🌓','Prvi krajec','3prvikrajec.png'],
 ['2026-12-18','2026-12-23','🌔','Rastoča luna','4rastocaluna.png'],
 ['2026-12-24','2026-12-24','🌕','Polna luna','5polna.png'],
 ['2026-12-25','2026-12-29','🌖','Padajoča luna','6padajocaluna.png'],
 ['2026-12-30','2026-12-30','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2026-12-31','2027-01-06','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-01-07','2027-01-07','🌑','Mlaj','1mlaj.png'],
 ['2027-01-08','2027-01-14','🌒','Mladi srp','2mladisrp.png'],
 ['2027-01-15','2027-01-15','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-01-16','2027-01-21','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-01-22','2027-01-22','🌕','Polna luna','5polna.png'],
 ['2027-01-23','2027-01-28','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-01-29','2027-01-29','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-01-30','2027-02-05','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-02-06','2027-02-06','🌑','Mlaj','1mlaj.png'],
 ['2027-02-07','2027-02-13','🌒','Mladi srp','2mladisrp.png'],
 ['2027-02-14','2027-02-14','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-02-15','2027-02-20','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-02-21','2027-02-21','🌕','Polna luna','5polna.png'],
 ['2027-02-22','2027-02-27','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-02-28','2027-02-28','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-03-01','2027-03-07','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-03-08','2027-03-08','🌑','Mlaj','1mlaj.png'],
 ['2027-03-09','2027-03-14','🌒','Mladi srp','2mladisrp.png'],
 ['2027-03-15','2027-03-15','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-03-16','2027-03-21','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-03-22','2027-03-22','🌕','Polna luna','5polna.png'],
 ['2027-03-23','2027-03-29','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-03-30','2027-03-30','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-03-31','2027-04-06','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-04-07','2027-04-07','🌑','Mlaj','1mlaj.png'],
 ['2027-04-08','2027-04-13','🌒','Mladi srp','2mladisrp.png'],
 ['2027-04-14','2027-04-14','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-04-15','2027-04-20','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-04-21','2027-04-21','🌕','Polna luna','5polna.png'],
 ['2027-04-22','2027-04-27','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-04-28','2027-04-28','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-04-29','2027-05-05','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-05-06','2027-05-06','🌑','Mlaj','1mlaj.png'],
 ['2027-05-07','2027-05-12','🌒','Mladi srp','2mladisrp.png'],
 ['2027-05-13','2027-05-13','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-05-14','2027-05-19','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-05-20','2027-05-20','🌕','Polna luna','5polna.png'],
 ['2027-05-21','2027-05-27','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-05-28','2027-05-28','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-05-29','2027-06-03','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-06-04','2027-06-04','🌑','Mlaj','1mlaj.png'],
 ['2027-06-05','2027-06-10','🌒','Mladi srp','2mladisrp.png'],
 ['2027-06-11','2027-06-11','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-06-12','2027-06-18','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-06-19','2027-06-19','🌕','Polna luna','5polna.png'],
 ['2027-06-20','2027-06-26','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-06-27','2027-06-27','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-06-28','2027-07-03','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-07-04','2027-07-04','🌑','Mlaj','1mlaj.png'],
 ['2027-07-05','2027-07-09','🌒','Mladi srp','2mladisrp.png'],
 ['2027-07-10','2027-07-10','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-07-11','2027-07-17','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-07-18','2027-07-18','🌕','Polna luna','5polna.png'],
 ['2027-07-19','2027-07-25','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-07-26','2027-07-26','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-07-27','2027-08-01','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-08-02','2027-08-02','🌑','Mlaj','1mlaj.png'],
 ['2027-08-03','2027-08-08','🌒','Mladi srp','2mladisrp.png'],
 ['2027-08-09','2027-08-09','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-08-10','2027-08-16','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-08-17','2027-08-17','🌕','Polna luna','5polna.png'],
 ['2027-08-18','2027-08-24','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-08-25','2027-08-25','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-08-26','2027-08-30','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-08-31','2027-08-31','🌑','Mlaj','1mlaj.png'],
 ['2027-09-01','2027-09-06','🌒','Mladi srp','2mladisrp.png'],
 ['2027-09-07','2027-09-07','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-09-08','2027-09-15','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-09-16','2027-09-16','🌕','Polna luna','5polna.png'],
 ['2027-09-17','2027-09-22','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-09-23','2027-09-23','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-09-24','2027-09-29','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-09-30','2027-09-30','🌑','Mlaj','1mlaj.png'],
 ['2027-10-01','2027-10-06','🌒','Mladi srp','2mladisrp.png'],
 ['2027-10-07','2027-10-07','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-10-08','2027-10-14','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-10-15','2027-10-15','🌕','Polna luna','5polna.png'],
 ['2027-10-16','2027-10-21','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-10-22','2027-10-22','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-10-23','2027-10-28','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-10-29','2027-10-29','🌑','Mlaj','1mlaj.png'],
 ['2027-10-30','2027-11-05','🌒','Mladi srp','2mladisrp.png'],
 ['2027-11-06','2027-11-06','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-11-07','2027-11-13','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-11-14','2027-11-14','🌕','Polna luna','5polna.png'],
 ['2027-11-15','2027-11-20','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-11-21','2027-11-21','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-11-22','2027-11-27','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-11-28','2027-11-28','🌑','Mlaj','1mlaj.png'],
 ['2027-11-29','2027-12-05','🌒','Mladi srp','2mladisrp.png'],
 ['2027-12-06','2027-12-06','🌓','Prvi krajec','3prvikrajec.png'],
 ['2027-12-07','2027-12-12','🌔','Rastoča luna','4rastocaluna.png'],
 ['2027-12-13','2027-12-13','🌕','Polna luna','5polna.png'],
 ['2027-12-14','2027-12-19','🌖','Padajoča luna','6padajocaluna.png'],
 ['2027-12-20','2027-12-20','🌗','Zadnji krajec','7zadnjikrajec.png'],
 ['2027-12-21','2027-12-26','🌘','Padajoči srp','8padajocisrp.png'],
 ['2027-12-27','2027-12-27','🌑','Mlaj','1mlaj.png'],
 ['2027-12-28','2027-12-31','🌒','Mladi srp','2mladisrp.png']
];

const moonNextEvents = [
 ['2026-12-17','Prvi krajec'],['2026-12-24','Polna luna'],['2026-12-30','Zadnji krajec'],
 ['2027-01-07','Mlaj'],['2027-01-15','Prvi krajec'],['2027-01-22','Polna luna'],['2027-01-29','Zadnji krajec'],
 ['2027-02-06','Mlaj'],['2027-02-14','Prvi krajec'],['2027-02-21','Polna luna'],['2027-02-28','Zadnji krajec'],
 ['2027-03-08','Mlaj'],['2027-03-15','Prvi krajec'],['2027-03-22','Polna luna'],['2027-03-30','Zadnji krajec'],
 ['2027-04-07','Mlaj'],['2027-04-14','Prvi krajec'],['2027-04-21','Polna luna'],['2027-04-28','Zadnji krajec'],
 ['2027-05-06','Mlaj'],['2027-05-13','Prvi krajec'],['2027-05-20','Polna luna'],['2027-05-28','Zadnji krajec'],
 ['2027-06-04','Mlaj'],['2027-06-11','Prvi krajec'],['2027-06-19','Polna luna'],['2027-06-27','Zadnji krajec'],
 ['2027-07-04','Mlaj'],['2027-07-10','Prvi krajec'],['2027-07-18','Polna luna'],['2027-07-26','Zadnji krajec'],
 ['2027-08-02','Mlaj'],['2027-08-09','Prvi krajec'],['2027-08-17','Polna luna'],['2027-08-25','Zadnji krajec'],
 ['2027-08-31','Mlaj'],['2027-09-07','Prvi krajec'],['2027-09-16','Polna luna'],['2027-09-23','Zadnji krajec'],
 ['2027-09-30','Mlaj'],['2027-10-07','Prvi krajec'],['2027-10-15','Polna luna'],['2027-10-22','Zadnji krajec'],
 ['2027-10-29','Mlaj'],['2027-11-06','Prvi krajec'],['2027-11-14','Polna luna'],['2027-11-21','Zadnji krajec'],
 ['2027-11-28','Mlaj'],['2027-12-06','Prvi krajec'],['2027-12-13','Polna luna'],['2027-12-20','Zadnji krajec'],['2027-12-27','Mlaj']
];

const moonSignElements = {
  'Oven':'Ogenj','Lev':'Ogenj','Strelec':'Ogenj',
  'Bik':'Zemlja','Devica':'Zemlja','Kozorog':'Zemlja',
  'Dvojčka':'Zrak','Tehtnica':'Zrak','Vodnar':'Zrak',
  'Rak':'Voda','Škorpijon':'Voda','Ribi':'Voda'
};
const moonSignOrder = ['Oven','Bik','Dvojčka','Rak','Lev','Devica','Tehtnica','Škorpijon','Strelec','Kozorog','Vodnar','Ribi'];
const moonElementInfo = {
  'Ogenj':{day:'Plod',emoji:'🍎',detail:'Načrtuj setev paradižnika, paprike, fižola in drugih rastlin, ki razvijajo plodove.'},
  'Zemlja':{day:'Korenina',emoji:'🥕',detail:'Načrtuj setev korenja, redkvice, pese, čebule in drugih korenovk.'},
  'Zrak':{day:'Cvet',emoji:'🌸',detail:'Primeren čas za cvetlice, cvetne čebulice, zelišča in nego cvetočih rastlin.'},
  'Voda':{day:'List',emoji:'🥬',detail:'Načrtuj setev solate, špinače, blitve in nego listnatih rastlin.'}
};
const moonGoodTexts = [
 'ustvarjanje, glasbo, branje, meditacijo, počitek in urejanje doma',
 'načrtovanje, učenje, pogovore in urejanje vsakodnevnih opravil',
 'stik z naravo, nego rastlin, ustvarjalnost in umirjeno druženje',
 'dokončevanje nalog, organizacijo in premišljene odločitve',
 'pisanje, raziskovanje, nove zamisli in osebni razvoj',
 'počitek, nežno gibanje, nego doma in čas zase',
 'sodelovanje, prijateljstvo, izmenjavo znanja in skupne projekte'
];
const moonAvoidTexts = [
 'nepremišljene odločitve, hitenje in pretirano obremenjevanje',
 'nejasne dogovore, nepotrebne spore in zapravljanje energije',
 'odlašanje, površnost in preveč nalog naenkrat',
 'prenagljene začetke, pretirano kritičnost in togost',
 'nepremišljene nakupe, tveganja in obljube brez premisleka',
 'izčrpavanje, pretiravanje in zanemarjanje počitka'
];
const moonMeals = [
 ['Krompirjeva juha z zelenjavo','Krompir, korenje, zelena, česen in peteršilj.'],
 ['Ajdova kaša z gobami','Ajdova kaša, gobe, čebula, timijan in peteršilj.'],
 ['Zelenjavna enolončnica','Korenje, krompir, por, fižol in sezonska zelenjava.'],
 ['Pečena zelenjava z zelišči','Korenje, buča, krompir, olivno olje in rožmarin.'],
 ['Rižota z bučo','Riž, buča, čebula, zelenjavna osnova in žajbelj.'],
 ['Topla prosena kaša','Proso, jabolko, cimet in orehi.'],
 ['Lečina juha','Rdeča leča, korenje, paradižnik, česen in kumina.']
];
const moonHerbs = [
 ['Melisa','Tradicionalno zelišče, povezano z umirjanjem. Pripravi si skodelico čaja.'],
 ['Timijan','Aromatično zelišče, ki lepo dopolni zimske jedi.'],
 ['Rožmarin','Dišeče zelišče za kuhanje in odišavljanje prostora.'],
 ['Žajbelj','Tradicionalno kuhinjsko in vrtno zelišče z izrazitim vonjem.'],
 ['Meta','Osvežilno zelišče za čaj in trenutek oddiha.'],
 ['Sivka','Prijetno dišeča rastlina; posušen cvet lahko uporabiš v dišeči vrečki.'],
 ['Kamilica','Nežno zelišče za večerni čaj in umirjen zaključek dneva.']
];
const moonRituals = [
 'Prižgi svečo, umiri misli in si vzemi nekaj trenutkov zase. Zapiši, kaj želiš negovati v prihodnjih mesecih.',
 'Odpri okno, globoko zadihaj in naredi prostor za sveže misli. Izberi eno majhno namero za jutri.',
 'Pripravi skodelico zeliščnega čaja in v tišini premisli, čemu želiš nameniti več pozornosti.',
 'Uredi majhen kotiček doma. Pomisli, kaj želiš ohraniti in čemu lahko nameniš manj pozornosti.',
 'Prižgi svečo in se zahvali za tri stvari, ki so ti danes polepšale dan.',
 'Za nekaj minut odloži telefon, prisluhni tišini in opazuj svoje dihanje.',
 'Zapiši eno željo in en konkreten korak, s katerim jo lahko začneš uresničevati.'
];
const moonThoughts = [
 'Včasih moramo utihniti, da lahko slišimo, kaj nam govori narava.',
 'Vsak nov začetek se rodi iz trenutka tišine.',
 'Narava ne hiti, pa vendar vse opravi ob svojem času.',
 'Tudi majhna svetloba lahko razjasni temno noč.',
 'Rast se začne tam, kjer ji namenimo pozornost.',
 'Počitek ni izguba časa, temveč del naravnega ritma.',
 'Kar negujemo z vztrajnostjo, sčasoma zacveti.'
];
const moonQuestions = [
 'Kdaj si nazadnje zares prisluhnil svoji intuiciji?',
 'Čemu bi danes rad namenil več pozornosti?',
 'Kaj lahko danes narediš, da bo tvoj dom bolj miren?',
 'Katero navado bi želel počasi spremeniti?',
 'Kaj ti v naravi najhitreje povrne občutek miru?',
 'Za kaj si danes hvaležen?',
 'Katero željo želiš v prihodnjih dneh spremeniti v dejanje?'
];

function moonDateFromKey(key) {
  const [y,m,d] = key.split('-').map(Number);
  return new Date(y,m-1,d,12,0,0);
}
function getMoonPhaseForKey(key) {
  return moonPhaseRanges.find(r => key >= r[0] && key <= r[1]) || null;
}
function getNextMoonEvent(key) {
  const item = moonNextEvents.find(e => e[0] > key);
  if (!item) return 'Naslednja mena ni navedena';
  const [y,m,d] = item[0].split('-').map(Number);
  return `${d}. ${m}. – ${item[1]}`;
}
function getApproxMoonIllumination(key) {
  // Približna osvetljenost, izračunana iz povprečnega sinodičnega meseca.
  const ref = Date.UTC(2000,0,6,18,14);
  const t = moonDateFromKey(key).getTime();
  const age = (((t-ref)/86400000) % 29.530588853 + 29.530588853) % 29.530588853;
  return Math.round((1-Math.cos(2*Math.PI*age/29.530588853))*50);
}
function getMoonSignForKey(key) {
  // Dnevni simbolni razpored znamenj je ločen od natančnih astronomskih efemerid.
  const start = Date.UTC(2026,11,15);
  const day = Math.floor((moonDateFromKey(key).getTime()-start)/86400000);
  return moonSignOrder[(Math.floor(day/2)+8) % 12];
}
function buildMoonPost(key) {
  const phase = getMoonPhaseForKey(key);
  if (!phase || key < '2026-12-15' || key > '2027-12-31') return null;
  const date = moonDateFromKey(key);
  const sign = getMoonSignForKey(key);
  const element = moonSignElements[sign];
  const planting = moonElementInfo[element];
  const dayIndex = Math.floor((date.getTime()/86400000));
  const good = moonGoodTexts[((dayIndex%moonGoodTexts.length)+moonGoodTexts.length)%moonGoodTexts.length];
  const avoid = moonAvoidTexts[((dayIndex%moonAvoidTexts.length)+moonAvoidTexts.length)%moonAvoidTexts.length];
  const meal = moonMeals[((dayIndex%moonMeals.length)+moonMeals.length)%moonMeals.length];
  const herb = moonHerbs[((dayIndex%moonHerbs.length)+moonHerbs.length)%moonHerbs.length];
  const ritual = moonRituals[((dayIndex%moonRituals.length)+moonRituals.length)%moonRituals.length];
  const thought = moonThoughts[((dayIndex%moonThoughts.length)+moonThoughts.length)%moonThoughts.length];
  const question = moonQuestions[((dayIndex%moonQuestions.length)+moonQuestions.length)%moonQuestions.length];
  return {
    id:`moon-${key.replace(/-/g,'')}`, type:'moon', date:key,
    phaseEmoji:phase[2], phaseName:phase[3], image:`images/${phase[4]}`,
    illumination:getApproxMoonIllumination(key),
    nextPhase:getNextMoonEvent(key),
    sign, element, good, avoid, planting, meal, herb, ritual, thought, question,
    nature:'Opazuj svetlobo večera, drevesa, ptice in spremembe v naravi. Vzemi si trenutek za opazovanje neba.'
  };
}
function getMoonPostsForRange() {
  const out=[];
  const start=new Date(2026,11,15), end=new Date(2027,11,31);
  for (let d=new Date(start); d<=end; d.setDate(d.getDate()+1)) {
    const key=keyOf(d), post=buildMoonPost(key);
    if(post) out.push(post);
  }
  return out;
}
posts.push(...getMoonPostsForRange());

let stream, dateNav, loadedDays, selectedChipKey, firstNavDate, loading, showPageRef;
const futureBatchSize = 30;
const initialFutureDays = 45;

function keyOf(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
function offsetForKey(key) { const [y,m,d] = key.split('-').map(Number); return Math.round((new Date(y,m-1,d)-calendarStart)/86400000); }
function dateAtOffset(offset) { const date = new Date(calendarStart); date.setDate(calendarStart.getDate()+offset); return date; }
function formatChip(date) { return `${shortWeekdays[date.getDay()]}|${date.getDate()}. ${monthNames[date.getMonth()].slice(0,3)}`; }

function renderPost(post, date) {
  if (post.type === 'proverb') {
    if (post.date !== keyOf(date)) return '';
    return `
      <article class="date-post proverb-post" style="background:#fff; color:#222; margin-top:0;">
        <div class="proverb-inner">
          <p class="proverb-text" style="font-weight:400;">${post.text}</p>
          <p class="proverb-source" style="font-weight:400;">${post.source}</p>
        </div>
      </article>`;
  }

  if (post.type === 'tradition') {
    if (post.date !== keyOf(date)) return '';
    return `
      <article class="date-post proverb-post tradition-post" style="background:#fff; color:#222; margin-top:0; display:flex; flex-direction:row; align-items:stretch; overflow:hidden; padding:0;">
        <div class="tradition-image" style="position:relative; width:34%; flex:0 0 34%; min-height:190px; align-self:stretch; overflow:hidden; background:#f7f7f4;">
          <img src="${post.image}" alt="" style="position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:cover; object-position:center;">
        </div>
        <div class="proverb-inner" style="flex:1; display:flex; flex-direction:column; justify-content:center; padding:24px 28px;">
          <h2 style="margin:0 0 10px; font-size:clamp(17px, 1.8vw, 22px);">${post.title}</h2>
          <p class="proverb-text" style="margin:0; font-weight:400;">${post.text}</p>
        </div>
      </article>
      <style>
        @media (max-width:600px) {
          .tradition-post .tradition-image { width:36% !important; flex-basis:36% !important; }
          .tradition-post .proverb-inner { padding:18px !important; }
        }
      </style>`;
  }


  if (post.type === 'moon') {
    if (post.date !== keyOf(date)) return '';
    const p = post.planting;
    const dateLabel = `${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    return `
      <article class="date-post moon-daily-post">
        <div class="moon-hero">
          <img src="${post.image}" alt="${post.phaseName}" loading="lazy">
          <div class="moon-hero-caption">
            <span class="moon-phase-symbol">${post.phaseEmoji}</span>
            <div><h2>${post.phaseName}</h2><p>${dateLabel}</p></div>
          </div>
        </div>
        <div class="moon-daily-content">
          <section class="moon-facts">
            <h3>${post.phaseEmoji} Luna – ${post.phaseName.toLowerCase()}</h3>
            <div class="moon-facts-grid">
              <p><strong>Osvetljenost:</strong> približno ${post.illumination} %</p>
              <p><strong>Naslednja mena:</strong> ${post.nextPhase}</p>
              <p><strong>Lunin vzhod:</strong> podatek ni dodan</p>
              <p><strong>Lunin zahod:</strong> podatek ni dodan</p>
            </div>
            <p class="moon-data-note">Osvetljenost je približna ocena. Časi vzhoda in zahoda bodo dodani iz krajevnih astronomskih efemerid.</p>
          </section>
          <section class="moon-info-section">
            <h3>🌙 Luna v ${post.sign}</h3>
            <p><strong>Element: ${post.element}</strong></p>
            <p>Simbolika: ${post.element === 'Voda' ? 'intuicija, domišljija, sočutje in notranji mir.' : post.element === 'Zemlja' ? 'praktičnost, stabilnost, potrpežljivost in skrb za materialni svet.' : post.element === 'Zrak' ? 'misel, komunikacija, ustvarjalnost in povezovanje.' : 'življenjska moč, pogum, ustvarjalnost in pobuda.'}</p>
          </section>
          <section class="moon-info-section">
            <h3>🌱 Setveni koledar</h3>
            <p class="moon-planting-day">${p.emoji} <strong>${p.day} dan.</strong> ${p.detail}</p>
            <div class="moon-element-legend">
              <span>🔥 Ogenj – Plod</span><span>🌱 Zemlja – Korenina</span>
              <span>🌬️ Zrak – Cvet</span><span>💧 Voda – List</span>
            </div>
          </section>
          <section class="moon-info-section moon-two-columns">
            <div><h3>😊 Dober dan za</h3><p>${post.good}.</p></div>
            <div><h3>😞 Manj primeren za</h3><p>${post.avoid}.</p></div>
          </section>
          <section class="moon-info-section">
            <h3>🍲 Kaj skuhati?</h3><p><strong>${post.meal[0]}</strong></p><p>${post.meal[1]}</p>
          </section>
          <section class="moon-info-section">
            <h3>🌿 Zelišče dneva</h3><p><strong>${post.herb[0]}</strong> – ${post.herb[1]}</p>
          </section>
          <section class="moon-info-section">
            <h3>🕯️ Nasvet in ritual dneva</h3><p>${post.ritual}</p>
          </section>
          <section class="moon-info-section">
            <h3>🌲 Opazuj naravo</h3><p>${post.nature}</p>
          </section>
          <section class="moon-quote">
            <h3>💭 Misel dneva</h3><p>»${post.thought}«</p>
          </section>
          <section class="moon-info-section moon-question">
            <h3>❓ Vprašanje dneva</h3><p>${post.question}</p>
          </section>
        </div>
      </article>`;
  }

  if (post.type === 'date') {
    const key = keyOf(date);
    const content = dateContent[key] || {};
    const background = content.image
      ? `background-image: linear-gradient(90deg, rgba(15,20,13,.58), rgba(15,20,13,.12)), url('${content.image}')`
      : 'background-image: linear-gradient(120deg, #66704b, #9a9b78)';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const storyPage = 'js/story.js';

    return `
      <article class="date-post" style="${background}">
        <div class="date-post-copy">
          <p class="date-weekday">${weekdayNames[date.getDay()]}</p>
          <h1>${date.getDate()}. ${monthNames[date.getMonth()]} ${date.getFullYear()}</h1>
        </div>
        <a class="story-play" href="${storyPage}" aria-label="Odpri zgodbo za ${key}" title="Odpri zgodbo">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5.8v12.4L19 12 9 5.8Z" fill="currentColor"/></svg>
        </a>
      </article>`;
  }

  return '';
}

function makeDay(offset) {
  const date = dateAtOffset(offset);
  const key = keyOf(date);
  const section = document.createElement('section');
  section.className = 'day-section';
  section.id = `day-${key}`;
  section.dataset.date = key;
  section.dataset.offset = offset;

  const order = { date: 0, moon: 1, proverb: 2, tradition: 3 };
  section.innerHTML = [...posts]
    .sort((a, b) => (order[a.type] ?? 99) - (order[b.type] ?? 99))
    .map(post => renderPost(post, date)).join('');

  loadedDays.set(key, section);
  return section;
}
function appendDays(start, count) {
  for (let i=start; i<start+count; i++) { const key=keyOf(dateAtOffset(i)); if (!loadedDays.has(key)) stream.appendChild(makeDay(i)); }
}
function updateChipSelection(key) {
  const changed = selectedChipKey !== key; selectedChipKey = key;
  dateNav.querySelectorAll('.date-chip').forEach(chip => {
    const active = chip.dataset.date === key;
    chip.classList.toggle('active', active); chip.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  if (changed) {
    const chip = dateNav.querySelector(`.date-chip[data-date="${key}"]`);
    if (chip) { const navRect=dateNav.getBoundingClientRect(), chipRect=chip.getBoundingClientRect(); const target=dateNav.scrollLeft+(chipRect.left-navRect.left)-(dateNav.clientWidth-chipRect.width)/2; dateNav.scrollTo({left:Math.max(0,target),behavior:'smooth'}); }
  }
}
function goToDate(key) {
  const offset = offsetForKey(key); if (!Number.isFinite(offset) || offset<0) return;
  let maxLoaded=-1; for (const section of loadedDays.values()) maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
  if (offset>maxLoaded) { appendDays(maxLoaded+1,offset-maxLoaded); observeSections(); }
  const section=loadedDays.get(key); if (!section) return;
  updateChipSelection(key);
  if (!document.getElementById('homePage').classList.contains('active')) showPageRef('home');
  const header=document.querySelector('.topbar'), headerHeight=header ? header.getBoundingClientRect().height : 0;
  window.scrollTo({top:Math.max(0,window.scrollY+section.getBoundingClientRect().top-headerHeight-12),behavior:'smooth'});
}
function createDateChip(date) {
  const key=keyOf(date), parts=formatChip(date).split('|'), button=document.createElement('button');
  button.type='button'; button.className='date-chip'+(key===selectedChipKey?' active':''); button.dataset.date=key;
  button.setAttribute('aria-pressed',key===selectedChipKey?'true':'false'); button.innerHTML=`<strong>${parts[0]}</strong><span>${parts[1]}</span>`; return button;
}
function renderDateNav(today) {
  dateNav.innerHTML=''; firstNavDate=new Date(today); firstNavDate.setDate(firstNavDate.getDate()+1+initialFutureDays);
  for (let date=new Date(firstNavDate); date>=calendarStart; date.setDate(date.getDate()-1)) dateNav.appendChild(createDateChip(new Date(date)));
  const tomorrow=new Date(today); tomorrow.setDate(tomorrow.getDate()+1);
  const chip=dateNav.querySelector(`[data-date="${keyOf(tomorrow)}"]`); if(chip) dateNav.scrollLeft=chip.offsetLeft-dateNav.offsetLeft;
}
function prependFutureDates() {
  const oldWidth=dateNav.scrollWidth, fragment=document.createDocumentFragment(), batchStart=new Date(firstNavDate); batchStart.setDate(batchStart.getDate()+futureBatchSize);
  for(let i=0;i<futureBatchSize;i++){const date=new Date(batchStart);date.setDate(batchStart.getDate()-i);fragment.appendChild(createDateChip(date));}
  firstNavDate=new Date(batchStart); dateNav.insertBefore(fragment,dateNav.firstChild); dateNav.scrollLeft+=dateNav.scrollWidth-oldWidth;
}
let sectionObserver;
function observeSections(){ if(!sectionObserver)return; document.querySelectorAll('.day-section').forEach(section=>{if(!section.dataset.observed){sectionObserver.observe(section);section.dataset.observed='1';}}); }
function updateActiveDateFromScroll(){
  if(!document.getElementById('homePage').classList.contains('active'))return;
  const sections=[...document.querySelectorAll('.day-section')]; if(!sections.length)return;
  const header=document.querySelector('.topbar'), anchor=(header?.getBoundingClientRect().bottom ?? 0)+24; let current=sections[0];
  for(const section of sections){const rect=section.getBoundingClientRect();if(rect.top<=anchor&&rect.bottom>anchor){current=section;break;}if(rect.top<=anchor)current=section;else if(rect.top>anchor)break;}
  updateChipSelection(current.dataset.date);
}
export function openHomeToday(){
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  showPageRef('home');
  const today=new Date();today.setHours(0,0,0,0); const key=keyOf(today), offset=offsetForKey(key); if(offset<0)return;
  let maxLoaded=-1;for(const section of loadedDays.values())maxLoaded=Math.max(maxLoaded,Number(section.dataset.offset));
  if(offset>maxLoaded){appendDays(maxLoaded+1,offset-maxLoaded);observeSections();}
  const section=loadedDays.get(key);if(!section)return;updateChipSelection(key);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const header=document.querySelector('.topbar'),height=header?header.getBoundingClientRect().height:0;window.scrollTo({top:Math.max(0,window.scrollY+section.getBoundingClientRect().top-height-10),behavior:'auto'});updateChipSelection(key);}));
}

export function initHome({showPage}) {
  stream=document.getElementById('dayStream'); dateNav=document.getElementById('dateNav');
  if(!stream||!dateNav)return;
  showPageRef=showPage; loadedDays=new Map(); loading=false;
  const today=new Date();today.setHours(0,0,0,0); selectedChipKey=keyOf(today);
  const todayOffset=offsetForKey(selectedChipKey); appendDays(0,Math.max(15,todayOffset+8)); renderDateNav(today);
  let suppressDateClick=false;
  dateNav.addEventListener('click',event=>{if(suppressDateClick){suppressDateClick=false;event.preventDefault();return;}const chip=event.target.closest('.date-chip');if(!chip||!dateNav.contains(chip))return;event.preventDefault();goToDate(chip.dataset.date);});
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  sectionObserver=new IntersectionObserver(updateActiveDateFromScroll,{root:null,rootMargin:'-125px 0px -65% 0px',threshold:[0,.1,.25,.5]}); observeSections();
  let activeScrollTick=false;window.addEventListener('scroll',()=>{if(activeScrollTick)return;activeScrollTick=true;requestAnimationFrame(()=>{activeScrollTick=false;updateActiveDateFromScroll();});},{passive:true});
  const sentinel=document.getElementById('loadingSentinel');
  if(sentinel){const loadObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!loading){loading=true;const max=Math.max(...[...loadedDays.values()].map(s=>Number(s.dataset.offset)));appendDays(max+1,7);observeSections();loading=false;}},{rootMargin:'1000px'});loadObserver.observe(sentinel);}
  let extendingDates=false;dateNav.addEventListener('scroll',()=>{if(extendingDates)return;if(dateNav.scrollLeft<220){extendingDates=true;prependFutureDates();extendingDates=false;}});
  let dragStartX=0,dragStartScroll=0,dragging=false,dragCandidate=false;
  dateNav.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0)return;dragCandidate=true;dragging=false;dragStartX=event.clientX;dragStartScroll=dateNav.scrollLeft;});
  window.addEventListener('pointermove',event=>{if(!dragCandidate)return;const distance=event.clientX-dragStartX;if(!dragging&&Math.abs(distance)>5){dragging=true;dateNav.classList.add('is-dragging');}if(dragging)dateNav.scrollLeft=dragStartScroll-distance;});
  function stopDrag(){if(dragging)suppressDateClick=true;dragCandidate=false;dragging=false;dateNav.classList.remove('is-dragging');}
  window.addEventListener('pointerup',stopDrag);window.addEventListener('pointercancel',stopDrag);
  dateNav.addEventListener('wheel',event=>{if(dateNav.scrollWidth<=dateNav.clientWidth)return;if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){event.preventDefault();dateNav.scrollLeft+=event.deltaY;}},{passive:false});
  window.addEventListener('load',openHomeToday,{once:true});
  requestAnimationFrame(()=>requestAnimationFrame(openHomeToday));
}
