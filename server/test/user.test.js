const {test}=require("node:test");
const assert=require("node:assert/strict");
const User=require("../models/User");
const {updateCurrentUser}=require("../controllers/userController");
async function run(t,body){
 let patch,status=200,result;
 t.mock.method(User,"findByIdAndUpdate",(id,p)=>{patch=p.$set;return {select:async()=>({name:"Learner"})};});
 await updateCurrentUser({user:"user",body},{status(n){status=n;return this;},json(v){result=v;return this;}});
 return {patch,status,result};
}
test("reject invalid vocabulary IDs",async t=>assert.equal((await run(t,{knownWords:[-1]})).status,400));
test("reject XP-only update",async t=>assert.equal((await run(t,{xp:9999})).status,400));
test("allow name but ignore protected fields",async t=>assert.deepEqual((await run(t,{name:" Learner ",xp:9999,password:"bad"})).patch,{name:"Learner"}));
test("deduplicate known words",async t=>assert.deepEqual((await run(t,{knownWords:[1,1,2]})).patch,{knownWords:[1,2]}));
test("save allowed boolean preferences",async t=>assert.deepEqual((await run(t,{preferences:{sound:false,admin:true}})).patch,{"preferences.sound":false}));
