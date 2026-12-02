const {test}=require("node:test");
const assert=require("node:assert/strict");
const {spawn}=require("node:child_process");
const mongoose=require("mongoose");
const uri=process.env.TEST_MONGO_URI;
test("real API registration, lesson, quiz and profile persistence",{skip:!uri,timeout:90000},async()=>{
 const db="talksphere_test_"+Date.now();
 const conn=await mongoose.createConnection(uri,{dbName:db}).asPromise();
 const mongoUri=new URL(uri);mongoUri.pathname="/"+db;
 const env={...process.env,MONGO_URI:mongoUri.toString(),JWT_SECRET:"integration-test-secret-at-least-32-chars",PORT:"5099"};
 const child=spawn(process.execPath,["server.js"],{cwd:require("node:path").join(__dirname,".."),env,stdio:"inherit"});
 let token;
 async function request(path,method="GET",body,status=200){
 const r=await fetch("http://127.0.0.1:5099/api"+path,{method,headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const data=await r.json();assert.equal(r.status,status,JSON.stringify(data));return data;
 }
 try{
 let ready=false;
 for(let i=0;i<60;i++){try{ready=(await fetch("http://127.0.0.1:5099/")).ok;if(ready)break;}catch{}await new Promise(r=>setTimeout(r,500));}
 assert.ok(ready,"API failed to start");
 const lesson=await conn.collection("lessons").insertOne({title:"Test lesson",language:"French",level:"Beginner",description:"Test",category:"Greetings",content:"Hello",vocabulary:[{word:"Bonjour",meaning:"Hello"}]});
 const qid=new mongoose.Types.ObjectId();
 const quiz=await conn.collection("quizzes").insertOne({title:"Test quiz",language:"French",level:"Beginner",description:"Test",lesson:lesson.insertedId,questions:[{_id:qid,question:"Bonjour?",options:["Hello","Bye"],correctAnswer:"Hello"}]});
 const credentials={name:"Test Learner",username:"testlearner",email:"test@example.com",password:"Test12345!",nativeLanguage:"English",learningLanguage:"French"};
 token=(await request("/auth/register","POST",credentials,201)).token;assert.ok(token);
 assert.equal((await request("/progress/lessons/"+lesson.insertedId+"/complete","POST")).xpEarned,50);
 assert.equal((await request("/progress/lessons/"+lesson.insertedId+"/complete","POST")).xpEarned,0);
 const result=await request("/quizzes/"+quiz.insertedId+"/submit","POST",{answers:[{questionId:String(qid),answer:"Hello"}]});
 assert.equal(result.result.score,1);
 await request("/users/me","PATCH",{knownWords:[1,2],preferences:{sound:false}});
 token=(await request("/auth/login","POST",{email:credentials.email,password:credentials.password})).token;
 const {user}=await request("/users/me");assert.equal(user.xp,150);assert.deepEqual(user.knownWords,[1,2]);assert.equal(user.preferences.sound,false);assert.equal(user.password,undefined);
 const p=await request("/progress/me");assert.equal(p.stats.lessonsCompleted,1);assert.equal(p.stats.quizzesCompleted,1);
 }finally{child.kill();await conn.dropDatabase();await conn.close();}
});
