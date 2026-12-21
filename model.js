
const rows=["      R      ","     FUN     ","    SALES    ","   RECEIPT   ","  MERE FARM  "," DOVE   RAIL ","MORE     DRAW"," HARD   TIED ","  LION SAND  ","   EVENING   ","    EVADE    ","     ARE     ","      D      "],solution=rows.join(''), pos=[0,6,30,34,42,48,54,57,59,62,66,69,73,76,78,81,87,90,92,95,99,102,106,109,111,114,120,126,134,138,148,150,45,123,162];pos.F=18;pos.N=20
const words=`2-3 What bargain hunters enjoy.
4-5 A written acknowledgment.
6-7 Such and nothing more.
8-9 To cultivate.
10-11 A bird.
12-13 A bar of wood or iron.
14-15 Opposed to less.
16-17 What artists learn to do.
18-19 What this puzzle is.
20-21 Fastened.
22-23 An animal of prey.
24-25 Found on the seashore.
26-27 The close of a day.
28-29 To elude.
30-31 The plural of is.
10-18 The fibre of the gomuti palm.
6-22 What we all should be.
4-26 A day dream.
2-11 A talon.
19-28 A pigeon.
F-7 Part of your head.
23-30 A river in Russia.
1-32 To govern.
33-34 An aromatic plant.
N-8 A fist.
24-31 To agree with.
3-12 Part of a ship.
20-29 One.
5-27 Exchanging.
9-25 To sink in mud.
13-21 A boy.`.split('\n').map((s,i)=>{
let [id,...rest]=s.split(' '),[a,b]=id.split('-'),step=i<15?1:13
return {id:id.replace('-','–'),hint:rest.join(' '),path:Array.from({length:(pos[b]-pos[a])/step+1},(_,j)=>pos[a]+j*step)}})
const greekClues=`Τι χαίρονται όσοι αναζητούν ευκαιρίες
Γραπτή επιβεβαίωση πληρωμής
Απλώς αυτό και τίποτε άλλο
Καλλιεργώ τη γη
Ένα πουλί
Δοκάρι από ξύλο ή σίδερο
Το αντίθετο του «λιγότερο»
Τι μαθαίνουν να κάνουν οι καλλιτέχνες
Πώς είναι αυτό το σταυρόλεξο
Δεμένο
Σαρκοφάγο θηρίο
Τη βρίσκουμε στην ακροθαλασσιά
Το κλείσιμο της ημέρας
Αποφεύγω επιδέξια
Ο πληθυντικός του «is»
Ίνα του φοίνικα γκομούτι
Αυτό που πρέπει όλοι να είμαστε
Ονειροπόληση
Νύχι αρπακτικού (παλιός όρος)
Περιστέρι
Μέρος του κεφαλιού
Ποταμός της Ρωσίας
Κυβερνώ
Αρωματικό φυτό
Γροθιά (παλιά αγγλική λέξη)
Συμφωνώ με κάποιον και παίρνω το μέρος του
Ξύλινη δοκός στην εξάρτυση πλοίου
Ένα (διαλεκτικός τύπος)
Ανταλλάσσοντας
Βυθισμένος στη λάσπη
Αγόρι`.split('\n')
function puzzle(num,l){
let grid={},labels={},entries=[],size=13
if(num===1){
for(let [i,c] of [...solution].entries())if(c!==' ')grid[i]=c
pos.forEach((i,k)=>{if(k)labels[i]=k})
entries=words.map((e,i)=>({...e,hint:l?greekClues[i]:e.hint,d:i<15?0:1}))
}else{
let [n,set]=books[l][num-2];size=n
for(let [k,x,y,d] of set){
let a=bank[k][l],hint=bank[k][l+2],path=Array.from(a,(c,j)=>{let p=y*n+x+j*(d?n:1);if(grid[p]&&grid[p]!=c)throw Error('cross');grid[p]=c;return p})
entries.push({hint,d,path})}
entries.sort((a,b)=>a.path[0]-b.path[0]||a.d-b.d)
let index=0
for(let e of entries)e.id=labels[e.path[0]]??=++index
entries.sort((a,b)=>a.d-b.d||a.id-b.id)}
return {grid,labels,entries,size}}
const adaptation=`ΦΟΡΕΣ Μια, δυο, τρεις… πόσες;
ΣΑΡΑΝΤΑ Οι κλέφτες του Αλή Μπαμπά σε αριθμό
ΜΕΣΑ Αντίθετο του «έξω»
ΑΟΥΤ Η μπάλα πέρασε την τελική γραμμή από επιτιθέμενο
ΤΕΛΗ Τα πληρώνουμε για την κυκλοφορία του οχήματος
ΝΤΟΝ Τίτλος πριν από τον Κιχώτη
ΖΟΡΙ Δυσκολία, πίεση (λαϊκά)
ΟΣΕΣ … φορές κι αν προσπάθησα
ΠΟΔΙ Το ένα πατάει το γκάζι
ΥΨΟΣ Το μετράμε από την κορυφή ως τα νύχια
ΣΕΡΙ Διαδοχικές νίκες στη γλώσσα των σπορ
ΠΕΙΣ Τι θα … όταν σε ρωτήσουν;
ΣΑΜΑΝΘΑ Η Τζόουνς του Sex and the City, με το μικρό της
ΚΙΝΟΑ Ψευδοδημητριακό των Άνδεων
ΑΡΗ Ο πλανήτης που εξερευνούμε στη φράση «ταξίδι στον …»
ΤΟΠ Η κορυφή στα αγγλικά, με ελληνικά γράμματα
ΜΕΡΟΣ Τμήμα ενός συνόλου
ΣΕΛΙΔΕΣ Τις γυρίζουμε διαβάζοντας ένα βιβλίο
ΦΑΣΗ Μια … της Σελήνης
ΙΡΑΚ Χώρα με πρωτεύουσα τη Βαγδάτη
ΦΟΡΑ Μια … κι έναν καιρό
ΙΜΙΑ Βραχονησίδες που συνδέθηκαν με την κρίση του 1996
ΤΩΡΑ Αυτή τη στιγμή
ΑΝΡΙ Το επώνυμο του Γάλλου ποδοσφαιριστή Τιερί
ΣΕΝΑ Ο Άιρτον της Φόρμουλα 1
ΠΝΟΗ Ανάσα ή ελαφρύ φύσημα
ΣΤΟΝ Το «σε» μαζί με το άρθρο «τον»
ΥΕΘΑ Υπουργός Εθνικής Άμυνας, με αρχικά
ΑΥΤΟΨΙΑ Επιτόπια εξέταση του χώρου
ΤΟΣΟΣ … κόπος πήγε χαμένος!
ΝΕΣ Στιγμιαίος καφές, στην καθομιλουμένη`.split('\n')
function edition(num,lang,original=false){
let p=puzzle(num,lang)
if(num===1&&lang&&!original){
p.grid={18:'Φ',19:'Ω',20:'Σ'}
p.entries.forEach((e,i)=>{let [word,...hint]=adaptation[i].split(' ');e.hint=hint.join(' ');e.id=e.id.replace('F','Φ').replace('N','Σ')
if(word.length!==e.path.length)throw Error('length')
e.path.forEach((k,j)=>{if(p.grid[k]&&p.grid[k]!==word[j])throw Error('cross');p.grid[k]=word[j]})})}
return p}
function layout(n,lang,o,style=0){
let p=edition(n,lang,o)
p.external=n!==1&&(style===0?!!lang:style===2)
if(p.external){
p.labels={}
let groups={}
for(let e of p.entries){
let k=e.path[0];e.id=e.d?k%p.size+1:Math.floor(k/p.size)+1
;(groups[e.d+'-'+e.id]??=[]).push(e)}
for(let entries of Object.values(groups))if(entries.length>1)entries.forEach((e,i)=>e.id+= (lang?'αβγδε':'abcde')[i])
p.entries=Object.values(groups).flat().sort((a,b)=>a.d-b.d||parseInt(a.id)-parseInt(b.id)||a.path[0]-b.path[0])
}
return p}
