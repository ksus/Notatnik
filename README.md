# Drzewko — notatnik drzewiasty (PWA)

Notatnik w formie drzewa / mapy myśli. Czysty HTML + CSS + JavaScript, bez budowania (dołączone biblioteki mapy myśli leżą w `lib/`).
Działa offline, zapisuje dane lokalnie na urządzeniu, eksportuje i importuje pliki `.md`
eksportuje mapę myśli do SVG, PNG i HTML oraz sformatowany widok notatek do HTML.


## Instalacja na telefonie

- **Android (Chrome):** menu ⋮ → *Zainstaluj aplikację* (lub przycisk w Ustawieniach → *Aplikacja i dane*).
- **iPhone (Safari):** Udostępnij → *Do ekranu początkowego*.

## Obsługa

- Dolny pasek dodaje wpisy. Pole rośnie razem z tekstem (do 4 wierszy, potem się przewija); **Enter** dodaje wpis. Gdy wybrana jest notatka, nad polem pojawia się wiersz „↳ tytuł” z poziomem (`-`, `--`, `---`…) i przyciskami zmiany poziomu. Po dodaniu nowego tematu (notatki głównej) kolejne wpisy domyślnie trafiają pod niego — wyłączysz to w Ustawieniach → *Dodawanie i udostępnianie*.
- **Notatka głosowa:** gdy pole jest puste, przycisk po jego prawej stronie to mikrofon (jak w komunikatorach); po wpisaniu tekstu wraca „＋”. Dotknij mikrofonu, mów (do 5 min), potem ✓ — dźwięk idzie do Gemini, który go zapisuje i redaguje (bez „yyy”, z poprawioną interpunkcją i odwołaniami biblijnymi). Jeśli wybrana jest notatka („Dodajesz pod: …”), wynik trafia do niej jako podwęzły. Bez wybranej notatki możesz wskazać cel głosem na początku nagrania (np. „dodaj do kazania niedzielnego, …”) — Gemini dostaje wtedy same tytuły notatek głównych (bez treści i bez tych z tagiem `#poufne`) oraz nazwy istniejących tagów i dobiera pasującą notatkę (można to wyłączyć: Ustawienia → Zdjęcia i AI → *Wskazywanie celu głosem i dopasowanie tagów*; wtedy do Google idzie samo nagranie); gdy nie wskażesz celu, powstaje nowa notatka. Zawsze najpierw podgląd z listą „Dodaj do:”, w której można zmienić cel, i z tekstem do poprawy. Wpisy dodane głosem mają małą ikonkę mikrofonu. W nagraniu możesz też użyć komend: „zadanie …” / „do zrobienia …” (wpis dostaje znacznik `[ ]`), „tag kazanie” (tag notatki głównej, dopasowany do istniejących) i „ulubione”. Tagi i gwiazdkę widać w podglądzie i można je poprawić; dotyczą notatki głównej (nowej albo tej, do której wpis trafia).
- **Usunięte:** Menu (⋯) → *Usunięte*. Usunięta notatka (z podwęzłami) trafia tam na 30 dni; stamtąd możesz ją przywrócić (do dawnego rodzica, a jeśli go nie ma — jako notatkę główną), usunąć na zawsze albo opróżnić całość. „Cofnij” tuż po usunięciu nadal działa. Kosz zapisuje się razem z notatkami, ale nie wchodzi do kopii zapasowych ani eksportu `.md`. Wymaga klucza Gemini (Ustawienia → Zdjęcia i AI); dźwięk wysyłany jest do Google, więc przy notatkach z tagiem `#poufne` nagrywanie jest wyłączone. Po błędzie sieci nagranie można ponowić z komunikatu, bez dyktowania od nowa.
- Przyciski `⇤` / `⇥` nad polem zmieniają poziom nowego wpisu (na komputerze: **Tab** / **Shift+Tab**),
  dzięki czemu mapę myśli wpisuje się bez odrywania się od klawiatury. Okrągły przycisk **＋** przy polu dodaje wpis.
