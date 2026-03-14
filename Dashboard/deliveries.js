let deliveries = JSON.parse(localStorage.getItem("deliveries")) || [];
let deliveryCounter = deliveries.length;

const table = document.getElementById("deliveryTable");
const modal = document.getElementById("deliveryModal");


document.getElementById("newDeliveryBtn").onclick=()=>{
modal.style.display="block";
};


function closeModal(){

modal.style.display="none";

}


function generateRef(){

deliveryCounter++;

return "WH/OUT/"+deliveryCounter.toString().padStart(4,"0");

}


function saveDelivery(){

const ref = generateRef();

const contact=document.getElementById("contact").value;
const from=document.getElementById("from").value;
const to=document.getElementById("to").value;
const product=document.getElementById("product").value;
const qty=parseInt(document.getElementById("qty").value);
const date=document.getElementById("date").value;
const status=document.getElementById("status").value;


const delivery={

ref,
contact,
from,
to,
product,
qty,
date,
status

};


deliveries.push(delivery);

localStorage.setItem("deliveries",JSON.stringify(deliveries));


updateStock(product,qty);

addMoveHistory(product,qty,from,to);

renderTable();

closeModal();

}


function renderTable(){

table.innerHTML="";

deliveries.forEach(d=>{

const row=document.createElement("tr");

row.innerHTML=`

<td>${d.ref}</td>
<td>${d.from}</td>
<td>${d.to}</td>
<td>${d.contact}</td>
<td>${d.date}</td>
<td>${d.status}</td>

`;

table.appendChild(row);

});

}

renderTable();



function updateStock(product,qty){

let stock = JSON.parse(localStorage.getItem("stock")) || [];

stock.forEach(item=>{

if(item.product===product){

item.onhand -= qty;
item.free -= qty;

}

});

localStorage.setItem("stock",JSON.stringify(stock));

}



function addMoveHistory(product,qty,from,to){

let history = JSON.parse(localStorage.getItem("moveHistory")) || [];

history.push({

reference:"OUT-"+Date.now(),
type:"Delivery",
product:product,
qty:qty,
from:from,
to:to,
time:new Date().toLocaleString()

});

localStorage.setItem("moveHistory",JSON.stringify(history));

}