function disableAllButtons() {
   document.getElementById("reform1_b").disabled = true;
   document.getElementById("reform2_b").disabled = true;
   document.getElementById("reform3_b").disabled = true;
}

function reform1() {
   disableAllButtons();
   document.body.style.background = "orange";
   document.getElementById("normal_c").disabled = false;
   document.getElementById("header").innerHTML = "CHEESE!";
   document.getElementById("cheeseH2").innerHTML = "Fun facts about cheese";
   document.getElementById("cheese1").innerHTML = "Humans had been making cheese for more than 100 centuries!";
   document.getElementById("cheese2").innerHTML = "The oldest cheese in the world is over 3000 years old!";
   document.getElementById("cheese3").innerHTML = "There is an Italian bank that accepts cheese!";
}

function reform2() {
   disableAllButtons();
   document.body.style.background = "darkgreen";
   document.getElementById("header").innerHTML = "uh oh...";
   creeperAppear();
}

function reform3() {
   disableAllButtons();
   document.body.style.background = "blue";
   document.getElementById("header").innerHTML = "Avocados!";
   document.getElementById("avocadoguy").hidden = false;
   document.getElementById("normal_c").disabled = false;
   setTimeout(avocadoGuyMove, 1000);
}

function changeBack() {
   document.body.style.background = "white";
   document.getElementById("normal_c").disabled = true;
   document.getElementById("reform1_b").disabled = false;
   document.getElementById("reform2_b").disabled = false;
   document.getElementById("reform3_b").disabled = false;
   document.getElementById("header").innerHTML = "I D K";
   document.getElementById("cheeseH2").innerHTML = "";
   document.getElementById("cheese1").innerHTML = "";
   document.getElementById("cheese2").innerHTML = "";
   document.getElementById("cheese3").innerHTML = "";
   document.getElementById("creeper").hidden = "hidden";
   document.getElementById("avocadoguy").hidden = "hidden";
}





// minor functions
function changeHeader() {
   document.getElementById("header").innerHTML = "";
   document.getElementById("normal_c").disabled = false;
}

function creeperExplode() {
   document.getElementById("creeper").hidden = "hidden";
   new Audio('assets/explosion.mp3').play();
   document.getElementById("header").innerHTML = "BOOOOOOOM!";
   setTimeout(changeHeader, 1000);
}

function creeperAppear() {
   document.getElementById("creeper").hidden = false;
   new Audio('assets/creeper.mp3').play();
   setTimeout(creeperExplode, 2600);
}

function avocadoGuyMove() {
   document.getElementById("avocadoguy").style.marginLeft = "100px";
   setTimeout(avocadoGuyMove2, 500);
}
function avocadoGuyMove2() {
   document.getElementById("avocadoguy").style.marginLeft = "150px";
   setTimeout(avocadoGuyMove3, 500);
}
function avocadoGuyMove3() {
   document.getElementById("avocadoguy").style.marginLeft = "200px";
   setTimeout(avocadoGuyMove4, 500);
}
function avocadoGuyMove4() {
   document.getElementById("avocadoguy").style.marginLeft = "300px";
   setTimeout(avocadoGuyMove5, 500);
}
function avocadoGuyMove5() {
   document.getElementById("avocadoguy").style.marginLeft = "500px";
   setTimeout(avocadoGuyMove6, 500);
}
function avocadoGuyMove6() {
   document.getElementById("avocadoguy").style.marginLeft = "350px";
   setTimeout(avocadoGuyMove7, 500);
}
function avocadoGuyMove7() {
   document.getElementById("avocadoguy").style.marginLeft = "300px";
   setTimeout(avocadoGuyMove8, 500);
}
function avocadoGuyMove8() {
   document.getElementById("avocadoguy").style.marginLeft = "200px";
   setTimeout(avocadoGuyMove, 500);
}