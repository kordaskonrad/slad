# Bezpieczny backend — projekt, nie wdrożony

## Granica TEST / produkcja
TEST to wyłącznie statyczna strona. Produkcja zostanie uruchomiona osobno dopiero po uzgodnieniu administratora, informacji prywatności, retencji, ról, testów bezpieczeństwa i obciążenia. Nie publikować surowych danych. Plan: PHP 8.x + MySQL na istniejącym hostingu po weryfikacji limitów, magazyn prywatny poza webroot lub odpowiednio zakontraktowany magazyn obiektowy w UE. Brak płatnych zobowiązań.

## Dane
- accounts: UUID, zaszyfrowany e-mail, zweryfikowano, role; oddzielne MFA moderatorów.
- reports: UUID, account_id, received_at UTC, observed_at oraz strefa lub nieznana, typ, stan, okoliczności, opis, rejon, opcjonalne GPS i dokładność, verification_status (pending/accepted/rejected/duplicate), cause_status (unknown/suspected/expert_documented).
- evidence: UUID, report_id, losowy klucz obiektu, rozmiar, rzeczywisty MIME, SHA256, wybrane pola EXIF, flagi walidacji. Bez identyfikatorów sprzętu.
- reviews: report_id, reviewer_id, decision, rationale, timestamp. Audit log bez wrażliwych treści. Żądania usunięcia i retencja.
- Oryginały niezmienione; bezpośrednio niepubliczne. Miniatury po strip EXIF, kontrola dostępu per obiekt. Mapa tylko agregaty o odpowiednio dużej liczności.

## API i kontrola
POST /auth/start i /auth/verify — krótkotrwałe jednorazowe kody, limity, bez ujawniania istnienia konta, bezpieczne sesje HttpOnly/SameSite/Secure, CSRF. Turnstile lub równoważny challenge z weryfikacją serwerową, idempotencja, limity per konto i sieć, ograniczone logi.
POST /reports — walidacja schematu, limit rozmiaru i częstotliwości, allowlist formatów oraz bezpieczne dekodowanie; upload do kwarantanny, odczyt EXIF w izolowanym procesie z limitami zasobów, hash liczony przez serwer. Deduplikacja dokładna i przegląd podobnych zdarzeń. Nie ufać EXIF ani deklaracjom, nie odrzucać automatycznie braku EXIF.
GET /moderation/reports i POST /moderation/reviews — wyłącznie autoryzowany moderator, MFA, kontrola ról na serwerze, log decyzji. Żaden publiczny endpoint oryginałów.
GET /public/summary — tylko agregaty po moderacji, minimalna liczność komórek, brak dokładnych współrzędnych.
## GO / NO-GO
Administrator i dokumenty, partner przyrodniczy i moderatorzy, testy nadużyć i autoryzacji obiektowej, XSS/CSRF, upload błędnych i wielkich obrazów, ataki powtórzeniowe, duplikaty, usuwanie, backup i odtworzenie, monitoring obciążenia, realne mobilne testy. Bez zaliczenia: utrzymać TEST.
