function calcular(){
const nombre=document.getElementById("nombre").value;
const metros=document.getElementById("metros").value;
const servicio=document.getElementById("servicio").value;
if(metros<=0){document.getElementById("resultado").innerText="Introduce datos válidos";return;}
const total=metros*servicio;
document.getElementById("resultado").innerHTML="Cliente: "+nombre+"<br>Total estimado: <b>"+total+" €</b><br>IVA incluido";}