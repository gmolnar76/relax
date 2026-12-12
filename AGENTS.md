# RELAX – kötelező fejlesztési szabályok

- Először szöveges konstrukció, parametrikus algoritmus és forrásaudit. Csak projektgazdai jóváhagyás után determinisztikus CAD/rajz.
- Hiányzó adat UNKNOWN, rajzon PIROS. Kitalált geometria nem gyártási adat.
- CONFIRMED, LEGACY, PROPOSED, TEST_ONLY, UNKNOWN állapotok kötelezők. A régi és új tálcaverzió nem vonható össze automatikusan.
- Eredeti CAD-fájlok változatlanul, SHA-256 azonosítóval. Elfogadott kontúrt ne írj felül.
- Fix fekvőváz, háttámla, gázrugó/motor, tálca és alsó monitorhíd külön modul. Kárpit csak befoglaló térfogat.
- Ellenőrizd a teherutakat, kombinált mozgáspályákat, becsípődést, stabilitást és ergonómiát. PASS csak visszaellenőrizhető bizonyítékkal.
- Master, származtatott dokumentumok és paraméterjegyzék változásait együtt vezesd át.
- Gyártási kiadás csak szakmai ellenőrzés és fizikai próba után.
