import * as esbuild from 'esbuild';
import { render } from './.prerender.mjs';
import fs from 'node:fs/promises';
// The prerendered Catalan markup makes the page meaningful without JavaScript and indexable.
const localBusiness={
  "@context":"https://schema.org",
  "@type":"ClothingStore",
  name:"La Sara Outlet Boutique",
  telephone:"+34930425785",
  email:"lasaraoutlet@gmail.com",
  address:{"@type":"PostalAddress",streetAddress:"Carrer Nou, 9",addressLocality:"Sant Pol de Mar",postalCode:"08395",addressRegion:"Barcelona",addressCountry:"ES"},
  sameAs:["https://www.instagram.com/lasaraoutletboutique/","https://www.facebook.com/profile.php?id=100063486783906"],
  openingHoursSpecification:[
    {"@type":"OpeningHoursSpecification",dayOfWeek:["Wednesday","Thursday"],opens:"10:30",closes:"13:00"},
    {"@type":"OpeningHoursSpecification",dayOfWeek:["Wednesday","Thursday"],opens:"17:30",closes:"20:00"},
    {"@type":"OpeningHoursSpecification",dayOfWeek:["Friday","Saturday"],opens:"10:30",closes:"13:30"},
    {"@type":"OpeningHoursSpecification",dayOfWeek:["Friday","Saturday"],opens:"17:30",closes:"20:30"},
    {"@type":"OpeningHoursSpecification",dayOfWeek:"Sunday",opens:"11:00",closes:"14:00"}
  ]
};
await esbuild.build({entryPoints:['src/main.tsx'],bundle:true,minify:true,format:'esm',target:['es2020'],outdir:'assets',entryNames:'site',legalComments:'eof',define:{'process.env.NODE_ENV':'"production"'}});
const html=`<!doctype html>
<html lang="ca">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#77333f">
  <meta name="description" content="Descobreix La Sara Outlet, boutique de moda femenina, primeres marques i complements artesanals al carrer Nou de Sant Pol de Mar.">
  <meta property="og:type" content="website">
  <meta property="og:title" content="La Sara Outlet · Moda femenina i complements a Sant Pol de Mar">
  <meta property="og:description" content="Descobreix moda de primeres marques, peces especials i complements artesanals.">
  <meta property="og:image" content="./assets/facana-la-sara.webp">
  <title>La Sara Outlet · Moda femenina i complements a Sant Pol de Mar</title>
  <link rel="icon" type="image/jpeg" href="./assets/logo.jpg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="./assets/site.css">
  <script type="application/ld+json">${JSON.stringify(localBusiness)}</script>
</head>
<body>
  <div id="root">${render()}</div>
  <script type="module" src="./assets/site.js"></script>
</body>
</html>`;
await fs.writeFile('index.html',html);
await fs.unlink('.prerender.mjs');
// Publish only compiled files, keeping development sources outside the deployment.
await fs.rm('public', { recursive: true, force: true });
await fs.mkdir('public', { recursive: true });
await fs.copyFile('index.html', 'public/index.html');
await fs.cp('assets', 'public/assets', { recursive: true });
console.log('Página estática generada: index.html + assets/ (despliegue en public/)');

