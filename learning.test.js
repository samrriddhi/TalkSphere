import test from "node:test";
import assert from "node:assert/strict";
import streak from "./server/streak.js";
import {match} from "./src/data/match.js";
import {deck} from "./src/data/mockData.js";
import {cafe} from "./src/data/cafe.js";

test("UTC streak counts each day once and allows today to be pending",()=>{
 const activity=["2026-01-01","2025-12-31","2025-12-31","2025-12-29"].map(date=>({date}));
 assert.equal(streak(activity,new Date("2026-01-02")),2);
 assert.equal(streak(activity,new Date("2026-01-03")),0);
 assert.equal(streak([],new Date()),0);
});
test("word matching handles punctuation, word order and repetitions",()=>{
 assert.equal(match("¿Agua, gracias?","agua GRACIAS"),100);
 assert.equal(match("hola hola","hola"),50);
 assert.equal(match("la carte","carte la"),0);
 assert.equal(match("hola",""),0);
});
test("course decks preserve independent word IDs and complete exchanges",()=>{
 const cards=["French","Spanish"].flatMap(deck);
 assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);
 for(const language of ["French","Spanish"]){
 const lines=cafe(language);
 assert.equal(lines.length,11);
 assert.ok(lines.every(l=>l.text&&l.hint));
 }
});
