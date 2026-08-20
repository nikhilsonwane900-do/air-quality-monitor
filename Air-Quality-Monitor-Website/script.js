const data={aqi:72,pm25:36.5,co:12,mq135:48,temperature:29.4,humidity:56.2};
let history=[82,76,72,68,74,70,79,73,69,72,67];
let running=true,timer;
const byId=id=>document.getElementById(id);

function aqiLabel(value){if(value<=50)return["Good","#249a4a"];if(value<=100)return["Moderate","#c57919"];if(value<=150)return["Sensitive Risk","#df702a"];return["Unhealthy","#cf3029"]}
function drawGraph(){const points=history.map((v,i)=>`${i/(history.length-1)*100},${55-v*.34}`).join(" ");byId("aqiLine").setAttribute("points",points);byId("area").setAttribute("points",`0,60 ${points} 100,60`)}
function render(){Object.keys(data).forEach(key=>byId(key).textContent=Number.isInteger(data[key])?data[key]:data[key].toFixed(1));const[label,color]=aqiLabel(data.aqi);byId("aqiStatus").textContent=label;byId("aqiStatus").style.color=color;byId("needle").style.transform=`translateX(-50%) rotate(${-90+Math.min(data.aqi,300)*.6}deg)`;drawGraph()}
function update(){data.aqi=Math.max(35,Math.min(145,data.aqi+Math.round((Math.random()-.48)*8)));data.pm25=+(data.pm25+(Math.random()-.5)*1.8).toFixed(1);data.co=Math.max(1,Math.round(data.co+(Math.random()-.5)*2));data.mq135=Math.max(1,Math.round(data.mq135+(Math.random()-.5)*4));data.temperature=+(data.temperature+(Math.random()-.5)*.3).toFixed(1);data.humidity=+(data.humidity+(Math.random()-.5)*.8).toFixed(1);history=[...history.slice(1),data.aqi];render()}
function start(){timer=setInterval(update,3000)}
byId("controlButton").addEventListener("click",()=>{running=!running;if(running){start();byId("statusText").textContent="Device connected";byId("updateText").textContent="Updated just now";byId("controlButton").textContent="Pause live monitoring";byId("statusDot").classList.remove("offline")}else{clearInterval(timer);byId("statusText").textContent="Device paused";byId("updateText").textContent="Monitoring paused";byId("controlButton").textContent="Resume live monitoring";byId("statusDot").classList.add("offline")}});
render();start();
