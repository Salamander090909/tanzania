const express = require("express");
require("dotenv").config();

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Støtt helsearbeid i Tanzania | Friends of TRHM Norway',
    description: 'Gi en gave via Vipps til Tanzania Rural Health Movement i Mwanza. Pengene går uavkortet til akuttjenester, gatebarn og helsestasjon.',
    path: req.path
  });
});

app.listen(process.env.PORT)
