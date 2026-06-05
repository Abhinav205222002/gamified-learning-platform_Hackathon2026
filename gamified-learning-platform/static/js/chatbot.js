let open=false


function toggleChat(){

open=!open


let box=

document
.getElementById(
"chatWindow"
)


if(open){

box.classList.remove(
"collapsed"
)

}
else{

box.classList.add(
"collapsed"
)

}

}



async function askBot(){

let input=

document
.getElementById(
"chatInput"
)

let q=

input.value.trim()


if(!q){

return

}


let body=

document
.getElementById(
"chatBody"
)


body.innerHTML+=

`

<div class="user">

🧑 ${q}

</div>

`


input.value=""


let r=

await fetch(

"/chatbot/ask?q="

+

encodeURIComponent(
q
)

)


let data=

await r.json()


body.innerHTML+=

`

<div class="bot">

🤖

${data.answer}

</div>

`


body.scrollTop=

body.scrollHeight

}



function quickAsk(q){

document
.getElementById(
"chatInput"
)
.value=q


askBot()

}