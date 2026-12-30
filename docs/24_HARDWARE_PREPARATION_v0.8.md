---
project: RELAX
version: "0.8"
date: 2026-12-30
status: "DESIGN_PREPARATION / MANUFACTURING_BLOCKED"
extends: "docs/23_ARMREST_CAD_CANON_v0.7.md"
---

# RELAX – vasalatok és lakatosipari előkészítés v0.8

## 1. Hatály és döntések

A v0.7 és v0.6 érvényes. A projektgazda az előkészítést és a B jelű, fa–fém hibrid kormányoszlop-megvezetés irányát jóváhagyta. Ez nem a méretezés, terhelhetőség vagy gyártás jóváhagyása. A natív CAD és teljes spline export privát forrás, változatlanul megőrzendő. Nem változtatjuk meg az ágyszerkezet többi modulját.

CONFIRMED felhasználói követelmény:
- 1 golyóscsapágyas, szárnyanként háromfuratos pánt karfánként, összesen 2; 90° oldalra, függőleges tengellyel.
- 3 mm acéllemez karfa L-adapter, egy darabból lézervágva, hajlítás csak a szükséges geometria szerint; nincs szükségtelen síkeltolás.
- 100 mm hosszirányú állítás a fa mart vezetőjében; gyorsszorító és alakzáró billenésgátlás.
- Egyszerű, könnyű, egyedileg gyártható külön laptop- és monitor-L konzol.
- Kormányoszlop: fa hosszanti vezető, helyi fém teherátadási és kopásvédelmi elemek, keresztirányú forgócsap, mechanikus kiesésgátló, felső oldható bilincs. Nincs görgős kocsi, teljes hosszú acél sín vagy külön kormány-gázrugó az első prototípusban.
- Minden hozzáférhető fém él sorjátlanított, tompított; külső sarkok lekerekítve. Pontos rádiusz, élletörés és felületkezelés PROPOSED/UNKNOWN, nem csökkentheti a szükséges nettó keresztmetszetet.

## 2. Első lakatosipari gyártási csomag – műveleti lista, nem kiadott műhelyrajz

| ID | Db/ágy | Cél | Előzetes anyag / gyártás | Nyitott adat |
|---|---:|---|---|---|
| HW01-L/R | 2 | Karfa L-adapter, tükrözött változat | 3 mm acél; S235 jelölt; lézer + szükség szerint élhajlítás | pánt gyári furatkép, csuklótengely és nyitási burkoló, nyelv és hajlítás méretei |
| HW02 | 1 | Laptopkar fix oldalrögzítője | hajlított acéllemez első jelölt | konkrét kar bázisa, terhelés és furatkép |
| HW03 | 1 | Monitoroszlop fix oldalrögzítője | hajlított acél vagy könnyű zártszelvény, összehasonlítandó | oszlop/kar gyári bázisa, maximális terhelés, teherút |
| HW04 | 1 készlet | Kormányoszlop alsó csap és megtámasztás | acél csap, helyi fém kopásbetétek a fa fészkeknél; egyszerű cserélhető rögzítés | cső külső átmérője, falvastagság, csap és fészek mérete, sín elhelyezése |
| HW05 | 1 készlet | Kormányoszlop felső oldható szorítóbilincse | kész vagy egyszerű gyártott bilincs, a merev tömör térd alatti deszkához | csőátmérő, felső rögzítés, csúszás- és csavarásgátlás |
| HW06 | 1-1 | Háttámla-gázrugó alsó és felső befogója | csuklós, kétoldalt megtámasztott csap/villa a fix és mozgó keresztmerevítőn | kiválasztott rugó végcsatlakozóinak rajza, csap, reakcióerő |
| HW07 | 2 | Háttámla koaxiális oldalsó forgócsuklója | acél csap/persely/ellenlemez | közös tengely, teherbírás, rögzítési zóna |
| HW08 | készlet | Teherelosztó lemezek, mechanikus végállások, kiesésgátlók | csavarozott/szerelhető | méretezés, darabszám és furatkép |
| HW09 | 1 készlet | Pedálbillencs megerősített végponti forgócsuklója és biztosítása | eredeti háromállású fa fészkek, szükséges helyi rögzítőelemek | forgópont, fészek teherbírás, kicsúszásgátlás |

