---
project: RELAX
version: "0.7"
date: 2026-12-30
status: "ACTIVE_CANON / TEST_ONLY / MANUFACTURING_BLOCKED"
extends: "docs/22_ARMREST_MECHANISM_v0.6.md"
---

# RELAX – karfamodul, natív CAD és DOT modellezési kánon v0.7

## 0. Hatály és prioritás

A v0.6 mérnöki kánon teljes teherútja, szerkezeti követelményei és nyitott kérdései érvényesek; ez a verzió a CAD forrásazonosságot, a koordináta-illesztést és a felhőalapú CAD munkafolyamatot pontosítja. Csak az alábbi egyértelmű eltérések írják felül a v0.6 megfelelő bejegyzéseit. Az alapágy, háttámla, pedál, monitor és kormánymodul nem módosul. A projektgazda a kánon frissítését jóváhagyta, de ez nem jelent új méretek, gyártás vagy kész konstrukció jóváhagyását. CONFIRMED = döntés; VERIFIED_SOURCE = kiolvasott forrásgeometria (nem szilárdság); PROPOSED, TEST_ONLY, LEGACY, UNKNOWN a v0.6 értelmében. UNKNOWN a rajzon piros; nem szabad számmal helyettesíteni. Gyártási kapu: BLOCKED.

## 1. Natív forrás és változatvédelem

- Elsődleges forrás: `RELAX – ketto sima 2D mesterkontúr.FCStd`.
- SHA-256: `2e6633e549e1f87b0ef882b73f151b322e80791358ddf4dc2d6eba856a85ea02`.
- Ellenőrzött származtatott adat: `RELAX_talca_mestergeometria_v1.0.json`, séma RELAX-CAD-source-snapshot-1.0, 8 objektum, 12 B-spline, 1001 paraméteres mintapont/görbe rekonstrukciójakor 0 mm mért eltérés. Ez a mintavétel numerikus összehasonlítás, nem általános geometriai vagy gyártási tűrés.
- Mindkét állomány a projektgazda privát Relax fájltárában található; a nyilvános repositoryba a nyers CAD, teljes splinek vagy privát fájlazonosítók nem kerülnek. A natív fájl marad elsődleges. A JSON nem teljes FreeCAD dokumentum vagy kényszer-rekonstrukció.
- Minden futás SHA-256 ellenőrzéssel indul. Eredeti változat írásvédett; a módosított modell új néven készül. Mesterkontúrt tilos SVG-kép, karton, korábbi mesh vagy mesterségesen simított helyettesítő kontúr alapján újrarajzolni. A 530 mm-es szemléltető mesh LEGACY.

## 2. CAD forrásjegyzék és interfészek

| Objektum | Szerep | Státusz |
|---|---|---|
| Mousepad_Master_Smooth | zárt periodikus cubic B-spline, 20 pólus, 300×200 névleges | VERIFIED_SOURCE |
| Laminate_Insert_Master | zárt, 4 spline szakasz, 250 mm; X=15…265 | VERIFIED_SOURCE |
| Tray_Outer_Master | zárt 500 mm-es kontúr, kb. 220 mm szélesség, 6 spline és 2 egyenes | VERIFIED_SOURCE |
| Contour_Parameters | 0,5 mm oldalankénti illesztési ráhagyás, 10 mm névleges fa perem | PROPOSED |
| Mousepad_Pocket | 40 pólusú közelítő offset; élő ExactOffsetSource hiányzik | TEST_ONLY |
| Laminate_Pocket | a Mousepad_Pocket külső geometriájára hivatkozik, nem a rövidebb laminátumra | BLOCKED |
| Sketch_Fastener_2xM6 | 2 középpont, X=272/302, Y=3,9905432801421057; osztás 30 mm | VERIFIED_SOURCE, kötés PROPOSED |
| Sketch_Guide_Projection | 50×18 mm, közép X=287, Y a szimmetriatengely; 200 mm hosszjavaslat | VERIFIED_SOURCE, egyes szár LEGACY a dupla szárhoz |

A CAD 2D referencia, a csavarok csak pontok, nem kész furatok. A kontúrok szerkeszthető, nem teljesen kényszerezett spline-ok. Az egérpad-offset forrásobjektuma (`Mousepad_Pocket_Offset`) a korábbi exportban jelen volt, a jelen fájlban nincs. Új marás előtt az offsetet és a laminátum fészek külön kontúrját helyre kell állítani és ellenőrizni.

### 2.1. Koordináták

