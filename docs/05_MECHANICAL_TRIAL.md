> RELAX v0.1 · kutatási tervezet, nem gyártási kiadás. Hiányzó adatok: UNKNOWN; nem helyettesíthetők feltételezésekkel.

# 05. Lefuttatott mechanikai próba – nem végleges geometria

TEST_ONLY: síkbeli merevtestmodell. A csukló O=(0,0), a fix A és mozgó B koordinátái mm-ben az XZ síkban. G: A=(-350,-220), B=250(cosθ,sinθ), közvetlen hátsó gázrugó. E: A=(550,-80), B=-220(cosθ,sinθ), alsó emelőkaros nyomóaktuátor. A negatív X irányú G bekötéshez külön hátsó fix váznyúlvány kell, amely még nincs definiálva. Modellterhelés: 75 kg háttámlára jutó effektív tömeg 300 mm-en, 8 kg háttámla 350 mm-en, g=9,81 m/s². Ezek nem antropometriai mérések és nem a kész ágy tömegei.

Számítás: L=|B−A|; u=(B−A)/L; p=−(Bx·uz−Bz·ux), mm-ben; M=−g·(75·0,30+8·0,35)·cosθ, Nm; F=M/(p/1000). A pozitív p nyomó aktuátorral emelő irányt jelent. Az elvégzett söprés 100–160° között 0,1° lépéssel, 601 állapot/mechanika, összesen 1202 állapot. A számítás kvázisztatikus; súrlódás, gyorsulás, kárpit, gyártási eltérések és valós testgeometria nélkül.

| θ | G hossz mm | G erő N | E hossz mm | E erő N |
|---|---:|---:|---:|---:|
| 100° | 558,0 | 251 | 529,7 | 197 |
| 120° | 491,1 | 590 | 453,7 | 587 |
| 140° | 412,4 | 797 | 386,4 | 1143 |
| 145° | 391,3 | 835 | 372,7 | 1378 |
| 160° | 326,5 | 933 | 343,3 | 3223 |
| Szükséges geometriai löket | 231,5 | — | 186,4 | — |

G: minimális nyomatéki kar 171,6 mm; E: 72,4 mm. Mindkettő pozitív marad a mintavételezésben. G szükséges kiegyensúlyozó erő 251–933 N, ezért állandó nagy erejű gázrugó nem kiegyensúlyozott minden helyzetben; az üres háttámla még kisebb ellennyomatékot ad. E: 160°-nál a 3223 N már megközelíti a LA10 névleges maximumát; szemléltető 1,5-szörös terhelési tartalék esetén 4834 N, tehát a LA10 ebben a mintában nem megfelelő 160°-ig. Ez nem szabvány szerinti biztonsági tényező. A 6000 N osztály jelölt, nem jóváhagyott. 145°-nál ugyanezzel a mintatartalékkal 2067 N; a 145°-ig korlátozott munkapozíció vagy új emelőkar-geometria érdemes vizsgálatra. A löketet végállási tartalékkal, tényleges csaptávolság szerint kell kiválasztani; 186,4 mm geometriai igény nem azonos a rendelhető lökettel.

Egyszerűsített ütközéspróba: 25 mm sugarú állandó burkoló az A–B szakasz körül, próba padlósík Z=−300 mm, E esetén a teljes felső határsík Z=−45 mm. Legkisebb számított padlóhézag G 55,0 mm, E 58,3 mm. E felső síktól mért legkisebb hézaga 5,24 mm. Ez a próba nem tartalmazza a motorházat, csatlakozófüleket és a tényleges keresztbordákat. Belső előzetes 15 mm-es szerkezeti hézagcélhoz az E minta FAIL; a 15 mm nem ujjvédelmi előírás. G és a hátsó váz közötti tényleges hézag BLOCKED. Teljes 3D ütközés, dinamikus terhelés és használat: NOT_RUN.
