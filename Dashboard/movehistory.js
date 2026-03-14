const historyData = JSON.parse(localStorage.getItem("moveHistory")) || [];

function renderTable(data){

const historyBody=document.getElementById("historyBody");

historyBody.innerHTML="";

data.forEach(move=>{

const row=document.createElement("tr");

let typeClass="";

if(move.type==="Receipt") typeClass="type-receipt";

if(move.type==="Delivery") typeClass="type-delivery";

if(move.type==="Transfer") typeClass="type-transfer";

row.innerHTML=`

<td>${move.ref}</td>
<td>${move.date}</td>
<td>${move.contact}</td>
<td>${move.product}</td>
<td>${move.from}</td>
<td>${move.to}</td>
<td>${move.qty}</td>
<td class="${typeClass}">${move.type}</td>

`;

historyBody.appendChild(row);

});

}

renderTable(historyData);



document.getElementById("searchBox").addEventListener("input",(e)=>{

const value=e.target.value.toLowerCase();

const filtered=historyData.filter(item=>

item.ref.toLowerCase().includes(value) ||

item.contact.toLowerCase().includes(value) ||

item.product.toLowerCase().includes(value)

);

renderTable(filtered);

});


function goDashboard(){

window.location.href="dashboard.html";

}