let borrowed=200

let rate=.001

let xp=0


function playCredit(){

document
.getElementById(
"gameResult"
)
.innerHTML=

"Credit Used ₹200"

}


function repay(days){

let interest=

borrowed*
rate*
days

if(

days<=3

){

xp+=100

}

else{

xp+=50

}

document
.getElementById(
"gameResult"
)
.innerHTML=

`
Repayment:
${days}

Interest:
₹${interest.toFixed(2)}
`

document
.getElementById(
"xpEarned"
)
.innerHTML=

"XP:"+xp

}