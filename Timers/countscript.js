const days=document.querySelector("#days");
const hours=document.querySelector("#hours");
const minutes=document.querySelector("#minutes");
const seconds=document.querySelector("#seconds");
const popupp=document.getElementById("popup");
// const mseconds=document.querySelector("#mseconds");

const currentYear=new Date().getFullYear();
const newYear=new Date(`January 1 ${currentYear+1} 00:00:00`);

function UpdateTime(){
  const currentDate=new Date();
  const diff=newYear-currentDate;

  const d=Math.floor(diff/1000/60/60/24);
  const h=Math.floor((diff/1000/60/60)%24);
  const m=Math.floor((diff/1000/60)%60);
  const s=Math.floor((diff/1000)%60);
  // const ms=Math.floor(diff%1000);


  days.innerHTML=d<10?"0"+d:d;
  hours.innerHTML=h<10?"0"+h:h;
  minutes.innerHTML=m<10?"0"+m:m;
  seconds.innerHTML=s<10?"0"+s:s;
  // mseconds.innerHTML=ms<10?"0"+ms:ms;
}
setInterval(UpdateTime,1000);

function popup()
{
  alert("Submitted")
}

// const days=document.querySelector("#days")
// const hours=document.querySelector("#hours")
// const minutes=document.querySelector("#minutes")
// const seconds=document.querySelector("#seconds")
// const mseconds=document.querySelector("#mseconds")

// const currentyear=new Date().getFullYear()
// const newyear=new Date(`january 1 ${currentyear+1} 00:00:00`)

// function UpdateTime(){
//   const currentDate=new Date()
//   const diff=newyear-currentDate
  
//   const d=Math.floor(diff/1000/60/60/24);
//   const h=Math.floor((diff/1000/60/60)%24);
//   const m=Math.floor((diff/1000/60)%60);
//   const s=Math.floor((diff/1000)%60);
//   const ms=Math.floor(diff%1000);
  
//   days.innerHTML=d<10?'0'+d:d
//   hours.innerHTML=h<10?'0'+h:h
//   minutes.innerHTML=m<10?'0'+m:m
//   seconds.innerHTML=s<10?'0'+s:s
//   mseconds.innerHTML=ms<10?'0'+ms:ms
// }
// setInterval(UpdateTime,1000)

// const days=document.querySelector("#days")
// const hours=document.querySelector("#hours")
// const minutes=document.querySelector("#minutes")
// const seconds=document.querySelector("#seconds")
// const mseconds=document.querySelector("#mseconds")

// const currentyear=new Date().getFullYear()
// const newyear=new Date(`january 01 ${currentyear+1} 00:00:00`)

// function newtime()
// {
//   const currentDate=new Date()
//   const diff=newyear-currentDate
 
//   const d=Math.floor(diff/1000/60/60/60/24)
//   const h=Math.floor((diff/1000/60/60)%24);
//   const m=Math.floor((diff/1000/60)%60);
//   const s=Math.floor((diff/1000)%60);
//   const ms=Math.floor(diff%1000);

//   days.innerHTML=d<10?'0'+d:d
//   hours.innerHTML=h<10?'0'+h:h
//   minutes.innerHTML=m<10?'0'+m:m
//   seconds.innerHTML=s<10?'0'+s:s
//   // mseconds.innerHTML=ms<10?'0'+ms:ms
// }
// setInterval(newtime,1000)