CAD XY sík; X=0…500, az öblös egérpad a kis X felé, a keskeny könyökoldal a nagy X felé; Y szimmetriatengely=3,9905432801421057 mm. A v0.6 helyi X iránya könyöktől a térd felé, ezért a CAD irányát **meg kell fordítani**, nem azonos előjellel átvenni. A tálca saját koordinátáinak javasolt normalizálása u=500−Xcad (könyöktől térd felé) és v=Ycad−Ytengely; a tálca konzolhoz tartozó fordítása, Y-előjele és z illesztése még UNKNOWN a bal/jobb szerelés szerint. A CAD két M6 pontja normalizált u=228 és 198, közép u=213; ez nem a konzol X-koordinátája. A konkrét merev transzformációt a fix oldalfal, tálcafészek, pánt és kárpit tényleges geometriájával kell meghatározni. Bal/jobb szerelés tükörképes, a bal felső billentyűzetmodul külön.

### 2.2. Döntési konfliktusok

- A v0.6 korábbi M6 X272/299,6 (27,6 mm) örökölt javaslata és az aktuális CAD X272/302 (30 mm) eltér. A 30 mm a forráshű vizsgálati alap; a végleges új keresztfej-kötés, csavar- és furatpozíció külön jóváhagyást igényel.
- 18 mm tálca, eredeti 4 mm egérpad és összesen 8 mm laminátumfészek, 10 mm megmaradó fa követelmény; a CAD-ben tényleges marás nem létezik. A 6,5 mm további fejfészek-példa 3,5 mm maradékot hagyna: nem jóváhagyott. Külön helyi felfekvési, átszakadási, fészek- és csavarkötés-vizsgálat szükséges.
- Az eredeti egyetlen 50×18 mm szár nem válik automatikusan két 12 mm-es szárrá. A keresztfej áthidaló fészkét és az aszimmetrikus kézterhelést külön ellenőrizzük; a duplaszár X-helye, 238 mm hossza, 122 mm befogása továbbra is TEST_ONLY.

## 3. Megőrzendő konstrukció és szabadságfokok

Két 18 mm-es mart rétegeltlemez héj, két 12 mm jelölt fa vezetőszár, közvetlen belső bemarás, külön betétsín nélkül. Középen egy blokkolható rugó karfánként, fix alsó rúd/kioldó, felfelé mozgó henger (beszállítói irányellenőrzéssel). Függőleges 100 mm cél, hosszanti 100 mm cél, kifelé 0–90° nyitás egyetlen függőleges tengelyű pánton, a fix 30 mm oldalvázhoz. A 3 mm S235 jelölt L nyelv a belső héj ágy felé néző külső felületébe mart pályán csúszik; a M8 jelölt gyorsszorító nem helyettesíti a kétoldali alakzáró megtámasztást és kiesésgátlást. Az alsó sín 10 mm-es célhelyzete még nem definiált végleges referencia. Minden felesleges alsó anyag eltávolítása csak a furatperem és teherút igazolása után; nem kötelező régi külső kontúr.

A P1 8/22, 100 mm, 40 N, 100% progresszió, A1/W0 és 20AK08M8×1, kar/gomb Bowden a v0.6 szerinti jelölt, nem megrendelhető kész cikkszám. A 100 mm hasznos mozgáshoz a gyártói megengedett lökettartomány és önálló mechanikus megállító tartaléka szükséges; a gázrugó belső véghelyzetére nem támaszkodunk, ha a teljes 100 mm löket ezt nem teszi lehetővé, hosszabb löket vagy más geometria kell. Az erő, pánt nyomatéki terhelhetőség, kioldó, csapok és végállás nyitott. A 3,3/2,3 mm kettős marásból maradó fal kritikus; tilos igazolatlanul elvékonyítani.

## 4. DOT: egyetlen ellenőrzött felhő CAD munkafolyamat

A DOT 2026-12-30-i jelentése szerint FreeCAD 1.0, CadQuery 2.7 és build123d elérhető. DOT által jelentett PASS: 20×30×10 mm test natív FCStd mentés, visszanyitás, érvényesség. Ez nem a RELAX szerkezet tesztje; a grafikus felület, pontos package verziók, assembly, export és FEM nincs ellenőrizve. Új párhuzamos környezet helyett a meglévő DOT gépet használd. Nincs automatikus telepítés vagy feltételezett távoli hozzáférés. A futtató ellenőrizze a saját környezetét és naplózza.

