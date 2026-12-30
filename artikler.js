const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const mappe = path.join(__dirname, "artikler");

const datoFormat = new Intl.DateTimeFormat("nb-NO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC"
});

// Deler filen i felter (mellom de to ---linjene) og selve teksten
const lesFil = (filnavn) => {
  const innhold = fs.readFileSync(path.join(mappe, filnavn), "utf8").replace(/^\uFEFF/, "");
  const deler = innhold.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/);

  if (!deler) {
    console.warn(`artikler/${filnavn} vises ikke: mangler feltene øverst mellom ---`);
    return null;
  }

  const felter = {};
  deler[1].split(/\r?\n/).forEach((linje) => {
    const skille = linje.indexOf(":");
    if (skille === -1) return;
    felter[linje.slice(0, skille).trim().toLowerCase()] = linje.slice(skille + 1).trim();
  });

  if (!felter.tittel) {
    console.warn(`artikler/${filnavn} vises ikke: mangler tittel`);
    return null;
  }

  const dato = new Date(`${felter.dato}T00:00:00Z`);
  const gyldigDato = !Number.isNaN(dato.getTime());
  if (!gyldigDato) {
    console.warn(`artikler/${filnavn}: datoen må skrives som 2027-03-15`);
  }

  const slug = filnavn.slice(0, -3);

  return {
    slug,
    url: `/artikler/${encodeURIComponent(slug)}`,
    tittel: felter.tittel,
    ingress: felter.ingress || "",
    kategori: felter.kategori || "",
    forfatter: felter.forfatter || "",
    bilde: felter.bilde ? `/img/${encodeURIComponent(felter.bilde)}` : "",
    bildebeskrivelse: felter.bildebeskrivelse || "",
    plassering: (felter.plassering || "vanlig").toLowerCase(),
    publisert: (felter.publisert || "ja").toLowerCase() !== "nei",
    dato: gyldigDato ? dato.toISOString().slice(0, 10) : "",
    datoTekst: gyldigDato ? datoFormat.format(dato) : "",
    html: marked.parse(deler[2])
  };
};

// Leses på nytt ved hvert besøk, så endringer vises uten omstart.
// Filer som starter med _ er ikke artikler.
const hentArtikler = () => {
  return fs.readdirSync(mappe)
    .filter((filnavn) => filnavn.endsWith(".md") && !filnavn.startsWith("_"))
    .map(lesFil)
    .filter((artikkel) => artikkel && artikkel.publisert)
    .sort((a, b) => b.dato.localeCompare(a.dato));
};

// Én hovedsak, inntil to fremhevede, resten i listen under.
// Mangler det en hovedsak, brukes den nyeste artikkelen.
const sorterForside = (artikler) => {
  const hovedsak = artikler.find((a) => a.plassering === "hovedsak") || artikler[0];
  const fremhevet = artikler
    .filter((a) => a !== hovedsak && a.plassering !== "vanlig")
    .slice(0, 2);
  const vanlige = artikler.filter((a) => a !== hovedsak && !fremhevet.includes(a));

  return { hovedsak, fremhevet, vanlige };
};

module.exports = { hentArtikler, sorterForside };
