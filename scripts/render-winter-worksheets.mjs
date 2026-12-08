// Re-create the original diagrams and actual worksheet previews. CHROME_PATH can select a local Chromium.
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import puppeteer from 'puppeteer-core';
const require=createRequire(import.meta.url);
const {outputFiles}=await build({entryPoints:['src/components/WinterWorksheet.tsx'],bundle:true,platform:'node',format:'cjs',jsx:'automatic',loader:{'.css':'empty'},external:['react','react/jsx-runtime'],write:false});
const mod={exports:{}};new Function('require','module','exports',outputFiles[0].text)(require,mod,mod.exports);
const sheet=renderToStaticMarkup(React.createElement(mod.exports.WinterWorksheet,{kind:'diary'}));
const css=readFileSync('src/components/WinterWorksheet.css','utf8');
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox','--disable-gpu']});
const assets='src/assets/',detail=assets+'article-photos/',cards=assets+'guide-thumbnails/winter-field/';
const ink='#193e41',teal='#29796f',ochre='#b35d33';
const line=(d,color=ink,width=5)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
const label=(x,y,t,size=20,color=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-family="Arial, sans-serif" fill="'+color+'">'+t+'</text>';
const box=(x,y,w,h,color,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>';
const circle=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
const frame=(body)=>'<svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">'+box(0,0,900,500,'#edf3ed',0)+body+'</svg>';
const desk=frame(label(34,48,'TWO WAYS TO MOVE AT A DESK',22,teal)+box(30,75,405,355,'#ffffff')+box(462,75,408,355,'#ffffff')+
 label(53,117,'Walking pad',28)+label(486,117,'Seated pedal bike',28)+
 line('M235 219 H394 M381 220 V350 M259 215 L255 188 H306 L295 215',ink,6)+
 circle(196,165,17,teal)+line('M190 190 L177 246 L206 282 L236 328 H258 M177 246 L154 292 L126 329 H148 M187 197 L212 221 L249 218',teal,12)+
 box(77,341,291,18,'#517779')+line('M93 370 H355 M93 364 V376 M355 364 V376',ochre,3)+label(132,402,'Usable belt length',18,ochre)+
 line('M641 211 H841 M827 212 V352 M710 205 L702 179 H756 L746 205',ink,6)+
 circle(572,175,17,teal)+line('M568 200 L565 264 L643 251 L676 298 M569 206 L609 222 L663 213',teal,12)+
 line('M530 233 L530 278 H582 M545 280 L538 345 M572 280 L585 345',ink,6)+
 line('M632 341 L653 305 L692 343 Z M653 308 L676 296 H685',ink,5)+
 line('M651 220 V245 M644 220 H657 M644 245 H657',ochre,3)+label(525,399,'Knee-to-drawer clearance',18,ochre)+label(32,467,'Side views · schematic, not to scale',18));
const exit=frame(label(38,53,'WALKING PAD  /  CHECK THE EXIT',26,teal)+label(38,91,'Top view · use the clearances in your own machine manual',19)+box(148,145,535,62,'#c6d7d0')+label(352,184,'DESK',23)+box(295,193,240,190,ink)+box(313,212,204,155,'#658b86')+label(359,289,'BELT',20,'white')+line('M417 377 V442 M407 430 L417 442 L427 430',ochre,5)+line('M540 289 H630 M620 279 L630 289 L620 299',ochre,5)+label(643,294,'Side clearance',18)+label(445,439,'Exit behind stopped belt',18));
const arc=frame(label(38,52,'PEDAL BIKE  /  FIND THE LIMITING GAP',26,teal)+label(38,90,'Side view · check a complete turn from your usual chair',19)+box(291,142,482,15,ink)+box(448,157,325,33,'#9db6ac')+label(556,181,'DRAWER',17)+line('M148 300 H281 M165 300 V389 M260 300 V389',ink,7)+line('M226 203 L231 278 L439 224 L483 320',teal,16)+circle(229,177,19,teal)+line('M420 391 L451 342 L507 391 Z M451 341 L482 320 H504',ink,7)+line('M456 193 V221 M447 193 H464 M447 221 H464',ochre,4)+label(498,229,'Measure here, not to the desktop',18,ochre)+label(39,456,'The highest knee position may not be where the pedals come to rest.',20));
const rocker=frame(label(35,62,'SOLE SHAPE IS NOT HEEL DROP',26,teal)+label(35,100,'Side profiles · schematic, not to scale',19)+box(28,135,407,280,'#fff')+box(459,135,412,280,'#fff')+
 label(50,185,'Flatter forefoot',24)+label(486,185,'Rockered forefoot',24)+line('M65 278 Q142 266 217 286 L386 275 Q402 290 376 299 H65 Z',teal,6)+
 line('M497 278 Q567 266 654 283 Q742 286 830 246 Q825 286 725 301 H499 Z',teal,6)+line('M52 309 H407 M486 309 H845','#9baea1',3)+label(56,365,'More sole stays near the ground',18)+label(489,365,'Forefoot curves away from the ground',18));
try{
 const page=await browser.newPage();
 async function shot(path,width,height,html){await page.setViewport({width,height,deviceScaleFactor:1});await page.setContent('<!doctype html><style>*{box-sizing:border-box}body{margin:0;font:16px/1.45 system-ui;color:'+ink+'}svg{display:block}</style>'+html);await page.screenshot({path,type:'webp',quality:88});}
 const diaryHtml='<style>'+css+'.winter-sheet{margin:0;max-width:none}</style>'+sheet;
 await shot(cards+'knee-pain-diary-printable-hero.webp',900,468,diaryHtml);
 await shot(cards+'knee-pain-diary-printable-thumb.webp',620,325,diaryHtml);
 const example='<style>'+css+'.winter-sheet{margin:0}.sheet-visit{margin:0;border:0;padding:0}</style>';
 await page.setContent(diaryHtml);
 const sample=await page.$eval('.sheet-day',day=>{const fields=day.querySelectorAll('textarea');['Walk from the bus stop with groceries, about 10 minutes.','Right knee ached near the last corner. Used the rail on the stairs at home.','Next morning: stairs as usual.'].forEach((v,i)=>{fields[i].textContent=v;fields[i].rows=4;});return day.outerHTML;});
 await shot(detail+'diary-example-entry.webp',900,270,example+'<section class="winter-sheet"><div class="sheet-kicker">Example entry · fictional</div>'+sample+'</section>');
 await page.setContent(diaryHtml);const visit=await page.$eval('.sheet-visit',el=>el.outerHTML);await shot(detail+'diary-appointment-preview.webp',900,400,example+'<section class="winter-sheet">'+visit+'</section>');
 for(const [path,width,height,graphic] of [[cards+'walking-pad-vs-under-desk-bike-hero.webp',900,500,desk],[cards+'walking-pad-vs-under-desk-bike-thumb.webp',540,300,desk],[detail+'desk-belt-exit.webp',900,500,exit],[detail+'desk-pedal-clearance.webp',900,500,arc],[detail+'rocker-sole-side-profiles.webp',900,500,rocker]])await shot(path,width,height,graphic);
}finally{await browser.close();}
