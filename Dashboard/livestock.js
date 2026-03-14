let stockData = [

{
product:"Desk",
cost:3000,
onhand:50,
free:45
},

{
product:"Table",
cost:3000,
onhand:50,
free:50
}

];


const stockBody = document.getElementById("stockBody");


function renderStock(){

stockBody.innerHTML="";

stockData.forEach((item,index)=>{

const row=document.createElement("tr");

row.innerHTML=`

<td>${item.product}</td>

<td>${item.cost} Rs</td>

<td>${item.onhand}</td>

<td>${item.free}</td>

<td>

<input id="qty${index}" type="number">

<button onclick="updateStock(${index})">Update</button>

</td>

`;

stockBody.appendChild(row);

});

}

renderStock();


function updateStock(index){

const qty=document.getElementById("qty"+index).value;

if(qty==="") return;

stockData[index].onhand=parseInt(qty);

stockData[index].free=parseInt(qty);

renderStock();

}


function goDashboard(){

window.location.href="dashboard.html";

}