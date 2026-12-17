const SUPABASE_URL = "https://sujjxgzwizuifubxrbtc.supabase.co";
const SUPABASE_KEY = "sb_publishable_nJuRY3es8V-MX8uyzChqvg_lggKAXeV";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const translations={
fr:{welcomeEyebrow:"TON RENDEZ-VOUS POSITIF",welcomeTitle:"Un mot peut changer ta journée.",welcomeText:"Lis, partage et inspire quelqu'un aujourd'hui.",dailyLabel:"PENSÉE DU JOUR",like:"J'aime",copy:"Copier",share:"Partager",communityEyebrow:"ENSEMBLE, ON AVANCE",communityTitle:"La communauté",demoLabel:"En ligne",shareThought:"FAIS CIRCULER LE POSITIF",publishTitle:"Partage ta motivation",quoteLabel:"Ta phrase",quotePlaceholder:"Écris une phrase qui peut inspirer quelqu'un...",languageLabel:"Langue de la phrase",nicknameLabel:"Ton pseudo",publishButton:"Publier ma phrase ↗",localNotice:"Tes publications sont visibles par toute la communauté.",notifyTitle:"Ta dose quotidienne",notifyText:"Autorise les notifications pour recevoir un rappel quand tu ouvres l'application.",notifyButton:"Activer",navHome:"Accueil",navExplore:"Explorer",navPublish:"Publier",navSaved:"Favoris",comment:"Commenter",commentPlaceholder:"Écrire un commentaire…",send:"Envoyer",empty:"Aucune publication pour le moment. Sois le premier !",published:"Phrase publiée pour toute la communauté !",needText:"Écris d'abord une phrase.",copied:"Phrase copiée !",copyFailed:"Copie impossible sur ce navigateur.",liked:"J'aime ajouté",unliked:"J'aime retiré",commented:"Commentaire publié.",needComment:"Écris un commentaire.",notifyDenied:"Autorisation de notification non accordée.",notifyOn:"Notifications autorisées sur cet appareil.",shareTitle:"INSPIRATION — Motivation",shareError:"Partage non disponible. Phrase copiée si possible."},
en:{welcomeEyebrow:"YOUR DAILY POSITIVE MOMENT",welcomeTitle:"One thought can change your day.",welcomeText:"Read, share and inspire someone today.",dailyLabel:"THOUGHT OF THE DAY",like:"Like",copy:"Copy",share:"Share",communityEyebrow:"WE MOVE FORWARD TOGETHER",communityTitle:"Community",demoLabel:"Online",shareThought:"SPREAD POSITIVITY",publishTitle:"Share your motivation",quoteLabel:"Your quote",quotePlaceholder:"Write something that could inspire someone...",languageLabel:"Quote language",nicknameLabel:"Your nickname",publishButton:"Publish my quote ↗",localNotice:"Your posts are visible to the whole community.",notifyTitle:"Your daily boost",notifyText:"Allow notifications to receive a reminder while the app is open.",notifyButton:"Enable",navHome:"Home",navExplore:"Explore",navPublish:"Post",navSaved:"Saved",comment:"Comment",commentPlaceholder:"Write a comment…",send:"Send",empty:"No posts yet. Be the first!",published:"Quote published for the whole community!",needText:"Write a quote first.",copied:"Quote copied!",copyFailed:"Copy is not available in this browser.",liked:"Like added",unliked:"Like removed",commented:"Comment published.",needComment:"Write a comment.",notifyDenied:"Notification permission was not granted.",notifyOn:"Notifications allowed on this device.",shareTitle:"INSPIRATION — Motivation",shareError:"Sharing is unavailable. Copy the quote if possible."},
wo:{welcomeEyebrow:"SA WAxtu BU RAFET",welcomeTitle:"Benn baat mën na soppi sa bés.",welcomeText:"Jàngal, séddale te may kenn doole tey.",dailyLabel:"XALAATU BÉS BI",like:"Bëgg naa",copy:"Kopiye",share:"Séddale",communityEyebrow:"ÑU DEMANDOOL",communityTitle:"Mbooloo mi",demoLabel:"Ci internet",shareThought:"YAATAL XEL MU RAFET",publishTitle:"Séddale sa xalaat",quoteLabel:"Sa kàddu",quotePlaceholder:"Bindal benn kàddu bu mën a may kenn doole...",languageLabel:"Làkk wi",nicknameLabel:"Sa tur",publishButton:"Yónnee sama kàddu ↗",localNotice:"Sa kàddu yi mbooloo mépp mën nañu leen gis.",notifyTitle:"Sa doole bu bés bu nekk",notifyText:"Mayal app bi ndigal ngir yónnee la xibaar boo ubbee ko.",notifyButton:"Tàmbali",navHome:"Dal",navExplore:"Seet",navPublish:"Bind",navSaved:"Yi nga denc",comment:"Xalaat",commentPlaceholder:"Bindal sa xalaat…",send:"Yónnee",empty:"Amul kàddu. Jëkkalal!",published:"Sa kàddu yëngu na ci mbooloo mi!",needText:"Bindal njëkk benn kàddu.",copied:"Kàddu bi kopiye nañu ko!",copyFailed:"Mënul kopiye ci browser bii.",liked:"Bëgg naa",unliked:"Dindi nañu bëgg naa bi",commented:"Xalaat bi yëngu na.",needComment:"Bindal benn xalaat.",notifyDenied:"Ndigal notification bi jotul.",notifyOn:"Ndigal notification bi am na ci telefon bi.",shareTitle:"INSPIRATION — Doole",shareError:"Séddale bi mëneesuko. Jéemal kopiye."}
};
const dailyQuotes=[
{fr:"Crois en toi. Chaque petit effort te rapproche de ton rêve.",en:"Believe in yourself. Every small effort brings you closer to your dream.",wo:"Gëm sa bopp. Bépp jéem-jéem bu ndaw dafay jegeñ la ci sa gént.",author:"INSPIRATION"},
{fr:"Ta situation actuelle ne définit pas ton avenir.",en:"Your current situation does not define your future.",wo:"Sa xaal bu léegi mooy tekkiwul sa ëllëg.",author:"INSPIRATION"},
{fr:"Avance à ton rythme, mais ne renonce pas.",en:"Move at your own pace, but never give up.",wo:"Demal ci sa yoon, waaye bul bàyyi.",author:"INSPIRATION"},
{fr:"Les grandes réussites commencent par de petits pas.",en:"Great achievements begin with small steps.",wo:"Ndama yu mag dañuy tàmbalee ci doxalin yu ndaw.",author:"INSPIRATION"}
];
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("inspiration-lang")||"fr";
let currentUser=null;
let posts=[];
let savedIds=new Set();
let dailyLiked=localStorage.getItem("inspiration-daily-liked")==="true";
function t(key){return (translations[lang]||translations.fr)[key]||translations.fr[key]||key}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function dayIndex(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%dailyQuotes.length}
function renderDaily(){const q=dailyQuotes[dayIndex()];$("dailyQuote").textContent=q[lang];$("dailyAuthor").textContent="— "+q.author;$("todayDate").textContent=new Intl.DateTimeFormat(lang==="wo"?"fr-FR":lang,{day:"numeric",month:"short"}).format(new Date());$("dailyLike").classList.toggle("liked",dailyLiked);$("dailyLike").innerHTML=(dailyLiked?"♥":"♡")+" <span>"+t("like")+"</span>"}
function renderTranslations(){document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(t(key))el.textContent=t(key)});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));$("appLanguage").value=lang;renderDaily();renderFeed()}
function makeButton(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",fn);return b}
async function loadFeed(){
  $("feed").textContent="Chargement…";
  const {data:rows,error}=await supabaseClient.from("quotes").select("id,author_id,author_name,content,language,created_at").order("created_at",{ascending:false}).limit(100);
  if(error){$("feed").textContent="Impossible de charger les publications. Vérifie ta connexion.";console.error(error);return}
  const ids=(rows||[]).map(p=>p.id);
  if(!ids.length){posts=[];savedIds=new Set();renderFeed();return}
  const [likesRes,commentsRes,savedRes]=await Promise.all([
    supabaseClient.from("likes").select("quote_id,user_id").in("quote_id",ids),
    supabaseClient.from("comments").select("id,quote_id,author_id,author_name,content,created_at").in("quote_id",ids).order("created_at"),
    currentUser?supabaseClient.from("saved_quotes").select("quote_id").eq("user_id",currentUser.id):Promise.resolve({data:[],error:null})
  ]);
  if(likesRes.error||commentsRes.error){console.error(likesRes.error||commentsRes.error)}
  const likes=likesRes.data||[], comments=commentsRes.data||[];
  savedIds=new Set((savedRes.data||[]).map(x=>x.quote_id));
  posts=(rows||[]).map(p=>({...p,likes:likes.filter(l=>l.quote_id===p.id).length,liked:!!currentUser&&likes.some(l=>l.quote_id===p.id&&l.user_id===currentUser.id),saved:savedIds.has(p.id),comments:comments.filter(c=>c.quote_id===p.id)}));
  renderFeed();
}
function renderFeed(){
 const feed=$("feed");feed.innerHTML="";
 if(!posts.length){feed.textContent=t("empty");return}
 posts.forEach(post=>{
  const card=document.createElement("article");card.className="quote-card";
  const head=document.createElement("div");head.className="quote-head";
  const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=(post.author_name||"I").slice(0,1).toUpperCase();
  const details=document.createElement("div");const author=document.createElement("div");author.className="author-name";author.textContent=post.author_name||"INSPIRATION";
  const meta=document.createElement("div");meta.className="quote-meta";meta.textContent={fr:"Français",en:"English",wo:"Wolof"}[post.language]||"INSPIRATION";details.append(author,meta);head.append(avatar,details);
  const quote=document.createElement("p");quote.className="quote-text";quote.textContent=post.content;
  const actions=document.createElement("div");actions.className="quote-actions";
  const like=makeButton((post.liked?"♥ ":"♡ ")+t("like")+" · "+post.likes,()=>toggleLike(post));like.classList.toggle("liked",!!post.liked);
  const save=makeButton((post.saved?"★ ":"☆ ")+t("navSaved"),()=>toggleSave(post));
  const copy=makeButton("▢ "+t("copy"),()=>copyText(post.content));
  const share=makeButton("↗ "+t("share"),()=>shareText(post.content));
  const commentToggle=makeButton("💬 "+t("comment")+" · "+post.comments.length,()=>{const box=card.querySelector(".comments");box.hidden=!box.hidden});
  actions.append(like,save,copy,share,commentToggle);
  const comments=document.createElement("div");comments.className="comments";comments.hidden=true;
  const list=document.createElement("div");list.className="comment-list";
  post.comments.forEach(c=>{const item=document.createElement("div");item.className="comment";const strong=document.createElement("strong");strong.textContent=(c.author_name||"Membre")+": ";item.append(strong,document.createTextNode(c.content));list.append(item)});
  const form=document.createElement("form");form.className="comment-form";const input=document.createElement("input");input.maxLength=500;input.placeholder=t("commentPlaceholder");input.setAttribute("aria-label",t("commentPlaceholder"));
  const send=document.createElement("button");send.type="submit";send.textContent=t("send");form.append(input,send);
  form.addEventListener("submit",async e=>{e.preventDefault();const value=input.value.trim();if(!value){toast(t("needComment"));return}if(!currentUser){toast("Connecte-toi pour commenter.");return}
    const {error}=await supabaseClient.from("comments").insert({quote_id:post.id,author_id:currentUser.id,author_name:displayName(),content:value});
    if(error){toast("Commentaire non envoyé. Réessaie.");console.error(error);return}await loadFeed();toast(t("commented"));
  });
  comments.append(list,form);card.append(head,quote,actions,comments);feed.append(card);
 });
}
function displayName(){return (currentUser?.user_metadata?.display_name||$("nickname").value.trim()||$("authNickname").value.trim()||"Membre").slice(0,24)}
async function toggleLike(post){
 if(!currentUser){toast("Connecte-toi pour aimer une phrase.");return}
 const result=post.liked?await supabaseClient.from("likes").delete().eq("quote_id",post.id).eq("user_id",currentUser.id):await supabaseClient.from("likes").insert({quote_id:post.id,user_id:currentUser.id});
 if(result.error){toast("Action impossible. Réessaie.");console.error(result.error);return}await loadFeed();
}
async function toggleSave(post){
 if(!currentUser){toast("Connecte-toi pour enregistrer une phrase.");return}
 const result=post.saved?await supabaseClient.from("saved_quotes").delete().eq("quote_id",post.id).eq("user_id",currentUser.id):await supabaseClient.from("saved_quotes").insert({quote_id:post.id,user_id:currentUser.id});
 if(result.error){toast("Enregistrement impossible.");console.error(result.error);return}await loadFeed();
}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast(t("copied"))}catch{toast(t("copyFailed"))}}
async function shareText(text){if(navigator.share){try{await navigator.share({title:t("shareTitle"),text:text+"\n— INSPIRATION"})}catch(e){if(e.name!=="AbortError")toast(t("shareError"))}}else copyText(text)}
function setAuthUI(user){
 currentUser=user;
 $("authControls").hidden=!!user;$("signedControls").hidden=!user;
 $("accountStatus").textContent=user?"Connecté":"Non connecté";
 $("accountTitle").textContent=user?"Bienvenue dans INSPIRATION":"Rejoins la communauté";
 $("signedAs").textContent=user?"Connecté : "+(user.user_metadata?.display_name||user.email):"";
 $("authMessage").textContent=user?"Ton compte est prêt. Tes publications seront partagées avec tous les membres.":"Crée un compte gratuit pour publier, aimer et commenter. Tu peux lire sans compte.";
 $("nickname").value=user?.user_metadata?.display_name||"";
}
async function signUp(){
 const email=$("authEmail").value.trim(),password=$("authPassword").value,nickname=$("authNickname").value.trim()||"Membre";
 if(!email||password.length<6){toast("Entre un e-mail et un mot de passe de 6 caractères minimum.");return}
 $("authMessage").textContent="Création du compte…";
 const {data,error}=await supabaseClient.auth.signUp({email,password,options:{data:{display_name:nickname}}});
 if(error){$("authMessage").textContent=error.message;return}
 if(data.session){setAuthUI(data.user);await loadFeed();$("authMessage").textContent="Compte créé. Bienvenue !"}
 else $("authMessage").textContent="Compte créé. Vérifie ta boîte e-mail pour confirmer ton inscription, puis connecte-toi.";
}
async function signIn(){
 const email=$("authEmail").value.trim(),password=$("authPassword").value;
 if(!email||!password){toast("Entre ton e-mail et ton mot de passe.");return}
 $("authMessage").textContent="Connexion…";
 const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});
 if(error){$("authMessage").textContent=error.message;return}
 setAuthUI(data.user);await loadFeed();
}
$("appLanguage").addEventListener("change",e=>{lang=e.target.value;localStorage.setItem("inspiration-lang",lang);renderTranslations()});
$("dailyLike").addEventListener("click",()=>{dailyLiked=!dailyLiked;localStorage.setItem("inspiration-daily-liked",String(dailyLiked));renderDaily()});
$("dailyCopy").addEventListener("click",()=>copyText(dailyQuotes[dayIndex()][lang]));
$("dailyShare").addEventListener("click",()=>shareText(dailyQuotes[dayIndex()][lang]));
$("publishBtn").addEventListener("click",async()=>{
 const content=$("newQuote").value.trim();if(!content){toast(t("needText"));return}
 if(!currentUser){toast("Connecte-toi pour publier une phrase.");$("account").scrollIntoView({behavior:"smooth"});return}
 const author=$("nickname").value.trim()||displayName();
 const {error}=await supabaseClient.from("quotes").insert({author_id:currentUser.id,author_name:author,content,language:$("quoteLanguage").value});
 if(error){toast("Publication impossible. Réessaie.");console.error(error);return}
 $("newQuote").value="";await loadFeed();toast(t("published"));$("feed").scrollIntoView({behavior:"smooth",block:"start"});
});
$("signUpBtn").addEventListener("click",signUp);
$("signInBtn").addEventListener("click",signIn);
$("signOutBtn").addEventListener("click",async()=>{const {error}=await supabaseClient.auth.signOut();if(error){toast("Déconnexion impossible.");return}setAuthUI(null);await loadFeed()});
$("notifyBtn").addEventListener("click",async()=>{if(!("Notification"in window)){toast(t("notifyDenied"));return}const permission=await Notification.requestPermission();if(permission==="granted"){new Notification("INSPIRATION ✨",{body:dailyQuotes[dayIndex()][lang],icon:"icon.svg"});toast(t("notifyOn"))}else toast(t("notifyDenied"))});
async function init(){
 renderTranslations();
 const {data}=await supabaseClient.auth.getSession();setAuthUI(data.session?.user||null);
 supabaseClient.auth.onAuthStateChange((_event,session)=>{setAuthUI(session?.user||null);loadFeed()});
 await loadFeed();
 if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
init();
