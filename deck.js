/*
 * Mini-Folienengine ohne Abhängigkeiten.
 *  ← →  Thema wechseln     ↓ ↑  Details öffnen / schließen
 *  Leertaste / Bild ab/auf  linear durch alle Folien
 *  M  Übersicht            Home / End  Anfang / Ende
 * URL-Hash: #/<Thema>/<Folie> (1-basiert)
 */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Quellenverzeichnis. Schlüssel werden in data-src der Fußzeilen       */
  /* verwendet: data-src="rfc9110#9.3.1; zal#MUST keep URLs verb-free"    */
  /* ------------------------------------------------------------------ */
  const SOURCES = {
    rfc9110: {
      group: 'Normen (IETF)', short: 'RFC 9110', anchor: true,
      full: 'RFC 9110: HTTP Semantics. Fielding, Nottingham, Reschke (Hrsg.), Juni 2022',
      url: 'https://www.rfc-editor.org/rfc/rfc9110.html',
      license: '© IETF Trust und die Autoren, Bedingungen laut BCP 78 und IETF Trust Legal Provisions (Copyright-Hinweis im RFC-Text).',
      status: 'Online-Fassung eingesehen (§3.2, 4.1, 8.1 bis 8.3, 8.8.3, 9.2.1, 9.2.2, 9.3 mit 9.3.1 bis 9.3.5, 10.2.2, 13.1.1, 15.3 bis 15.6 mit 15.3.1, 15.5.1, 15.6.1, 17.9).'
    },
    rfc3986: {
      group: 'Normen (IETF)', short: 'RFC 3986', anchor: true,
      full: 'RFC 3986: Uniform Resource Identifier (URI): Generic Syntax. Berners-Lee, Fielding, Masinter, Januar 2005',
      url: 'https://www.rfc-editor.org/rfc/rfc3986.html',
      license: '© The Internet Society (2005) (Copyright-Hinweis im RFC-Text).',
      status: 'Online-Fassung eingesehen (§1.1, §1.1.3, §1.2.2, §3 Syntax, §3.2.3 Port, §3.3 Path, §3.4 Query, §3.5 Fragment, §6.2.2 Normalisierung).'
    },
    rfc10008: {
      group: 'Normen (IETF)', short: 'RFC 10008', anchor: true,
      full: 'RFC 10008: The HTTP QUERY Method. Reschke et al., Juni 2026 (Standards Track)',
      url: 'https://www.rfc-editor.org/rfc/rfc10008.html',
      license: '© IETF Trust und die Autoren, Bedingungen laut BCP 78 und IETF Trust Legal Provisions (Copyright-Hinweis im RFC-Text).',
      status: 'Online-Fassung eingesehen (Abstract, §1 Einleitung, §4 Security Considerations). Werkzeug-/Gateway-Unterstützung nicht geprüft.'
    },
    rfc5789: {
      group: 'Normen (IETF)', short: 'RFC 5789', anchor: true,
      full: 'RFC 5789: PATCH Method for HTTP. Dusseault, Snell, März 2010 (Standards Track)',
      url: 'https://www.rfc-editor.org/rfc/rfc5789.html',
      license: '© IETF Trust und die Autoren, Bedingungen laut BCP 78 und IETF Trust Legal Provisions (Copyright-Hinweis im RFC-Text).',
      status: 'Online-Fassung eingesehen am 29.11.2026 (§1 Introduction), §2 The PATCH Method am 02.12.2026.'
    },
    fielding: {
      group: 'Fachliteratur', short: 'Fielding 2000',
      full: 'R. T. Fielding: Architectural Styles and the Design of Network-based Software Architectures. Dissertation, UC Irvine, 2000. Kapitel 5: Representational State Transfer (REST)',
      url: 'https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm',
      license: '© Roy Thomas Fielding, 2000, alle Rechte vorbehalten (Fußnote der Seite). Nur kurze Zitate mit Quellenangabe.',
      status: 'Kapitel 5 online eingesehen (5.1 bis 5.2.1.1).'
    },
    fielding08: {
      group: 'Fachliteratur', short: 'Fielding 2008',
      full: 'R. T. Fielding: REST APIs must be hypertext-driven. Blogpost, 2008',
      url: 'https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven',
      license: 'Keine Lizenzangabe auf der Seite gefunden (nicht verifiziert). Nur kurze Zitate mit Quellenangabe.',
      status: 'Online eingesehen.'
    },
    fowler: {
      group: 'Fachliteratur', short: 'Fowler RMM',
      full: 'M. Fowler: Richardson Maturity Model. martinfowler.com (nach einem Vortrag von Leonard Richardson)',
      url: 'https://martinfowler.com/articles/richardsonMaturityModel.html',
      license: '© Martin Fowler (Seitenfuß). Nur kurze Zitate mit Quellenangabe.',
      status: 'Online vollständig gelesen am 23.11.2026 (Level 0 bis 3 und Abschnitt The Meaning of the Levels).'
    },
    richardson08: {
      group: 'Fachliteratur', short: 'Richardson 2008',
      full: 'L. Richardson: Justice Will Take Us Millions Of Intricate Moves. Vortrag auf der QCon, 20.11.2008 (Folien und Text), Act Three: The Maturity Heuristic',
      url: 'https://www.crummy.com/writing/speaking/2008-QCon/',
      license: '© Leonard Richardson. Laut Seitenfuß „unless otherwise noted, all text licensed under a Creative Commons License“, welche genau, steht dort nicht (nicht verifiziert). Nur kurze Zitate mit Quellenangabe.',
      status: 'Online eingesehen am 23.11.2026 (Einstiegsseite mit Datum, Act Three). Richardson stuft Web-Services danach ein, ob sie „zero, one, two, or three technologies“ des Web-Stacks nutzen (Level One: URIs, Level Two: HTTP, Level Three: Hypermedia). Die Bezeichnung „Richardson Maturity Model“ und die Beispiele mit Arzttermin stammen aus Fowlers Artikel, nicht aus diesem Vortrag.'
    },
    starke: {
      group: 'Fachliteratur', short: 'Tilkov in Starke',
      full: 'S. Tilkov: Abschnitt 4.4.15 "REST-Architektur", S. 117 bis 119, in: G. Starke: Effektive Softwarearchitekturen. Ein praktischer Leitfaden. 10., überarbeitete Auflage. Hanser Verlag, 2024 (ISBN 978-3-446-47672-1)',
      url: 'https://www.hanser-fachbuch.de/Effektive-Softwarearchitekturen/978-3-446-47672-1',
      license: 'Urheberrechtlich geschütztes Buch, Rechte beim Verlag (Lizenz nicht geprüft). Im Deck nicht wörtlich zitiert.',
      status: '10. Auflage gelesen (4.4.15, S. 117 bis 119). Der Abschnitt stammt von Stefan Tilkov, nicht von Starke. Seitenzahlen sind Buchseiten.'
    },
    zal: {
      group: 'Guidelines', short: 'Zalando',
      full: 'Zalando RESTful API and Event Guidelines (Regel-Titel im Chip genannt)',
      url: 'https://opensource.zalando.com/restful-api-guidelines/',
      license: 'CC BY 4.0 (Repository zalando/restful-api-guidelines, Datei LICENSE). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen (Kapitel URLs, HTTP-Requests, Hypermedia, Pagination, Header).'
    },
    owaspcs: {
      group: 'Guidelines', short: 'OWASP REST Cheat Sheet',
      full: 'OWASP Cheat Sheet Series: REST Security Cheat Sheet, Abschnitt Sensitive information in HTTP requests',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html',
      license: 'CC BY-SA 4.0 (Repository OWASP/CheatSheetSeries, Datei LICENSE.md). Im Deck sinngemäß wiedergegeben, nicht wörtlich zitiert.',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      status: 'Online eingesehen am 23.11.2026, nur der Abschnitt Sensitive information in HTTP requests.'
    },
    ade318: {
      group: 'Guidelines', short: 'ADE-318',
      full: 'API Design Essentials, ADE-318 Query Parameter Convention (Community-Guideline, Repository alivedise/api-design-essentials)',
      url: 'https://github.com/alivedise/api-design-essentials/blob/main/docs/en/REST%20basics/318.md',
      license: 'Keine Lizenz im Repository (laut GitHub-API). Im Deck sinngemäß wiedergegeben.',
      status: 'Online eingesehen am 23.11.2026. Kein Standard: Repository vom April 2026, ohne Lizenz, Dokumentstatus reviewing. Das Dokument erlaubt Query-Parameter bei POST (MAY) und empfiehlt den Payload (SHOULD).'
    },
    aip133: {
      group: 'Guidelines', short: 'Google AIP-133',
      full: 'Google API Improvement Proposals, AIP-133: Standard methods: Create',
      url: 'https://google.aip.dev/133',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen am 23.11.2026 (HTTP-Abbildung, user-specified ID). Gilt fuer gRPC/Protobuf mit HTTP-Transcoding.'
    },
    aip127: {
      group: 'Guidelines', short: 'Google AIP-127',
      full: 'Google API Improvement Proposals, AIP-127: HTTP and gRPC Transcoding',
      url: 'https://google.aip.dev/127',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen (HTTP method and path). Abbildung von Feldern auf Pfad, Body und Query.'
    },
    rfc9205: {
      group: 'Normen (IETF)', short: 'RFC 9205', anchor: true,
      full: 'RFC 9205: Building Protocols with HTTP (BCP 56). Nottingham, Juni 2022',
      url: 'https://www.rfc-editor.org/rfc/rfc9205.html',
      license: '© IETF Trust und die Autoren, Bedingungen laut BCP 78 und IETF Trust Legal Provisions (Copyright-Hinweis im RFC-Text).',
      status: 'Online-Fassung eingesehen (§4.5.1 GET, §4.7 Header). Richtet sich vor allem an IETF-Spezifikationen.'
    },
    owasp: {
      group: 'Guidelines', short: 'OWASP API Top 10',
      full: 'OWASP API Security Top 10, Ausgabe 2023',
      url: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/',
      license: 'CC BY-SA 4.0 (Repository OWASP/API-Security, README). Im Deck sinngemäß wiedergegeben, nicht wörtlich zitiert.',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      status: 'Online eingesehen (API2:2023 Broken Authentication).'
    },
    aip132: {
      group: 'Guidelines', short: 'Google AIP-132',
      full: 'Google API Improvement Proposals, AIP-132: Standard methods: List',
      url: 'https://google.aip.dev/132',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen.'
    },
    aip216: {
      group: 'Guidelines', short: 'Google AIP-216',
      full: 'Google API Improvement Proposals, AIP-216: States',
      url: 'https://google.aip.dev/216',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen. Zustand als Enum-Feld, nicht als Pfadsegment.'
    },
    aip136: {
      group: 'Guidelines', short: 'Google AIP-136',
      full: 'Google API Improvement Proposals, AIP-136: Custom methods',
      url: 'https://google.aip.dev/136',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen (Guidance: HTTP-Methode, URI mit :verb).'
    },
    aip158: {
      group: 'Guidelines', short: 'Google AIP-158',
      full: 'Google API Improvement Proposals, AIP-158: Pagination',
      url: 'https://google.aip.dev/158',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen.'
    },
    whitehouse: {
      group: 'Guidelines', short: 'White House',
      full: 'The White House: Web API Standards, Abschnitt RESTful URLs',
      url: 'https://github.com/WhiteHouse/api-standards',
      license: 'Keine Lizenz im Repository (GitHub-API: keine Lizenz, Repository archiviert). Rechtslage nicht verifiziert. Nur kurze Zitate mit Quellenangabe.',
      status: 'Online eingesehen (README.md, Abschnitt RESTful URLs).'
    },
    azure: {
      group: 'Guidelines', short: 'Azure REST',
      full: 'Microsoft Azure REST API Guidelines, Abschnitte Performing an Action, HTTP Query Parameters and Header Values, Collections',
      url: 'https://github.com/microsoft/api-guidelines/blob/vNext/azure/Guidelines.md',
      license: 'CC BY 4.0 (Repository microsoft/api-guidelines, Datei license.txt). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen (Branch vNext, Abschnitte Performing an Action, HTTP Query Parameters and Header Values, Collections, Common API Patterns).'
    },
    azurearch: {
      group: 'Guidelines', short: 'Azure Architecture Center',
      full: 'Microsoft Azure Architecture Center: Web API Design Best Practices, Abschnitt Implement data pagination and filtering (ms.date 2025-03-27)',
      url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design',
      license: 'Microsoft Learn, Lizenz nicht verifiziert. Im Deck nur sinngemäß wiedergegeben.',
      status: 'Online eingesehen am 23.11.2026, Abschnitt Implement data pagination and filtering.'
    },
    aip190: {
      group: 'Guidelines', short: 'Google AIP-190',
      full: 'Google API Improvement Proposals, AIP-190: Naming conventions',
      url: 'https://google.aip.dev/190',
      license: 'CC BY 4.0, Code-Beispiele Apache 2.0 (Repository aip-dev/google.aip.dev, README und LICENSE.md). Zitate sind teils gekürzt oder ins Deutsche übertragen.',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      status: 'Online eingesehen. Die Adjektiv-Regel steht bei Message-Namen (Protobuf), nicht bei URI-Pfaden.'
    }
  };

  /* ------------------------------------------------------------------ */
  /* Sprache: <html lang> bestimmt die Fassung (index.html = de,          */
  /* index.en.html = en). Der Umschalter oben rechts wechselt die Datei    */
  /* und behält die aktuelle Folie bei.                                    */
  /* ------------------------------------------------------------------ */
  const SOURCES_EN = {
    rfc9110: {
      group: 'Standards (IETF)',
      full: 'RFC 9110: HTTP Semantics. Fielding, Nottingham, Reschke (eds.), June 2022',
      license: '© IETF Trust and the authors, terms according to BCP 78 and IETF Trust Legal Provisions (copyright notice in the RFC text).',
      status: 'Online version reviewed (§3.2, 4.1, 8.1 to 8.3, 8.8.3, 9.2.1, 9.2.2, 9.3 with 9.3.1 to 9.3.5, 10.2.2, 13.1.1, 15.3 to 15.6 with 15.3.1, 15.5.1, 15.6.1, 17.9).'
    },
    rfc3986: {
      group: 'Standards (IETF)',
      full: 'RFC 3986: Uniform Resource Identifier (URI): Generic Syntax. Berners-Lee, Fielding, Masinter, January 2005',
      license: '© The Internet Society (2005) (copyright notice in the RFC text).',
      status: 'Online version reviewed (§1.1, §1.1.3, §1.2.2, §3 Syntax Components, §3.2.3 Port, §3.3 Path, §3.4 Query, §3.5 Fragment, §6.2.2 Normalization).'
    },
    rfc10008: {
      group: 'Standards (IETF)',
      full: 'RFC 10008: The HTTP QUERY Method. Reschke et al., June 2026 (Standards Track)',
      license: '© IETF Trust and the authors, terms according to BCP 78 and IETF Trust Legal Provisions (copyright notice in the RFC text).',
      status: 'Online version reviewed (abstract, §1 Introduction, §4 Security Considerations). Tool/gateway support not checked.'
    },
    rfc5789: {
      group: 'Standards (IETF)',
      full: 'RFC 5789: PATCH Method for HTTP. Dusseault, Snell, March 2010 (Standards Track)',
      license: '© IETF Trust and the authors, terms according to BCP 78 and IETF Trust Legal Provisions (copyright notice in the RFC text).',
      status: 'Online version reviewed on 29 Nov 2026 (§1 Introduction), §2 The PATCH Method on 2 Dec 2026.'
    },
    fielding: {
      group: 'Technical literature',
      full: 'R. T. Fielding: Architectural Styles and the Design of Network-based Software Architectures. Dissertation, UC Irvine, 2000. Chapter 5: Representational State Transfer (REST)',
      license: '© Roy Thomas Fielding, 2000, all rights reserved (footnote of the page). Only short quotes with attribution.',
      status: 'Chapter 5 reviewed online (5.1 to 5.2.1.1).'
    },
    fielding08: {
      group: 'Technical literature',
      full: 'R. T. Fielding: REST APIs must be hypertext-driven. Blog post, 2008',
      license: 'No license information found on the page (not verified). Only short quotes with attribution.',
      status: 'Reviewed online.'
    },
    fowler: {
      group: 'Technical literature',
      full: 'M. Fowler: Richardson Maturity Model. martinfowler.com (after a talk by Leonard Richardson)',
      license: '© Martin Fowler (page footer). Only short quotes with attribution.',
      status: 'Read completely online on 23 Nov 2026 (Level 0 to 3 and section The Meaning of the Levels).'
    },
    richardson08: {
      group: 'Technical literature',
      full: 'L. Richardson: Justice Will Take Us Millions Of Intricate Moves. Talk at QCon, 20 Nov 2008 (slides and text), Act Three: The Maturity Heuristic',
      license: '© Leonard Richardson. According to the page footer, "unless otherwise noted, all text licensed under a Creative Commons License"; which one is not stated there (not verified). Only short quotes with attribution.',
      status: 'Reviewed online on 23 Nov 2026 (landing page with date, Act Three). Richardson classifies web services by whether they use "zero, one, two, or three technologies" of the web stack (Level One: URIs, Level Two: HTTP, Level Three: Hypermedia). The term "Richardson Maturity Model" and the doctor appointment examples come from Fowler\'s article, not from this talk.'
    },
    starke: {
      group: 'Technical literature',
      full: 'S. Tilkov: Section 4.4.15 "REST-Architektur", pp. 117 to 119, in: G. Starke: Effektive Softwarearchitekturen. Ein praktischer Leitfaden (English: "Effective Software Architectures. A Practical Guide") (unofficial translation). 10th, revised edition. Hanser Verlag, 2024 (ISBN 978-3-446-47672-1)',
      license: 'Copyrighted book, rights held by the publisher (license not checked). Not quoted verbatim in the deck.',
      status: '10th edition read (4.4.15, pp. 117 to 119). The section was written by Stefan Tilkov, not by Starke. Page numbers are book pages.'
    },
    zal: {
      group: 'Guidelines',
      full: 'Zalando RESTful API and Event Guidelines (rule titles are given in the chip)',
      license: 'CC BY 4.0 (repository zalando/restful-api-guidelines, file LICENSE). Quotes are partly shortened.',
      status: 'Reviewed online (chapters URLs, HTTP requests, Hypermedia, Pagination, Header).'
    },
    owaspcs: {
      group: 'Guidelines',
      full: 'OWASP Cheat Sheet Series: REST Security Cheat Sheet, section Sensitive information in HTTP requests',
      license: 'CC BY-SA 4.0 (repository OWASP/CheatSheetSeries, file LICENSE.md). Paraphrased in the deck, not quoted verbatim.',
      status: 'Reviewed online on 23 Nov 2026, only the section Sensitive information in HTTP requests.'
    },
    ade318: {
      group: 'Guidelines',
      full: 'API Design Essentials, ADE-318 Query Parameter Convention (community guideline, repository alivedise/api-design-essentials)',
      license: 'No license in the repository (according to the GitHub API). Paraphrased in the deck.',
      status: 'Reviewed online on 23 Nov 2026. Not a standard: repository from April 2026, without license, document status reviewing. The document allows query parameters on POST (MAY) and recommends the payload (SHOULD).'
    },
    aip133: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-133: Standard methods: Create',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online on 23 Nov 2026 (HTTP mapping, user-specified ID). Applies to gRPC/Protobuf with HTTP transcoding.'
    },
    aip127: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-127: HTTP and gRPC Transcoding',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online (HTTP method and path). Mapping of fields to path, body and query.'
    },
    rfc9205: {
      group: 'Standards (IETF)',
      full: 'RFC 9205: Building Protocols with HTTP (BCP 56). Nottingham, June 2022',
      license: '© IETF Trust and the authors, terms according to BCP 78 and IETF Trust Legal Provisions (copyright notice in the RFC text).',
      status: 'Online version reviewed (§4.5.1 GET, §4.7 Header). Aimed mainly at IETF specifications.'
    },
    owasp: {
      group: 'Guidelines',
      full: 'OWASP API Security Top 10, 2023 edition',
      license: 'CC BY-SA 4.0 (repository OWASP/API-Security, README). Paraphrased in the deck, not quoted verbatim.',
      status: 'Reviewed online (API2:2023 Broken Authentication).'
    },
    aip132: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-132: Standard methods: List',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online.'
    },
    aip216: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-216: States',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online. State as an enum field, not as a path segment.'
    },
    aip136: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-136: Custom methods',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online (Guidance: HTTP method, URI with :verb).'
    },
    aip158: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-158: Pagination',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online.'
    },
    whitehouse: {
      group: 'Guidelines',
      full: 'The White House: Web API Standards, section RESTful URLs',
      license: 'No license in the repository (GitHub API: no license, repository archived). Legal situation not verified. Only short quotes with attribution.',
      status: 'Reviewed online (README.md, section RESTful URLs).'
    },
    azure: {
      group: 'Guidelines',
      full: 'Microsoft Azure REST API Guidelines, sections Performing an Action, HTTP Query Parameters and Header Values, Collections',
      license: 'CC BY 4.0 (repository microsoft/api-guidelines, file license.txt). Quotes are partly shortened.',
      status: 'Reviewed online (branch vNext, sections Performing an Action, HTTP Query Parameters and Header Values, Collections, Common API Patterns).'
    },
    azurearch: {
      group: 'Guidelines',
      full: 'Microsoft Azure Architecture Center: Web API Design Best Practices, section Implement data pagination and filtering (ms.date 2025-03-27)',
      license: 'Microsoft Learn, license not verified. Only paraphrased in the deck.',
      status: 'Reviewed online on 23 Nov 2026, section Implement data pagination and filtering.'
    },
    aip190: {
      group: 'Guidelines',
      full: 'Google API Improvement Proposals, AIP-190: Naming conventions',
      license: 'CC BY 4.0, code samples Apache 2.0 (repository aip-dev/google.aip.dev, README and LICENSE.md). Quotes are partly shortened.',
      status: 'Reviewed online. The adjective rule applies to message names (Protobuf), not to URI paths.'
    }
  };

  const LANG = document.documentElement.lang === 'en' ? 'en' : 'de';
  const OTHER_PAGE = LANG === 'en' ? 'index.html' : 'index.en.html';
  if (LANG === 'en') {
    Object.keys(SOURCES_EN).forEach((k) => { if (SOURCES[k]) Object.assign(SOURCES[k], SOURCES_EN[k]); });
  }

  const I18N = {
    de: {
      sources: 'Quellen:', link: '[Link]', status: 'Prüfstand: ', license: 'Lizenz: ', licenseText: ' [Lizenztext]',
      unknownSource: 'Unbekannte Quelle:',
      tldr: 'TLDR',
      slide: (i, n) => `Folie ${i} von ${n}`,
      live: (h, nh, t, v, nv) => `Thema ${h} von ${nh}: ${t}. Folie ${v} von ${nv}.`
    },
    en: {
      sources: 'Sources:', link: '[Link]', status: 'Verification status: ', license: 'License: ', licenseText: ' [License text]',
      unknownSource: 'Unknown source:',
      tldr: 'TLDR',
      slide: (i, n) => `Slide ${i} of ${n}`,
      live: (h, nh, t, v, nv) => `Topic ${h} of ${nh}: ${t}. Slide ${v} of ${nv}.`
    }
  }[LANG];

  /* ------------------------------------------------------------------ */
  /* Quellen-Chips und Quellenverzeichnis erzeugen                        */
  /* ------------------------------------------------------------------ */
  function buildSourceFooters() {
    document.querySelectorAll('footer.src[data-src]').forEach((footer) => {
      const items = footer.dataset.src.split(';').map((s) => s.trim()).filter(Boolean);
      footer.textContent = '';
      const label = document.createElement('span');
      label.className = 'src__label';
      label.textContent = I18N.sources;
      footer.append(label);

      items.forEach((item) => {
        const [id, ...rest] = item.split('#');
        const detail = rest.join('#').trim();
        const src = SOURCES[id.trim()];
        if (!src) {
          console.warn(I18N.unknownSource, id);
          return;
        }
        const text = src.short + (detail ? (src.anchor ? ' §' + detail : ': ' + detail) : '');
        const href = src.url ? (src.anchor && detail ? src.url + '#section-' + detail : src.url) : null;
        const el = document.createElement(href ? 'a' : 'span');
        el.className = 'src__chip';
        el.textContent = text;
        el.title = src.full;
        if (href) {
          el.href = href;
          el.target = '_blank';
          el.rel = 'noopener noreferrer';
        }
        footer.append(el);
      });
    });
  }

  function buildBibliography() {
    const host = document.getElementById('bibliography');
    if (!host) return;
    const groups = {};
    Object.values(SOURCES).forEach((s) => { (groups[s.group] = groups[s.group] || []).push(s); });
    Object.entries(groups).forEach(([name, list]) => {
      const h = document.createElement('h3');
      h.textContent = name;
      const ul = document.createElement('ul');
      list.forEach((s) => {
        const li = document.createElement('li');
        li.append(s.full + ' ');
        if (s.url) {
          const a = document.createElement('a');
          a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
          a.textContent = I18N.link;
          li.append(a);
        }
        const st = document.createElement('div');
        st.style.cssText = 'font-size:0.8em;color:var(--muted)';
        st.textContent = I18N.status + s.status;
        li.append(st);
        if (s.license) {
          const lc = document.createElement('div');
          lc.style.cssText = 'font-size:0.8em;color:var(--muted)';
          lc.append(I18N.license + s.license);
          if (s.licenseUrl) {
            const la = document.createElement('a');
            la.href = s.licenseUrl; la.target = '_blank'; la.rel = 'noopener noreferrer';
            la.textContent = I18N.licenseText;
            lc.append(la);
          }
          li.append(lc);
        }
        ul.append(li);
      });
      host.append(h, ul);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Herleitung-Badges: Klick oder Enter blendet die Begründung ein        */
  /* Eigene Begründung per data-why, sonst der title-Text                  */
  /* ------------------------------------------------------------------ */
  function buildDerivedBadges() {
    document.querySelectorAll('.derived').forEach((badge) => {
      const why = badge.dataset.why || badge.getAttribute('title') || '';
      badge.removeAttribute('title');
      badge.tabIndex = 0;
      badge.setAttribute('role', 'button');
      badge.setAttribute('aria-expanded', 'false');

      const note = document.createElement('span');
      note.className = 'derived-note';
      note.hidden = true;
      note.textContent = why;
      badge.after(note);

      const toggle = () => {
        note.hidden = !note.hidden;
        badge.setAttribute('aria-expanded', String(!note.hidden));
      };
      badge.addEventListener('click', toggle);
      badge.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Folien-Navigation                                                    */
  /* ------------------------------------------------------------------ */
  const deck = document.getElementById('deck');
  const topics = Array.from(deck.querySelectorAll(':scope > .topic'));
  const slidesOf = topics.map((t) => Array.from(t.querySelectorAll(':scope > .slide')));

  const bar = document.getElementById('progress-bar');
  const crumb = document.getElementById('crumb');
  const pos = document.getElementById('pos');
  const live = document.getElementById('live');
  const btn = {
    up: document.getElementById('nav-up'),
    down: document.getElementById('nav-down'),
    left: document.getElementById('nav-left'),
    right: document.getElementById('nav-right')
  };
  const overview = document.getElementById('overview');
  const tldrBtn = document.getElementById('toggle-tldr');
  const langSwitch = document.getElementById('lang-switch');

  let h = 0;
  let v = 0;
  /* TLDR-Modus: nur Folien mit data-tldr bleiben sichtbar, alle anderen werden übersprungen */
  let tldrMode = false;

  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

  const isVisible = (hh, vv) => !tldrMode || slidesOf[hh][vv].hasAttribute('data-tldr');
  const visibleIdx = (hh) => slidesOf[hh].map((_, j) => j).filter((j) => isVisible(hh, j));
  const visibleTopics = () => topics.map((_, i) => i).filter((i) => visibleIdx(i).length > 0);
  const totalVisible = () => visibleTopics().reduce((n, i) => n + visibleIdx(i).length, 0);

  function linearIndex(hh, vv) {
    let n = 0;
    for (let i = 0; i < hh; i++) n += visibleIdx(i).length;
    return n + visibleIdx(hh).indexOf(vv);
  }

  /* Nächste sichtbare Position zu (nh, nv): erst weiter hinten, sonst die letzte davor */
  function snap(nh, nv) {
    nh = clamp(nh, 0, topics.length - 1);
    nv = clamp(nv, 0, slidesOf[nh].length - 1);
    if (isVisible(nh, nv)) return [nh, nv];
    const same = visibleIdx(nh);
    if (same.length) {
      const after = same.find((j) => j > nv);
      return [nh, after !== undefined ? after : same[same.length - 1]];
    }
    const vt = visibleTopics();
    if (!vt.length) return [nh, nv];
    const nextTopic = vt.find((i) => i > nh);
    const t = nextTopic !== undefined ? nextTopic : vt[vt.length - 1];
    return [t, visibleIdx(t)[0]];
  }

  function render(dir) {
    deck.dataset.dir = dir || '';
    slidesOf.forEach((list, i) => list.forEach((s, j) => {
      const active = i === h && j === v;
      s.hidden = !active;
      s.classList.toggle('is-active', active);
    }));
    updateNextHints();

    const vt = visibleTopics();
    const tpos = vt.indexOf(h);
    const vis = visibleIdx(h);
    const vpos = vis.indexOf(v);
    const count = vis.length;
    const title = topics[h].dataset.title || '';
    crumb.textContent = (tldrMode ? I18N.tldr + ' · ' : '') + `${tpos + 1}. ${title}` + (count > 1 ? `  (${vpos + 1}/${count})` : '');
    const total = totalVisible();
    const idx = linearIndex(h, v);
    pos.textContent = I18N.slide(idx + 1, total) + (tldrMode ? ' · ' + I18N.tldr : '');
    bar.style.width = ((idx + 1) / total * 100) + '%';

    btn.left.disabled = tpos === 0;
    btn.right.disabled = tpos === vt.length - 1;
    btn.up.disabled = vpos === 0;
    btn.down.disabled = vpos >= count - 1;
    btn.down.classList.toggle('has-more', vpos < count - 1);
    tldrBtn.setAttribute('aria-pressed', String(tldrMode));

    document.title = `${title} | Yet another RESTful API design compilation`;
    live.textContent = I18N.live(tpos + 1, vt.length, title, vpos + 1, count) + (tldrMode ? ' ' + I18N.tldr + '.' : '');
    const hash = `#/${h + 1}/${v + 1}` + (tldrMode ? '/tldr' : '');
    history.replaceState(null, '', hash);
    langSwitch.href = OTHER_PAGE + hash;
  }

  function go(nh, nv, dir) {
    [nh, nv] = snap(nh, nv);
    if (nh === h && nv === v) return;
    const d = dir || (nh !== h ? 'h' : 'v');
    h = nh; v = nv;
    render(d);
  }

  function right() {
    const vt = visibleTopics();
    const t = vt[vt.indexOf(h) + 1];
    if (t !== undefined) go(t, visibleIdx(t)[0], 'h');
  }
  function left() {
    const vt = visibleTopics();
    const k = vt.indexOf(h) - 1;
    if (k >= 0) go(vt[k], visibleIdx(vt[k])[0], 'h');
  }
  function down() {
    const vis = visibleIdx(h);
    const n = vis[vis.indexOf(v) + 1];
    if (n !== undefined) go(h, n, 'v');
  }
  function up() {
    const vis = visibleIdx(h);
    const k = vis.indexOf(v) - 1;
    if (k >= 0) go(h, vis[k], 'v');
  }
  function next() {
    const vis = visibleIdx(h);
    if (vis.indexOf(v) < vis.length - 1) down(); else right();
  }
  function prev() {
    const vis = visibleIdx(h);
    if (vis.indexOf(v) > 0) { up(); return; }
    const vt = visibleTopics();
    const k = vt.indexOf(h) - 1;
    if (k >= 0) {
      const last = visibleIdx(vt[k]);
      go(vt[k], last[last.length - 1], 'h');
    }
  }

  function setTldr(on) {
    if (on === tldrMode) return;
    tldrMode = on;
    [h, v] = snap(h, v);
    render('');
  }

  /* Hash: #/<Thema>/<Folie> oder #/<Thema>/<Folie>/tldr (1-basiert, Nummern der vollständigen Fassung) */
  function parseHash() {
    const m = /^#\/(\d+)(?:\/(\d+))?(?:\/(tldr))?$/.exec(location.hash);
    if (!m) return null;
    return [parseInt(m[1], 10) - 1, (m[2] ? parseInt(m[2], 10) : 1) - 1, Boolean(m[3])];
  }

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (overview.open) return; // Esc schließt den Dialog nativ
    switch (e.key) {
      case 'ArrowRight': right(); break;
      case 'ArrowLeft': left(); break;
      case 'ArrowDown': down(); break;
      case 'ArrowUp': up(); break;
      case ' ': case 'PageDown': next(); break;
      case 'PageUp': prev(); break;
      case 'Home': go(0, 0, 'h'); break;
      case 'End': go(topics.length - 1, 0, 'h'); break;
      case 'm': case 'M': openOverview(); break;
      case 't': case 'T': setTldr(!tldrMode); break;
      default: return;
    }
    e.preventDefault();
  });

  btn.left.addEventListener('click', left);
  btn.right.addEventListener('click', right);
  btn.up.addEventListener('click', up);
  btn.down.addEventListener('click', down);

  /* Wischgesten */
  let sx = 0; let sy = 0;
  deck.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
  deck.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'mouse') return;
    const dx = e.clientX - sx; const dy = e.clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 60) return;
    if (Math.abs(dx) > Math.abs(dy)) { dx < 0 ? right() : left(); } else { dy < 0 ? down() : up(); }
  });

  /* Übersicht */
  function openOverview() {
    const list = overview.querySelector('ol');
    list.textContent = '';
    visibleTopics().forEach((i) => {
      const t = topics[i];
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = `${t.dataset.title} (${visibleIdx(i).length})`;
      b.addEventListener('click', () => { overview.close(); go(i, visibleIdx(i)[0], 'h'); });
      li.append(b);
      list.append(li);
    });
    overview.showModal();
  }
  document.getElementById('open-overview').addEventListener('click', openOverview);
  overview.querySelector('[data-close]').addEventListener('click', () => overview.close());

  tldrBtn.addEventListener('click', () => setTldr(!tldrMode));

  window.addEventListener('hashchange', () => {
    const p = parseHash();
    if (!p) return;
    tldrMode = p[2];
    [h, v] = snap(p[0], p[1]);
    render('h');
  });

  /* Hinweis "↓ Titel der naechsten Folie": zeigt die nächste sichtbare Folie des Themas (im TLDR-Modus also ggf. eine spätere) */
  const hints = new Map();
  function buildNextHints() {
    slidesOf.forEach((list) => {
      list.forEach((slide) => {
        const hint = document.createElement('p');
        hint.className = 'next-down';
        hint.hidden = true;
        const body = slide.querySelector(':scope > .slide__body');
        if (body) {
          body.append(hint);
        } else {
          const footer = slide.querySelector(':scope > footer.src');
          if (footer) slide.insertBefore(hint, footer); else slide.append(hint);
        }
        hints.set(slide, hint);
      });
    });
  }
  function updateNextHints() {
    slidesOf.forEach((list, i) => {
      list.forEach((slide, j) => {
        const hint = hints.get(slide);
        const nj = list.findIndex((_, k) => k > j && isVisible(i, k));
        const title = nj >= 0 ? list[nj].querySelector('h1, h2') : null;
        hint.hidden = !title;
        if (title) hint.textContent = '\u2193 ' + title.textContent.replace(/\s+/g, ' ').trim();
      });
    });
  }

  /* Start */
  buildNextHints();
  buildSourceFooters();
  buildBibliography();
  buildDerivedBadges();
  const start = parseHash();
  tldrMode = start ? start[2] : false;
  [h, v] = start ? snap(start[0], start[1]) : [0, 0];
  render('');
})();
