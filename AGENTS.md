# RELAX – kötelező fejlesztési szabályok

- Először szöveges konstrukció, parametrikus algoritmus és forrásaudit. Csak projektgazdai jóváhagyás után determinisztikus CAD/rajz.
- Hiányzó adat UNKNOWN, rajzon PIROS. Kitalált geometria nem gyártási adat.
- CONFIRMED, LEGACY, PROPOSED, TEST_ONLY, UNKNOWN állapotok kötelezők. A régi és új tálcaverzió nem vonható össze automatikusan.
- Eredeti CAD-fájlok változatlanul, SHA-256 azonosítóval. Elfogadott kontúrt ne írj felül.
- Fix fekvőváz, háttámla, gázrugó/motor, tálca és alsó monitorhíd külön modul. Kárpit csak befoglaló térfogat.
- Ellenőrizd a teherutakat, kombinált mozgáspályákat, becsípődést, stabilitást és ergonómiát. PASS csak visszaellenőrizhető bizonyítékkal.
- Master, származtatott dokumentumok és paraméterjegyzék változásait együtt vezesd át.
- Gyártási kiadás csak szakmai ellenőrzés és fizikai próba után.

## Kötelező képalkotási belépési pont
- Minden RELAX faváz-látványterv előtt olvasd el a [képalkotási mastert](docs/20_RENDER_CONSTRUCTION_MASTER_v0.2f.md) és a [gépi profilt](params/render_master_v0.2f.json). A korábbi generált képek nem forrásgeometriák. A hiányos geometriájú render csak kért koncepció, nem műszaki bizonyíték. Egy képsorban egyetlen azonos konstrukció, kiválasztott mechanikai változat és invariáns fix váz. Képellenőrzés kötelező, hibás eredmény nem elfogadható. A v0.1 történeti master változatlan.

## Kötelező karfa CAD belépési pont
- Karfa vagy tálca módosítása előtt: [aktív v0.7 CAD és DOT kánon](docs/23_ARMREST_CAD_CANON_v0.7.md), [örökölt v0.6 mechanika](docs/22_ARMREST_MECHANISM_v0.6.md) és [paraméterjegyzék](params/master.json). VERIFIED_SOURCE csak igazolt forrásgeometria; nem gyártási vagy teherbírási minősítés.
- Eredeti natív CAD és teljes spline export privát forrás, SHA-256 szerint ellenőrizd. Ne publikáld a nyers állományokat és privát azonosítókat. Nincs 2D fotó/mesh alapú újrarajzolás; a CAD és szerelési tengelyek transzformációja ellenőrzendő.
- A meglévő DOT felhőgép használata, egyetlen FreeCAD master, a származtatott HTML/STEP/STL nem master. A DOT által jelentett eszközpróba nem RELAX validáció. G0–G4 kapuk, tényleges teszt és bizonyíték kötelező.

## Vasalat-előkészítés
- Vasalat, kormányvezető vagy lakatosipari rajz munkája előtt olvasd el a [v0.8 előkészítési kánont](docs/24_HARDWARE_PREPARATION_v0.8.md) és a master.json hardware_preparation_v08 szakaszát. A 3 mm karfaadapter és háromfuratos pánt, valamint B fa–fém vezető az aktív irány. A hiányzó gyári méretek és G1B adatok nem feltételezhetők; DXF/STEP gyártási kiadás csak a jóváhagyási kapuk után.
