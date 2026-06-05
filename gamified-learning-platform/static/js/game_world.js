let x=100
let y=200

let player=null


function initGame(){

player=

document.getElementById(
"player"
)

if(!player){

alert(
"Player not loaded"
)

return

}

draw()

}



function draw(){

if(!player){

return

}

player.style.left=
x+"px"

player.style.top=
y+"px"

}



function movePlayer(dx,dy){

x+=dx

y+=dy


if(x<0){

x=0

}


if(y<0){

y=0

}


if(x>900){

x=900

}


if(y>500){

y=500

}


draw()

}



document.addEventListener(

"keydown",

function(e){

if(

!document
.getElementById(
"player"
)

){

return

}


if(

e.key==="w"

){

movePlayer(
0,
-50
)

}


if(

e.key==="a"

){

movePlayer(
-50,
0
)

}


if(

e.key==="s"

){

movePlayer(
0,
50
)

}


if(

e.key==="d"

){

movePlayer(
50,
0
)

}

}

)