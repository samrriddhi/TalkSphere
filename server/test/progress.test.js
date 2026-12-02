const {test}=require("node:test");
const assert=require("node:assert/strict");
const Lesson=require("../models/Lesson");
const Progress=require("../models/LessonProgress");
const User=require("../models/User");
const {completeLesson}=require("../controllers/progressController");
async function run(t,{missing=false,duplicate=false}={}){
 t.mock.method(Lesson,"findById",async()=>missing?null:{_id:"lesson"});
 t.mock.method(Progress,"findOneAndUpdate",async()=>{if(duplicate)throw Object.assign(new Error("duplicate"),{code:11000});return {completed:true,xpEarned:50};});
 t.mock.method(Progress,"findOne",async()=>({completed:true}));
 const update=t.mock.method(User,"findByIdAndUpdate",async()=>({xp:50,level:1}));
 let status=200,body;
 await completeLesson({params:{lessonId:"lesson"},user:"user"},{status(n){status=n;return this;},json(v){body=v;return this;}});
 return {status,body,updates:update.mock.callCount()};
}
test("missing lesson returns 404",async t=>{const r=await run(t,{missing:true});assert.equal(r.status,404);assert.equal(r.updates,0);});
test("first completion earns 50 XP",async t=>{const r=await run(t);assert.equal(r.body.xpEarned,50);assert.equal(r.updates,1);});
test("duplicate completion earns no XP",async t=>{const r=await run(t,{duplicate:true});assert.equal(r.body.xpEarned,0);assert.equal(r.updates,0);});