HW01 elsőbbség; HW02/03 nem feltétlenül 3 mm vastag: a felhasználó 3 mm döntése a karfaadapterre vonatkozik. A két tartozék külön terhelési osztály. A monitor L konzol teherútja a fix vázba és a keresztmerevítésbe vezetendő. Egyetlen oldallap vagy egyszerű facsavar teherbírását nem feltételezzük. Hozzáférhető menetek, csavarvégek és szorítók ne nyúljanak sérülést okozó módon a felhasználói térbe. A pedál sín nélküli fészkei nem cserélendők le.

## 3. Karfa adapter – algoritmus és gyártási adatlánc

A Häfele DHB 1212 926.98.000 (76×76×3, Ø14 külső csukló, két golyóscsapágy) a v0.6 szerinti első jelölt. A pántcsalád kiválasztása jóváhagyott, de az adott cikkszám egy pántos, konzolos teherbírása nem igazolt. A gyártó ajtótömeg-adatát nem osztjuk el kettővel és nem használjuk karfa-terhelhetőségként. Katalógus: https://www.haefele.at/de/produkt/aufschraubband-dhb-1212-fuer-ungefaelzte-tueren-groesse-76-mm/P-01299087/ . Késztermék 1 db próbaminta megvétele külön döntés; előbb gyári CAD/adatlap.

1. Pánt valódi 3 furatának középpontja, átmérője, süllyesztése, lapméret, csukló helye felmérendő. A pántszárny és a 3 mm adapter kötéséhez csavar/anya vagy jóváhagyott más kötés; süllyesztés maradék falvastagsága ellenőrizendő.
2. A rövid L szár a pánt mozgó szárnyához, a hosszú a belső konzolhéj ágy felé néző, közvetlenül mart külső vezetőpályájába. A két L szár egymásra merőleges szerelési síkját a hajlított alkatrész biztosítja, ha a valódi pánt és alkalmazási helyzet ezt igényli. Síkbeli L alakú kontúr és térbeli 90° hajlítás nem azonos.
3. Ellenőrizd az adapter beülését, mart sínvállak megtámasztását, legalább a teljes 100 mm célú csúszást, pozitív kihúzásgátlót és zárt állapotú külön támaszt. Korábbi 305×50 mm nyelv, 3,2×50,5 mm horony, 9×109 mm hosszlyuk M8-hoz TEST_ONLY: nem gyártási méret. A tényleges hosszlyuk a csapszár átmérőjéből, hézagból és 100 mm középpontútból számolandó. Tűrés és marási nedvességtartalék külön.
4. A 36 mm két héjban a mély gázrugó- és vezetőszár-marások keresztmetszetét nem veszélyeztetjük. A gázrugó alsó fejéhez közeli sín elhelyezése nyitott. Minden átfedő mély marásnál maradék fa ellenőrzendő.
5. Lehetőleg egyetlen hajlítás; további síkeltolás csak az ütközésvizsgálat szükségessége alapján. A lakatos a gépe, szerszáma, anyaga és hajlítási sugara szerint igazolja a terítéket (nem univerzális K-tényező). A kiterített DXF és a hajlított STEP származtatása egyazon ellenőrzött CAD-ből.

## 4. Kormányvezető B – fa–fém hibrid

A funkciók különülnek el: mozgatás és tárolás a hosszanti fa pályán; játék közben az alsó pozicionált csap és felső, alakzárással kombinált oldható szorítás viseli az erőket. A felső bilincs a tömör térdzóna keresztirányú lemezén/gerendáján, nem ágyrugón. A rúd a térd után, láb felőli régióban áll fel, a motor/kormány önálló befoglaló térrel. A munkapozíció igazodjon a felső befogóhoz; tárolási eltolás nem jelenti automatikusan a munkapozíció fokozatmentes változtatását.

