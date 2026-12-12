# RELAX FRAME MASTER v0.1

**RELAX-FRAME-MASTER v0.1 | 2026.12.12. | kutatási és konstrukciós tervezet, jóváhagyásra vár.** Cél: könnyű, 18 mm-es rétegeltlemez oldalfalú, külön fix hullámos fekvőrészből és dönthető háttámlából álló ágy, két kihajtható karfával és a főváz aljáról induló monitortartóval. A jelen kiadás kizárólag favázat, mechanikát, csatlakozásokat és ellenőrzési módszert tartalmaz. Kárpit, szivacs, varrás és huzat nem tárgy; a későbbi kárpit befoglaló térfogata azonban kötelező interfészparaméter. Nem gyártásra kiadott terv. A korábbi generált képek nem hitelesítik az ütközésmentességet.

# 00. Forrásaudit és döntési hierarchia

Elsőbbség: felhasználó által elfogadott mérés vagy natív CAD > kanonikus leirat > dokumentált korábbi tervezési adat > gyártói adatlap > külön jelölt számítási feltevés. Ellentmondás esetén blokkolni kell az érintett alkatrész kiadását. Állapotok: CONFIRMED (rögzített követelmény), LEGACY (régi, nem visszamért), PROPOSED (új javaslat), TEST_ONLY (szimulációs feltevés), UNKNOWN (hiányzik). UNKNOWN esetén a majdani rajzon piros figyelmeztetés, nem automatikus kitöltés.

Visszakeresett dokumentumok: Relaxagy_karfa_egerpad_terv_v0.5(1).md (2026.09.21.); RELAX_fa_talca_rogzites_tervjavaslat.md (2026.10.18.); október 12-i FreeCAD MCP handoff (Beillesztett szöveg.txt). Az Oldalfal.SLDPRT, Relax_Oldalfal_Parametrikus.FCMacro és relax_talca_freecad_v04_deluxe.py korábbi előzményként azonosítható, de az eredeti binárisok és a v06 elfogadott FCStd fájl nem kerültek elő. A korábban látott gyári prototípus külön mozgó háttámlavázzal, acél forgószerkezettel, lamellás felülettel és műanyag/gumi befogókkal, alul elhelyezett motorral/orsóval rendelkezett a korábbi projektleírás szerint. Ez nem helyszíni mérés. A Relax-shop repository léte igazolt, nem a konstrukciós repo. A v0.5 400 mm-es és az októberi 600 mm-es tálca nem egyesíthető automatikusan.

# 01. Méret- és koordinátarendszer

| ID | Paraméter | Érték | Státusz |
|---|---|---|---|
| F01 | Fix fekvőrész hossza | 1400 mm | LEGACY |
| B01 | Háttámla hossza | 700 mm | LEGACY |
| F02 | Oldalfal névleges vastagsága | 18 mm | CONFIRMED |
| F03 | Fix lamellaszám | 10 | LEGACY |
| F04 | Külső/szabad szélesség | nincs visszamérve | UNKNOWN |
| F05 | A/B mesterív, térdemelés, láblejtés | eredeti pontsor hiányzik | UNKNOWN |
| F06 | Első görgők, hátsó lábak | első görgők korábbi igény; hátsó talp javaslat | LEGACY/PROPOSED |
| B02 | Döntési tartomány | 100–160° számítási példa | TEST_ONLY |
| B03 | Forgástengely és csatlakozási koordináták | nincs hiteles méret | UNKNOWN |
| B04 | Háttámla lamellaszáma | nincs adat | UNKNOWN |
| S01 | Felhasználó tömege a próbában | 120 kg, nem névleges teherbírás | TEST_ONLY |

Globális koordináta: O a háttámla forgástengelyének középpontja, +X lábirány, +Y a felhasználó bal oldala, +Z felfelé. A háttámla szöge a +X tengelyhez képest az XZ síkban értendő. 180° a vízszintes hátradöntés. Kiterített névleges hossz 2100 mm, a tényleges külső hossz a csukló, átfedés, ívek és peremek függvénye. Ha W a külső fa szélesség, párhuzamos 18 mm oldalfalak esetén belső szélesség W−36 mm. A lamella szabási hossza ettől függően, a befogók gyártói illesztési rajza alapján számolandó. Mindkét váz azonos névleges külső szélességre törekszik; a csuklóhelyi keskenyítés/eltolás külön, jóváhagyandó geometria.