- Przycisk **＋** przy notatce dodaje do niej podwęzeł (bez wchodzenia w nią).
- Rozwijanie: dotknij dużej lewej kolumny wiersza (strzałka ˅ / ›) albo licznika „+3” przy zwiniętej gałęzi. Dotknięcie samego tekstu zawsze otwiera edycję.
- **› w wynikach wyszukiwania:** każdy wynik (po słowie lub tagu) ma przycisk **›**. Przy notatce z podgałęziami wchodzi w jej wątek, przy wpisie bez podgałęzi otwiera wątek jego rodzica (razem z sąsiednimi wpisami, a szukany wpis zostaje na chwilę podświetlony). Wejście zamyka wyszukiwanie.
- **Wejście w notatkę (widok wątku):** strzałka **›** w lekko szarym kółku po prawej (przy notatkach z podgałęziami), **przytrzymanie przycisku +** (ok. 0,5 s; wchodzi też w pusty wątek notatki bez podgałęzi) albo przycisk **„Wejdź w wątek”** w oknie edycji pokazuje tylko tę notatkę i jej podgałęzie — z nagłówkiem, ścieżką „Wszystkie › … ›” i przyciskiem **←** u góry. Wyjście: ←, dotknięcie wybranego poziomu w ścieżce, „wstecz” w telefonie lub **Esc** na komputerze. W widoku wątku pasek dodawania domyślnie dodaje pod bieżącą notatką (⇤ nieaktywne na jej poziomie). Wyszukiwanie zawsze przeszukuje cały notatnik. Po ponownym uruchomieniu aplikacji wracasz do widoku „Wszystkie”.
- **Rozwijanie i zwijanie w widoku wątku:** przycisk ze strzałkami przy tytule (pojawia się, gdy notatka ma zagnieżdżone gałęzie) rozwija wszystkie podwęzły albo — gdy wszystkie są rozwinięte — zwija je. To samo robi **przesunięcie palca w bok po nagłówku wątku** (tytuł, ścieżka i tagi): w prawo = rozwiń wszystko, w lewo = zwiń wszystko. Ruch w pionie nadal tylko przewija listę, a dotknięcie tytułu otwiera edycję. Dotyczy tylko bieżącej notatki i jej potomków.
- **Polecenia dla AI (`@ai`):** w polu „Nowa notatka” wpisz np. `@ai napisz listę składników na bagietkę wraz z przepisem` albo `@ai ćwiczenia na wzmocnienie mięśni core` i zatwierdź (Enter / ＋). To samo głosem: nagraj notatkę zaczynając od słowa „AI” („AI, napisz…”). Odpowiedź modelu (drzewo punktów) pojawia się w **podglądzie do poprawy** z wyborem miejsca (pod wybraną notatką albo nowa notatka główna); dopiero „Dodaj” wstawia ją do notatnika, a „Cofnij” przywraca stan. **Dwa modele:** `@ai` używa modelu *szybkiego* (domyślnie `gemini-flash-lite-latest`), a `@ai+` (np. `@ai+ porównaj dwa poglądy na…`) — modelu *zaawansowanego* (Ustawienia → Zdjęcia i AI → *Model zaawansowany*). **Kontekst notatki:** gdy wybrana jest notatka („Dodajesz pod: ewangelia”), do modelu idzie też jej ścieżka nadrzędna, tekst i podpunkty (do ok. 8000 znaków), więc `@ai rozwiń to pojęcie` odnosi się do tej notatki, a odpowiedź nie powtarza istniejących podpunktów; w podglądzie widać użyty model i kontekst. Bez wybranej notatki — i po wyłączeniu *Dołączaj treść wybranej notatki jako kontekst* — idzie tylko treść polecenia. Działa z Gemini i Ollamą (głos tylko z Gemini); nie działa pod notatką `#poufne`.
- **Przypinanie notatek:** w oknie notatki (dotknij tytułu) przycisk **Przypnij** obok *Ulubione* — dotyczy każdej notatki i podwęzła. Przypięte (do 5) pokazują się jako chipy w pasku pod nagłówkiem, na liście i w wątkach; dotknięcie chipa otwiera wątek, a w wątku przypiętej notatki chip jest wypełniony. Notatka zostaje na swoim miejscu (w wierszu mała pinezka); odpinasz w jej oknie. Kolejność chipów = kolejność przypinania. W eksporcie `.md` pinezka 📌 zapisuje się dla notatek głównych (jak ★); przypięte podwęzły zachowuje kopia danych w Dropboksie.
- Ulubione: gwiazdka ★ w wierszu z tagami (zaraz po tagach) oznacza ulubioną notatkę główną; przełączasz ją w oknie notatki („Dodaj do ulubionych”) albo gwiazdką w nagłówku widoku wątku. Filtr ulubionych jest w wyszukiwarce (lupa). W pliku `.md` ulubione nadal oznacza znak ★ w komentarzu (zgodność z wcześniejszymi eksportami).
- Ikona aplikacji obok napisu „MindNotes” u góry jest przyciskiem: zwija wszystkie gałęzie (zostają same tytuły notatek głównych).
- **Sekcje (grupy) na ekranie głównym:** zawsze *Notatki* (wszystko bez tagu grupy, na górze) oraz grupy zdefiniowane tagami. Wbudowane są *Kazania* (`#kazanie`) i *Studia Biblii* (`#studium`) — na tych tagach opierają się kazalnica i studium 3xZ, więc nie da się ich usunąć ani przemianować (nazwę wyświetlaną i kolejność można zmienić). Każda sekcja się zwija; nagłówki widać, gdy niepustych sekcji jest więcej niż jedna. Notatka należy do **jednej** grupy: tej, której tag jest **pierwszy** na jej liście tagów. Grupę ustawisz w oknie notatki (pole **Grupa**; wybrany tag grupy trafia na początek listy tagów, tagi innych grup są zdejmowane), wpisując `#tag` w nowej notatce albo przez **Nowe kazanie**.
- **Tagi i grupy (Menu → Tagi i grupy):** lista grup (zmiana nazwy, **kolor** (8 barw, osobne odcienie dla jasnego i ciemnego motywu; kropka przy grupie otwiera paletę; wbudowane mają domyślnie bursztyn i zieleń; kolor widać jako pasek po lewej stronie sekcji), kolejność ↑↓, dodawanie z dowolnego tagu, usuwanie własnych — notatki zostają, tylko wracają do „Notatek”) oraz lista wszystkich tagów z liczbą notatek (także z archiwum): **Nazwa** (zmiana nazwy; jeśli nowy tag już istnieje, tagi są scalane), **+ Grupa**, **Usuń** (zdejmuje tag ze wszystkich notatek). Operacje na tagach można cofnąć przyciskiem „Cofnij” (razem z definicjami grup). Definicje grup to ustawienia, więc pełny eksport `.md` zapisuje je w komentarzu na początku pliku (`<!-- mindnotes:groups … -->`, tylko gdy różnią się od domyślnych), a import je odtwarza: przy „Zastąp wszystko” zastępują obecne, przy „Dołącz” dochodzą tylko grupy z nowymi tagami.
- Tagi: wpisz `#tag` w treści (np. `Kupić mleko #zakupy`) albo dodaj je w oknie notatki.
- Dotknięcie notatki otwiera jej okno: edycja treści i tagów, data utworzenia, przesuwanie w górę/w dół,
  wcięcie/wysunięcie, usuwanie.
