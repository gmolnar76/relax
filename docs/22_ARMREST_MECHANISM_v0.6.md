---
project: RELAX
title: Integrált karfatartó konzol – mérnöki kánon és CAD belépési specifikáció
version: "0.6"
model_target: "integrált karfa v0.3"
date: 2026-12-29
status: "CONFIRMED követelmények + PROPOSED/TEST_ONLY méretek; GYÁRTÁS BLOCKED"
supersedes: "docs/21_ARMREST_MECHANISM_v0.5.md, csak a karfa mechanikai ágát"
---

# RELAX – integrált karfatartó konzol v0.6 / 3D v0.3

## 0. Hatály és forrásaudit

Ez az aktuális karfamodul döntési kiegészítése, nem új teljes ágyterv. Az alapváz, a háttámla és annak külön gázrugója, a pedál, monitor és kormánymodul változatlan. Az eredeti FreeCAD és korábbi kánonfájlok megőrzendők. CAD/HTML szerkesztés csak e szöveges specifikáció felhasználói jóváhagyása után. A gépi nyilvántartás a `params/master.json` armrest_integrated_v03 szakasza. A végleges helyi Obsidian-vault szinkron külön ellenőrzés; nem állítjuk, hogy megtörtént.

Források:
- `AGENTS.md`; `docs/21_ARMREST_MECHANISM_v0.5.md` (korábbi Git-kánon); `params/master.json`.
- Library: [RELAX_CANONICAL_v0.8_2026-10-22.md](https://chatgpt.com/library?file_id=libfile_aac0abd941e08191b64dc304bb1675dc&account_id=personal); [RELAX_KONZOL_KANON_KIEGESZITES_v0.1_2026-10-25.md](https://chatgpt.com/library?file_id=libfile_6980b0d4ab1081918a19adeb7f849787&account_id=personal); [RELAX_gazteleszkop_integracio_v1_2026-11-02.md](https://chatgpt.com/library?file_id=libfile_652a5ed79eb48191b28dd3b99dce50b2&account_id=personal); [CAD munkaszabályok](https://chatgpt.com/library?file_id=libfile_173186041ee081918cd0b034f9349fd1&account_id=personal).
- [RELAX_karfa_integralt_v0.2.html](https://chatgpt.com/library?file_id=libfile_aa25e0e874d48191a4cd8ab3f06d7b62&account_id=personal) és a 2026-12-29-i felhasználói módosítások, [piros kontúrkorrekció](https://chatgpt.com/library?file_id=libfile_d800236847ec8191a013f2a46603adb5&account_id=personal).
- [L01/L02 bal tálca](https://chatgpt.com/library?file_id=libfile_016ee9789cfc81919bf28fa3cb25e723&account_id=personal); [D1 jegyzet](https://chatgpt.com/library?file_id=libfile_34ea19f6a97081918b63c215c54631f9&account_id=personal).
- Bansbach [P típus](https://www.bansbach.com/en/products/gas-springs/lockable-gas-springs/main-type-p/), [2022 katalógus](https://www.pro-tool.net/documents/Bansbach_Katalog_2022-.pdf), 11.,20.,25.,28–29.,50–51. oldal. A v0.2 forrásauditjából örökölt katalógusadatok; a konkrét gyári összeállítás még nem igazolt. Häfele [pántkatalógus](https://sebas.md/wp-content/uploads/2021/05/HAFELE_Balamale.pdf#page=19).

Státusz: CONFIRMED = felhasználói döntés, nem szilárdsági igazolás; PROPOSED = mérnöki jelölt; TEST_ONLY = vizuális/számítási előpróba; LEGACY = történeti, nem aktív; UNKNOWN = hiányzó adat, a későbbi rajzon PIROS. ENGINEERING_APPROVED egyetlen új csomópontra sem adható még.

## 1. Változásjegyzék – korábbi → új

| Korábbi állapot | Aktív követelmény | Ok |
|---|---|---|
| 54 mm (3×18), középső teljes/töredékes betétréteg | két 18 mm-es mart héj, 36 mm névleges ház, két függőleges vezető | kompakt, nincs külön vezetőbetét vagy harmadik fix lap |
| egy 18×50 szár, kézi magasságszorító | két 12×50 próbaszár, középen 1 blokkolható rugó karfánként | szimmetrikus teherút, segített magasságállítás |
| 150 mm hosszállítás | 100 mm hosszállítás | legutóbbi felhasználói döntés |
| L lemez a két fal között, z=−369…−319 | a belső (ágy felé néző) héj **ágy felőli külső felületébe** mart hosszanti horonyban, feljebb | a rugó és szárak középső tere szabad; kisebb házmagasság szükséges |
| két pánt / karfa | egy pánt / karfa, 90° oldalnyitás, függőleges tengely | költség és szerelés egyszerűsítése; megfelelő nyomatéki teherbírás igazolandó |
| 420×150 és R90 régi; v0.2 420×378 | hosszúkás, szabad, lekerekített forma; egyenesebb alsó perem, felesleges dudor nélkül | funkció határozza meg a legkisebb megmaradó anyagot, nem a régi formát |
| v0.2 szemléltető tálca 530×220 | 500 mm-es kanonikus tálca/18 mm; fizikai egérpad-mesterkontúr megőrzése | az eltérő mesh nem írhatja felül a jóváhagyott 500 mm-t |

A korábbi 50×18 egyes szárhoz való M6/keresztanya-kötés nem másolható automatikusan a két 12 mm-es szárra. Bal és jobb tálca funkcióban eltérnek; közös alsó konzolcsalád, de külön felső interfész és tükrözött szerelési geometria.

## 2. Funkciók és teherút

Három független szabadságfok: (1) 0–100 mm függőleges emelés, a tálca alsó keresztfejével és két szárával; (2) 0–100 mm hosszirányú állítás a pánthoz rögzített acélnyelven; (3) 0–90° kifelé fordulás, a FIX fekvőváz oldalfalán, nem a dönthető háttámlán. Zárt, legalacsonyabb helyzetben a kárpitozott kartámasz illeszkedik a fekvőfelület fészkébe. Emelve az alkar követi a megváltozott testhelyzetet. A tálca nem felállást segítő kapaszkodó.

Erőút: alkar/eszköz → 18 mm tálca → fészkes keresztfej és rögzítése → két függőleges fa szár → közvetlenül mart vezetőfelületek → két összefogott 18 mm-es héj → bemart acélnyelv felső/alsó megtámasztása, M8 szorító → hajlított L adapter → egy pánt / zárt helyzetű támasz és retesz → 30 mm fix ágyoldal / átmenő rögzítés, teherelosztás. A gázrugó axiális emelő és blokkoló elem, **nem** oldalirányú vezető vagy a tálca hajlítónyomatékának tartója.

## 3. Alkatrészek és paraméterek (egy karfa; mm)

| Azonosító | Menny. | Anyag / méret | Funkció / státusz |
|---|---:|---|---|
| A01, A02 | 2 | 18 mm nyír rétegelt lemez, 36 mm összesen | azonos külső kontúr, eltérő marások; CONFIRMED |
| A03, A04 | 2 | 12×50×238 próba, szárak X=125/325 v0.2 | függőleges mozgás; 12 mm jelölt, hely/hossz TEST_ONLY |
| A05 | 1 | 18 mm keresztfej; v0.2 306×24×18 | két fészkes szár + felső rugófül; próba, kötés UNKNOWN |
| A06 | 1 | 18 mm kanonikus tálca, 500 mm hossz; 220 mm szélesség korábbi névleges | jobb egérpad, bal külön L01/L02 interfész |
| A07 | 1 | Bansbach P1 8/22, 100 mm | blokkolható emelő; 40 N, 100% progresszió jelölt |
| A08, A09 | 1-1 | W0 M8×1×16, A1 felső szem Ø8,2; L2=16 | végcsatlakozó-jelöltek, gyári rajz kell |
| A10 | 1 | Bansbach 20AK08M8×1 alsó Bowden fej | 37×38, vastag 20, Ø8,1, becsavarás 9; v0.2 katalógusreferencia |
| A11 | 1 | 20FT2 + 20BZ0500TAAKP VAGY 20BZ0500MDAAKP | két alternatív kioldó, egy kerül be |
| A12 | 1 | S235 3 mm, 50 mm magas hosszanti nyelv PRÓBA | hajlított L, eltolt sík; kiterített méret/hajlítás UNKNOWN |
| A13 | 1 | M8 gyorsszorító, fém anya/menetes fogadó és nyomólap/alátét | szorítás, nem önálló forgásgátlás, pontos hossz UNKNOWN |
| A14 | 1 | egy függőleges tengelyű teherbíró pánt | CONFIRMED darabszám; Häfele 926.98.000 (76×76×3, Ø14) korábbi jelölt, egyedüliként NEM igazolt |
| A15 | 2 | Ø8 névleges felső/alsó csap, megfelelő biztosítás | rugó axiális rögzítése; furat/tűrés/csap hossz UNKNOWN |
| A16 | készlet | héj-összefogó átmenő kötőelemek, alátét/anya, a pánt átmenő csavarjai és belső teherelosztó lemez | darabszám és furatkép UNKNOWN |
| A17 | készlet | mechanikus felső/alsó és hosszanti végállások, kiesésgátló, zárt támasz/retesz | kötelező funkció, szerkezeti kialakítás UNKNOWN |
| A18 | opcionális | vékony kárpit, lekerekített él, leszerelhető takarás | később; nem csökkentheti a hézagot vagy akadályozhatja a szerelést |

Két karfához: 4 héj, 4 szár, 2 keresztfej, 2 tálca, 2 rugó/fejkészlet, 2 választott kioldó, 2 L lemez, 2 M8 szorító, 2 pánt, 4 végcsap és két készlet kötőelem/végütköző. Nincs külön sín-betét. A bal billentyűzetes felső modul tömege külön vizsgálandó.

## 4. Koordináták, marások és illesztések – v0.3 tervezési alap

Helyi X a könyöktől a térd felé, Z felfelé, Y kifelé az ágytól. Z=0 a leengedett nyers tálca alsó síkja; a konzol összeillesztési síkja Y=0, belső héj −18…0, külső 0…+18. Az ágyoldal 30 mm, globális beépítési hely transzformációja UNKNOWN. A két oldal egymás tükre. A következő méretek próbaértékek, nem CNC-adatok.

| Művelet | Befoglaló próba / szabály |
|---|---|
| Függőleges marások | két 51 mm széles csatorna, mindkét héj párosodó belső felületén 6,5 mm mély; összesen 13 mm a 12 mm szárra; tényleges lemezvastagságból és nedvességi viselkedésből illesztendő |
| Függőleges futás | v0.2 szár 238 mm, névleges működő befogás 222 mm leengedve, 122 mm kiemelve; v0.3 újramérendő; mechanikus végállás a gázrugó végütközőjétől független |
| Felső keresztfej-fészek | 18 mm mély, 25 mm teljes szélesség próba (12,5 mm/héj), 24 mm keresztfej; vékony maradék sáv, új kötésmérés szükséges |
| Rugókamra | középen Ø23 névleges két félmarás a Ø22 hengerhez, felső villafül és alsó fej külön fészek, henger teljes mozgástere; alsó fej és bowden szerelési hozzáférése |
| L horony | a belső héj ÁGYFELŐLI felületén, hátul nyitott, 3,2 mm mély × 50,5 mm magas próba. Felső/alsó váll folyamatosan támasztja a lemezt; az M8 fejléc nem állhat ki az ágy felé. A lemez a pánthoz, ház a csúszóelemhez tartozik. |
| L lemez nyelve | 305 mm körüli v0.2 jelölt, 50 mm magas, 3 mm S235, 9×109 mm hosszlyuk 100 mm csapközzel; 280→180 mm korábbi átfedés kizárólag v0.2 próba; új helyzetben a teljes csúszópálya és végállás ellenőrzendő. |
| Pánt | egy magasabbra helyezhető pánt, rövid hátulsó szár, kifelé nyitó függőleges tengely. Ágyoldalba pontos gyári furatkép, átmenő csavar és teherelosztó; nincs találgatott furatosztás. |
| Külső forma | hosszúkás, lekerekített, lehet kárpitozott. 470–510 mm hossz és kb. 315–335 mm magasság FORMATERV-jelölt, nem követelmény. Felesleges lefelé dudor törlendő, ha a csap és marás körül megfelelő anyag igazolható. R4–R6 élrádiusz jelölt, a falvastagságot és horonyperemet nem veszélyeztetheti. |

### 4.1. Kritikus metszet – tényleges falvastagság

A középső marás és a magasabban vezetett külső L horony két oldalról támadja meg ugyanazt a 18 mm-es héjat. Egyszerű, egymással szemben fekvő névleges maximális marásmélységek esetén:
- csak külső 3,2 mm horony: 14,8 mm fa;
- 6,5 mm függőleges félmarás + 3,2 mm: 8,3 mm;
- 11,5 mm gázrugó-félmarás + 3,2 mm: **3,3 mm**;
- v0.2 alsó fej 10,5 mm félmarása + 3,2 mm: 4,3 mm;
- 12,5 mm keresztfej-fészek + 3,2 mm: 2,3 mm.
Ez csak konzervatív helyi névleges geometria, nem szilárdság. A maradék 3,3/4,3/2,3 mm nem engedhető át igazolatlanul; a horonyt a mély belső fészkektől el kell választani, vagy külön jóváhagyott erősítés szükséges. A két 18 mm-es héj alapelvét nem változtatjuk meg hallgatólagosan. Egyenes alsó perem esetén csapfurat és perem közti nettó fa, valamint a sínváll minimális megszakítatlan hossza is mérendő.

A felhasználói 10 mm-es cél a gázrugó alsó síkja közelében értendő: **az összeállított alsó fej alapsíkjától vagy csapközéptől, a horony felső vagy alsó pereméig mért irány és referencia még UNKNOWN**. Az alsó fej v0.2 burkoló alja z≈−310; ennek 10 mm-rel magasabb alsó sínpereme (z≈−300, felső −250) csak ütközés- és metszetvizsgálati jelölt; a mély marásokkal átfedhet. Nem rögzítünk ilyen Z-t kész méretként. A teljes lemez és M8 furat 0–100 mm csúszás alatt sem érhet a fejhez, csaphoz, kábelhez vagy szárhoz. 2,5 mm korábbi ágyoldali névleges rés; a süllyesztett acélnyelv, fej, alátét, pánteltolás és kárpit együttes hézaga mérendő.

## 5. Gázrugó és kioldás

A v0.2 alap P1 8/22, 100 mm löket, 40 N jelölt, 100% progresszió; gyári P táblázat szerinti minimális EL2: 35%: 361/261, 50%: 342/242, 100%: 321/221 (kihúzott/összenyomott, csatlakozók nélkül). A felső szem A1 L2=16, az alsó fej + menet v0.2 becslése ≈37 mm: szerelt csaptáv próba 274…374 mm; a beszállító méretrajzáig UNKNOWN. V0.2 z_felső=−28, z_alsó≈−302, X=225 próba; 211 mm hengerhossz kizárólag proxy. Nincs végleges tengely- és furatpozíció. Fekete henger felfelé mozog, rúd és alsó kioldó fix, két csuklós csap, oldalirányú terhelés nélkül. A gyártóval igazoltatni kell rövid kioldás, W0 csap-túlnyúlás, A1 és fej kompatibilitását, beépítési irányt, reteszelési irányt, sebességet és megengedett erőket. A P benyomási irányban merev, kihúzásban feltételes; a megadott 40 N névleges jelölt nem a reteszelőerő. 100%-os progressziónál elvi F2≈80 N (súrlódás nélkül), a tényleges mozgó tálcát (bal/jobb külön), kezeket és perifériákat le kell mérni.

Kar: 20FT2, 88×60 mm, max. 20 mm, rövid kioldóút; kábel 20BZ0500TAAKP 500 mm. Gomb: 20BZ0500MDAAKP, M16×1,5, Ø25 test, 36,5 mm testméret, Ø39 perem, 500 mm. Mindkét működtető a FIX konzol felső külső oldalára, ülve elérhető magasságban; nem alul és nem a mozgó tálcán. Bowden névleges min. hajlítási sugár 40 mm (v0.2 katalógusreferencia), végpontok és valódi kábelhossz ellenőrizendő. Kioldásra emelés/süllyesztés, elengedésre blokkolás; veszélyes önmozgás ellen igazolt erő/vezérlés, mechanikus végállások. Két alternatíva, nem egyidejű két kezelőszerv.

## 6. Csavarok és furatok – műveleti lista, nem végleges koordináták

| ID | Furat / rögzítés | Geometriai szabály / státusz |
|---|---|---|
| H01 | M8 gyorsszorító, nyelv hosszlyuk, ház átvezetés | 9 mm széles rés próba; 100 mm csapköz; szárhossz, rögzítőanya szabad helye, süllyesztett ágyrész, fém felfekvés, műanyag/fa kúszás ellenőrizendő |
| H02 | 2 db csaptengely felső/alsó, Ø8 névleges | a fej és felső szem gyári méretéhez, biztosítás/nyírás/hajlítás/felfekvés; nincs kényszerített csap a gázrugó-testbe |
| H03 | összefogó csavarok a két héj között | átmenő vagy megfelelő fém menetes csatlakozás, felfekvés és peremtáv, ne keresztezzen marást; korábbi 9 db Ø5,2 próba **LEGACY** |
| H04 | pánt fix/mozgó szárny csavarok | valódi pánt rajza szerint; ágyoldal 30 mm, mögöttes teherelosztás. Pánt csavarhúzó/imbusz hozzáférés, retesz, felfekvés. |
| H05 | kioldó/konzol rögzítés | a kiválasztott termék tényleges furatképe, süllyesztés és kábelkivezetés. M16×1,5 a gomb menete, nem automatikusan fúrandó fa Ø16. |
| H06 | tálca–keresztfej–két szár kötés | fészkes alakzáró illesztés + oldható rögzítés, nem egyetlen tengely; a tálca korábbi 2×M6, X272/299,6, Ø6,6 és fejfészek Ø11×1,7 a tálcakánon öröksége; **az új keresztfejhez új megfelelőségi ellenőrzés**. |
| H07 | független végütközők/retesszelő elemek | a tényleges szabad z/X hely megtartásával, pozitív kiesésgátló, csapok és mechanikus zárt támasz; UNKNOWN |
| H08 | felső/alsó marás és kábel szerviznyílás | tálca 4 mm egérpadfészek, HPL 8 mm összes, ≥10 mm folytonos fa a felső teherhordó marás alatt; semmilyen alsó marás ne írja felül. |

A CAD előbb a teljes marás- és mozgásburkoló térből képezi a furatok megengedett zónáit, majd az alkatrészek tényleges adatlapjából a furatpontokat. Furatot nem jelölünk késznek pusztán a geometriai modellből.

## 7. Előzetes mechanikai és szerelési ellenőrzési feladatok

- Normál alkar, eszköz és saját tömeg mérendő. 150 N × 250 mm = 37,5 Nm v0.2 számítási terhelési példa; 100/300 N × 400 mm = 40/120 Nm korábbi ellenőrzési példák; nem megengedett terhelés. A 3 mm × 50 mm szelvény tömör síkbeli W=1250 mm³, 37,5 Nm → 30 MPa; 2 mm → 45 MPa. Hosszlyuk, hajlítás, kifordító erő, pánt és csavarok hatása nincs ebben. A 3 mm-es lemez az egyébként azonos 2 mm-eshez viszonyítva 3,375× merőleges elasztikus hajlítási merevségű, nem 3,375× teherbírású.
- Külön terhelési eset: zárt, nyitott, legtávolabbi X, legmagasabb szár; alkar terhelés és oldalirányú kézerő, két oldal aszimmetriája, bal billentyűzet. Egyetlen pánt forgató- és hajlítónyomatékát, csap/csavar fáradását, fa furatnyomását, kihúzást, kúszást külön méretezni; ajtó kg-adat önmagában nem érvényes karfára.
- Végállások, szorulás, rés és becsípődés, rugó oldalirányú tehermentesítése, lemez kicsúszása/marásváll repedése/finom csúszás, szorító lazulás; 0–90° nyitás közben az ágyoldal, kárpit, háttámla teljes 100–160° tartománya és padló. A két vezető párhuzamossága és szinkron merev kapcsolata.
- A héjak száraz összeszerelése, hézag és szervizelhetőség, megmunkált rétegelt lemez lekerekítése, kábel és szorító elérése. Csak azután anyagpróba, személy nélküli statikus és ciklikus próbaterhelés, szakmai ellenőrzés. Terhelésbiztonságot nem igazol a HTML.

## 8. Következő munkafázisok (jóváhagyás után)

G0 – jelen szöveg és paraméterstátusz felhasználói jóváhagyása. G1 – eredeti 500-as CAD tálca, tényleges egérpad, egy pánt és konfigurált rugó gyári méretrajza; koordináták, próbaméretek rögzítése. G2 – determinisztikus 3D HTML/SVG: új hosszúkás kontúr, metszetek, teljes mozgástartomány, billenőpánt, oldalmart L nyelv, két kioldó; piros UNKNOWN elemek, méretlánc, hézag- és metszetellenőrzés. Először nézet és ütközési teszt, nem CNC. G3 – egy aktív FreeCAD: natív kényszerezett Sketcher, Pad/Pocket, Hole, tükrözés, fészkek és csavarok, bontott összeállítás; a paramétereket nem meshből visszafejtve kitalálni. G4 – szakmai mérnöki és fizikai ellenőrzés, jóváhagyott műhelyrajz, furatlista, tűrések, DXF/CNC, beszerzés. GYÁRTÁS: BLOCKED.

Következő jóváhagyandó döntés: a hosszúkás alsó kontúr pontos kiválasztása a piros dudormentes irányból; 10 mm célhézag referenciája és a sín sávja; egyetlen pánt konkrét típusa; a gázrugó összeállítási rajza. A 3D fejlesztés még nem indult el.
