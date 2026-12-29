# RELAX D1 – alapváz és karfa mechanika v0.5

> **2026-12-29 – AKTÍV KARFAÁG:** az integrált kétfalú, dupla vezetőszáras, blokkolható rugós, egypántos v0.3 modell követelményeit a [v0.6 mérnöki kánon](22_ARMREST_MECHANISM_v0.6.md) és a `params/master.json` `armrest_integrated_v03` szakasza kezeli. Az alábbi karfamechanikai rész történeti (LEGACY); az alapváz adatai változatlanok. G0 felhasználói jóváhagyásra vár; gyártás BLOCKED.

Állapot: követelmények + TEST_ONLY konstrukciós jelöltek; nem gyártási engedély. A 30 mm fix oldalfal felülírja a korábbi 18 mm fix oldalfal előírást; a háttámla és egyéb elemek vastagsága külön kezelendő.
## Alapadatok
Fix hossz 1400, háttámla 700, belső szélesség 600, külső 660, vázmagasság 370 mm. Tálca 500×220×18, széles vége térd felé. Két tükrözött, önálló karfa. Központi blokkolható háttámla-gázrugó. Gamer modulok később.
## Karfa
Külső függőleges pánt, L alakú tartó; erre hátulról rácsúszó ívelt kétoldalas konzol, hosszirányú rögzítéssel és kihúzásgátlóval. Tálca alján hosszirányú 18 mm fa vezetőszár, függőleges mozgás a két konzololdal között. Konzol 420×150 mm próba. Oldalak 8/10/12/15/18 mm jelöltek; első vizsgálat 12 mm nyír. Névleges teljes szélesség 34/38/42/48/54 mm, hézag nélkül. L-kar és függőleges szár vezetőtereit el kell különíteni. Végállás és kiesésgátló szükséges.
## Pántjelöltek
Häfele 926.90.203 102×76×3, csukló Ø14, két golyóscsapágy: https://files.hafele.co.uk/catalogfiles/www/16a3-18.pdf
Häfele 926.88.110 100×75, bronzpersely: https://files.hafele.co.uk/catalogfiles/www/135-90.pdf
Tai Sam HGS-200-2 75×75, T6, ØD8, M6: https://www.taisamhardware.com/en-US/p1339-hgs-200-series-heavy-duty-stainless-steel-butt-hinge
Ajtóterhelési adat nem karfa teherbírás. Átmenő csavar, belső teherelosztó lemez, tömör kivágásmentes rögzítési zóna. Pánt X15 Z250 Y külső kiállás 0 és furatosztás 90×30 kizárólag régi próbaadat; valós tengelyeltolás és furatkoordináták a kiválasztott pánt CAD/gyártói rajzából. Nem fúrható még.
## Magasságrögzítés A
Függőleges hosszlyuk a szárban, átmenő M8 jelölt csavar, nagy nyomólapok, kézi állítható szorítókar. A körfurat nem biztosít folyamatos csúszást. Hosszlyuk gyengíti a szárat; maradó keresztmetszet, furatnyomás, repedés ellenőrzendő. Pozitív alsó végállás és opcionális indexelt retesz.
## Magasságrögzítés B
Ép, furatmentes szár, egyik konzololdalon vezetett külön nyomólap, menetes fém betétbe dolgozó M8 jelölt állítható kar; csavar nem közvetlenül a fát nyomja. Ellenoldal merev. Kopás, súrlódás, kúszás, megcsúszás vizsgálata. Pozitív kiesésgátló és terhelés alatti süllyedést megakadályozó mechanikus retesz. Első prototípus-jelölt B, nem jóváhagyott.
## Tesztkapuk
Valós pánt CAD, pontos oldalfalkontúr, kárpitburkolat, L-kar keresztmetszet és vezetőhézag, rögzítési zóna, teljes 0–90 fok nyitás és háttámla 100–160 fok, teljes magasság/hosszirányú állítás, furatperemek, csavar kihúzás/nyírás, fa nyomás, konzol hajlítás/csavarás, szorítócsúszás, ciklikus terhelés és teljes ágy borulás. 100 N és 300 N próbaerő 0.4 m karon 40 és 120 Nm; nem minősített terhelések. Korábbi 18 mm oldalfal számításokat nem szabad 30 mm-es kész konstrukció igazolásaként kezelni. Nincs FEA vagy fizikai próba.
