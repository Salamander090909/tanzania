const express = require("express");
require("dotenv").config();
const { hentArtikler, sorterForside } = require("./artikler.js");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Friends of TRHM',
    description: 'Gi en gave via Vipps til Tanzania Rural Health Movement i Mwanza. Pengene går uavkortet til akuttjenester, gatebarn og helsestasjon.',
    path: req.path
  });
});

app.get('/artikler', (req, res) => {
  res.render('artikler', {
    title: 'Artikler | Friends of TRHM',
    description: 'Les om arbeidet til Tanzania Rural Health Movement i Mwanza, og om hva Friends of TRHM Norway gjør for å støtte det.',
    path: '/artikler',
    ...sorterForside(hentArtikler())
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

app.listen(process.env.PORT)
