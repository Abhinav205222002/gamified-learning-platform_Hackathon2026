/* ---------- USERS ---------- */

const users={

Abhinav:{
xp:1250,
level:12,
quiz:82,
challenge:14,
progress:74
},

Lahu:{
xp:1180,
level:11,
quiz:76,
challenge:10,
progress:69
},

Prateek:{
xp:1100,
level:10,
quiz:80,
challenge:12,
progress:71
},

Hitesh:{
xp:920,
level:8,
quiz:72,
challenge:8,
progress:60
},

Ram:{
xp:820,
level:7,
quiz:70,
challenge:6,
progress:55
},

Sanket:{
xp:790,
level:7,
quiz:66,
challenge:5,
progress:50
},

Aniket:{
xp:730,
level:6,
quiz:64,
challenge:4,
progress:46
}

}



/* ---------- COMMON ---------- */

function updateIfExists(id,value){

let el=

document.getElementById(id)

if(el){

el.innerHTML=value

}

}



function changeUser(){

let selector=

document.getElementById(
"user"
)

if(!selector){

return

}


let data=

users[
selector.value
]


updateIfExists(
"xp",
data.xp
)

updateIfExists(
"level",
data.level
)

updateIfExists(
"quiz",
data.quiz+"%"
)

updateIfExists(
"challenge",
data.challenge
)

updateIfExists(
"activity",
data.progress+"% Complete"
)



let fill=

document.getElementById(
"fill"
)

if(fill){

fill.style.width=
data.progress+"%"

}



let profile=

document.getElementById(
"profileUser"
)

if(profile){

profile.innerHTML=
selector.value

}

}



function highlightTop(){

let rows=

document.querySelectorAll(
"table tr"
)

if(

rows.length>1

){

rows[1].style.background=

"#fff3d7"

}

}



/* ---------- CREDIT QUIZ ---------- */

const scenarios=[

{

title:

"Customer Balance ₹300 • Purchase ₹500",

options:[

"Activate Credit Line A",

"Reject Transaction"

],

correct:0,

learn:

"Only missing amount should be borrowed."

},

{

title:

"₹200 borrowed. Best repayment?",

options:[

"Repay after 3 days",

"Repay after 15 days"

],

correct:0,

learn:

"Short repayment minimizes interest."

},

{

title:

"Customer needs ₹1000 immediately",

options:[

"Credit Line B",

"Use Cash"

],

correct:0,

learn:

"Higher limits solve larger needs."

},

{

title:

"Repayment delayed",

options:[

"Interest Applies",

"No Impact"

],

correct:0,

learn:

"Interest accumulates during borrowing."

},

{

title:

"Customer wants flexibility",

options:[

"Credit Line C",

"Decline"

],

correct:0,

learn:

"Products exist for different behaviours."

}

]



let current=0

let totalXP=0

let answered=false



function loadScenario(){

let scenario=

document.getElementById(
"scenario"
)

if(!scenario){

return

}


answered=false


document
.getElementById(
"step"
)
.innerHTML=

current+1


scenario.innerHTML=

scenarios[
current
]
.title


let choices=

document
.getElementById(
"choices"
)

choices.innerHTML=""


scenarios[
current
]

.options

.forEach(

(option,index)=>{

let btn=

document
.createElement(
"button"
)

btn.className=

"choice"


btn.innerHTML=

option


btn.onclick=

function(){

choose(
index,
btn
)

}


choices
.appendChild(
btn
)

}

)

}



function choose(index,btn){

if(answered){

return

}

answered=true


let explanation=

document
.getElementById(
"explanation"
)


if(

index===

scenarios[
current
]
.correct

){

btn.classList.add(
"correct"
)

totalXP+=100


explanation.innerHTML=

"✅ Correct<br><br>"

+

scenarios[
current
]
.learn

}

else{

btn.classList.add(
"wrong"
)

explanation.innerHTML=

"❌ Incorrect<br><br>"

+

scenarios[
current
]
.learn

}



document
.getElementById(
"score"
)
.innerHTML=

totalXP

}



function nextScenario(){

if(

current<
scenarios.length-1

){

current++

loadScenario()

}

else{

document
.getElementById(
"scenario"
)
.innerHTML=

"🏆 Certification Complete"

document
.getElementById(
"choices"
)
.innerHTML=""

}

}



function restartQuiz(){

current=0

totalXP=0


let score=

document
.getElementById(
"score"
)

if(score){

score.innerHTML=0

}


loadScenario()

}



/* ---------- EVENTS ---------- */

document.addEventListener(

"click",

(e)=>{

if(

e.target.id===

"nextBtn"

){

nextScenario()

}


if(

e.target.id===

"restartBtn"

){

restartQuiz()

}

}

)



window.onload=()=>{

changeUser()

highlightTop()

loadScenario()

}