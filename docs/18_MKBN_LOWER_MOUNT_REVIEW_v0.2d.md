# RELAX v0.2d – alsó MKBN bekötési pont felülvizsgálata
2026-12-13. TEST_ONLY, nem rendelési vagy gyártási kiadás. A v0.2c forrása docs/17_MKBN_INTEGRATION_v0.2c.md. A „kijjebb” értelmezése hátrafelé (-X), Y=0 változatlan. Az alsó pont nem kerül oldallapra. Minden koordináta a forgástengelyhez képest.
## Módszer
A=(ax,-300), B= r*(cosθ,sinθ)-b*(sinθ,-cosθ). θ=100..160°, 0,1° lépés. L=|B-A|, p=(Bx*Az-Bz*Ax)/L. M=-9,81*17,8*cosθ. Lext=69+2,63*S+60, Lcomp=Lext-S; +60 mm hipotetikus végcsatlakozóhossz, gyártói igazolás hiányzik. F=F1*(1+0,5*(Lext-L)/S), T=F*p/1000; nettó T-M. A 10 mm-es végállási tartalék saját geometriai előszűrési kritérium, nem gyártói előírás. A padló Z=-350 próbaérték, alsó csapközép 50 mm-rel feljebb. A konzol, kioldófej, bowden hajlítási sugara, csavarok és valódi faváz még nincsenek modellezve.
## Változatlan felső pont és rugó
r=325, b=40, S=195, F1=550 N; 10 alsó X hely × 601 állapot. Lext=641,85, Lcomp=446,85.
| Hátranyúlás mm | Lmin mm | Lmax mm | Használt löket mm | Összenyomási tartalék mm |
|---:|---:|---:|---:|---:|
|50|460,389|614,827|154,438|13,539|
|65|451,786|613,891|162,105|4,936|
|75|446,239|613,470|167,231|-0,611|
|85|440,849|613,212|172,364|-6,001|
|100|433,071|613,131|180,060|-13,779|
|125|420,976|613,810|192,834|-25,874|
|150|410,051|615,505|205,454|-36,799|
|175|400,391|618,207|217,816|-46,459|
|200|392,089|621,903|229,814|-54,761|
|250|379,902|632,203|252,301|-66,948|
Negatív tartalék: a hipotetikus rugó nem érheti el a kért szöghelyzetet. Ezen pontok erőmodellje fizikailag nem használható. Az alsó pont hátrahúzása növeli a nyomatéki kart, nem bizonyít jobb ergonómiát vagy szerelhetőséget. A háttámla referenciasíkjától számolt minimális 26 mm-es kapszulahézag az eredeti B geometriával nem javul; a tényleges kerettel nem összevethető.
## Új jelöltek
Korlátozott rácskeresés: ax=-65,-75,-85,-100,-125,-150; r=300..355/5; b=30..60/5; S=175..220/5; F1=350..600/25; z=-300 fix. Mindkét végállásban legalább 10 mm, p>0; cél a legnagyobb abszolút nettó nyomaték csökkentése. A -100,-125,-150 helyekhez a megadott rácson nem találtunk megfelelő geometriai jelöltet. Nem globális optimalizáció.
| Jelölt | A X | r | b | S | F1 | Lmin–max | tartalék össze/ki | nettó Nm | üres max Nm |
|---|---:|---:|---:|---:|---:|---|---|---|---:|
| v0.2c | -50 |325|40|195|550|460,39–614,83|13,54/27,02|-12,48…12,15|148,19|
| D1 | -65 |325|40|190|525|451,79–613,89|13,09/14,81|-13,82…13,31|145,36|
| D2 | -75 |325|30|190|525|452,31–614,95|13,61/13,75|-13,65…13,38|145,71|
| D3 | -85 |340|30|195|500|458,83–629,64|11,98/12,21|-13,72…14,39|144,57|
D1 minimális változtatás, D2 további 10 mm-rel hátrább és 10 mm-rel kisebb felső hátsó offset; D3 hosszabb felső kar. D2/D3 esetében az idealizált referenciasíkhoz mért hengerhézag felső végén 16 mm-re csökken (b-14); nem valódi kerethézag. Üres támla jelentős felcsapódási kockázata megmarad. A 525 N egyedi ajánlati próbaérték, nem igazolt raktári alkatrész. A kioldó szabad hozzáférése, tengelyirányú mozgás, konzol teljes forgási tartománya és padlóhézag valós 3D geometriával ellenőrizendő. Fix keresztmerevítő és csuklós bekötés, nem lamella. D1 először vizsgálandó, D3 csak ha szerelési hely miatt szükséges. A végleges alsó koordináta UNKNOWN. A v0.2b hátsó támasz stabilitása nem módosul igazoltan. Gyártási kapu BLOCKED.
