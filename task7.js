 
 // E-Commerce Product filter 

 let productLink = "https://fakestoreapi.com/products/";

//  fetch(productLink)
//  .then((data) => data.json())
//  .then((products)=>{
//     let filteredProducts = products.filter((c,i,t)=>{
//         return c.price >100 && c.category=="electronics"
//     })
//     filteredProducts.forEach((c)=>{
//         console.log("Title",c.title);
//         console.log("price",c.price);
        
//  console.log(filteredProducts);        

//     })
//  })

 // 2. Online Shopping Cart total 

 let cart = [
    {product:"Shoes", price:2000, qty:2},
    {product:"Watch", price:1500, qty:1},
    {product:"Bag", price:1000, qty:3}
]

let total = cart.reduce((a,c,i,t)=>{
    return a+(c.price*c.qty)

},0)
console.log(total);

// 3. Employee Salary dashboard

let employees = [
    {name:"John", salary:25000},
    {name:"Sam", salary:50000},
    {name:"Ravi", salary:45000},
    {name:"Kumar", salary:30000}
]

let higher = employees.filter((c,i,t)=>{
     return c.salary>40000    
})
higher.map((c,i,t)=>{
    console.log(c.name);
    
})

// 4. Food Delivery App

let hotels = [
    {hotel:"A2B", rating:4.1},
    {hotel:"KFC", rating:4.7},
    {hotel:"Dominos", rating:4.3}
]

let FHRR = hotels.find((c,i,t)=>{
    return c
})
console.log(FHRR.hotel);

// 5. Student Pass/Fail System

let marks = [45,67,89,80,34]

let passed = marks.every((c) =>{
    return c>=35
})
if(passed){
    console.log("All students Passed");
}
else {
    console.log("Some of the students failed");
}

// 6. OTP verification System

// let OTPList = [1234,4567,7890,9876]

// let OTP = Number(prompt("Enter OTP"))

// let OTPVS = OTPList.includes(OTP)

// if(OTPVS){
//     console.log("OTP Exitsts");
    
// }else {
//     console.log("OTP doesnote exitsts");
    
// }

// 7. Movie Booking Timer 

// let count =10

// let countdown = setInterval(()=>{
//     console.log(count);
//     count --;
//     if(count<0){
//         clearInterval(countdown)
//         console.log("Bokking Closed"); 
//     }
    

// },1000)

// //8. Instagram Like counter
// function InstaLikes(){
// let likes = 10
// let insta = setInterval(()=>{
//     console.log("Likes :",11-likes);
//     likes --
    
//     if(likes<=0){
//         clearInterval(insta)
//     }
// },1000)
// }

// setTimeout(()=>{
//     InstaLikes()
// },10000)

// 9. Login Authentication

let username ="admin"
let password ="12345"

if (username=="admin" && password==12345){
    console.log("Login Success");
}else{
    console.log("Invalid Credentials");
    
}

//16. Weather App Simulation

let internet = true

let weatherPromise = new Promise((res, rej)=>{

    if(internet){
        res("weather data")
    }
    else rej("no interent")
})

weatherPromise
.then((data)=>{
    console.log(data);
    
})
.catch((error)=>{
    console.log("error");
    
})

//17. Employee Attendance
let attendance = ["present","absent","present"]
let present = 0
let absent =0
let empPresent = attendance.reduce((a,c,i,t)=>{
    
    if(c=="present"){
        a++
    }
    else if(c=="absent"){
        absent++
    }
    return a

},0)
console.log("Present :",empPresent);
console.log("Absent :",absent);


// 18. Banking System

let balance = 10000

function withdraw(amount){
    if (balance>amount){
        balance=balance-amount
        console.log("Withdraw succefully");
    }
    else {
        console.log("Insufficient balance");
        
    }
}
function deposit(amount){
    balance=balance+amount;
    console.log("Deposit Success");
    
}
function checbal(){
   console.log("Available Balance",balance);
   
    }

withdraw(5000)
deposit(3000)
checbal()

// 19. Zomato Rating Checker 

let hotels1 = [
    {hotel :"Bawarchi", rating : 3.5},
    {hotel : "Paradise", rating : 4.2},
    {hotel : "Amma", rating : 3}
]

let lowRat = hotels1.some((c,i,t)=>{
    return c.rating>0
})

if(lowRat){
    console.log("No Hotels below 3 rating");
}else{
    console.log("There are some hotels below 3 rating");
    
}

 //20. 
