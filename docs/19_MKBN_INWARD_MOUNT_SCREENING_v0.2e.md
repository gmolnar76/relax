# RELAX v0.2e – alsó gázrugó-bekötés befelé tolásának vizsgálata
2026-12-13. TEST_ONLY. A v0.2d D1 jelölt az alap, nem gyártási méret. Befelé = +X, láb felé; Y=0 változatlan. Alsó A=(x,-300); felső B=325*(cosθ,sinθ)-40*(sinθ,-cosθ); θ=100..160°, 0,1°; M=-9,81*17,8*cosθ. L=|B-A|, p=(Bx*Az-Bz*Ax)/L. S=190 mm, F1=525 N, rugótényező 1,5, Lext=129+2,63*S=628,7; Lcomp=Lext-S=438,7. A 60 mm végcsatlakozó-többlet továbbra is feltételezés. F=F1*(1+0,5*(Lext-L)/S), nettó nyomaték F*p/1000-M. Fneed=M/(p/1000) csak p>0 esetén. Nem gyári erőgörbe. 
## Változatlan rugó
11 bekötési pont, 601 állapot/pont. A 10 mm tartalék saját előszűrési kritérium. Negatív kinyúlási tartalék esetén az adott konfiguráció teljes szögtartománya fizikailag nem teljesíthető; a geometriai erőigény ettől még összehasonlítható, az extrapolált rugóerő nem valós.
| X mm | p 100° mm | Fneed 100° N | Fneed 160° N | kinyúlási tartalék mm | összenyomási tartalék mm | nettó tartomány Nm |
|---:|---:|---:|---:|---:|---:|---|
|-65|79,98|379,11|737,59|14,81|13,09|-13,82…13,31|
|-50|72,22|419,84|759,98|13,87|21,69|-19,78…8,98|
|-40|67,04|452,30|775,48|13,05|27,60|-23,76…6,08|
|-25|59,26|511,66|799,61|11,51|36,73|-29,70…1,73|
|0|46,33|654,53|842,15|8,14|52,59|-39,47…-5,48|
|25|33,48|905,74|887,65|3,79|69,18|-48,99…-12,57|
|50|20,77|1459,58|936,15|-1,52|86,44|nem teljesíthető|
|75|8,27|3665,79|987,73|-7,77|104,30|nem teljesíthető|
|90|0,89|34207,13|1020,19|-11,96|115,29|nem teljesíthető|
|100|-3,98|holtpontra kerül/irányváltás|1042,47|-14,98|122,71|nem teljesíthető|
|150|-27,58|irányváltás|1161,86|-34,16|160,96|nem teljesíthető|
0,1 mm-es helyrács, 601 szögmintával: geometriailag legalább 10 mm mindkét végálláson, p>0: x=-70,5…-12,9 mm. Ez nem igazolt funkcionális vagy szerelési tartomány. Az eredeti -65-től befelé kb. 52 mm geometriai mozgástér. 100°-nál elméleti holtpont x=91,814 mm; efölött megfordul az aktuátor nyomatékiránya az adott állásban. 
## Alternatív rugóméretezés, változatlan felső pont
S=175..240/5 mm, F1=450..1200/25 N, feltétel 10 mm végállástartalék és p>0; a legnagyobb abs nettó nyomaték minimalizálása. Nem globális optimum, a végcsatlakozó és a rugótényező feltételezett. 
| X mm | S mm | F1 N | összenyomási / kinyúlási tartalék mm | max abs nettó Nm | üres max emelőnyomaték Nm |
|---:|---:|---:|---|---:|---:|
|-25|205|575|12,28 / 50,96|13,90|147,65|
|0|210|625|19,99 / 60,74|14,54|151,06|
|25|225|650|12,13 / 95,84|17,02|151,18|
|50|235|700|13,09 / 116,83|19,90|154,81|
Ezek csak számított egyedi gyártási jelöltek. A hosszabb névleges löket növeli a katalógus beépítési hosszát, és az eredeti próba szerelési terén túlmutathat. A nagy kinyúlási tartalék nem előny önmagában. A kioldott üres támla felcsapódási kockázata nem megoldott. A kisebb p az adott terheléshez nagyobb axiális reakciót és csomóponti terhelést kíván; ideális csuklós bekötésnél nem jelent oldalirányú dugattyúrúd-terhelést. A belső gáznyomás nem következik közvetlenül a geometriai erőigényből. Középső fix keresztmerevítő, valódi csatlakozók, padló és rugóslécek mozgási terének vizsgálata szükséges. A -50…-25 mm helytartomány érdemes továbbvizsgálni; ha a keresztmerevítőnek a forgástengely alá kell esnie, 0 mm / 625 N / 210 mm alternatíva; gyártó igazolása szükséges. Gyártási kapu BLOCKED.