- Kolejność notatek głównych: przytrzymaj palec na tytule notatki (ok. 0,4 s, telefon krótko zawibruje) i przeciągnij; przy krawędzi ekranu lista sama się przewija. Na komputerze wystarczy złapać tytuł myszą. Z klawiatury: Alt + ↑ / ↓ na wybranej notatce. Przeciąganie jest wyłączone podczas wyszukiwania i filtrowania.
- Linki: adresy `https://…` i `www.…` we wpisach są rozpoznawane i skracane do domeny; dotknięcie adresu edytuje wpis (przesuwanie i przeciąganie działają jak zawsze), a link otwiera dopiero ikonka ↗ obok adresu — w nowej karcie przeglądarki. Licznik ukrytych gałęzi (+N) jest tylko informacją — rozwija strzałka po lewej. W eksporcie „Widok .html” też są linkami.
- Formatowanie: `**pogrubienie**`, `*kursywa*`, `~~przekreślenie~~`, `==zakreślenie==`. Zadania: `[ ] do zrobienia` i `[x] zrobione` na początku tekstu — przy notatce pojawia się pole wyboru, które zaznaczasz dotknięciem. W oknie notatki są przyciski B / I / S / H oraz ☑ (przełącza: brak → `[ ]` → `[x]` → brak).
- Archiwum notatek głównych: przesuń notatkę palcem **w prawo**, aby przenieść ją do archiwum, albo **w lewo**, aby ją usunąć (oba ruchy można cofnąć przyciskiem „Cofnij”). Za krótkie przesunięcie wraca na miejsce. To samo jest w oknie notatki: „Przenieś do archiwum”.
- Podwęzły: przesuń wpis palcem **w lewo**, aby go usunąć (z „Cofnij”), albo **w prawo**, aby otworzyć „Przenieś…” — wybór notatki lub podwęzła docelowego; u góry okna przełącznik **Przenieś | Kopiuj**. Te same akcje są w oknie notatki. „Wysuń” działa tylko w obrębie jednej notatki.
- Przycisk archiwum (pudełko) na górnym pasku, na lewo od lupy, otwiera listę zarchiwizowanych tematów; w archiwum jest podświetlony, a dotknięcie go wraca do notatek. W archiwum przesunięcie w prawo **przywraca** notatkę, w lewo usuwa ją na stałe (też z „Cofnij”). Archiwum ma własne wyszukiwanie i tagi.
- Lupa: wyszukiwanie i filtrowanie po tagach. **Wyszukiwanie tekstu pokazuje listę wyników, nie drzewo:** każda notatka z trafieniami to karta z tytułem (nagłówek), a pod nim wycinki wpisów z podświetloną frazą (do 4, „Pokaż jeszcze N” rozwija resztę; przy zagnieżdżonym wpisie widać ścieżkę rodzica). Dotknięcie nagłówka otwiera notatkę w jej widoku wątku, dotknięcie wycinka — wątek, w którym jest ten wpis, z chwilowym podświetleniem; wyszukiwanie się wtedy zamyka, a „wstecz” wraca do listy notatek. W archiwum dotknięcie otwiera okno edycji. Filtrowanie tagiem lub ★ (bez tekstu) pokazuje podobną listę, ale tylko z **nagłówkami notatek** z tym tagiem (bez wycinków); tag + tekst łączą się (szukasz tylko w notatkach z tym tagiem). **Powrót do wyników:** po wejściu w notatkę z listy wyników, wyjście z niej (strzałka ←, ścieżka lub „wstecz” w telefonie) przywraca tę samą listę — to samo zapytanie, wybrany tag i miejsce przewinięcia. Wejście głębiej w obrębie notatki nie przerywa powrotu: wraca się dopiero po opuszczeniu notatki, którą otworzyłeś z wyników. Wyniki są ograniczone do 300 trafień.
- **Edytor Markdown**: w widoku notatki przycisk ołówka na pasku otwiera całą gałąź jako tekst `.md` (ten sam format co eksport). Pasek narzędzi: wcięcie / cofnięcie wcięcia (także Tab i Shift+Tab), pogrubienie, kursywa, przekreślenie, zakreślenie, nagłówek (#, ##, ###), lista punktowana i numerowana, zadanie `[ ]`, cofnij / ponów. Enter w liście kontynuuje punkt, Ctrl+B / Ctrl+I / Ctrl+S to skróty. Po zapisie tekst wraca do drzewa (podwęzły o niezmienionym tekście zachowują id, datę i zwinięcie), a zmianę można wycofać przyciskiem „Cofnij”. Dodatkowy nagłówek `# …` tworzy kolejną notatkę obok.
- **Układ notatek** (Ustawienia → Wygląd i ekran → Układ notatek): *Karty* (domyślnie) — każda notatka główna razem z podnotatkami jest w osobnym zaokrąglonym prostokącie; *Lista* — zwarte drzewo bez ramek. Tylko wygląd (`html[data-layout]` w `style.css`), dane i działanie bez zmian.
- **Kolorystyki** (Ustawienia → Wygląd i ekran → Kolorystyka): Błękit (domyślna), Las, Bordo, Fiolet, Bursztyn, Grafit, Papier i Magenta (róż z grafitem i lawendowymi tłami). Każda ma wersję jasną i ciemną i działa razem z wyborem motywu; kolor paska przeglądarki dopasowuje się do tła. Definicje są w `style.css` (`[data-palette]` — nowa kolorystyka to jeden blok zmiennych na wersję jasną i ciemną plus wpis w `PALETTES` w `app.js`).
- **Skracanie długich wpisów (automatyczne, bez AI):** wpis dłuższy niż N słów (Ustawienia → Wygląd i ekran → *Długie notatki*, domyślnie 15, zakres 5–60) jest na liście ucięty do pierwszych N słów z „…” i linkiem **więcej ›**. Link otwiera wątek tego wpisu, w którym nagłówek pokazuje pełny tekst; dotknięcie samego tekstu nadal otwiera edycję. Dotyczy tylko wyglądu listy: treść, eksport `.md`, kopie i wyszukiwanie bez zmian. Skraca tylko w widoku głównym — w widoku wątku, w archiwum i w studiach 3xZ tekst jest pełny; można wyłączyć w Ustawieniach.
- **Wybór modelu (Ustawienia → Zdjęcia i AI):** *Model szybki* i *Model zaawansowany* oraz przełącznik **Auto / Zawsze szybki / Zawsze zaawansowany**. W trybie Auto szybki model robi tytuły i zwykłe `@ai`, a zaawansowany — korektę, wygładzanie stylu, zdjęcia, PDF, notatki głosowe i studia 3xZ. `@ai+` wymusza model zaawansowany w każdym trybie. Gdy model jest zajęty, aplikacja przełącza się na kolejne (zaawansowany najpierw na pełne modele, szybki na lite).
- **Tytuł notatki (AI):** w oknie notatki przycisk *Utwórz tytuł (AI)* (jedno dotknięcie). Model pisze krótki tytuł (do ok. 8 słów) na podstawie treści; tytuł zajmuje miejsce notatki, a jej pełny, niezmieniony tekst trafia do **pierwszego podwęzła**. Gałąź zostaje zwinięta, więc na liście jest jeden krótki wiersz (przy nim licznik ukrytych podwęzłów). Tagi zostają na notatce, a zadanie `[ ]` zachowuje pole wyboru na tytule. Komunikat ma przycisk *Cofnij*, a w trakcie oczekiwania — *Anuluj*. Krótkich notatek (poniżej ok. 50 znaków) przycisk nie rusza. Jeśli notatka zmieni się w trakcie oczekiwania na model, tytuł nie jest dodawany. Przycisk nie występuje przy notatkach studium i w archiwum, a przy `#poufne` jest wyłączony. Używa tego samego dostawcy i klucza co pozostałe akcje AI (Ustawienia → Zdjęcia i AI).
- **Skrócenie tytułu w widoku wątku:** gdy wchodzisz w długą notatkę (taką, którą lista skraca), nad jej tekstem pojawia się mały przycisk **Skróć tytuł (AI)**. Robi to samo co *Utwórz tytuł (AI)* w oknie notatki: krótki tytuł zajmuje miejsce tekstu, a pełna treść trafia do pierwszego podwęzła (z „Cofnij”). Nie pojawia się przy `#poufne` i w studiach.
- **Tag `#poufne`** (wbudowany, kłódka przy tagu): notatka główna z tym tagiem — razem z całą swoją gałęzią — nigdy nie jest wysyłana do AI. Przyciski *Sprawdź tekst*, *Wygładź styl*, *Utwórz tytuł (AI)* i *Uzupełnij (AI)* są dla niej wyłączone (a funkcje odmawiają także przy próbie obejścia). Tag dodasz w oknie notatki (podpowiedź „+ #poufne” jest zawsze na liście) albo wpisując `#poufne` w nowej notatce. Nie da się go przemianować, usunąć hurtem ani zrobić z niego grupy; zdejmiesz go z konkretnej notatki w jej oknie. Uwaga: przeniesienie lub skopiowanie wpisu do innej, niepoufnej notatki odbiera mu ochronę. „Notatka ze zdjęcia” i „Notatka z tekstu (AI)” tworzą nowe notatki z tego, co sam im podasz, więc tag ich nie dotyczy.
- Menu (⋯) → Ustawienia: sześć zwijanych grup (otwarcie jednej zamyka pozostałe) — *Wygląd i ekran*, *Dodawanie i udostępnianie*, *Eksport i import*, *Kopie zapasowe*, *Biblia i studia*, *Aplikacja i dane*.

## Format `.md`

Eksport jest zgodny z [markmap.js.org](https://markmap.js.org): notatka to `#`, jej podwęzły to `##`,
a głębsze poziomy to lista z wcięciem dwóch spacji. Tagi i data (tylko węzeł główny) są w komentarzu pod nagłówkiem,
więc mapa ich nie wyświetla:

```
# Trip
<!-- 2026-11-16 08:45 #podróże -->

## Before

- Book flights
- Pack
  - temporary 1
  - temporary 2
    - temporary 2.1
    - temporary 2.2

## During

- See the sights
```

- Całość: Ustawienia → Eksport i import → **Eksport .md**. Jedna notatka z gałęziami: dotknij notatki → **Eksport notatki / gałęzi .md**
  (można też wyeksportować dowolne podwęzeł jako osobną mapę).
- Import rozpoznaje format markmap, zwykłe listy markdown z wcięciami (`-`, `*`, `+`, `1.`) oraz starszy format
  z myślnikami (`-`, `--`, `---`). Brakująca data oznacza „teraz”. Eksport `.md` zawiera także archiwum: notatka zarchiwizowana ma w komentarzu pod nagłówkiem znacznik 📦, więc import ją odtwarza.
  Przy imporcie możesz dołączyć notatki do istniejących albo je zastąpić.

## Eksport sformatowanego widoku (.html)

Ta sama treść co w pliku `.md`, ale jako gotowa, sformatowana strona: notatka to nagłówek `<h1>` (z datą, ★ / 📦 i tagami),
podwęzły to `<h2>`, głębsze poziomy to zagnieżdżone listy. Działają **pogrubienie**, *kursywa*, ~~przekreślenie~~, ==zakreślenie== i zadania `[ ]` / `[x]` (rysowane jako pola wyboru).

- **Podgląd w aplikacji:** Menu (⋯) → **Podgląd HTML** — ta sama strona na pełnym ekranie (tylko do czytania; w widoku wątku tylko bieżąca gałąź), w kolorach motywu aplikacji; przycisk ⭳ w pasku pobiera ją jako `.html`, a przycisk udostępniania (lewy z trzech) wysyła ten plik przez arkusz „Udostępnij” (WhatsApp, poczta itd.; bez obsługi w przeglądarce — pobranie pliku); Esc lub ✕ zamyka.
- Całość: Ustawienia → Eksport i import → **Widok .html** (jak w `.md` — razem z notatkami z archiwum, oznaczonymi 📦).
- Jedna notatka lub gałąź: dotknij notatki → **Sformatowany widok .html**.
- Samodzielny plik bez skryptów i bibliotek, działa bez internetu; jasny/ciemny motyw według ustawień systemu, ładnie się drukuje (Ctrl+P → PDF).
- To nie jest kopia zapasowa — pliku `.html` nie da się zaimportować (do tego służy `.md`).

## Eksport mapy myśli (SVG / PNG / HTML)

Mapa jest rysowana w aplikacji biblioteką [markmap](https://github.com/markmap/markmap) (`lib/markmap-view.js` + `lib/d3.min.js`,
ładowane dopiero przy pierwszym eksporcie, są w cache service workera, więc działa offline).

- Cały notatnik: Ustawienia → Eksport i import → **Mapa myśli** → SVG / PNG / HTML (korzeń mapy: „MindNotes”; gdy jest jedna notatka, ona jest korzeniem).
- Jedna notatka lub gałąź: dotknij notatki → **Mapa myśli (markmap)**.
- **SVG** – grafika wektorowa (tekst w `foreignObject`, jak w markmap: otworzy się w przeglądarce; edytory wektorowe mogą go źle wyświetlać).
- **PNG** – obraz na białym tle, do 2× rozdzielczości (z limitem rozmiaru dla telefonów).
- **HTML** – jeden samodzielny plik z interaktywną mapą (zoom, przesuwanie, zwijanie), bez internetu.
- Zadania `[ ]` / `[x]` i `==zakreślenie==` są rysowane na mapie (pole wyboru i żółte tło). W pliku `.md` pola wyboru działają w markmap.js.org na liście (poziom 3 i głębiej); w nagłówkach (`#`, `##`) markmap pokaże `[x]` jako zwykły tekst.
- Mapa z Ustawień nie zawiera notatek z archiwum (pojedynczą zarchiwizowaną notatkę wyeksportujesz w jej oknie).
- Mapa zawiera wszystkie gałęzie, także zwinięte w aplikacji. Tagi i data nie są rysowane.
- Aktualizacja bibliotek: `lib/README.txt`.

## Tryb kazalnicy

Przycisk „Tryb kazalnicy (ok. N min)” w oknie notatki oraz ikona w nagłówku widoku wątku. Pełnoekranowy widok tylko do odczytu (niczego nie edytuje):
- konspekt wybranej notatki lub gałęzi dużą czcionką; podwęzły pierwszego poziomu to **punkty** (nagłówki), głębsze poziomy to wcięte linie; formatowanie (**pogrubienie**, ==zakreślenie==, zadania) zachowane, linki bez ikon do klikania;
- **ciemny motyw domyślnie** (przełącznik jasny/ciemny w ustawieniach widoku), rozmiar czcionki A−/A+, ekran nie gaśnie (Wake Lock);
- **stoper** (start/pauza, zerowanie dwoma dotknięciami) z opcjonalnym celem czasu: kolor bursztynowy na 5 min przed końcem, czerwony po przekroczeniu, wibracja na Androidzie; bez autoprzewijania;
- szacowany czas wygłoszenia z liczby słów (tempo 90–160 słów/min, domyślnie 120);
- **podświetlanie bieżącego hasła** (domyślnie włączone, wyłączysz w panelu ⚙): bieżące hasło jest w pełni widoczne, wszystkie pozostałe jednakowo przygaszone. **Dotknięcie dolnych ~70% ekranu przesuwa o jedno hasło dalej, górnych ~30% — wstecz**; ekran sam się przewija tylko wtedy, gdy hasło wychodzi poza środek, a przewijanie palcem działa jak zawsze. Pierwsze dotknięcie przy otwartym panelu ⚙ tylko go zamyka. Miejsce jest pamiętane dla notatki;
- **pasek postępu** pod górnym paskiem: wypełnia się wraz z kolejnymi hasłami (liczony udziałem słów, więc dłuższe punkty ważą więcej), cienkie kreski oznaczają początki punktów; obok „3/7” jest procent. Przy wyłączonym podświetlaniu pasek pokazuje położenie przewijania;
- skoki między punktami: przyciski ▲ ▼ albo strzałki ← → (przy podświetlaniu ustawiają bieżące hasło na początku punktu); PageDown / spacja (Shift+spacja) = następne hasło, PageUp = poprzednie (działa z pilotem do prezentacji); przy wyłączonym podświetlaniu PageUp/PageDown, spacja i strzałki góra/dół przewijają; S = start/pauza stopera;
- **wyjście**: przytrzymaj ✕ (ok. 0,6 s), na komputerze Esc, w telefonie „wstecz”; stoper i miejsce przewinięcia są pamiętane dla tej notatki, więc przypadkowe wyjście niczego nie gubi.

## Udostępnianie do aplikacji (Android) i skróty

Zainstalowana aplikacja (Chrome, Android) pojawia się na liście „Udostępnij” w innych aplikacjach (manifest: `share_target`, GET `./?title=&text=&url=`).
Udostępniony tekst lub link trafia jako jedna linia (max 500 znaków) do notatki **„📥 Inbox”** (tworzona automatycznie, tag `#inbox`). Aplikacja rozpoznaje Inbox po tym, że tytuł **zawiera słowo „inbox”** (lub dawne „skrzynka”; wielkość liter i ikona nie mają znaczenia), więc możesz ją przemianować, np. na „📥 Inbox – do przejrzenia”; jeśli takich notatek jest kilka, wygrywa ta z tagiem `#inbox`, potem ta o najkrótszym tytule. Dawna notatka „📥 Skrzynka” zmienia nazwę na „📥 Inbox” przy starcie.
Domyślnie najpierw widać podgląd i wybór; w Ustawieniach → *Dodawanie i udostępnianie* można włączyć zapis od razu (z przyciskiem „Cofnij”).
Treść jest zawsze zwykłym tekstem (nigdy HTML). Po obsłudze adres jest czyszczony, więc odświeżenie nie dubluje wpisu.
Skróty pod długim przytrzymaniem ikony: *Nagraj notatkę* (od razu zaczyna nagrywanie głosowe), *Nowa notatka*, *Inbox*, *Szukaj* (`./?action=record|new|inbox|search`).
Uwaga: po zmianie manifestu Android może odświeżyć zainstalowaną aplikację z opóźnieniem; jeśli „MindNotes” nie widać w arkuszu udostępniania, odinstaluj i zainstaluj aplikację ponownie. iOS (Safari) nie obsługuje share target.

## Notatka ze zdjęcia (AI)

Menu (⋯) → **Notatka ze zdjęcia**: robisz zdjęcie (albo wybierasz z galerii), a model AI zamienia je na notatkę w formacie `.md` zgodnym z markmap (`# tytuł`, `## części`, lista z wcięciami). Gdy treści jest dużo, prompt każe zostawić tylko najważniejsze myśli, liczby, daty i odwołania biblijne. Wynik pokazuje się w oknie podglądu (to samo co „Wklej ze schowka”) — poprawiasz go i zatwierdzasz **Importuj**; „Cofnij” przywraca stan sprzed importu.

- **Ustawienia:** dostawca, klucz API i modele są w Ustawieniach → **Zdjęcia i AI**; okno „Notatka ze zdjęcia” ma tylko szybki wybór dostawcy i link do tych ustawień.
- **Gemini API** (działa też na telefonie): klucz z <https://aistudio.google.com/apikey>; model domyślnie `gemini-flash-lite-latest` (pole z podpowiedziami, można wpisać własny). Gdy model jest zajęty (503/429), aplikacja ponawia próbę (3×), a potem przełącza się na kolejne modele — wyłączysz to w ustawieniach. Zdjęcie jest wysyłane do Google; w darmowej warstwie Google może używać go do ulepszania produktów.
- **Ollama** (tylko komputer, prywatnie): adres `http://localhost:11434` i model wizyjny, np. `ollama pull qwen2.5vl`. Ollama musi zezwolić na adres aplikacji: zmienna środowiskowa `OLLAMA_ORIGINS` (np. `https://ksus.github.io`). Zdjęcie nie opuszcza komputera. Z telefonu `localhost` nie wskazuje komputera, a Safari blokuje takie połączenia.
- Klucz i ustawienia dostawcy są w osobnym kluczu `localStorage` (`drzewko.ai.v1`) tej przeglądarki — nie trafiają do eksportu `.md`, kopii lokalnych ani Dropboxa. Nie wpisuj klucza do kodu, bo repozytorium jest publiczne.
- Zdjęcie jest przed wysłaniem zmniejszane (dłuższy bok do 1800 px, JPEG). Prompt jest w stałej `PHOTO_PROMPT` w `app.js`.

## Notatka z tekstu (AI)

Menu (⋯) → **Notatka z tekstu (AI)**: wklejasz tekst (albo wczytujesz plik `.txt` / `.md` do 2 MB albo **`.pdf` do 14 MB** — PDF jest wysyłany w całości do Gemini (też skany) i **nie działa z Ollamą**), wybierasz długość notatki (krótka ok. 10–15 linii, średnia 25–40, dłuższa 50–80) i **Skróć do notatki**. Ten sam dostawca i klucz co przy zdjęciu (Ustawienia → *Zdjęcia i AI*). Model zwraca `.md` zgodny z markmap (`# tytuł`, `## części`, lista), który trafia do okna podglądu — poprawiasz i zatwierdzasz **Importuj** („Cofnij” działa jak zawsze). **Język:** każdy prompt (zdjęcie, tekst, PDF) każe zwrócić notatkę po polsku — tekst w innym języku jest tłumaczony (nazwy własne zostają, odwołania biblijne po polsku, np. John 3:16 → J 3,16). Limit tekstu: 300 000 znaków. Dla Ollamy aplikacja ustawia większe okno kontekstu (`num_ctx`, do 32 768 tokenów) proporcjonalnie do długości tekstu; przy bardzo długich tekstach potrzeba więcej pamięci.

## Korekta tekstu (AI)

Dotknij notatki (lub podwęzła) → **Sprawdź tekst (AI)**: cała notatka razem z gałęziami idzie do AI (ten sam dostawca co przy zdjęciu, Ustawienia → *Zdjęcia i AI*) jako numerowane linie. Model ma poprawić **tylko** literówki, ortografię, interpunkcję, wielkie/małe litery i błędy gramatyczne — bez zmiany sensu, stylu, kolejności i bez dopisywania czegokolwiek (temperatura 0).
- Odpowiedź nie jest wstawiana na ślepo: w oknie podglądu widzisz każdą zmienioną linię (stare → nowe, różnice zaznaczone kolorem), zaznaczasz, co zastosować, i klikasz **Zastosuj**. „Cofnij” przywraca stan sprzed korekty.
- Poprawki **podejrzane** — zmieniające liczby, linki, tagi albo znaczniki formatowania (`**`, `*`, `~~`, `==`, `[ ]`) lub zmieniające ponad ~35% linii — są oznaczone ⚠ i domyślnie odznaczone.
- Nie są wysyłane: tagi, daty i linie z tekstem Biblii (zawierają „UBG)”) — tekst UBG ma zostać bez zmian (CC BY-ND). Puste i wielowierszowe linie są pomijane.
- Limit: ok. 120 000 znaków na jedną korektę (większe notatki sprawdzaj gałąź po gałęzi).

## Uzupełnianie studium 3xZ (AI)

Dwa wejścia: w oknie **Studium Biblii (3xZ)** przycisk **Utwórz i uzupełnij (AI)** albo w oknie notatki istniejącego studium (dotknij tytułu) **Uzupełnij (AI)**. Wymaga, żeby tytuł studium wskazywał fragment Pisma (np. „Studium: Rz 8,28-30”). Do modelu idzie tekst fragmentu z UBG **wraz z kontekstem** (cały rozdział oraz po kilka wersetów z poprzedniego i następnego), więc odpowiedzi opierają się na tekście.
- **Zobacz:** obserwacje z tekstu — kto mówi i do kogo, powtarzające się słowa, co przed i po.
- **Zrozum:** znaczenie dla pierwszych odbiorców, czego uczy o Bogu, miejsca paralelne. Odwołania paralelne są **sprawdzane offline w `ubg.json`**: nieistniejące odpadają (aplikacja podaje ich liczbę), a do studium trafia prawdziwy tekst UBG (bez powtórek i bez samego opracowywanego fragmentu).
- **Zastosuj:** tylko 2–3 pytania do przemyślenia, jako podpunkty pierwszej pozycji — odpowiedzi i działania zostają po Twojej stronie.
- Propozycje pokazują się w podglądzie (zaznaczasz pozycje do dodania). Wpisy AI mają znacznik **🤖** i **nie liczą się do postępu** studium, dopóki ich nie zatwierdzisz: okno notatki studium → **Zatwierdź 🤖** (usuwa znaczniki; „Cofnij” działa). Ponowne uzupełnienie zastępuje tylko poprzednie szkice 🤖, nie dotyka Twoich wpisów.
- Model dostaje polecenie, by niczego nie zmyślał, zaznaczał różne rozumienia fragmentu i nie narzucał jednej tradycji; mimo to traktuj wpisy jako szkic do sprawdzenia. Odpowiedź przychodzi w trybie JSON (Gemini: `responseMimeType`, Ollama: `format: json`).

## Pomoc przy kazaniu: wygładzanie stylu (AI)

Dotknij notatki (lub podwęzła) → **Wygładź styl**. Dla autorów, którzy na telefonie notują krótko, hasłami: AI wygładza **wyłącznie sformułowania** — nie dodaje myśli, przykładów, cytatów ani odwołań, nie usuwa niczego, nie zmienia sensu ani kolejności; zostawia słownictwo teologiczne, nazwy własne, liczby, odwołania biblijne, cytaty w „…”, linki, tagi i znaczniki formatowania. Jedna linia wejściowa = jedna linia wyjściowa (model widzi też poziom w drzewie i sąsiednie linie, ale tylko by zrozumieć sens). Trzy tryby (wybór jest zapamiętywany):
- **Lekko** — zostawia jak najwięcej Twoich słów; poprawia płynność, szyk, powtórzenia, dopisuje spójniki. Hasła zostają hasłami.
- **Pełne zdania** — hasła i równoważniki zdań zamienia na pełne zdania, wyłącznie z informacji z danej linii.
- **Do mówienia** — krótsze zdania, naturalny język mówiony, bez zwrotów do słuchaczy i bez retoryki.

Działa tak samo jak „Sprawdź tekst”: podgląd każdej zmiany (stare → nowe, różnice zaznaczone), wybierasz, co zastosować, „Cofnij” przywraca stan. Zmiany podejrzane są ⚠ i domyślnie odznaczone: zmiana liczb, linków, tagów lub formatowania oraz wyraźne wydłużenie albo skrócenie linii (limity zależą od trybu — to wykrywa dopisywanie i gubienie treści). Nie są wysyłane linie z tekstem Biblii (UBG). Dostawca i klucz jak przy zdjęciu (Ustawienia → *Zdjęcia i AI*); tekst notatek idzie do Google (Gemini) albo zostaje na komputerze (Ollama). Limit jak przy korekcie: ok. 120 000 znaków.

## Ekran startowy (splash)

- **Android / Chrome (PWA zainstalowana):** system sam pokazuje ekran startowy z manifestu (ikona + nazwa + `background_color`). Tego nie da się dalej dopasować; kolor tła jest jasny, więc przy ciemnym motywie może mignąć jasny ekran.
- **Własny ekran w aplikacji** (`index.html`): logo, nazwa i podtytuł na tle w kolorze motywu (jasny/ciemny), z krótką animacją (wyłączaną przy „zmniejsz ruch”). Pojawia się **tylko w zainstalowanej aplikacji** (tryb standalone), nie w zwykłej karcie przeglądarki; do podglądu w przeglądarce dodaj do adresu `?splash=1`. Znika, gdy aplikacja skończy start, ale nie wcześniej niż ok. 0,7 s od otwarcia (zabezpieczenie: najpóźniej po 5 s).
- **iOS (Safari, „Dodaj do ekranu początkowego”):** system pokazuje biały ekran, dopóki strona się nie narysuje; własny ekran startowy go wtedy zastępuje. Pełny natywny splash na iOS wymaga osobnych obrazów `apple-touch-startup-image` dla każdego modelu urządzenia — nie jest tu dodany.

## Wersety biblijne (offline)

W notatce wpisz `@` i namiar, np. `@J 3,16`, `@Ps 23,1-3`, `@1 Kor 13,4-7`, `@Rz 8,28.30` albo `@Ps 23` (cały rozdział).
Po zatwierdzeniu (Enter w polu nowej notatki albo zamknięcie okna notatki) namiar zamienia się w tekst:
`„…” (J 3,16 UBG)`; przy kilku wersetach każdy ma numer w nawiasie `[16]`. Rozpoznawane są polskie skróty (Rdz, Ps, Mt, Łk, J, Rz, 1Kor, Hbr, Obj…) i pełne nazwy (Jan, Jana, Psalm, Rzymian…).
Podczas pisania nad polem pojawiają się **podpowiedzi** (księga → rozdział → werset); na komputerze `Tab` przyjmuje pierwszą, a podgląd tekstu wersetu widać tylko na szerokim ekranie.
Nierozpoznany namiar zostaje bez zmian, a aplikacja pokaże komunikat.

**Klikalne wersety i kontekst:** namiar wstawiony do notatki, np. `(J 3,16 UBG)`, jest klikalny (kropkowane podkreślenie). Dotknięcie otwiera okno z **całym rozdziałem** i zaznaczonym fragmentem (przewinięte tak, żeby było widać werset i to, co go poprzedza), z przyciskami ‹ › do poprzedniego/następnego rozdziału. Dotknięcie reszty tekstu notatki nadal ją edytuje; w trybie kazalnicy namiar nie jest klikalny. Tekst notatki się nie zmienia, a tekst Biblii jest wyświetlany bez zmian (CC BY-ND), z podaniem źródła.

**Wybór wersetów z rozdziału (z kontekstem):** gdy w polu nowej notatki wpiszesz księgę (np. `@Rz 8`), w pasku podpowiedzi pojawia się przycisk **Rozdział**. Otwiera on cały rozdział: dotknij pierwszego wersetu, potem ostatniego (zaznaczy się zakres; dotknięcie tego samego wersetu jeszcze raz odznacza, dotknięcie po zakończonym zakresie zaczyna od nowa), a **Wstaw** włoży namiar (np. `@Rz 8,28-30`) w miejsce wpisanego `@…`. Bez zaznaczenia wstawiany jest cały rozdział. Wpisany zakres jest zaznaczony na starcie, ‹ › przechodzą do sąsiednich rozdziałów. Namiar zatwierdzasz jak zwykle (Enter), wtedy zamienia się w tekst wersetów.

**Biblia w Menu (⋯ → Biblia):** lista ksiąg (Stary / Nowy Testament, wyszukiwarka po nazwie lub skrócie, Enter otwiera najlepiej pasującą) → siatka rozdziałów → rozdział z wersetami. Dotknij pierwszego i ostatniego wersetu, żeby zaznaczyć fragment (bez zaznaczenia wybierasz cały rozdział); ‹ › przechodzą do sąsiednich rozdziałów, ☰ wraca do listy ksiąg. Pod tekstem są dwie akcje:
- **Wstaw … do notatki…** — wybierasz istniejącą notatkę główną (z wyszukiwarką) albo „Nową notatkę z tym fragmentem”; tekst wersetów (`„…” (Rz 8,28-30 UBG)`) trafia jako podwęzły na końcu notatki, z przyciskiem *Cofnij*. Wstawiony namiar jest klikalny jak każdy inny.
- **Rozpocznij studium 3xZ** — tworzy studium z tym fragmentem w etapie *Zobacz* i otwiera je.

- Tekst: **Uwspółcześniona Biblia Gdańska (UBG)**, © 2018 Fundacja Wrota Nadziei, licencja **CC BY-ND 4.0** — tekst wolno rozpowszechniać
  bez zmian słów i interpunkcji, z podaniem praw autorskich i źródła (jest w Ustawieniach → *Biblia i studia*). Źródło: <https://ebible.org/details.php?id=polubg>.
- Plik `lib/ubg.json` (~4 MB, ~1,3 MB po kompresji) jest ładowany dopiero przy pierwszym użyciu i trzymany w osobnym cache service workera
  (`bible-ubg-v1`), więc nie pobiera się go przy każdej aktualizacji aplikacji. Po zmianie pliku zmień nazwę `BIBLE_CACHE` w `sw.js`.
- Plik wygenerowano z `polubg_usfm.zip` (eBible.org): usunięto tylko znaczniki USFM (w tym `\add` oznaczające słowa dodane przez tłumaczy), słowa i interpunkcja bez zmian.

## Aktualizacje

Aplikacja działa offline dzięki service workerowi (`sw.js`). Po zmianie dowolnego pliku **zwiększ `VERSION` w `sw.js`**
(np. `v1` → `v2`) — użytkownicy zobaczą wtedy komunikat „Dostępna nowa wersja” z przyciskiem *Odśwież*.

**Automatycznie:** workflow `.github/workflows/pages.yml` przy każdym pushu do `main` sprawdza składnię JS, wstawia do `sw.js` unikalną wersję (numer uruchomienia + skrót commita) i wdraża stronę na GitHub Pages — ręczne podbijanie nie jest wtedy potrzebne. Wymaga jednorazowo: *Settings → Pages → Source: GitHub Actions*. Lokalnie (bez workflow) zasada z góry nadal obowiązuje.

**Bezpieczeństwo (CSP):** `index.html` ma politykę `Content-Security-Policy` — skrypty tylko z własnego adresu (`script-src 'self'`), bez skryptów inline (dlatego motyw i ekran startowy są w `boot.js`). Dodając nowy zewnętrzny adres API, dopisz go w `connect-src`.

## Dane

Notatki są w `localStorage` przeglądarki, na danym urządzeniu i pod danym adresem. Nie synchronizują się między telefonami
i znikają po wyczyszczeniu danych strony — dlatego aplikacja robi automatyczne kopie lokalne (Ustawienia → *Kopie zapasowe* → Automatyczne kopie):

1. **Migawki w IndexedDB** — do 3 ostatnich kopii; powstają po zmianach (nie częściej niż co 3 godziny, tylko gdy dane się zmieniły),
   przy starcie, przy zamknięciu karty oraz zawsze tuż przed importem, „Usuń wszystkie notatki” i przywróceniem kopii.
   Listę (data, liczba notatek) i przycisk *Przywróć* znajdziesz w Ustawieniach. Kopie są w tej samej przeglądarce co notatki,
   więc czyszczenie danych strony usuwa też je.
2. **Automatyczny zapis pliku `.md` na dysku** — tylko Chrome/Edge na komputerze (File System Access API; na iOS i w Safari
   opcja jest ukryta). Wybierasz plik (np. w folderze OneDrive/Dysku Google), a aplikacja aktualizuje go po zmianach.
   Po ponownym uruchomieniu przeglądarka może poprosić o ponowne zezwolenie — przycisk pojawi się w Ustawieniach.
3. **Przypomnienie** — jeśli od kilku dni (domyślnie 3 na telefonie, 7 na komputerze; do zmiany w Ustawieniach) nie zrobiono eksportu, udostępnienia ani zapisu pliku, po starcie pojawia się komunikat
   z przyciskiem *Zrób kopię* (na telefonach otwiera menu udostępniania). Najpewniejsza kopia na iOS/Androidzie to `.md` zapisany w chmurze lub wysłany sobie.

4. **Kopia w Dropbox** (Ustawienia → *Kopie zapasowe* → Kopia w Dropbox) — działa na telefonie i komputerze, bez pytania o zgodę przy każdym zapisie. Logowanie OAuth 2 z PKCE (w kodzie jest tylko publiczny *App key*), dostęp tylko do folderu aplikacji `Apps/<nazwa>` w Dropbox. Każde urządzenie zapisuje własny plik `kopia-<nazwa>.md` po zmianach (z opóźnieniem ok. minuty), przy zamknięciu aplikacji i po powrocie internetu. Opcjonalnie plik jest szyfrowany hasłem w przeglądarce (PBKDF2 + AES-256-GCM, `kopia-<nazwa>.enc.json`). „Przywróć z Dropbox…” pobiera wybrany plik i importuje go jak zwykły `.md`.
   Konfiguracja w konsoli Dropbox (dropbox.com/developers): aplikacja *Scoped access → App folder*, uprawnienia `files.content.write`, `files.content.read`, `files.metadata.read`, a w *Redirect URIs* adres aplikacji (np. `https://ksus.github.io/Notatnik/`). Po zmianie uprawnień trzeba połączyć się ponownie. Własny App key (np. w forku) wpiszesz w Ustawieniach → Kopie zapasowe → Kopia w Dropbox → Zaawansowane.

**Kilka okien naraz (PWA + karta przeglądarki):** zmiany zapisane w jednym oknie pojawiają się w pozostałych automatycznie (toast „zaktualizowano zmianami z innego okna”). Gdyby okno zapisywało na podstawie nieaktualnych danych (np. karta uśpiona w tle), wersja z drugiego okna jest przed nadpisaniem zachowywana w migawce „zmiany z innego okna” (Ustawienia → Kopie zapasowe).

**Błąd zapisu:** gdy przeglądarka odmówi zapisu (np. pełna pamięć), u góry pojawia się czerwony baner z przyciskiem *Pobierz .md*; znika po następnym udanym zapisie.

Eksport `.md` nadal warto robić ręcznie od czasu do czasu.

## Autor
Autor projektu: Krystian — [krysus@gmail.com](mailto:krysus@gmail.com)
