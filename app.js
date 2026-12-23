'use strict'
const $=id=>document.getElementById(id),app=$('app'),modal=$('modal'),media=matchMedia('(prefers-color-scheme:dark)')
let memory={},persist=true
function read(k){try{return JSON.parse(localStorage.getItem(k))??memory[k]}catch{return memory[k]}}
function write(k,v){memory[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{persist=false}}
let style=read("wcLayout")||0;let l=read('wcLang')===1?1:0, theme=read('wcTheme')||0,sound=read('wcAudio')!==false,game=null,ctx,returnTo=null
const puzzleName=n=>n===BONUS?'NEW YEAR 1914':'№'+n;
const tr=(en,gr)=>l?gr:en,pay='https://www.paypal.com/donate/?hosted_button_id=UR3QDVNHJ22GA'
function apply(){document.documentElement.lang=l?'el':'en';document.documentElement.dataset.dark=theme===2||(!theme&&media.matches)?'yes':'no'}
media.onchange=apply;apply()
function enableAudio(){if(!sound)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}}
function play(win=false){if(!sound||!ctx)return;try{(win?[523.25,659.25,783.99,1046.5]:[440]).forEach((f,i)=>{let osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+.13*i,end=t+(win?(i===3?.85:.36):.055);osc.frequency.value=f;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(win?.12:.025,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,end);osc.connect(gain).connect(ctx.destination);osc.start(t);osc.stop(end+.01)})}catch{}}
document.addEventListener('click',enableAudio,true)
function btn(el,label,fn,cls=''){let b=document.createElement('button');b.innerHTML=label;b.className=cls;b.onclick=fn;el.append(b);return b}
function popup(title,body,choices){
modal.innerHTML='<div class="label">CK MY APPS</div><h2>'+title+'</h2>'+body+'<div class="actions" id="opts"></div>'
for(let [label,fn,cls] of choices)btn($('opts'),label,()=>{modal.close();fn?.()},cls||'action')
modal.showModal()}
const closeBtn=()=>[tr('Close','Κλείσιμο')]
function donate(start=false){popup(tr('Support Word-Cross','Στήριξε το Word-Cross'),'<p>'+tr('Enjoy all 111 puzzles plus the historical New Year bonus for free. If you like the game, you can support CK My Apps.','Παίξε δωρεάν τα 111 σταυρόλεξα και το ιστορικό πρωτοχρονιάτικο bonus. Αν σου αρέσει το παιχνίδι, μπορείς να στηρίξεις την CK My Apps.')+'</p><img src="qr.webp" alt="PayPal QR"><a class="primary" target="_blank" rel="noopener noreferrer" href="'+pay+'">'+tr('Donate via PayPal','Δωρεά μέσω PayPal')+'</a>',[start?[tr('Skip & play','Συνέχεια χωρίς δωρεά')]:closeBtn()])}
function credits(){popup(tr('Credits','Συντελεστές'),'<img class="logo" src="logo.png" alt="CK My Apps"><p>Created by<br><strong>Christos A. Kazantzoglou</strong></p>',[closeBtn()])}
function screen(title='',back=home){
game=null;returnTo=back;apply();let h=$('head');h.replaceChildren();app.replaceChildren()
btn(h,'◆ CK MY APPS',home);h.insertAdjacentHTML('beforeend','<span>WORD-CROSS &nbsp; · &nbsp; '+tr('PUZZLE COLLECTION','ΣΥΛΛΟΓΗ ΣΤΑΥΡΟΛΕΞΩΝ')+'</span>')
$('foot').innerHTML='<span>CK MY APPS · 0.2.2</span><span>WORD-CROSS</span>'
app.className=title?'page':''
if(title){btn(h,tr('MENU','ΜΕΝΟΥ'),back);app.innerHTML='<div class="label">Word-Cross</div><h2>'+title+'</h2>'}
window.scrollTo(0,0)}
function language(a,render){l=a;write('wcLang',l);render()}
function home(){
screen();btn($('head'),l?'GRE / ENG':'ENG / GRE',()=>language(1-l,home))
app.innerHTML='<div class="home"><div class="menu"><h1>Word<span>-</span>Cross</h1><div id="menu"></div></div><img class="illustration" alt="" src="grid-mark.webp" fetchpriority="high"></div>'
;[[tr('NEW GAME','ΝΕΟ ΠΑΙΧΝΙΔΙ'),catalog],[tr('LOAD GAME','ΦΟΡΤΩΣΗ ΠΑΙΧΝΙΔΙΟΥ'),loads],[tr('HOW TO / BRIEF HISTORY','ΟΔΗΓΙΕΣ / ΣΥΝΤΟΜΗ ΙΣΤΟΡΙΑ'),historyPage],[tr('SETTINGS','ΡΥΘΜΙΣΕΙΣ'),settings]].forEach(([a,f],i)=>btn($('menu'),'<i>0'+(i+1)+'</i>'+a,()=>f()))
$('foot').innerHTML='<span>CK MY APPS · 0.2.2</span><span>21 · XII · 1913</span>'}
function settings(){
screen(tr('Settings','Ρυθμίσεις'));app.classList.add('settings')
function row(name,opts,idx,fn){let r=document.createElement('div');r.className='row';r.innerHTML='<strong>'+name+'</strong><div class="inline"></div>';app.append(r);opts.forEach((s,i)=>btn(r.lastChild,s,()=>fn(i),i===idx?'on':''))}
row(tr('Sounds','Ήχοι'),['ON','OFF'],sound?0:1,i=>{sound=!i;write('wcAudio',sound);enableAudio();play();settings()})
row(tr('Language','Γλώσσα'),['ENG','GRE'],l,i=>language(i,settings))
row(tr('Theme','Θέμα'),l?['Σύστημα','Φωτεινό','Σκούρο']:['System','Light','Dark'],theme,i=>{theme=i;write('wcTheme',i);settings()})
row(tr('Grid layout','Διάταξη πλέγματος'),l?['Αυτόματη','Αγγλική','Ελληνική']:['Auto','English','Greek'],style,i=>{style=i;write('wcLayout',i);settings()})
row(tr('Support','Υποστήριξη'),[tr('Donate via PayPal','Δωρεά μέσω PayPal')],-1,()=>donate())
row('CK My Apps',[tr('Credits','Συντελεστές')],-1,credits)}
function historyPage(){
screen(tr('How to play / Brief history','Οδηγίες / Σύντομη ιστορία'))
app.innerHTML+='<p>'+tr('Select an Across or Down clue, then type one letter per square. Select a crossing again or press Space to switch direction. Use the arrow keys to move and Backspace to erase. Check marks errors in red. Reveal fills a letter or a whole answer.','Διάλεξε οριζόντιο ή κάθετο ορισμό και γράψε ένα γράμμα σε κάθε τετράγωνο. Πάτησε ξανά μια διασταύρωση ή το πλήκτρο διαστήματος για αλλαγή κατεύθυνσης. Με τα βελάκια μετακινείσαι και με το Backspace σβήνεις. Ο έλεγχος σημειώνει τα λάθη με κόκκινο. Η αποκάλυψη συμπληρώνει γράμμα ή λέξη.')+'</p><p>'+tr('In №1, each pair marks the first and last squares. FUN is printed for you. In the Greek adaptation it becomes ΦΩΣ. Puzzles 2–111 use numbered starting squares in English. The Greek layout numbers rows and columns outside the grid. Letters after a number distinguish words on the same line. Change the layout in Settings. Solutions lets you view the whole answer grid without changing your save. Progress is stored separately for each edition on this browser.','Στο №1 κάθε ζευγάρι δείχνει την αρχή και το τέλος της λέξης. Το FUN είναι ήδη γραμμένο και στην ελληνική διασκευή γίνεται ΦΩΣ. Στα №2–111 η ελληνική διάταξη αριθμεί γραμμές και στήλες εξωτερικά. Τα α, β ξεχωρίζουν λέξεις της ίδιας γραμμής ή στήλης. Στην αγγλική διάταξη αριθμούνται τα αρχικά τετράγωνα. Άλλαξε διάταξη στις Ρυθμίσεις. Από τις Λύσεις μπορείς να δεις το λυμένο πλέγμα χωρίς να αλλάξει η αποθήκευση. Η πρόοδος αποθηκεύεται στον ίδιο browser ξεχωριστά για κάθε εκδοχή.')+'</p><p>'+tr('The NEW YEAR 1914 bonus recreates Wynne’s second crossword, published on December 28, 1913. Its clues are available in English and Greek; answers remain in English. NEW and YEAR are already filled. Clues have been lightly modernized.','Το ιστορικό bonus NEW YEAR 1914 αναπαριστά το δεύτερο σταυρόλεξο του Wynne, που δημοσιεύτηκε στις 28 Δεκεμβρίου 1913. Οι ορισμοί διατίθενται στα αγγλικά και τα ελληνικά, με αγγλικές απαντήσεις. Τα NEW και YEAR είναι ήδη συμπληρωμένα. Η διατύπωση ορισμένων ορισμών έχει εκσυγχρονιστεί.')+'</p>'+historyArticle()
btn(app,tr('New game','Νέο παιχνίδι'),catalog,'primary')}
function slot(n,lang=l,o=false){return 'wc2-'+lang+'-'+n+(o?'-fun':'')}
function saved(n,lang=l,o=false){
let v=read(slot(n,lang,o))
if(!v&&n===1&&!lang&&read('ck-wynne-v1'))v={letters:read('ck-wynne-v1'),time:1}
if(!v||!v.letters)return
let {grid}=edition(n,lang,o),letters={},keys=Object.keys(grid).filter(k=>!isFixed(n,k))
for(let k of keys)if(typeof v.letters[k]==='string'&&(usesGreek(n,lang,o)?/^[Α-Ω]$/:/^[A-Z]$/).test(v.letters[k]))letters[k]=v.letters[k]
let count=Object.keys(letters).length
if(count)return {letters,count,total:keys.length,won:keys.every(k=>letters[k]===grid[k]),time:Number(v.time)||0}}
function catalog(){
screen(tr('New game','Νέο παιχνίδι'))
let t=document.createElement('div');t.className='row';app.append(t)
for(let i=0;i<2;i++)btn(t,i?'GRE':'ENG',()=>language(i,catalog),'choice '+(i===l?'on':''))
t.insertAdjacentHTML('beforeend','<span>'+tr('Choose a puzzle','Επίλεξε σταυρόλεξο')+'</span>')
app.insertAdjacentHTML('beforeend','<div class="legend"><b>━ '+tr('In progress','Σε εξέλιξη')+'</b> &nbsp; <i>■ '+tr('Solved','Λυμένο')+'</i></div><div class="index" id="list"></div>')
let bonusSave=saved(BONUS);btn($('list'),'★ NEW YEAR 1914 · '+tr('Historical bonus','Ιστορικό bonus'),()=>start(BONUS),'first bonus '+(bonusSave?bonusSave.won?'solved':'started':'')).title='28 December 1913';
for(let n=1;n<=111;n++){
let v=saved(n),s=n===1?'№1 · '+tr('The 1913 original','Ο ρόμβος του 1913')+' · '+(l?'ΦΩΣ':'FUN'):n
let b=btn($('list'),s,()=>start(n), (n===1?'first ':'')+(v?v.won?'solved':'started':''))
b.title=n===1?'1913':Array(2).fill(books[l][n-2][0]).join('×')}
if(l)btn(app,'№1 · Πρωτότυπο FUN με ελληνικούς ορισμούς',()=>start(1,true),'action').style.marginTop='15px'}
function loads(){
screen(tr('Load game','Φόρτωση παιχνιδιού'))
let list=[]
for(let lang of [0,1])for(let n of [...Array.from({length:111},(_,i)=>i+1),BONUS])for(let o of (n===1&&lang?[false,true]:[false])){
let v=saved(n,lang,o);if(v)list.push({n,lang,o,...v})}
if(!list.length){app.insertAdjacentHTML('beforeend','<p>'+tr('No saved puzzles yet. Enter a letter to start saving.','Δεν υπάρχουν αποθηκεύσεις. Η αποθήκευση ξεκινά με το πρώτο γράμμα.')+'</p>');btn(app,tr('New game','Νέο παιχνίδι'),catalog,'primary')}
for(let v of list.sort((a,b)=>b.time-a.time))btn(app,puzzleName(v.n)+' <small>'+(v.lang?'GRE':'ENG')+(v.n===1?(v.lang&&!v.o?' · ΦΩΣ':' · FUN'):'')+'</small><span>'+(v.won?'✓ ':'')+v.count+' / '+v.total+'</span>',()=>{l=v.lang;write('wcLang',l);openGame(v.n,v.o)},'save')}
function start(n,o=false){
if(!saved(n,l,o))return openGame(n,o)
popup(puzzleName(n),'<p>'+tr('You already have a save for this puzzle. Starting over clears it.','Υπάρχει αποθήκευση. Αν ξεκινήσεις από την αρχή, θα διαγραφεί.')+'</p>',[closeBtn(),[tr('Start over','Από την αρχή'),()=>openGame(n,o,true)],[tr('Resume','Συνέχεια'),()=>openGame(n,o),'primary']])}
function openGame(n,o=false,reset=false){
screen()
let greek=usesGreek(n,l,o),{grid,labels,entries,size,external}=layout(n,l,o,style),dim=size+Number(external),cells={},fixed=k=>isFixed(n,k),ids=Object.keys(grid).map(Number).filter(k=>!fixed(k)),v=reset?null:saved(n,l,o),data=v?.letters||{},done=v?.won||false,w=0,p,bad=[],helped=reset?false:!!read(slot(n,l,o))?.helped
let axes=[[],[]],direction=d=>d?tr('Down','Κάθετα'):tr('Across','Οριζόντια')
function save(){write(slot(n,l,o),{letters:data,time:Date.now(),helped})}
if(reset)save()
btn($('head'),tr('MENU','ΜΕΝΟΥ'),home)
app.innerHTML='<nav><h2>Word-Cross · '+puzzleName(n)+'</h2><div class="inline"><progress id="meter" value="0" max="'+ids.length+'"></progress><b id="count"></b></div><div class="actions" id="actions"></div></nav><div class="variant" id="variant"></div><div class="game '+(isHistoric(n)?'historic':'')+(n===BONUS?' new-year':'')+(external?' external':'')+'"><aside id="across"></aside><section><div id="board"></div><div id="bar"><button id="prev">‹</button><button id="current"></button><button id="next">›</button></div><div id="msg" role="status"></div><div id="keys"></div></section><aside id="down"></aside></div>'
let board=$('board'),msg=$('msg')
btn($('actions'),tr('Puzzles','Επιλογή'),catalog)
btn($('actions'),tr('Reset','Επαναφορά'),()=>popup(tr('Start over?','Από την αρχή;'),'<p>'+tr('This clears this puzzle only.','Θα σβηστούν μόνο οι απαντήσεις σε αυτό το σταυρόλεξο.')+'</p>',[closeBtn(),[tr('Reset','Επαναφορά'),()=>openGame(n,o,true),'primary']]))
btn($('actions'),tr('Solutions','Λύσεις'),solutions,'action')
btn($('actions'),tr('Check','Έλεγχος'),check,'primary')
if(n===1){
$('foot').innerHTML='<i>By Arthur Wynne / The New York World</i><span>21 · XII · 1913</span>'
if(l){$('variant').textContent=o?'Αγγλικές απαντήσεις · ':'Ελληνική διασκευή · ';btn($('variant'),o?'Παίξε με ΦΩΣ':'Παίξε το πρωτότυπο FUN',()=>openGame(1,!o))}
else $('variant').textContent='The original puzzle · December 21, 1913'}
else if(n===BONUS){
$('foot').innerHTML='<i>By Arthur Wynne / The New York World</i><span>28 · XII · 1913</span>';
$('variant').textContent=tr('New Year bonus · December 28, 1913 · English answers','Πρωτοχρονιάτικο bonus · 28 Δεκεμβρίου 1913 · Αγγλικές απαντήσεις');
let stamp=document.createElement('div');stamp.className='year-stamp';stamp.textContent='1914';stamp.setAttribute('aria-hidden','true');board.append(stamp);
}else $('variant').remove()
board.style.setProperty('--n',dim)
function position(b,x,y){b.style.gridArea=(y+1)+' / '+(x+1)}
if(external)for(let j=0;j<=size;j++)for(let d of [0,1]){
if(!j&&d)continue
let a=document.createElement('div');a.className='axis';a.textContent=j||'';position(a,d?j:0,d?0:j);axes[d][j]=a;board.append(a)}
for(let d of [0,1]){
let el=$(d?'down':'across');el.innerHTML='<h3>'+direction(d)+'<small>'+entries.filter(e=>e.d===d).length+'</small></h3>'
entries.forEach((e,i)=>{if(e.d===d)e.btn=btn(el,'<b>'+e.id+'</b><span>'+e.hint+'</span>',()=>{select(i);if(innerWidth<=1030)board.scrollIntoView({block:'start'})},'clue')})}
for(let k of Object.keys(grid).map(Number)){
let b=cells[k]=btn(board,'',()=>{let choices=entries.flatMap((e,i)=>e.path.includes(k)?[i]:[]),i=choices.includes(w)&&p!==k?w:choices.find(i=>i!==w)??choices[0];if(i!==undefined)select(i,fixed(k)?undefined:k)})
position(b,k%size+Number(external),Math.floor(k/size)+Number(external))}
function select(i,k){
w=(i+entries.length)%entries.length;let path=entries[w].path
p=k??path.find(j=>!fixed(j)&&!data[j])??path.find(j=>!fixed(j));draw()}
function draw(){
let e=entries[w],count=ids.filter(k=>data[k]).length
$('meter').value=count;$('count').textContent=count+' / '+ids.length
$('current').innerHTML='<em>'+direction(e.d)+' · '+e.path.length+' '+tr('letters','γράμματα')+'</em><b>'+e.id+'</b>'+e.hint
if(external)axes.forEach((list,d)=>list.forEach((a,j)=>a.classList.toggle('active',e.d===d&&j===parseInt(e.id))))
for(let [key,b] of Object.entries(cells)){
let k=+key,c=fixed(k)?grid[k]:data[k]||''
b.className=[fixed(k)?'given':'',p===k?'cursor':e.path.includes(k)?'lit':'',bad.includes(k)?'wrong':''].join(' ')
b.innerHTML=(labels[k]?'<small>'+labels[k]+'</small>':'')+c
b.setAttribute('aria-label',tr('Row ','Γραμμή ')+(1+Math.floor(k/size))+tr(' column ',' στήλη ')+(1+k%size)+' '+(c||tr('empty','κενό')))}
entries.forEach((x,i)=>{x.btn.classList.toggle('selected',i===w);x.btn.classList.toggle('filled',x.path.every(k=>fixed(k)||data[k]))})
let win=ids.every(k=>grid[k]===data[k])
msg.textContent=!persist?tr('Storage unavailable. Keep this tab open.','Αδυναμία αποθήκευσης. Κράτησε την καρτέλα ανοιχτή.'):win?tr('Puzzle solved!','Το έλυσες!'):count===ids.length?tr('Check your answers.','Έλεγξε τις απαντήσεις σου.'):tr('Tap a crossing twice to switch direction.','Δεύτερο πάτημα στη διασταύρωση για αλλαγή κατεύθυνσης.')
if(win&&!done){
play(true)
popup(tr('Well done!','Μπράβο!'),'<p>'+tr('You solved puzzle ','Έλυσες το σταυρόλεξο ') +puzzleName(n)+(helped?tr(' with help',' με βοήθεια'):'')+'.</p>',[closeBtn(),[(n===111||n===BONUS)?tr('All puzzles','Όλα τα σταυρόλεξα'):tr('Next puzzle','Επόμενο'),()=>n===111||n===BONUS?catalog():start(n+1),'primary']])}
done=win}
function put(c){
let a=entries[w].path.filter(i=>!fixed(i)),j=a.indexOf(p)
if(c==='Backspace'||c==='Delete'){if(c==='Backspace'&&!data[p]&&j>0)p=a[j-1];delete data[p]}
else{data[p]=c;bad=bad.filter(k=>k!==p);p=a[j+1]??a.find(k=>!data[k])??p}
bad=bad.filter(k=>data[k]);save();if(!ids.every(k=>grid[k]===data[k]))play();draw()}
function check(){bad=ids.filter(k=>data[k]&&data[k]!==grid[k]);draw()
if(!done)msg.textContent=bad.length?tr('Incorrect letters in red: ','Λάθος γράμματα με κόκκινο: ')+bad.length:Object.keys(data).length?tr('Correct so far!','Όλα σωστά μέχρι εδώ!'):tr('Enter a letter first.','Συμπλήρωσε πρώτα ένα γράμμα.')}
function solutions(){
popup(tr('Solutions','Λύσεις'),'<p>'+tr('Reveal a letter or word in your game, or view the full solution separately.','Συμπλήρωσε γράμμα ή λέξη στο παιχνίδι ή δες ξεχωριστά ολόκληρη τη λύση.')+'</p>',[[tr('Letter','Γράμμα'),()=>{helped=true;put(grid[p])}],[tr('Word','Λέξη'),()=>{helped=true;for(let k of entries[w].path)if(!fixed(k))data[k]=grid[k];bad=[];save();draw()}],[tr('Full solution','Πλήρης λύση'),answer,'primary'],closeBtn()])}
function answer(){
let html='<div id="answer" style="--dim:'+size+'" class="'+(isHistoric(n)?'diamond':'')+(n===BONUS?' new-year-answer':'')+'">'
for(let [k,c] of Object.entries(grid))html+='<span style="grid-area:'+(1+Math.floor(k/size))+'/'+(1+k%size)+'">'+c+'</span>'
if(n===BONUS)html+='<div class="year-stamp" aria-hidden="true">1914</div>';
html+='</div><details class="answers"><summary>'+tr('Answers by clue','Απαντήσεις ανά ορισμό')+'</summary>'
for(let d of [0,1])html+='<p><b>'+direction(d)+'</b><br>'+entries.filter(e=>e.d===d).map(e=>e.id+' · '+e.path.map(k=>grid[k]).join('')).join('<br>')+'</p>'
modal.classList.add('answer');popup(tr('Solution','Λύση')+' · '+puzzleName(n),html+'</details>',[[tr('Back to puzzle','Επιστροφή στο παιχνίδι'),null,'primary']])
modal.scrollTop=0}
$('prev').onclick=()=>select(w-1);$('next').onclick=()=>select(w+1)
$('prev').ariaLabel=tr('Previous clue','Προηγούμενος ορισμός');$('next').ariaLabel=tr('Next clue','Επόμενος ορισμός')
$('current').onclick=()=>cells[p].click()
for(let row of greek?['ΕΡΤΥΘΙΟΠ','ΑΣΔΦΓΗΞΚΛ','ΖΧΨΩΒΝΜ⌫']:['QWERTYUIOP','ASDFGHJKL','ZXCVBNM⌫']){
let div=document.createElement('div');$('keys').append(div);for(let c of row)btn(div,c,()=>put(c==='⌫'?'Backspace':c))}
game=ev=>{
let key=ev.key,c=key.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()
if(greek&&/^[A-Z]$/.test(c))c='ΑΒΨΔΕΦΓΗΙΞΚΛΜΝΟΠ·ΡΣΤΘΩΣΧΥΖ'[c.charCodeAt(0)-65]
if((greek?/^[Α-Ω]$/:/^[A-Z]$/).test(c))put(c)
else if(['Backspace','Delete'].includes(key))put(key)
else if(key===' ')cells[p].click()
else if(key.startsWith('Arrow')){
let d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-size,ArrowDown:size}[key],k=p+d
while(fixed(k))k+=d
let i=entries.findIndex(e=>e.d===Number(Math.abs(d)>1)&&e.path.includes(k)&&e.path.includes(p))
if(i>=0)select(i,k)}
else return
ev.preventDefault()}
select(0)}
modal.addEventListener('close',()=>{if(!modal.open)modal.classList.remove('answer')})
document.addEventListener('keydown',e=>{if(modal.open||e.ctrlKey||e.metaKey||e.altKey)return;enableAudio();game?.(e)})
home();donate(true)
