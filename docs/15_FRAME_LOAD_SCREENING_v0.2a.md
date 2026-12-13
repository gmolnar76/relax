# RELAX v0.2a – 80 kg-os előzetes stabilitási és teherbírási vizsgálat
2026-12-13. TEST_ONLY. Nem fizikai mérés, nem végeselemes vizsgálat, nem gyártási kiadás. A 14_WOOD_FRAME_CANONICAL_v0.2a.md elveit nem módosítja. 80 kg a projektgazda által megadott alapfelhasználó, nem igazolt maximális terhelhetőség. Minden új geometria és anyagmodulus próbaadat.
## Modell és feltételezések
X lábirány, Y keresztirány, Z fel. Forgástengely O. 100–160°/0,1°; felhasználó 50 kg effektív felsőtest a tengelytől 300 mm-re a háttámla mentén, 30 kg alsótest X=400. Fix váz 30 kg X=550, háttámla 8 kg a tengelytől 350 mm-re. Támaszpoligon X=-150…1320, Y=±350. A szélesség, tömegek, tömegközéppontok és támaszok nincsenek visszamérve. Nincs monitor vagy karfa. g=9,81.
## T01 teljes ágy
601 szög × 3 oldaleltérés (0, 200, 300 mm), 1803 számított statikus állapot. Xcg=Σmi xi/Σmi, Ycg hasonló. Hátsó visszaállító nyomaték = gΣmi(xi+150)/1000; oldalsó = gΣmi(350-yi)/1000. Legkisebb hátsó mindhárom esetben 289,135 Nm; oldalsó 405,153 / 248,193 / 169,713 Nm. Pozitív a feltételezett támaszpoligonra, nem megfelelőségi PASS. Külön hibamód: 80 kg teljes tömeg X=-500 mm-en, 160°, csak a váz tömegével együtt: -82,709 Nm hátsó visszaállító nyomaték, FAIL (hipotetikus, nem normál fekvés). Hátsó támaszhelyet és be-/kiszállást vizsgálni; ne kerüljön a támla söpört terébe. Gördülés, lejtő, dinamikus hatás, tényleges támaszpontok NOT_RUN/BLOCKED.
## T02 háttámla csavarodása
50 kg effektív felsőtest, 1,5 szemléltető terhelési szorzó (nem szabvány), 650 mm csuklótávolság. P=50*9,81*1,5=735,75 N. Oldaleltérés e=0/200/300 mm; hossztengely körüli külső nyomaték P*e/1000 = 0/147,15/220,725 Nm. A két oldaltartó egyszerűsített, önálló, függőleges reakciómodelljében R=P/2±P*e/650: 367,875/367,875; 594,260/141,490; 707,452/28,298 N. Nem tényleges csuklóerő: a gázrugó függőleges komponense, a keret önsúlya, csuklógeometria és egyéb erők nincsenek benne. Középső gázrugó nem csavarodásgátló. Merev felső/alsó keresztgerenda, nyomatékátadó keretkötés, koaxiális perselyes kétoldali csukló szükséges. A merevség/tényleges csavarodási szög BLOCKED.
## T03 középső gázrugó
Korábbi G proxy középsíkban, A=(-350,-220), B=250(cosθ,sinθ), L=|B-A|, u=(B-A)/L, p=-(Bx*uz-Bz*ux), M=-g*(50*0,30+8*0,35)*cosθ; F=M/(p/1000). 601 állapot. F=176,754…656,390 N; löket 231,519 mm; 1,5-szörös felső próbaérték 984,585 N. Ez szükséges egyensúlyi tengelyerő, nem rendelhető rugóerő vagy igazolt blokkolóerő. A negatív X-es fix A ponthoz hátsó merevítő kellene; ez ütközésileg még nem igazolt, nem elfogadott. Helyzetfüggetlen merev blokkolás, megfelelő blokkolási irány, gyártói hossz, erőgörbe, kioldási dinamika és tartócsapok szükségesek. Oldalirányú erőt a keret visel, nem a dugattyúrúd. Gázrugó bekötő keresztmerevítő külön méretezendő, nem rugósléc. Gyártó: https://www.stabilus.com/products/lockable-gas-springs/bloc-o-lift-and-kombi-lift
## T04 könnyített oldalfal
Idealizált 18×300 mm próbaszelvény, 1200 mm támaszköz, E=6000 N/mm² feltételezett effektív modulus, 1736,37 N középső pontterhelés egy oldalon (80+38 kg teljes tömeg ×1,5×g). Középen h magas kivágás, I=18*(300^3-h^3)/12; M=P*1200/4; sigma=M*150/I; delta=P*1200^3/(48*E*I).
| h mm | Helyi területcsökkenés | I marad | névleges MPa | lehajlás mm |
|---|---|---|---|---|
|0|0%|100%|1,929|0,257|
|100|33,3%|96,3%|2,004|0,267|
|140|46,7%|89,8%|2,148|0,286|
|200|66,7%|70,4%|2,742|0,366|
Csak idealizált hajlítási keresztmetszet, tökéletes együttdolgozással; nyírás, nyílássarkok feszültségkoncentrációja, kihajlás, csuklófurat, ragasztás, oldalirányú hajlítás, ciklikus terhelés, valódi kontúr és anyag ortotrópiája nincs modellezve. A 100–140 mm csak jelölt a 300 mm próbaszelvényre; helyi területcsökkenés nem teljes váz tömegmegtakarítása. Kritikus bekötési zónákban nincs könnyítés igazolásig. Gyártói referencia: https://www.metsagroup.com/metsawood/products-and-services/products/birch-plywood/metsa-wood-birch/
## T05 rugalmas fa ágyrácsléc
Valódi ipari ívelt bükk rétegelt rugósléc jelölt, 53×8 mm kereskedelmi méret létezik: https://bedslats.co.uk/products/53mm-x-8mm-beech-sprung-bed-slats . Nem igazolt teherbírású alkatrész a RELAX-hoz. Egyenes, egyszerűen megtámasztott próbaléc: b=53, L=650 mm, h=8/10/12 mm, E=10000 N/mm² feltételezés; középső P=100/200/300 N; I=b*h^3/12, sigma=P*L*h/(8*I), delta=P*L^3/(48*E*I).
|h mm|100 N MPa/mm|200 N MPa/mm|300 N MPa/mm|
|---|---|---|---|
|8|28,74 / 25,30|57,49 / 50,60|86,23 / 75,90|
|10|18,40 / 12,95|36,79 / 25,91|55,19 / 38,86|
|12|12,78 / 7,50|25,55 / 14,99|38,33 / 22,49|
Nagy lehajlásnál a lineáris modell pontatlanná válik; nem törési jóslat. Gyári ívelés, befogó, gyártói erő-lehajlás görbe, lécszám és terheléseloszlás szükséges. 80 kg összes súlya 784,8 N; 10 léc egyenletes átlag 78,48 N volna, de a lokális terhelés nem egyenletes és a háttámla lécei külön számítandók. 10 fix léc legacy, kiosztás nem elfogadott. 10–12 mm méretosztály csak további vizsgálati jelölt; valódi rugalmas lécek és befogók próbája kell, nem merev keresztbordák helyettesítése.
## Következő kapu
Mért támaszpontok, szelvénykontúr, actual plywood adatlap és csuklók, gyári rugósléc és gázrugó adatlap, 3D ütközés, csavarodás és csomópontok vizsgálata. Szakemberrel fokozatos, rögzített súlyos, szimmetrikus és aszimmetrikus, helyi terhelési és ciklikus vizsgálat, ember csak az ellenőrzések után. EN 1725 / EN 12520 / EN 1022 / EN 13759 alkalmazhatósága külön tisztázandó. Gyártási kapu BLOCKED. Az eredeti skicc SVG-je és natív CAD nem szerepel a jelenlegi main fájllistában, korábbi feltöltésük nem igazolt. 1803+601+3+4+9=2420 számított állapot/eset, plusz külön hátrabillenési eset. A fenti képletek és bemenő adatok alapján reprodukálható.
