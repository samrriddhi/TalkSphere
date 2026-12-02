const {chromium}=require("playwright");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage();
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("http://localhost:5173/register");
 await page.getByLabel("Name",{exact:true}).fill("Browser Learner");
 await page.getByLabel("Username",{exact:true}).fill("browser"+Date.now());
 await page.getByLabel("Email",{exact:true}).fill("browser"+Date.now()+"@example.com");
 await page.getByLabel("Password",{exact:true}).fill("Browser123!");
 await page.getByRole("button",{name:"Create account"}).click();
 await page.waitForURL("**/app");
 await page.goto("http://localhost:5173/app/lessons");
 await page.locator(".lesson-card").first().click();
 await page.getByRole("button",{name:/Next phrase|Complete lesson/}).waitFor();
 for(let i=0;i<50;i++){
 const finish=page.getByRole("button",{name:"Complete lesson"});
 if(await finish.isVisible()){await finish.click();break;}
 await page.getByRole("button",{name:"Next phrase"}).click();
 }
 await page.getByRole("button",{name:"Back to dashboard"}).waitFor();
 await page.goto("http://localhost:5173/app/vocabulary");
 await page.getByRole("button",{name:"Mark as known",exact:true}).first().click();
 await page.getByRole("button",{name:"Mark as unknown",exact:true}).first().waitFor();
 await page.reload();
 await page.getByRole("button",{name:"Mark as unknown",exact:true}).first().waitFor();
 await page.goto("http://localhost:5173/app/quizzes");
 await page.getByRole("button",{name:"Start quiz"}).first().click();
 await page.locator(".option-list button").first().waitFor();
 for(let i=0;i<50;i++){
 await page.locator(".option-list button").first().click();
 const finish=page.getByRole("button",{name:"Finish quiz"});
 if(await finish.isVisible()){await finish.click();break;}
 await page.getByRole("button",{name:"Next question"}).click();
 }
 await page.getByRole("button",{name:"Back to quizzes"}).waitFor();
 await page.goto("http://localhost:5173/app/progress");
 await page.getByRole("button",{name:"Sign out"}).click();
 await page.waitForURL("**/login");
 assert.equal(await page.evaluate(()=>localStorage.getItem("token")),null);
 assert.equal(await page.evaluate(()=>localStorage.getItem("talksphere_user")),null);
 await page.goto("http://localhost:5173/app");
 await page.waitForURL("**/login");
 assert.deepEqual(errors,[]);
 console.log("Browser smoke test passed");
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
