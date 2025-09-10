const cl = console.log;

const setZero = (num)=>{
	if(num < 10){
		return "0" + num
	}else{
		return num
	}
}

let Countdowntimer = () => {

  
    let currentdate = Date.now();

    let targetdate = new Date("march 15, 2026 23:59:59").getTime();

    let diff = targetdate - currentdate;


    let days = (diff/(86400000));
    let daysint = Math.floor(days);


    let hr = (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60);
    let hrint = Math.floor(hr);


    let min = (diff % (1000 * 60 * 60)) / (1000 * 60);
    let minint = Math.floor(min);

    let sec = (diff % (1000 * 60)) / (1000);
    let secint = Math.floor(sec);


    let result = `${setZero(daysint)} Days : ${setZero(hrint)} Hours : ${setZero(minint)} Min : ${setZero(secint)} Sec`;
  
	
	if(result < 0){
		clearsetinterval()
		return "Got offer letter";
	}
	
	document.getElementById("CountDownClock").innerHTML = result;;
}	
setInterval(Countdowntimer, 1000);

Countdowntimer();