- Két párhuzamos fa vezetőfelület vagy kétoldali mart hosszanti vájat; a rúd vízszintes keresztcsapja mindkét oldalon fut. A kiválasztott anyag minősége, keresztmetszet és a csap méretei UNKNOWN. A kétoldali kb. 10 mm csapbefekvés PROPOSED vizsgálati cél, nem fészekmélység vagy igazolt teherbírás.
- A csap kiemelési útja kisebb, mint a pályából történő szabaddá váláshoz szükséges út; zárt felső megtartás, szerelhető végzár és saját végállás. A pozicionáló fészekből kiemelés után a csap a pályán marad. A használati helyzetben külön mechanikus rögzítés akadályozza meg a kiemelkedést, a gravitáció önmagában nem retesz.
- Csak a terhelt fészkeknél helyi, cserélhető acélbetétek, fa kiszakadás és felfekvési nyomás vizsgálata. A hosszan túlnyúló csővég használható vezetésre, de a teljes billentési burkolót ki kell szerkeszteni. Ha szorul vagy a lezárt pályával ütközik, a csővég rövidítése vagy vezetőgeometria módosítása külön döntés, nem automatikus.
- Egyszerű keresztcsap vállal vagy biztosított véggel; laza stift nem eshet az ágy belsejébe. Pozitív reteszelés például megfelelően méretezett kész rögzítőcsap (GN 817 család funkcionális példa, nem kiválasztott cikkszám) vagy egykezes fogvatartott stift. A felső bilincs biztosítsa a cső elfordulása és kicsúszása elleni terhet is.
- Sorrend: kormány/motor leválasztása, pedálbillencs nyitása, felső bilincs kioldása, alsó retesz kioldása, kis emelés, csúsztatás fej irányába (globális -X), alsó végponti biztosítás, a rúd előrebillentése láb irányába (+X), pedál és kárpit becsukása. Csak üres, tehermentesített szerkezeten. Visszafelé fordított műveletsor. A kormány és pedál elférését igazolni kell tényleges termékburkolóval; sem a távolság, sem a nyitási szög nem kitalálható.
- A sín hossza a tárolási és munkapont távolságából és a végállásokból következik. A korábbi 400 mm tömegszámítás csak példa; nem tervezési hossz. Könnyű alumínium Airline sín összehasonlító alternatíva, nem kerül a B prototípusba.

## 5. Beszállítói és CAD bemenetek (G1B)

A. Pánt: pontos cikkszám, gyári méretrajz vagy lemért minta, 3 furat/szárny, tengely, nyitási burkoló, megengedett egyedi konzolos terhelés.
B. Karfa rugó: Bansbach P1 jelölt teljes szerelt csaptávok, henger/fej, 100 mm hasznos mozgás és tartalék, kioldó (kar vagy gomb), erő a bal/jobb mozgó tömeghez.
C. Kormány: tényleges cső külső Ø és fal, hossz/magasság, motor alapfuratai és külső méretei, tömeg, maximális gyártói nyomaték, pedálszett befoglaló, fix váz/pedálforgópont koordinátái és tároló üreg.
D. Laptop / monitor: konkrét karok és oszlopok bázisgeometriája, tömegek, maximális karhossz, maximális kijelzőterhelés és állítási határok.
E. Háttámla: MKBN jelölt gyári csapköz és végcsatlakozók; bal/jobb koaxiális csukló helye, keresztgerendák, 100–160°.
F. Az ágy 30 mm-es fix oldallapjának tényleges CAD-je, keresztmerevítők és kárpit befoglaló, rögzítési helyek, megengedett ütközési és anyagtűrések. A 18 mm régi vázverzió nem helyettesíti ezt.

## 6. DOT feladat és kiadási feltételek

ARM-HW-01: meglévő DOT FreeCAD környezet ellenőrzése; G1B adatok begyűjtése, alaprajzi illesztési és paramétertábla, teljes forrásazonosság. Ha gyártói méret hiányzik, piros UNKNOWN és STOP az adott alkatrésznél. A kánon előkészítése engedélyezett, a konkrét méretezett modell G1B után.

