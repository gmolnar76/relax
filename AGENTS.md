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