# 02. RF-01 – Fix fekvőváz

Elsődleges változat: két folytonos, tükrözött 18 mm-es nyír rétegeltlemez oldalfal, belső hosszanti tartólisták, keresztirányú merevítők és külön cserélhető lamellák. A mesterív három funkcionális szakasza: ülőmélyedés, térdhajlati emelkedés és lábirányú lejtő. Az A (meredekebb) és B (enyhébb) profilt külön paraméterkészletként kell megtartani; nem keverjük őket. Az ív folytonos tangensű, a lamellák felső síkja a profilhoz igazodjon, ne álljon az oldalfal fölé. A bordáknak nem kell azonosnak lenniük a keresztmerevítőkkel: a lamella a fekvést, a merevítő a váz csavarási merevségét és a koncentrált vasalati terhelést viseli.

Anyag: gyártói műszaki dokumentummal igazolt, belső hibáktól mentes, megfelelő szilárdságú nyír rétegelt lemez, 18 mm névleges vastagság, tényleges vastagság mérendő. A fedőfurnér száliránya lehetőleg a fő hosszirányú teherút szerint, az ortotróp lemez mechanikai adatait mindkét irányban kérni kell. Helyi csomópontoknál 18+18 mm ragasztott erősítőréteg vagy tömör keményfa teherelosztó betét vizsgálandó, nem automatikus előírás. Alternatíva A: folytonos oldalfal + CNC könnyítő nyílás, csak feszültségvizsgálat után; B: keskenyebb oldalsáv + külön hossztartók és keresztmerevítők; C: fa főváz + kis méretű acél mechanikai kazetta. Az A a korábbi organikus alak megőrzésére alkalmas jelölt, a B/C súlyelőnye még nem számított. Kivágás tilos a csukló, láb, karfa, monitor és aktuátor terhelési zónáiban azok igazolásáig.

Lamellák: 10 db a régi fix felületi adat. Próbaosztás: 1400 mm / 10 = 140 mm névleges osztás, 70 mm széles lamellával kb. 70 mm közbenső hézag, félosztásos peremekkel. Ez geometriai példa, nem elfogadott alátámasztási kiosztás; a jövőbeli párnázat teherelosztása és a lokális nyomás meghatározza, növelni kell-e a darabszámot. Lamella lehet méretezett tömör bükk vagy gyári rétegelt/rugózó ágyrácsléc. Gyári rugalmas befogó cserélhető; egy merev, 25 mm-es próbaborda számítása nem alkalmazható a rugózó lécre. A befogó peremét, kiszakadását és oldalirányú megtartását ellenőrizni kell.

Teherút: lamella → belső lamellafogadó vagy hordozóléc → hosszanti oldalfal → keresztmerevítő és lábcsomópont → padló. A monitor és a motor terhe nem a lamellán megy át. A korábbi KneeCrossPlate keresztirányú, lamellákkal párhuzamos, bordák alatti 400 mm-es névleges elem négy furattal: LEGACY, eredeti vastagság, furatkiosztás, kapcsolat UNKNOWN. A monitortartó alsó hídját a két oldalfalba terhelő csomópontként kell definiálni; nem állítjuk, hogy ez szükségképpen ugyanaz az alkatrész.

# 03. RF-02 – Különálló háttámlaváz

700 mm névleges hosszú önálló létrakeret, a fix vázzal azonos névleges szélességgel. Két hossztartó, felső és alsó keresztgerenda, saját lamellák és külön forgócsukló-csomópontok. A hossztartók anyagválasztása: első jelölt 18 mm nyír rétegelt lemez, helyi duplázással vagy tömör keményfa keretezéssel a csuklónál. A darabszám, keresztmetszet, lyuktávolságok és lamellafogadók mérete UNKNOWN. Középső merevítés csak akkor, ha a csavarodási ellenőrzés indokolja. A későbbi nyakpárna helyét a felső merevítő környezetében szabad interfészként fenntartani.

