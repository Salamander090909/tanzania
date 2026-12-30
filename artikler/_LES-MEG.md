# Slik styrer du artiklene

Hver fil i denne mappen er én artikkel. Filer som starter med `_` vises ikke på nettsiden.

- **Ny artikkel:** lag en ny fil, for eksempel `besok-pa-klinikken.md`, og lim inn malen under. Filnavnet blir adressen: `/artikler/besok-pa-klinikken`. Bruk små bokstaver og bindestrek, uten æ, ø og å.
- **Skjule en artikkel:** skriv `publisert: nei`.
- **Fjerne en artikkel:** slett filen.
- **Bilder:** legg bildet i `public/img` og skriv filnavnet i feltet `bilde`.

## Mal

```
---
tittel: Tittelen på artikkelen
ingress: Én eller to setninger som oppsummerer saken.
kategori: Klinikken
dato: 2027-03-15
forfatter: Friends of TRHM
bilde: bil.jpg
bildebeskrivelse: Hva bildet viser, for dem som ikke kan se det
plassering: vanlig
publisert: ja
---

Her begynner teksten. Tom linje gir nytt avsnitt.

## Mellomtittel

Vanlig tekst med **uthevet ord** og [en lenke](https://tanzaniaruralhealth.or.tz/).

- Punkt i en liste
- Enda et punkt

> Et sitat som skal stå stort.

![Beskrivelse av bildet](/img/bil.jpg)
```

## Feltet plassering

| Verdi | Hvor artikkelen vises |
| --- | --- |
| `hovedsak` | Stort øverst på siden. Er det flere, vises den nyeste. |
| `fremhevet` | Ved siden av hovedsaken. Det er plass til to, de nyeste vises. |
| `vanlig` | I listen «Flere artikler», nyeste først. |

Er ingen artikkel satt til `hovedsak`, blir den nyeste brukt. Bare `tittel` er påkrevd, men artikler uten `dato` havner nederst.
