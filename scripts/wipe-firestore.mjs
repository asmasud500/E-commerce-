// Permanently deletes every document in the project's Firestore database.
// Only runs from the manual "Wipe store data" workflow, which requires a typed confirmation.
import crypto from "node:crypto";
const project=process.env.FIREBASE_PROJECT_ID,email=process.env.FIREBASE_CLIENT_EMAIL,key=(process.env.FIREBASE_PRIVATE_KEY||"").replace(/\\n/g,"\n");
if(!project||!email||!key){console.error("Missing Firebase credentials");process.exit(1)}
const b64=o=>Buffer.from(typeof o==="string"?o:JSON.stringify(o)).toString("base64url");
const now=Math.floor(Date.now()/1000);
const unsigned=b64({alg:"RS256",typ:"JWT"})+"."+b64({iss:email,scope:"https://www.googleapis.com/auth/datastore",aud:"https://oauth2.googleapis.com/token",iat:now,exp:now+3600});
const sig=crypto.createSign("RSA-SHA256").update(unsigned).sign(key).toString("base64url");
const tr=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:"grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion="+encodeURIComponent(unsigned+"."+sig)});
const token=(await tr.json()).access_token;if(!token){console.error("Auth failed");process.exit(1)}
const base=`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;
const H={authorization:"Bearer "+token,"content-type":"application/json"};
async function collectionIds(parent){const r=await fetch(`${base}${parent}:listCollectionIds`,{method:"POST",headers:H,body:"{}"});const j=await r.json();return j.collectionIds||[]}
let total=0;
async function wipe(parent,col){
  for(;;){
    const r=await fetch(`${base}${parent}/${col}?pageSize=200&showMissing=true`,{headers:H});const j=await r.json();
    const docs=j.documents||[];if(!docs.length)break;
    for(const d of docs){const path=d.name.split("/documents")[1];for(const c of await collectionIds(path))await wipe(path,c)}
    const real=docs.filter(d=>d.createTime);
    await Promise.all(real.map(d=>fetch(`https://firestore.googleapis.com/v1/${d.name}`,{method:"DELETE",headers:H})));
    total+=real.length;
    if(!real.length)break;
  }
}
for(const c of await collectionIds("")){console.log("wiping",c);await wipe("",c)}
console.log(`::notice title=Wipe::deleted documents: ${total}`);
