# RELAX – FreeCAD MCP előzmény- és bizonyítékaudit
Dátum: 2026-12-12. Státusz: dokumentumalapú audit, nem élő CAD-validáció.

## Források
- HANDOFF – RELAX fotel / FreeCAD–GPT integráció, 2026-10-12.
- RELAX_fa_talca_rogzites_tervjavaslat.md, 2026-10-18.
- Korábbi október 11-i és 18-i felhasználói/Codex beszámolók.
- A relax és Relax-shop GitHub main ágainak fájllistája.

## Integráció
FreeCAD 1.1.3, moego0/Freecad_AI, Codex CLI, freecad_ai (STDIO, helyi XML-RPC; jellemző port 9875). A régi freecad MCP külön integráció.
2026-10-11: smoke_test sikeres a korábbi futási beszámoló szerint (20 mm kocka, Ø6 mm furat, 7434,513 mm³). A szerver regisztrációja nem jelent automatikus eszközelérést.
2026-10-12: handoff szerint verzió és dokumentumlista sikeres, GUI elérhető.
2026-10-18: list_documents/freecad_version Cannot reach FreeCAD; az adott munkamenet nem módosított modellt.
2026-12-12: az aktuális chatben nincs közvetlen freecad_ai eszköz. Élő szerverállapot BLOCKED, nem állítjuk, hogy a helyi szerver nem fut.

## Modellleltár
| Modell | Bizonyíték | Auditállapot |
|---|---|---|
| GPT_MountingPlate_Test.FCStd | handoff: 180×100×5, 4×Ø8, 15 mm furatközéppont széltávolság | REPORTED_PASS, eredeti fájl hiányzik |
| GPT_MountingPlate_Test_200x120x7 | handoff: parametrikus átméretezés, furatok követik | REPORTED_PASS |
| GPT_Hinge_180_Test | handoff: két zsanér, HingeRevolute, Pin1Fixed, Pin2Fixed, CommonBaseFixed, FixedHinge2ToBase; solver 0, nincs lebegő elem | REPORTED_PASS solver; teljes 0–180° söprés NOT_VERIFIED |
| RELAX_Assembly_v06.FCStd | korábbi megnyitásról szóló beszámoló | REPORTED_EXISTS |
| RELAX_Talca_v06.FCStd | korábbi megnyitás, érvényes szilárdtest, szerkeszthető Sketch nem igazolt | REPORTED_EXISTS |
| RELAX_Betet_v06.FCStd | korábbi megnyitás | REPORTED_EXISTS |
| relax_talca_freecad_v04_deluxe.py | handoff hivatkozás | NOT_RETRIEVED |
| RELAX_TRAY_V01.FCStd | 600 mm, Sketch→Pad→Pocket feladatbrief | NOT_VERIFIED |
| RELAX_TRAY_WOOD_V02 | 530 mm-es három szerkeszthető kontúr; 2026-10-18 Codex beszámolója szerint nem módosított fájlt/modellt | PROPOSED, NOT_VERIFIED |

A 600 mm-es v06 és 530 mm-es V02 külön változat. Az előző 400 mm-es v0.5 sem írható felül automatikusan. A v06 modellek MCP-eredete és tényleges Sketcher-szerkeszthetősége nem igazolt. Az eredeti kartonsablon fotója az október 18-i beszámolóban hiányzott.

## Repository ellenőrzés
A relax main 035b341dd308add71eb772a6391d5097b99dd34f állapotában a CAD mappákban csak README fájlok találhatók; Relax-shop main fájllistáján sem azonosítható natív CAD vagy STEP. Eredeti fájlok, hash-ek, nyers MCP naplók és tényleges ütközésvizsgálat hiányoznak. A teljes relaxágy FreeCAD szerelvényének elkészülte nem igazolt.

## Következő helyi, csak olvasási audit (Codex)
1. codex mcp list; codex mcp get freecad_ai; FreeCAD AI Workbench Start AI server szükség esetén; freecad_version, list_documents. A régi freecad szerver ne keveredjen az újjal.
2. Keressük meg az eredeti FCStd, FCMacro, SLDPRT, STEP és modellgeneráló py fájlokat, nyers futásnaplókat. Rögzítsük méretüket és SHA-256 hash-üket; ne írjuk felül.
3. FreeCAD-ben másolatot nyissunk meg; objektumtípusok, Sketcher-kényszerek, DOF, Pad/Pocket, Expression/Spreadsheet, test érvényesség, térfogat, befoglaló méret és verzió kiolvasása.
4. Zsanérnál egy szabadságfok, koaxiális tengely, megengedett érintkezési párok, adaptív 0–180° söprés, metszési térfogat és minimális távolság. Solver siker nem egyenlő ütközésmentességgel.
5. A tálcánál ellenőrizni a 600 mm-es v06 külső kontúrt és az 530 mm-es javaslatot külön; eredeti B-spline, 18 mm lemez, 300 mm egérpadfészek, kötés és maradó falvastagság. Hiányzó geometria UNKNOWN, nincs újrarajzolás.
6. Jelentés: inventory.json, audit.md, nyers logok, nézetek, eredeti fájlhash-ek; a nyilvános repositoryba csak projektgazda által publikálhatónak tekintett állományok. Helyi személyes utak és titkok kizárva.

Gyártási kiadás továbbra is BLOCKED. Nem indítunk új MCP-fejlesztést, és nem készítünk pótlólagos CAD-geometriát.
