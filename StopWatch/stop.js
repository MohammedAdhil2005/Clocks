var btnstart=document.querySelector(".start");
var btnstop=document.querySelector(".stop");
var btnreset=document.querySelector(".reset");

let hrs=min=sec=ms=0,starttimer;

btnstart.addEventListener('click',()=>{
   
    btnstart.classList.add('start-active')
    btnstop.classList.remove('stop-active')

starttimer=setInterval(()=>{
   ms++;//ms=ms+1
   if(ms==100)
   {
    sec++;
    ms=0;
   }
   if(sec==60)
   {
    min++;
    sec=0;

   }
   if(min==60){
    hrs++;
    min=0;
   }
   updatedisplay();
},10)
});



btnstop.addEventListener('click',()=>{
clearInterval(starttimer)
btnstart.classList.remove('start-active')
btnstop.classList.add('stop-active')
});



btnreset.addEventListener('click',()=>{
    hrs=min=sec=ms=0;
    clearInterval(starttimer)
    btnstart.classList.remove('start-active')
btnstop.classList.remove('stop-active')
    updatedisplay()
});




function updatedisplay(){
    //formated display
    ahrs=hrs<10?'0'+hrs:hrs;
    amin=min<10?'0'+min:min;
    asec=sec<10?'0'+sec:sec;
    ams=ms<10?'0'+ms:ms;
    //output
    document.querySelector('.hrs').innerText=ahrs;
    document.querySelector('.min').innerText=amin;
    document.querySelector('.sec').innerText=asec;
    document.querySelector('.ms').innerText=ams;
}
