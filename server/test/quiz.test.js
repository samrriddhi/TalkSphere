const {test}=require("node:test");
const assert=require("node:assert/strict");
const Quiz=require("../models/Quiz");
const QuizResult=require("../models/QuizResult");
const User=require("../models/User");
const {submitQuiz}=require("../controllers/quizController");
const quiz={_id:"quiz",questions:[{_id:"q1",options:["Hello","Bye"],correctAnswer:"Hello"},{_id:"q2",options:["Yes","No"],correctAnswer:"Yes"}]};
async function run(t,answers,found=quiz){
 t.mock.method(Quiz,"findById",async()=>found);
 const create=t.mock.method(QuizResult,"create",async data=>data);
 const update=t.mock.method(User,"findByIdAndUpdate",async()=>({xp:50,level:1}));
 let status=200,body;
 await submitQuiz({params:{id:"quiz"},user:"user",body:{answers}},{status(n){status=n;return this;},json(v){body=v;return this;}});
 return {status,body,created:create.mock.callCount(),updated:update.mock.callCount()};
}
test("reject missing quiz",async t=>assert.equal((await run(t,[],null)).status,404));
test("reject non-array answers",async t=>assert.equal((await run(t,null)).status,400));
test("reject duplicate answers",async t=>{const r=await run(t,[{questionId:"q1",answer:"Hello"},{questionId:"q1",answer:"Hello"}]);assert.equal(r.status,400);assert.equal(r.created,0);});
test("reject invalid option",async t=>assert.equal((await run(t,[{questionId:"q1",answer:"Invalid"},{questionId:"q2",answer:"Yes"}])).status,400));
test("score answers and persist XP",async t=>{const r=await run(t,[{questionId:"q1",answer:"Hello"},{questionId:"q2",answer:"No"}]);assert.equal(r.status,200);assert.equal(r.body.result.score,1);assert.equal(r.body.result.percentage,50);assert.equal(r.body.result.xpEarned,50);assert.equal(r.created,1);assert.equal(r.updated,1);});
