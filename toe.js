let t=document.querySelector("#div-spantag");
let spantag=document.querySelector("#spantag");
let boxes=document.querySelectorAll(".b");
const flw = document.getElementById("flw");
const reset=document.querySelector("#btn-reset");
let count=0;
let trueX=true;
const disableAll=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    })
}
const enableAll=()=>{
    boxes.forEach((box)=>{
        box.disabled=false;
        box.innerText="";
    })
}
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(trueX){
            box.innerText="X";
            trueX=false;
            count++;
        }
        else{
            box.innerText="O";
            trueX=true;
            count++;
        }
        box.disabled=true;
        console.log(count);
        if(count>=5){
            l();
        }
    });
});
function l(){
        for(let i=0;i<winPatterns.length;i++){
            let pt1=winPatterns[i][0];
            let pt2=winPatterns[i][1];
            let pt3=winPatterns[i][2];
            if(boxes[pt1].innerText!="" && boxes[pt1].innerText===boxes[pt2].innerText && boxes[pt2].innerText===boxes[pt3].innerText){
                disableAll();
                spantag.innerText="Winner is "+boxes[pt1].innerText;
                t.classList.remove("div-spantagclass");
                confetti({
                    ticks: 200,
                    particleCount: 200,
                    spread: 120,
                    origin: { y: 0.6 },
                    gravity: 0.5
                });
                return;
            }
        }
        if(count==9){
            spantag.innerText="Draw";
            t.classList.remove("div-spantagclass");
        }
    } 

reset.addEventListener("click", () => {

    count = 0;
    trueX = true;

    spantag.innerText = "";

    t.classList.add("div-spantagclass");

    enableAll();

});
    