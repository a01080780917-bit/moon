
const regionData={
'동구':5,
'서구':10,
'유성구':15,
'대덕구':20,
'중구':25
};

const locations={
'동구':[36.312,127.454],
'서구':[36.355,127.383],
'유성구':[36.362,127.356],
'대덕구':[36.346,127.415],
'중구':[36.325,127.421]
};

const map=L.map('map').setView([36.35,127.40],11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
attribution:'OpenStreetMap'
}).addTo(map);

let marker=null;

function playBeep(){
const ctx=new(window.AudioContext||window.webkitAudioContext)();
const osc=ctx.createOscillator();
osc.frequency.value=1200;
osc.connect(ctx.destination);
osc.start();
setTimeout(()=>osc.stop(),1000);
}

function startAlarm(){

const region=document.getElementById('region').value;

if(!region){
alert('지역을 선택하세요');
return;
}

let timeLeft=regionData[region];

document.getElementById('result').innerHTML='선택 지역 : '+region;
document.getElementById('timer').innerHTML=timeLeft+'초';

const countdown=setInterval(()=>{

timeLeft--;
document.getElementById('timer').innerHTML=timeLeft+'초';

if(timeLeft<=0){

clearInterval(countdown);

document.getElementById('timer').innerHTML='🔔 알림 발생!';

playBeep();

if(marker){
map.removeLayer(marker);
}

marker=L.marker(locations[region]).addTo(map)
.bindPopup(region+' 알림 발생')
.openPopup();

map.setView(locations[region],13);

L.circle(locations[region],{
radius:1500
}).addTo(map);

}
},1000);
}
