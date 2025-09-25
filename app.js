let gameseq=[];
let userseq=[];

let btns=["yellow","red","purple","green"];

let started =false;
let level =0 ;

let h2=document.querySelector("h2");

document.addEventListener("keypress", function() {
      if(started==false){
        console.log("game started");
        started=true;
        levelup();
      }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    },1000);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randcolor =btns[randIdx];
    let ranBtn=document.querySelector(`.${randcolor}`);
    //  console.log(randcolor);
    gameseq.push(randcolor);
    console.log(gameseq);
    btnFlash(ranBtn);
}

function checkAns(idx) {
    //console.log("curr level :",level);
    
    if(userseq[idx]==gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup ,1000);
            
        }
       // console.log("same value");
    } else {
        h2.innerHTML=`Game Over!  Your score was <b> ${level} </b> <br>press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
             document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }

}

function btnpress () {
    console.log(this);
    let btn = this;
    userFlash(btn);

    usercolor=btn.getAttribute("id");
    console.log(usercolor);
    userseq.push(usercolor);


    checkAns(userseq.length-1);


}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns){
    btn.addEventListener("click", btnpress);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    },1000);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}