Csatlakozás: két koaxiális acél forgócsukló vagy közös tengelyhez kapcsolódó két csapágyazott konzol. Villás, lehetőleg kettős nyírású csapbekötés, persely, tengelyirányú megtartás, kihúzás elleni biztosítás. Választható közös torziós összekötő a szimmetrikus terheléshez; a fa nem lehet önmagában kopó csapágyfelület. Háztartási ajtó- vagy kivetőpánt nem elfogadott háttámla-teherhordó vasalat. A mechanikai végállások a vázra vezessenek, ne az aktuátor löketvégére. A két keret találkozási vonala lekerekített, íves mozgáshézaggal készül; a hézag számítása a teljes döntési pályára szükséges, beleértve a későbbi kárpitot és az ujjbecsípődés elleni védőburkolatot. A csuklókon átmenő csavarkötés ellenlemezzel és helyi megerősítéssel vizsgálandó.

# 04. RF-03 – Blokkolható gázrugó és elektromos aktuátor

Gas G: mereven blokkolható, nem egyszerű csomagtér-gázrugó. Oldható szeleppel, lehetőleg Bowden-karral, a gyártó által megadott szerelési irányban; csuklós bekötés mindkét végén, oldalirányú terhelés nélkül. Központi, szimmetrikus meghajtás vagy kétoldali szinkronizált megoldás. A gázrugó F1 rugóereje különbözik a blokkolási teherbírástól. A hideg/meleg, súrlódás, erőprogresszió és kioldáskori mozgás vizsgálata kötelező. Gyártói családok: [Stabilus BLOC-O-LIFT](https://www.stabilus.com/products/lockable-gas-springs/bloc-o-lift-and-kombi-lift), [SUSPA merev blokkolás](https://www.suspa.com/global/products/locking-gas-struts/rigid-locking). Típusválasztás előtt kioldott, üres háttámla ne csapódhasson fel, terhelten ne essen le. Szükség esetén külön csillapítás vagy ellensúlyozó kinematika.

Motor E: bútoripari kisfeszültségű, integrált végállásos orsós aktuátor, villás rögzítőcsapok, ellenőrzött terheléstartás áramkimaradáskor, kézi vészkioldás vagy biztonságos mentési eljárás. Lehetőleg központi alsó hajtás, a háttámla tengelyéhez rögzített acél emelőkar, nem a lamellára szerelt motor. Gyártói jelöltek: [LINAK LA10](https://www.linak.com/products/linear-actuators/la10) max. 3500 N; [DewertOkin JLDQ.19](https://www.dewertokin.com/products/seating/single-drives/jldq19/) max. nyomóerő 6000 N, beépítési méret 150 mm plusz löket; [BETADRIVE](https://www.dewertokin.com/products/seating/single-drives/betadrive/) max. nyomóerő 6000 N. A katalógusmaximum nem igazolja az adott lökethez tartozó tartós terhelhetőséget vagy az alkalmasságot. Gyártói CAD-befoglaló, erő-löket görbe, statikus tartás, sebesség, üzemidő, IP, csapméret, kábel és vezérlő ellenőrzendő. A motor áramkorlátozása önmagában nem ujjvédelmi intézkedés.

# 05. Lefuttatott mechanikai próba – nem végleges geometria

TEST_ONLY: síkbeli merevtestmodell. A csukló O=(0,0), a fix A és mozgó B koordinátái mm-ben az XZ síkban. G: A=(-350,-220), B=250(cosθ,sinθ), közvetlen hátsó gázrugó. E: A=(550,-80), B=-220(cosθ,sinθ), alsó emelőkaros nyomóaktuátor. A negatív X irányú G bekötéshez külön hátsó fix váznyúlvány kell, amely még nincs definiálva. Modellterhelés: 75 kg háttámlára jutó effektív tömeg 300 mm-en, 8 kg háttámla 350 mm-en, g=9,81 m/s². Ezek nem antropometriai mérések és nem a kész ágy tömegei.

Számítás: L=|B−A|; u=(B−A)/L; p=−(Bx·uz−Bz·ux), mm-ben; M=−g·(75·0,30+8·0,35)·cosθ, Nm; F=M/(p/1000). A pozitív p nyomó aktuátorral emelő irányt jelent. Az elvégzett söprés 100–160° között 0,1° lépéssel, 601 állapot/mechanika, összesen 1202 állapot. A számítás kvázisztatikus; súrlódás, gyorsulás, kárpit, gyártási eltérések és valós testgeometria nélkül.

| θ | G hossz mm | G erő N | E hossz mm | E erő N |
|---|---:|---:|---:|---:|
| 100° | 558,0 | 251 | 529,7 | 197 |
| 120° | 491,1 | 590 | 453,7 | 587 |
| 140° | 412,4 | 797 | 386,4 | 1143 |
| 145° | 391,3 | 835 | 372,7 | 1378 |
| 160° | 326,5 | 933 | 343,3 | 3223 |
| Szükséges geometriai löket | 231,5 | — | 186,4 | — |

G: minimális nyomatéki kar 171,6 mm; E: 72,4 mm. Mindkettő pozitív marad a mintavételezésben. G szükséges kiegyensúlyozó erő 251–933 N, ezért állandó nagy erejű gázrugó nem kiegyensúlyozott minden helyzetben; az üres háttámla még kisebb ellennyomatékot ad. E: 160°-nál a 3223 N már megközelíti a LA10 névleges maximumát; szemléltető 1,5-szörös terhelési tartalék esetén 4834 N, tehát a LA10 ebben a mintában nem megfelelő 160°-ig. Ez nem szabvány szerinti biztonsági tényező. A 6000 N osztály jelölt, nem jóváhagyott. 145°-nál ugyanezzel a mintatartalékkal 2067 N; a 145°-ig korlátozott munkapozíció vagy új emelőkar-geometria érdemes vizsgálatra. A löketet végállási tartalékkal, tényleges csaptávolság szerint kell kiválasztani; 186,4 mm geometriai igény nem azonos a rendelhető lökettel.

Egyszerűsített ütközéspróba: 25 mm sugarú állandó burkoló az A–B szakasz körül, próba padlósík Z=−300 mm, E esetén a teljes felső határsík Z=−45 mm. Legkisebb számított padlóhézag G 55,0 mm, E 58,3 mm. E felső síktól mért legkisebb hézaga 5,24 mm. Ez a próba nem tartalmazza a motorházat, csatlakozófüleket és a tényleges keresztbordákat. Belső előzetes 15 mm-es szerkezeti hézagcélhoz az E minta FAIL; a 15 mm nem ujjvédelmi előírás. G és a hátsó váz közötti tényleges hézag BLOCKED. Teljes 3D ütközés, dinamikus terhelés és használat: NOT_RUN.

# 06. Faipari technológia és tételjegyzék

| Tétel | Anyag / vasalat | Kötés, méretezési feltétel |
|---|---|---|
| F-SIDE-L/R | 2×18 mm nyír rétegelt lemez | CNC vagy sablonmarás, folytonos oldalkontúr |
| F-LIST | 2 hordozóléc, keményfa/igazolt fa | felületi ragasztás + előfúrt csavar, kihúzás vizsgálat |
| F-SLAT | 10 legacy lamella + 20 befogó elvi mennyiség | gyártói ágyrácsléc és befogó; kiosztás ellenőrzendő |
| F-XMEM | keresztmerevítők | csap-horony, köldökcsap vagy ragasztott felfekvés, helyi csavarozás |
| F-PIVOT | csuklóoldali erősítők | laminált fa / keményfa + acél ellenlemez, átmenő csavar |
| B-RAIL | 2 háttámla-hossztartó | hosszanti szálirány, csuklózóna erősítése |
| B-XMEM | felső és alsó keresztgerenda | alakzáró keretkötés, ragasztás, rögzítés |
| B-SLAT | háttámla lamellák | darabszám és profil UNKNOWN |
| M-PIVOT | 2 koaxiális forgócsukló | acél, persely, csapbiztosítás, méretezés |
| M-DRIVE | G vagy E, nem mindkettő | villás csapok és végállás, független biztonsági megoldás |
| F-BRIDGE | monitortartó alsó híd | két oldalfalra erőátadás, acél ellenlemez, nyomatékvizsgálat |
| F-FEET | 2 első görgő + 2 hátsó talp javaslat | csavarozott lábfogadó blokk; görgőfék/stabil támasz vizsgálata |
| AUX | tálcapántok, menetes betétek, alátétek | vasalat terhelési adata és fa csomópont igazolandó |

Asztalosipari módszerek: pontos CNC/sablonmarás, lekerekített belső sarkok, lapoló vagy sekély fészkes kötés a maradó keresztmetszet ellenőrzésével; bükk köldökcsap és ragasztott illesztés kiszélesített felfekvő felületen; belső háromszögletű saroktuskó vagy csavarozható merevítőblokk. A mechanikai kazetta, lamellafogadók és lábak bonthatóak. Példajelöltek: 8 mm bükk köldökcsap, 4–5 mm faipari csavar, M8/M10 átmenő gépcsavar és nagy alátét/ellenlemez, biztosított anya, fém persely. Ezek beszerzési méretosztályok, nem kiadott kötőelem-méretek. A tényleges darabszám, hossz, furat, peremtávolság, nyomaték és csavarminőség a kötésvizsgálat eredménye. Rétegelt lemez keskeny élébe hajtott magányos csavar ne legyen kritikus teherút. Süllyesztés csak maradó falvastagság ellenőrzésével. Ragasztó: bútoripari PVAc D3, pl. KLEIBERIT 303.0 termékcsalád, gyártói felület-előkészítés és préselés szerint. D3 vízállósági osztály nem statikai minősítés. Forrás: [USDA Wood Handbook, fastenings](https://research.fs.usda.gov/treesearch/62253), [Metsä Wood Birch](https://www.metsagroup.com/metsawood/products-and-services/products/birch-plywood/metsa-wood-birch/), [KLEIBERIT](https://www.kleiberit.com/en/industries/furniture/laboratories).

Számítási példa: egyszerűen megtámasztott téglalap lamella, L=650 mm, b=70 mm, h=25 mm, E=9000 N/mm² feltételezett modulus, középső P=500 N pontteher. I=b·h³/12; M=P·L/4; σ=M/(b·h²/6)=11,14 MPa; δ=P·L³/(48·E·I)=3,49 mm. Ez nem megengedett terhelés, nincs összevetve hiteles anyagjellemzővel, nem modellezi a befogó rugalmasságát és nem minősíti a lamellát. A tényleges ellenőrzésben a lokális terhelés, tartós alakváltozás, szálirány, keresztmetszet, többtengelyű vázterhelés és csomóponti kiszakadás is szerepeljen.

# 07. RF-04 és RF-05 – Tartozék-interfészek, korábbi FreeCAD-részegység továbbvitele

A 2026.10.18-i v06 tálcareferencia: 600×18 mm; aszimmetrikus B-spline külső kontúr; 225/200/205 mm szélesség az 110/195/280 mm mérési állomásokon, keskeny vég kb. 115 mm, mérési nullpont UNKNOWN. Egérpadfészek 300 mm, 200/160/175 mm jellemző szélességek; HPL 6 mm és a korábbi fészek 6,3 mm; névleges maradék 11,7 mm. Guide_Wood előzetesen 200×50×18 mm, a tálca síkjára merőleges, hosszirányú fa elem. A v0.5 szerinti 18+18+18 mm vezetőház és a korábban említett két 8 mm-es konzololdal, hátulról becsúszó L-kar külön verziójelölt; nem összevonható. Csúszóhézag, szorítás, vezetési átfedés és biztosított kihúzási végállás szükséges. A tálca magasságállítás és az oldalra kifordítás független, függőleges tengellyel. A 90° és 100 mm régi célérték, nem hitelesített mozgástartomány. A 150 mm hosszirányú állítás külön korábbi alternatíva, nem jóváhagyott.

FreeCAD objektumok megőrzendő nevei: Tray_Outer_Sketch, Pad_Tray_18mm, Mousepad_Pocket_Sketch, Pocket_Mousepad, HPL_Short_Profile, Guide_Wood, A_Top_Fastener, B_Underside_Fastener. Importálandó az eredeti FCStd vagy szkript, nem új téglalap. M6 rejtett rögzítés csak szerelhetőségi és kiszakadási próba után. A karfa nem felállási kapaszkodó, egeret/alkart és külön joystick-részegységet hordoz. Joystick esetén külön csavaró és váltakozó oldalirányú terhelés; kihajtás közben az eszköz rögzítve legyen.

Monitor: az alsó keresztirányú híd vagy saját kétoldali teherelosztó konzol fogadja az oldalt feljövő teleszkópos oszlopot; magasságállítás, elfordulás és VESA-fej döntése. Nem a háttámlára, kárpitra vagy lamellára rögzítendő. Az oszlop és kar maximális tömege, kinyúlása, csőmérete, rögzítőfurata UNKNOWN. Szemléltetés: 10 kg együttes tömeg, 0,65 m vízszintes kar → 63,8 Nm statikus nyomaték. Erre jön a mozgatási erő és a csavarodás. Kétoldali hídra, nem egyetlen 18 mm lap élére kell átadni. A munkapozíció a kijelzőt a szem elé hozza, a parkoló pozíció felszabadítja a kiszállási utat.

# 08. Ergonómiai és stabilitási ellenőrzés

Elv: váll laza, könyök a törzshöz közel, csukló semleges, alkar alátámasztva, képernyő a természetes tekintetirányban, nyak ne forduljon. Kiinduló monitor-távolság 500–700 mm javasolt próbatartomány, a fekvő testhelyzetben saját szem–képernyő vektorral mérve. [OSHA monitor](https://www.osha.gov/etools/computer-workstations/components/monitors/), [egér](https://www.osha.gov/etools/computer-workstations/components/pointer-mouse), [ellenőrzőlista](https://www.osha.gov/etools/computer-workstations/checklists/evaluation). Ezek munkaállomás-elvek, nem a fekvőágy minősítési szabványa.

Elvégzett kinematikai elérési próba: a könyök 250 mm-re van a csuklótól a háttámla irányában egy merev testhelyzet-modellben, 100–160° között. A Z változás 160,7 mm, az X változás 191,5 mm. A régi 100 mm-es állítóút e modellhez 60,7 mm-rel kevés, ha kizárólag függőlegesen követjük. Eredmény FAIL a próbamodellben, nem valós személy mérése. Nem indokolt automatikusan megváltoztatni a fa vezetőszárat; állítható hosszanti pozíció, nagyobb magassági út, eltérő munkapozíció vagy ezek kombinációja vizsgálandó. Az ülést és a mély relaxot külön használati módként is lehet kezelni. A 200 mm hosszú vezetőszárból 100 mm névleges állítás mellett legfeljebb 100 mm geometriai átfedés marad ideális esetben, a tényleges befogás ennél kisebb lehet.

Stabilitás: a láb/görgő érintkezési pontok konvex burka alkotja a támaszpoligont. Minden tömeg és helyzet szerint r_CG=Σ(m_i·r_i)/Σm_i. A teljes tömegközéppont függőleges vetülete a poligon belsejében maradjon biztonsági tartalékkal; ezen felül vizsgálni kell a külső vízszintes erőkből és oldalsó támaszkodásból eredő billentőnyomatékot, padló lejtését és az egyenetlen támaszt. Üres ágy, terhelt ágy, oldalra kihajtott monitor, szélső fekvőpozíció, oldalra ülés és be-/kiszállás külön eset. Görgőkön elgurulás elleni védelem szükséges. Valós támaszpontok és tömegadatok hiányában az eredmény BLOCKED. Nincs igazolt teherbírás.

# 09. Kanonikus szöveges összeépítési algoritmus

1. Betölteni a verziózott paraméterjegyzéket, mért profilokat és forrásazonosítókat. Hiányzó kritikus méret esetén STOP, jelölés PIROS/UNKNOWN. 2. A fix oldalfal A/B mesterívből képezendő, jobb és bal oldal tükrözve. 3. Hordozólisták és lamellafészkek a jóváhagyott profil mentén, nem a felső sík fölé. 4. A keresztmerevítők, lábcsomópontok, aktuátor zónája és monitorkonzol külön teherúttal kerülnek a vázba. 5. A fix váz Ground, a háttámla külön Assembly-test, koaxiális Revolute a globális Y tengely mentén. 6. G vagy E mechanikai variáns külön konfigurációban; mindkét vég forgócsukló, belső Prismatic kapcsolat, löket- és terheléshatár. 7. A karfa örökölt FCStd testei változatlan referencia; tálcapánt Revolute Z, vezető Prismatic Z, rögzítések külön állapot. 8. Monitor alsó konzol Fixed; teleszkóp Prismatic Z, csuklók a tényleges gyártói tengelyek mentén. 9. Felépíteni a valós alkatrészek és a felhasználó/későbbi kárpit befoglaló testeit. 10. Solver és geometriai ellenőrzés után futtatni a kombinált állapotokat és mozgáspályákat. 11. Hibajegyet létrehozni minden ütközésre, túlterhelésre, hiányzó adatra; semmi ne kapjon PASS-t pusztán látvány alapján. 12. Csak jóváhagyott paraméterből készülhet natív FreeCAD, STEP, alkatrészrajz és kiadott BOM.

Ütközési algoritmus: a θ háttámlaszög, bal/jobb karfa forgásszög, bal/jobb magasság, monitor azimut/magasság/karcsuklók és fej dőlésszög állapotvektorát kell ellenőrizni. Alapértelmezésben minden fizikai kombináció vizsgálandó, a tiltott állapotot mechanikai ütköző, retesz vagy igazolt vezérlési interlock tegye elérhetetlenné. Szélső állapotok, köztes minták, adaptív finomítás a legkisebb távolság közelében, folytonos söpört térfogat ellenőrzése. CAD-ben a testek metszési térfogata és minimális távolsága számítandó. Engedélyezett érintkezési párok: csap–persely, illesztett pántfelek, befogó–lamella, vezető–csúszófelület, rögzítési felfekvés. Minden más átfedés hiba. Nem elég a két végpont képe. Számítandó motorház, kábelek hajlítási sugara, csavarvégek, joystick magassága, kéz és ujj hozzáférése.

| Ellenőrzés | v0.1 állapot | Feltétel |
|---|---|---|
| K01 G/E nyomatéki kar | PASS – 2D modell | 1202 állapotban pozitív |
| K02 G/E geometriai löket | számítva | konkrét gyártmány nincs kiválasztva |
| K03 E felső sík hézag | FAIL – 2D modell | 5,24 mm vs 15 mm próbacél |
| K04 G hátsó váz ütközés | BLOCKED | eredeti geometria hiányzik |
| K05 E LA10 erőtartalék | FAIL – 160° próba | 4834 N próbaigény vs 3500 N max. |
| K06 Karfa követés | FAIL – mintatest | 160,7 mm vs 100 mm |
| K07 monitor–tálca–háttámla | BLOCKED | 3D CAD és hardver hiányzik |
| K08 csukló becsípődés | NOT_RUN | védőgeometria, szabványos próba |
| K09 statika, kifáradás, felborulás | NOT_RUN | anyagadatok, támaszok, fizikai próba |
| K10 ergonómia emberrel | NOT_RUN | prototípus, mérés |
| K11 gyártási kiadás | BLOCKED | jóváhagyás, ellenőrzések |

# 10. Gyártási és vizsgálati sorrend

Mérés: az eredeti fa prototípus teljes szélessége, ív XZ pontsora, 18 mm vastagság ellenőrzése, forgástengely, görgő és láb támaszpontok, bordák és befogók helye, motorcsapok. CAD: paraméterbefagyasztás után egyszerű fa próbaszerelvény, majd a mechanikai kazetta. Asztalos: azonosított lemezanyag, CNC vagy sablon, próbaillesztés, furatsablon, ragasztás és ellenőrzött préselés, mérőlap, átlók/koaxialitás, élek lekerekítése, végszerelés. A gépészeti szereléshez ellenlemezek, perselyek, hozzáférhető szervizcsavarok. Minőségellenőrzés: laza kötés, repedés, lemezelválás, lamellafogadó kiszakadás, csuklójáték, kábelcsípés, végállás, terheléstartás.

Fizikai vizsgálati sorrend: először üres váz és kézi mozgáspróba, majd rögzített súlyokkal fokozatos terhelés, szélső és köztes pozíciók, statikus és ciklikus próba szakemberrel; ember csak a veszélyes hibamódok kizárása után. A szabványok lehetséges keretei: [EN 1725:2023 ágyak](https://knowledge.bsigroup.com/products/furniture-beds-requirements-for-safety-strength-and-durability), [EN 12520:2024 háztartási ülőbútorok](https://knowledge.bsigroup.com/products/furniture-safety-strength-and-durability-requirements-for-domestic-seating-184), [EN 1022:2023 stabilitás](https://knowledge.bsigroup.com/products/furniture-seating-determination-of-stability-1), [EN 1728:2012 szilárdsági és tartóssági vizsgálatok](https://knowledge.bsigroup.com/products/furniture-seating-test-methods-for-the-determination-of-strength-and-durability), [EN 13759:2012 működtető mechanizmusok](https://knowledge.bsigroup.com/products/furniture-operating-mechanisms-for-seating-and-sofa-beds-test-methods). A hibrid ágy/fotel besorolását szakértő határozza meg; a 120 kg tesztfeltevés nem azonos az EN 1022:2023 nyilvános, 110 kg-ig terjedő alapalkalmazási körével. Elektromos változatnál a vonatkozó villamos és gépbiztonsági követelményeket külön kell meghatározni. EU értékesítés esetén [2023/988 általános termékbiztonsági rendelet](https://eur-lex.europa.eu/eli/reg/2023/988/oj?locale=hu), kockázatelemzés és műszaki dokumentáció. Nem állítunk megfelelőséget.

# 11. Új privát repository javasolt struktúrája

Relax-Engineering/ • README.md • AGENTS.md (kanonikus tervezési szabály) • docs/00_SOURCE_AUDIT.md • docs/01_MASTER_PARAMETERS.md • docs/02_FIXED_FRAME.md • docs/03_BACKREST_FRAME.md • docs/04_ACTUATOR_GAS.md • docs/05_ACTUATOR_ELECTRIC.md • docs/06_JOINERY_BOM.md • docs/07_TRAY_INTERFACE.md • docs/08_MONITOR_INTERFACE.md • docs/09_KINEMATIC_ALGORITHM.md • docs/10_ERGONOMICS_STABILITY.md • docs/11_VALIDATION_REPORT.md • docs/12_MANUFACTURING_QA.md • docs/13_SOURCE_REGISTER.md • params/master.json (későbbi gépi paraméterjegyzék) • cad/legacy/ (eredeti natív fájlok, hash) • cad/assemblies/ • tests/evidence/ • CHANGELOG.md. Ebben a fázisban kizárólag dokumentáció készült, a mappák és gépi állományok még nincsenek létrehozva. Minden új paraméterhez ID, érték, egység, státusz, forrás, jóváhagyás és függőségek. Minden tesztjegyzőkönyvhöz modellverzió, paraméterhash, állapotvektor, mért hézag/erő, eredmény és reprodukciós út.

Elsődleges tervezési döntési javaslat: nyitott, folytonos fa oldalfalú lamellás váz, helyileg megerősített csomópontok; külön fa háttámla; központi hajtás cserélhető G/E koncepcióval; monitor alsó kétoldali híd; örökölt 600 mm-es organikus tálca. A közvetlen hátsó gázrugó nyomatéki előnye mellett a hátsó beépítési tér tisztázatlan. Az alsó motoros emelőkar beépítési hézaga és mélyrelax erőtartaléka hibás a próbában; nem gyártandó. A következő kapu: eredeti SolidWorks/FreeCAD fájlok, A/B profil és szélesség visszamérése, gyártói CAD és közös interfészpontok jóváhagyása. A jelen dokumentáció v0.1, nem végleges kanonikus geometria.

## Repository-átadás (2026-12-12)
A tényleges célrepository `gmolnar76/relax`, nem a 11. fejezetben szereplő korábbi javasolt név. A master eredeti szövegét archiváljuk. A számítási eredmények korábbi dokumentált próbák, nyers futásnaplójuk nincs ebben a kiadásban; független reprodukció szükséges. A fájlok nem igazolnak gyárthatóságot.
