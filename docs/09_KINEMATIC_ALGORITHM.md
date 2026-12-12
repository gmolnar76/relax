> RELAX v0.1 · kutatási tervezet, nem gyártási kiadás. Hiányzó adatok: UNKNOWN; nem helyettesíthetők feltételezésekkel.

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
