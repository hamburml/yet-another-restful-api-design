# Yet another RESTful API design compilation

Eine Präsentation zum Entwurf von RESTful APIs: Ressourcen und ihre Benennung, HTTP-Methoden (GET, POST, PUT, DELETE, QUERY), Path- und Query-Parameter, Request-Body sowie Filter und Pagination.

Ziel ist eine klare, einfache Linie: Jede Information hat genau einen Platz (**Path = Identität, Query = Auswahl, Body = Repräsentation**), und wer sie sucht, weiß wo. Jede Aussage ist mit Quellen belegt, vor allem mit RFCs (RFC 9110, RFC 3986, RFC 10008), Fieldings Dissertation und etablierten Guidelines (Zalando, Google AIP, Microsoft Azure, OWASP). Wo Quellen sich widersprechen, steht das auf der Folie. Eigene Schlussfolgerungen sind als „Herleitung“ gekennzeichnet.

Ein TLDR-Modus zeigt nur die fünf wichtigsten Regeln und die Folien, die sie begründen.

## Ansehen

[`index.html`](index.html) (Deutsch) oder [`index.en.html`](index.en.html) (English) im Browser öffnen. Kein Build, keine Abhängigkeiten, keine externen Ressourcen.

| Taste | Wirkung |
|---|---|
| <kbd>←</kbd> <kbd>→</kbd> | Thema wechseln |
| <kbd>↓</kbd> <kbd>↑</kbd> | Details zum Thema |
| <kbd>Leertaste</kbd> | linear durch alle Folien |
| <kbd>M</kbd> | Themenübersicht |
| <kbd>T</kbd> | TLDR-Modus an/aus |

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Präsentation, Deutsch |
| `index.en.html` | Präsentation, Englisch |
| `deck.js` | Folien-Engine und Quellenverzeichnis |
| `style.css` | Layout |

## Fehler gefunden? Verbesserungsvorschläge?

Ich habe die Inhalte gewissenhaft gegen die Quellen geprüft, Fehler kann es trotzdem geben. Wenn dir etwas auffällt, etwa ein falsch wiedergegebenes Zitat, eine veraltete Quelle, eine strittige Empfehlung oder einfach ein Tippfehler, freue ich mich über ein [Issue](https://github.com/hamburml/yet-another-restful-api-design/issues). Ein Verweis auf die passende Quelle hilft beim Nachprüfen.

## Hinweis

Die Präsentation wurde mit Hilfe von KI im Interview-Verfahren erstellt und anhand der genannten Quellen geprüft.

## Lizenz

Von Michael Hamburger, lizenziert unter [CC BY 4.0](LICENSE). Zitate und Inhalte Dritter sind davon nicht erfasst und bleiben unter ihrer jeweiligen Lizenz. Die Lizenz je Quelle steht im Quellenverzeichnis der Präsentation.
