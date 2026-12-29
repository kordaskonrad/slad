# ŚLAD — v0.1.0 TEST

Otwarty projekt rejestru obywatelskich obserwacji zwierząt w okresie używania pirotechniki. Nie ustala automatycznie przyczyny urazu/śmierci.

## Uruchomienie
```sh
python3 -m http.server 8000 --directory dist
```
Otwórz http://localhost:8000. Na telefonie użyj wersji HTTPS. Aplikacja nie wymaga zależności ani serwera API. Wybierz „Dane przykładowe”, przejdź cztery etapy, zakończ test. Nie używaj rzeczywistych danych w demonstracji.

## Zakres
- PWA, manifest, ikony, cache statycznych zasobów.
- Formularz czteroetapowy, lokalny podgląd zdjęcia, walidacja sygnatury i rozmiaru, SHA-256.
- Odczyt podstawowych pól EXIF z JPEG/TIFF: producent, model, data, strefa, GPS. HEIC/PNG/WebP mogą nie zwracać EXIF; podgląd zależy od przeglądarki. Hash nie dowodzi autentyczności.
- GPS telefonu za zgodą; osobny od EXIF.
- Żadnego API, analityki, kont, trwałego zapisu zgłoszeń ani transmisji zdjęć. Cache dotyczy tylko zasobów aplikacji.
- Licencja repozytorium: zgodnie z istniejącym LICENSE.

## Testy
`node --test tests/exif.test.cjs`; `node --check dist/app.js`; `node --check dist/sw.js`.
Scenariusz przeglądarkowy: blokada pustego formularza, dane syntetyczne, hash, przejście kroków, podsumowanie, zakończenie. Fizyczne iOS/Android, GPS z uprawnieniami i instalacja offline wymagają osobnego sprawdzenia.

## Produkcja
NIE uruchamiać realnego zbierania danych do spełnienia warunków z [architektury backendu](docs/backend.md).
