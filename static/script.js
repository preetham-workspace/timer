const time=document.getElementById("time")

let seconds=0

setInterval(function()
{
    seconds++
    time.innerText=seconds
},1000);