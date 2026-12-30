const express = require("express");
require("dotenv").config();
const { hentArtikler, sorterForside } = require("./artikler.js");

const app = express();

const nettadresse = "https://friendsoftrhm.com";

// Forteller Google hvem organisasjonen er, og hvilke navn folk søker etter
const organisasjon = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${nettadresse}/#nettsted`,
      url: `${nettadresse}/`,
      name: "Friends of TRHM",
      alternateName: ["FriendsofTRHM", "Friends of TRHM Norway", "FTRHMN", "friendsoftrhm.com"],
      inLanguage: "nb",
      publisher: { "@id": `${nettadresse}/#organisasjon` }
    },
    {
      "@type": "NGO",
      "@id": `${nettadresse}/#organisasjon`,
      name: "Friends of Tanzania Rural Health Movement Norway",
      alternateName: ["Friends of TRHM", "FriendsofTRHM", "Friends of TRHM Norway", "FTRHMN"],
      url: `${nettadresse}/`,
      logo: `${nettadresse}/img/logo.png`,
      email: "friendsoftrhmnorway@gmail.com",
      taxID: "938820082",
      foundingDate: "2026-11",
      description: "Norsk frivillig organisasjon som samler inn penger til helsearbeidet til Tanzania Rural Health Movement i Mwanza i Tanzania."
    }
  ]
};

app.set("view engine", "ejs");

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Friends of TRHM Norway | Støtt helsehjelp i Tanzania',
    description: 'Friends of TRHM er en norsk frivillig organisasjon som støtter Tanzania Rural Health Movement i Mwanza: akuttjenester, gatebarn og helsestasjon.',
    path: '/',
    jsonld: organisasjon
  });
});

app.get('/artikler', (req, res) => {
  const artikler = hentArtikler();
  res.render('artikler', {
    title: 'Artikler | Friends of TRHM',
    description: 'Les om arbeidet til Tanzania Rural Health Movement i Mwanza, og om hva Friends of TRHM Norway gjør for å støtte det.',
    path: '/artikler',
    noindex: artikler.length === 0, // En tom side skal ikke i Google
    ...sorterForside(artikler)
  });
});

app.get('/artikler/:slug', (req, res, next) => {
  const artikler = hentArtikler();
  const artikkel = artikler.find((a) => a.slug === req.params.slug);
  if (!artikkel) return next();

  res.render('artikkel', {
    title: `${artikkel.tittel} | Friends of TRHM`,
    description: artikkel.ingress,
    path: artikkel.url,
    image: artikkel.bilde,
    imageAlt: artikkel.bildebeskrivelse,
    artikkel,
    flere: artikler.filter((a) => a !== artikkel).slice(0, 3)
  });
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${nettadresse}/sitemap.xml\n`);
});

// Nye artikler kommer med automatisk
app.get('/sitemap.xml', (req, res) => {
  const artikler = hentArtikler();
  const sider = [
    { url: '/' },
    ...(artikler.length ? [{ url: '/artikler' }] : []),
    ...artikler
  ];
  const linjer = sider.map(({ url, dato }) => {
    return `  <url><loc>${nettadresse}${url}</loc>${dato ? `<lastmod>${dato}</lastmod>` : ''}</url>`;
  });

  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${linjer.join('\n')}
</urlset>
`);
});

app.listen(process.env.PORT)