ARM-HW-02: karfaadapter próba-CAD, illesztett pánt + mart héj + gázrugó, v0.7 mozgásrács, pántszárny teherútja és csavarkötések. Az eredeti tálcaspline megőrzése.
SIM-HW-01: kétállapotú kormányvezető kinematikus modell (munkapozíció/tárolás), köztes kiemelés és zárt pálya, alsó retesz és felső bilincs, csővég és pedálburkoló teljes söpört térfogata; terhelés és felső alsó reakció, csap nyírás/hajlítás, fa felfekvés/kiszakadás, csavar és fáradás. FFB nyomaték, húzó/nyomó- és oldalirányú kézerők nem helyettesíthetők önsúly-számítással.
MEDIA-HW-01: két külön oldalrögzítő; teljes kinyúlás, mozgás és üres ágy borulási ellenőrzés. A 40 col csak méretcél, nem terhelési adat.
BACK-HW-01: MKBN csuklós befogók és kétoldali forgótengely külön méretezése.

Kiadási csomag alkatrészenként, csak geometriai és mechanikai kapu után: natív FCStd, STEP (hajlított kész állapot), 1:1 mm DXF (teríték; zárt kontúr, furatok, rétegek, ellenőrzött hajlítási ráhagyás), méretezett műhelyrajz (anyag, vastagság, tűrés, hajlítási szög/sugár/irány, sorjátlanítás, élletörés, felület, revízió), darabjegyzék, vizsgálati jegyzőkönyv. Az első kiadás műhelyi mintadarab, személy nélküli próba. Sorozatgyártás csak igazolt eredmények és szakmai ellenőrzés után.

Jelen állapot: előkészítve, nincs új CAD, nincs gyártási DXF, nincs lefuttatott mechanikai próba. Az adatok hiányában az alkatrészek gyártási kapuja BLOCKED.

## 7. Pánt gyári méretrajz és összeállítási illesztés (2026-12-30)

A DHB 1212 76 mm-es termékcsoport gyári oldalán elérhető tényleges méretrajz: https://www.haefele.at/prod-live/static/WFS/Haefele-HAU-Site/-/Haefele/de_AT/pim/images/default/dimd-04337926.jpg . A hozzá tartozó 926.98.000 jelölt termékcsoport 76×76 mm, 3 mm szárnyvastagság, Ø14 külső csukló. A méretrajz Ø6 furatot, 8/30/30/8 mm magassági láncot, 8 mm külső szélhez viszonyított szélső furatokat és további 7 mm-rel beljebb levő középsőt jelöl. A három furat szárnyankénti helyi (u,z) középpontjai: (8,8), (15,38), (8,68) mm; u a szárny külső szélétől a csukló felé, z az alsó 76 mm-es él szintjétől felfelé. A másik szárny tükörképes. Ez VERIFIED_SOURCE gyártói termékcsoport-rajz, nem fúrási/gyártási jóváhagyás; a konkrét cikkszám mintadarabján az átmenő furat, süllyesztés, furattűrés és csuklótengely helye ellenőrzendő. A pánt egyedüli konzolos terhelhetősége nyitott.

Összeállítás-vezérelt CAD elv: a fix 30 mm-es ágyoldal külső síkja és a hiteles csatlakozási profil az első referencia. A natív tálcakontúr alsó síkja, a két 18 mm-es mart héj, két vezetőszár és gázrugó alkatrészburkolója adja a második referenciát. A pánt gyári geometriája, fix/mozgó szárnya, függőleges tengelye és három furata a harmadik referencia. A fa konzolt a legalacsonyabb, zárt tálcahelyzetben igazítjuk az oldalfalhoz/kárpithoz, majd meghatározzuk a megengedett horonysávot a belső héjon. A 3 mm L adapter rövid szárának hossza a pánt mozgó szárnyának tényleges felfekvéséből, a hosszú szár a 100 mm állítás, a szükséges minimális megtámasztási átfedés és a végállások helyigényéből származik. A hajlítás és síkeltolás a két csatlakozási sík és a teljes 0–90° nyitási burkoló alapján meghatározandó, nem önállóan kitalált méret. Szükség esetén a megfelelő síkot kiválasztva közvetlenül vetítsük a pántfuratokat az L rövid szárára (azonos szerelési transzformáció); a gyári Ø6 furat nem automatikusan az adapter kész furatátmérője. A 100 mm magassági/hosszállítás, zárt ütköző, csap, maradék falvastagság és szervizhézag együttes ellenőrzése után rögzítsük az adapter terítékét. A módszer előkészítési javaslat; konkrét fa alkatrész-kontúr és szerelési helyzet továbbra is UNKNOWN. 
