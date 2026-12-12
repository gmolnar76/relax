> RELAX v0.1 · kutatási tervezet, nem gyártási kiadás. Hiányzó adatok: UNKNOWN; nem helyettesíthetők feltételezésekkel.

# 06. Faipari technológia és tételjegyzék

| Tétel | Anyag / vasalat | Kötés, méretezési feltétel |
|---|---|---|
| F-SIDE-L/R | 2×18 mm nyír rétegelt lemez | CNC vagy sablonmarás, folytonos oldalkontúr |
| F-LIST | 2 hordozóléc, keményfa/igazolt fa | felületi ragasztás + előfúrt csavar, kihúzás vizsgálat |
| F-SLAT | 10 legacy lamella + 20 befogó elvi mennyiség | gyártói ágyrácsléc és befogó; kiosztás ellenőrzendő |
| F-XMEM | keresztmerevítők | csap-horony, köldökcsap vagy ragasztott felfekvés, helyi csavarozás |
| F-PIVOT | csuklóoldali erősítők | laminált fa / keményfa + acél ellenlemez, átmenő csavar |
| B-RAIL | 2 háttámla-hossztartó | hosszanti szálirány, csuklózóna erősítése |
| B-XMEM | felső és alsó keresztgerenda | alakzáró keretkötés, ragasztás, rögzítés |
| B-SLAT | háttámla lamellák | darabszám és profil UNKNOWN |
| M-PIVOT | 2 koaxiális forgócsukló | acél, persely, csapbiztosítás, méretezés |
| M-DRIVE | G vagy E, nem mindkettő | villás csapok és végállás, független biztonsági megoldás |
| F-BRIDGE | monitortartó alsó híd | két oldalfalra erőátadás, acél ellenlemez, nyomatékvizsgálat |
| F-FEET | 2 első görgő + 2 hátsó talp javaslat | csavarozott lábfogadó blokk; görgőfék/stabil támasz vizsgálata |
| AUX | tálcapántok, menetes betétek, alátétek | vasalat terhelési adata és fa csomópont igazolandó |

Asztalosipari módszerek: pontos CNC/sablonmarás, lekerekített belső sarkok, lapoló vagy sekély fészkes kötés a maradó keresztmetszet ellenőrzésével; bükk köldökcsap és ragasztott illesztés kiszélesített felfekvő felületen; belső háromszögletű saroktuskó vagy csavarozható merevítőblokk. A mechanikai kazetta, lamellafogadók és lábak bonthatóak. Példajelöltek: 8 mm bükk köldökcsap, 4–5 mm faipari csavar, M8/M10 átmenő gépcsavar és nagy alátét/ellenlemez, biztosított anya, fém persely. Ezek beszerzési méretosztályok, nem kiadott kötőelem-méretek. A tényleges darabszám, hossz, furat, peremtávolság, nyomaték és csavarminőség a kötésvizsgálat eredménye. Rétegelt lemez keskeny élébe hajtott magányos csavar ne legyen kritikus teherút. Süllyesztés csak maradó falvastagság ellenőrzésével. Ragasztó: bútoripari PVAc D3, pl. KLEIBERIT 303.0 termékcsalád, gyártói felület-előkészítés és préselés szerint. D3 vízállósági osztály nem statikai minősítés. Forrás: [USDA Wood Handbook, fastenings](https://research.fs.usda.gov/treesearch/62253), [Metsä Wood Birch](https://www.metsagroup.com/metsawood/products-and-services/products/birch-plywood/metsa-wood-birch/), [KLEIBERIT](https://www.kleiberit.com/en/industries/furniture/laboratories).

Számítási példa: egyszerűen megtámasztott téglalap lamella, L=650 mm, b=70 mm, h=25 mm, E=9000 N/mm² feltételezett modulus, középső P=500 N pontteher. I=b·h³/12; M=P·L/4; σ=M/(b·h²/6)=11,14 MPa; δ=P·L³/(48·E·I)=3,49 mm. Ez nem megengedett terhelés, nincs összevetve hiteles anyagjellemzővel, nem modellezi a befogó rugalmasságát és nem minősíti a lamellát. A tényleges ellenőrzésben a lokális terhelés, tartós alakváltozás, szálirány, keresztmetszet, többtengelyű vázterhelés és csomóponti kiszakadás is szerepeljen.
