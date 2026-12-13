# RELAX v0.2b – merev, együtt forgó háttámlakeret és stabilitási változatok
2026-12-13. PROPOSED / TEST_ONLY. A v0.2a kanonikus elveit pontosítja, nem végleges CAD vagy gyártási kiadás. A háttámla belsőleg merev, zárt keret, amely a rugalmas bükk rugósléceket közrefogja, és a két koaxiális oldalsó csuklón egyetlen egységként mozog. Nincs fix hátsó felnyúló ív. Egy középsíkbeli blokkolható gázrugó külön teherhordó keresztgerendákhoz kapcsolódik. A gázrugó rúdja nem oldalirányú vezető vagy csavarodásgátló. A fix oldalfal és a teljes söpört tér nem fedheti egymást a tervezett csatlakozáson kívül.
## A/B/C elrendezések
A: zárt, 18 mm rétegeltlemez keret, merev felső/alsó sarokcsomópontok, önálló 18 mm lapból élére állított gázrugótartó. B: azonos elv, helyileg két 18 mm-es lemezből összedolgoztatott 36 mm-es bekötőgerenda, helyi csuklóerősítés, merev nyomatékátadó keretkötések. C: 18 mm lapokból épített zárt dobozszelvényű bekötőgerenda, nyomatékátadó végcsomópontokkal; tömeg és helyigény nagyobb. A pontos kontúr, sarokcsomópont, kötőelem, ragasztó, csap, keresztmetszet, mélység, darabszám, és a háttámla alakja UNKNOWN. A rugóslécek nem teherhordó keresztmerevítők. A B az első vizsgálandó prototípus-jelölt, nem elfogadott terv. Mindháromnál a gerenda a rugóslécek lehajlási térén kívül legyen. A merevítés nem nyúlhat a fix vázba döntéskor.
## Keresztgerenda összevetése
985 N középső keresztirányú próbaerő a korábbi 80 kg-os G modell 1,5-szeres egyensúlyi erőértékéből kerekítve. Nem igazolt tényleges maximális blokkolóerő. A teljes erőt egy hajlítási irányba alkalmazzuk, egyszerű kéttámaszú gerenda, L=650 mm, E=6000 MPa, feltételezett sűrűség 680 kg/m³. A/B téglalap b=18/36, h=90; C külső 90×90, fal 18; tökéletes együttdolgozás, azonos effektív E. I=A/B b*h³/12, C=(90⁴−54⁴)/12. sigma=P*L*45/(4I); delta=P*L³/(48EI). Csak a bekötőgerenda modellje, NEM teljes keret csavarodása.
| Változat | I mm⁴ | Hajlítófeszültség MPa | Lehajlás mm | Egy gerenda becsült tömege kg |
|---|---:|---:|---:|---:|
| A | 1093500 | 6,587 | 0,859 | 0,716 |
| B | 2187000 | 3,293 | 0,429 | 1,432 |
| C | 4758912 | 1,514 | 0,197 | 2,291 |
B felezi a gerenda számított lehajlását, C kb. 77%-kal csökkenti A-hoz képest. A tényleges keret rácsszerű deformációja, csavarodási szöge, ragasztások, konzolcsavarok, nyírás, csuklófurat, lemez rétegiránya és helyi feszültségei BLOCKED. B/C együttdolgozását igazolni kell. Az erő tényleges iránya és a keresztgerenda másik hajlítási iránya/torziója külön vizsgálandó.
## Aszimmetrikus terhelés
Korábbi 50 kg effektív felsőtest, 300 mm oldaleltérés, 1,5 szemléltető szorzó: 220,725 Nm külső hossztengely körüli nyomaték; szélsőséges teljes 80 kg ugyanott: 353,16 Nm. Ezek terhelési igények, nem igazolt teherbírás. A keret sarkainak merevségét és a két csukló koaxiális vezetését együtt kell modellezni. Gázrugót nem terheljük oldalra.
## Hátsó talajérintkezés
v0.2a tömegek változatlanok: fix 30 kg X550; támla 8 kg X350*cosθ; felsőtest 50 kg X300*cosθ; alsótest 30 kg X400. Szélsőséges külön próba: teljes 80 kg X=-500. 100–160°/0,1°; 4 hátsó támaszhely × 601 szög × 2 terhelés = 4808. Pozitív M visszaállító; a hátsó támasz X koordinátája a forgástengelyhez viszonyítva. 150 Nm külső zavaró nyomaték saját szemléltető eset, nem szabvány.
| X mm | Normál min Nm | Szélsőséges min Nm | Szélsőséges mínusz 150 Nm |
|---:|---:|---:|---:|
| -150 | 289,135 | -82,709 | -232,709 |
| -250 | 404,893 | 33,049 | -116,951 |
| -350 | 520,651 | 148,807 | -1,193 |
| -450 | 636,409 | 264,565 | 114,565 |
Alacsony, fix vázhoz kötött hátrafelé nyúló támasz jelölt, nem a támla útjába nyúló oldalív. A -450 mm csak vizsgálati pont, a talajérintkezés tényleges helye és a szelvény söpört térrel való metszete UNKNOWN. A támasz hátranyújtása önmagában az oldalirányú stabilitást nem javítja. Az új támasz és gerenda saját tömege nincs átvezetve a proxyban, a tényleges tömegközéppont és csúszás vizsgálata szükséges.
## Fizikai validálás
BS EN 1022:2023, ülőbútorok stabilitási vizsgálata, 110 kg-ig; https://knowledge.bsigroup.com/products/furniture-seating-determination-of-stability-1 . BS EN 13759:2012, döntőmechanizmusok tartóssági vizsgálata: https://knowledge.bsigroup.com/products/furniture-operating-mechanisms-for-seating-and-sofa-beds-test-methods . Az alkalmazhatóságot termékbesorolás alapján kell tisztázni; a jelen proxy nem szabványteszt. Szakemberrel rögzített próbasúlyok, elmozdulás- és szögmérés, csuklóterhelés, merevítő/lamella hézag, hátsó és oldalsó billenés, ciklikus terhelés. A 80 kg alapfelhasználó, nem maximális terhelhetőség. 110 kg érzékenységi próba később külön. Nincs fizikai mérés, nincs FEA, nincs 3D ütközésigazolás. Gyártási kapu BLOCKED.
## Reprodukció
node tests/relax_v02b_backframe.cjs ; ugyanaz a JS számítás futott a jelen auditban, külön Node futás nem történt. 4813 számított eset összesen, nem fizikai tesztek.
