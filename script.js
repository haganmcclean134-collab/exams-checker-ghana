// ===============================
// EXAMS CHECKER GHANA SYSTEM
// ===============================

import {
  db,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  limit,
  updateDoc,
  doc
} from "./firebase.js";

// Price

let checkerPrice = 25;







// ===============================
// BUY BUTTON
// ===============================

function goBuy(){

document.getElementById("buy").scrollIntoView();

}






// ===============================
// PRICE CALCULATION
// ===============================

function calculateTotal(){


let quantity =
document.getElementById("quantity").value;


let total = quantity * checkerPrice;


document.getElementById("total").innerHTML = total;


}







// ===============================
// CREATE ORDER
// ===============================

function createOrder(){



let name =
document.getElementById("customerName").value;



let phone =
document.getElementById("customerPhone").value;



if(name==="" || phone===""){


alert("Please fill in your details");


return;

}




// Show payment only after clicking

document.getElementById("payment").style.display="block";


document.getElementById("payment").scrollIntoView();



}








// ===============================
// PAYMENT
// ===============================

async function makePayment(method){

try{


// Find available checker PIN

const q = query(
collection(db,"checkers"),
where("status","==","Available"),
limit(1)
);


const snapshot = await getDocs(q);



if(snapshot.empty){

alert("No checker PIN available");

return;

}



let checkerDoc = snapshot.docs[0];

let checker = checkerDoc.data();





// Save customer order

await addDoc(collection(db,"orders"),{


customerName:
document.getElementById("customerName").value,


phone:
document.getElementById("customerPhone").value,


exam:
document.getElementById("examType").value,


amount:
Number(document.getElementById("total").innerHTML),


paymentMethod:
method,


pin:
checker.pin,


serial:
checker.serial,


status:
"Paid",


date:
new Date()


});






// Update checker status

await updateDoc(

doc(db,"checkers",checkerDoc.id),

{

status:"Sold"

}

);






// Show PIN to customer

document.getElementById("result").style.display="block";


document.getElementById("displayPin").innerHTML =
checker.pin;


document.getElementById("displaySerial").innerHTML =
"Serial Number: "+checker.serial;



document.getElementById("paymentResult").innerHTML =
"Payment Successful";



}

catch(error){

console.log(error);

alert("Payment error. Try again.");

}


}





if(!checker){


document.getElementById("paymentResult").innerHTML =

"No checker PIN available";


return;

}






// Mark as sold

checker.status="Sold";



localStorage.setItem(

"checkers",

JSON.stringify(checkers)

);







let order={



name:
document.getElementById("customerName").value,



phone:
document.getElementById("customerPhone").value,



exam:
document.getElementById("examType").value,



payment:
method,



pin:
checker.pin,



serial:
checker.serial,



date:
new Date().toLocaleString()



};






orders.push(order);



localStorage.setItem(

"orders",

JSON.stringify(orders)

);







// Show result after payment

document.getElementById("result").style.display="block";



document.getElementById("displayPin").innerHTML =

checker.pin;



document.getElementById("displaySerial").innerHTML =

"Serial Number: " + checker.serial;




document.getElementById("paymentResult").innerHTML =

"Payment Successful using " + method;




showStock();

showOrders();



}








// ===============================
// OPEN ADMIN
// ===============================

function openAdmin(){


document.getElementById("admin").style.display="block";


document.getElementById("admin").scrollIntoView();



}








// ===============================
// ADMIN LOGIN
// ===============================


function loginAdmin(){



let user =
document.getElementById("username").value;


let pass =
document.getElementById("password").value;





if(user==="admin" && pass==="12345"){



document.getElementById("loginBox").style.display="none";



document.getElementById("dashboard").style.display="block";



showStock();


showOrders();



}

else{


document.getElementById("loginMessage").innerHTML =

"Wrong username or password";


}



}








// ===============================
// ADD CHECKER PIN
// ===============================


function addChecker(){



let pin =
document.getElementById("newPin").value;



let serial =
document.getElementById("newSerial").value;





if(pin==="" || serial===""){


alert("Enter PIN and Serial Number");


return;

}





let checker={


pin:pin,


serial:serial,


status:"Available"


};





checkers.push(checker);



localStorage.setItem(

"checkers",

JSON.stringify(checkers)

);



alert("PIN added successfully");



showStock();



}









// ===============================
// STOCK
// ===============================


function showStock(){



let available =
checkers.filter(

item=>item.status==="Available"

).length;



let sold =
checkers.filter(

item=>item.status==="Sold"

).length;





if(document.getElementById("available")){


document.getElementById("available").innerHTML =
available;


}



if(document.getElementById("sold")){


document.getElementById("sold").innerHTML =
sold;


}



}








// ===============================
// ORDERS
// ===============================


function showOrders(){



let box =
document.getElementById("orders");



if(!box){

return;

}




box.innerHTML="";





orders.forEach(order=>{


box.innerHTML +=


`

<div class="order">

Name: ${order.name}<br>

Phone: ${order.phone}<br>

Exam: ${order.exam}<br>

Payment: ${order.payment}<br>

PIN: ${order.pin}<br>

Date: ${order.date}

</div>

`;



});


}









// ===============================
// RECEIPT
// ===============================


function downloadReceipt(){



let receipt =

"EXAMS CHECKER GHANA\n\n" +

"Thank you for your purchase.\n" +

"Keep your PIN safe.";




let file = new Blob(

[receipt],

{type:"text/plain"}

);



let link=document.createElement("a");


link.href=URL.createObjectURL(file);


link.download="Checker-Receipt.txt";


link.click();



}







// Load data

showStock();

showOrders();