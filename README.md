Book Library to prosta aplikacja internetowa, która pozwala przeglądać książki,
sprawdzać ich szczegóły i zapisywać wybrane pozycje do zakładek.
Dane o książkach są pobierane z Open Library API.

1. Funkcje:

-Przeglądanie listy książek.
-Wyświetlanie szczegółowych informacji o książce.
-Dodawanie i usuwanie książek z zakładek.
-Zapisywanie zakładek w localStorage, dzięki czemu nie znikają po odświeżeniu strony.

2. Technologie:

React służy do tworzenia interfejsu aplikacji.
React Router odpowiada za nawigację między podstronami.
CSS odpowiada za wygląd strony.
Open Library API dostarcza informacje o książkach.
localStorage przechowuje zapisane zakładki.

3. Struktura projektu:

src/components zawiera komponenty BookCard i Layout.
src/context zawiera BookmarkContext, który udostępnia zakładki w całej aplikacji.
src/pages zawiera Library, BookDetails i Bookmarks.
App.jsx odpowiada za konfigurację tras aplikacji.
index.css zawiera style.

4. Jak uruchomić projekt:

-Zainstaluj Node.js.
-Otwórz folder projektu w terminalu.
-Wpisz npm install.
-Wpisz npm run dev.
-Otwórz adres wyświetlony w terminalu.

5. Najważniejsze komponenty

- components:
    BookCard.jsx – komponent odpowiedzialny za wyświetlanie pojedynczej książki, jej okładki, tytułu, autora i przycisku zakładki.
    Layout.jsx – wspólny układ aplikacji zawierający pasek nawigacyjny, miejsce na wyświetlanie podstron (Outlet) oraz stopkę.

- context:
    BookmarkContext.jsx – zarządza zakładkami. Udostępnia funkcje dodawania i usuwania książek oraz zapisuje dane w localStorage.

- pages:
    Library.jsx – główna strona aplikacji. Pobiera książki z API i wyświetla je w postaci kart.
    BookDetails.jsx – wyświetla szczegółowe informacje o wybranej książce.
    Bookmarks.jsx – wyświetla książki zapisane przez użytkownika.

6. Schemat działania

App -> Layout -> Library / BookDetails / Bookmarks
BookCard korzysta z BookmarkContext, aby dodawać i usuwać zakładki.

7. Przemyslenia:

- Najtrudniejszą częścią projektu było udostępnienie zakładek pomiędzy różnymi podstronami. Rozwiązałem to za pomocą Context API i localStorage.
- Co można dodać w przyszłości:
Wyszukiwarkę książek, filtrowanie wyników i możliwość sortowania według tytułu lub autora.