- FreeCAD: natív dokumentum az elsődleges, Sketcher, Part/PartDesign, paraméterezett tömör testek és elhelyezések. A tálca forrásspline-jai másolatban, szerkeszthető formában maradnak.
- CadQuery/build123d: opcionális geometriateszt, paraméter-söprés vagy külön ellenőrző modell; csak igazoltan azonos paraméterekből. Nem három eltérő mester.
- HTML/SVG/WebGL: natív modellből származtatott, azonos egységű interaktív előnézet, nem geometriai master. Kijelzett próbaméretek, UNKNOWN piros, oldal/felül/elöl/metszet/robbantott nézet.
- Formátum: FCStd szerkeszthető master, STEP geometriai csere, STL kizárólag triangulált előnézet (nem lapszabász/CNC alap). Furatlista, DXF később külön engedéllyel. Minden kiadás mellé SHA-256, verziók, egység, forrás és tesztjegyzék.

## 5. Végrehajtási kapuk és elfogadási feltételek

| Kapu | Feladat | Aktuális |
|---|---|---|
| G0 | kánon, források és státuszok frissítése | CANON_UPDATED; a modell gépészeti döntései jóváhagyásra várnak |
| G1A | natív 2D forrásazonosság, spline-rekonstrukció és CAD leltár | VERIFIED_SOURCE |
| G1B | konkrét rugó/pánt adatai, offset és laminátumfészek, transzformáció, furatok és teherút | BLOCKED |
| G2 | determinisztikus próba-CAD, paraméteres összeállítás, ellenőrzött vizualizáció | NOT_STARTED |
| G3 | natív alkatrész/összeállítás, szerelési és mozgásellenőrzés, exportok | NOT_STARTED |
| G4 | független mérnöki igazolás, prototípus, fizikai próbák, műhelyrajz | BLOCKED |

G2–G3 algoritmus jóváhagyás és G1B adatok után:
1. Beolvasás és SHA ellenőrzés; geometria zártság, orientáció, spline azonosság, mm egység, megengedett eltérés dokumentálása. Alakzatérvényesség, térfogat és testdarabszám ellenőrzése.
2. Független paraméterek h (0–100), s (0–100), theta (0–90°); helyzetek származtatása. Ház, szárak, keresztfej, tálca, rugócsatlakozók, lemez, pánt, csavarok, kioldó, Bowden külön azonosított testek; fix és mozgó csoport.
3. Ellenőrző rács legalább h/s=0,25,50,75,100 mm, theta=0,15,30,45,60,75,90° (175 kombináció) a két oldalon, és kapcsolódó háttámla 100–160° tartomány. Sűrítsd a kritikus helyzeteknél; diszkrét mintavétel nem igazol teljes folytonos pályát.
4. Szándékos érintkezések illesztési listája; nem szándékos metsződés térfogata és minimális távolság; sín befogása, kihúzás, marás maradékfala, hozzáférés, kárpit, padló és hátsó mozgástartomány. A geometriai tűrést rögzíteni kell. Ismeretlen vagy hibás eset FAIL/BLOCKED, nem PASS.
5. Csak a geometriai kapu után mechanikai szűrés: alkar és eszköz saját terhelése; terhelési példák 150 N lefelé, aszimmetrikus/oldalirányú erők, külön szélsőhelyzet. Ezek nem minősített terhelések. Fa minőség, szálirány, rétegeltlemez ortotróp tulajdonságok, csap/csavar, pánt és L hajlítás, felfekvés, kúszás, ciklus, biztonsági tényező, stabilitás, becsípődés. FEA csak jóváhagyott bemenettel, rögzítésekkel és hálókonvergenciával; fizikai tesztet nem vált ki.
6. Visszanyitás natív FCStd és STEP; érvényesség, fő méretek, térfogat tolerancián belüli egyezése. Tesztjegyzék: tényleges verziók és parancsok, bemeneti hash, hibás állások, mérési értékek, nyitott tételek, PASS/FAIL/BLOCKED. Ismeretlen adatoknál ne rendelj anyagot a furatkép alapján.

## 6. Következő munkacsomag

ARM-CAD-01: natív forráskópia + koordináta-illesztés + gyári rugó és egyetlen pánt ellenőrzése; külön specifikációs döntés a keresztfej M6 kötésről, L horony tényleges Z referenciáról és maradék falvastagságról. Ezután ARM-CAD-02 tesztösszeállítás. A jelen dokumentum nem állítja, hogy ezen lépéseket a DOT végrehajtotta. Helyi Obsidian szinkron külön ellenőrizendő.
