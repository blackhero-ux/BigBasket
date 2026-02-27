let apple = 0;
let pizza = 0;
let burger = 0;
let donut = 0;
let cake = 0;
let money = 1000000;
const applePrice = 10;
const burgerPrice = 50;
const pizzaPrice = 100;
const donutPrice = 120;
const cakePrice = 153;
let price = 0;
//Apple
document.getElementById(`AppleBtn`).onclick = function(){
    price = price + applePrice;
    if (money <= 0){}
    else{
        money = money - applePrice
    }
    document.getElementById(`OnCartp1`).textContent = `Cart:`
    apple++
    document.getElementById(`OnTheCart1`).textContent = `Apple: ${apple}`
    document.getElementById(`Price`).textContent = `Price: $${price}`
}
//Pizza
document.getElementById(`PizzaBtn`).onclick = function(){
    price = price + pizzaPrice;
    if (money <= 0){}
    else{
        money = money - pizzaPrice
    }
    pizza++
    document.getElementById(`OnTheCart2`).textContent = `Pizza: ${pizza}`
    document.getElementById(`Price`).textContent = `Price: $${price}`
}
//Burger
document.getElementById(`BurgerBtn`).onclick = function(){
    price = price + burgerPrice;
    if (money <= 0){}
    else{
        money = money - burgerPrice
    }
    burger++
    document.getElementById(`OnTheCart3`).textContent = `Burger: ${burger}`
    document.getElementById(`Price`).textContent = `Price: $${price}`
}
//Donut
document.getElementById(`DonutBtn`).onclick = function(){
    price = price + donutPrice;
    if (money <= 0){}
    else{
        money = money - donutPrice
    }
    donut++
    document.getElementById(`OnTheCart4`).textContent = `Donut: ${donut}`
    document.getElementById(`Price`).textContent = `Price: $${price}`
}
//Cake
document.getElementById(`CakeBtn`).onclick = function(){
    price = price + cakePrice;
    if (money <= 0){}
    else{
        money = money - cakePrice
    }
    cake++
    document.getElementById(`OnTheCart5`).textContent = `Cake: ${cake}`
    document.getElementById(`Price`).textContent = `Price: $${price}`
}
//Order Function
document.getElementById(`Order`).onclick = function(){
    if (money < 0){
        setTimeout(function(){
            document.getElementById(`InsufficientMoney`).textContent = `You don't have enough money`
        }, 500)
    }
    else{
        apple = 0
        pizza = 0
        burger = 0
        donut = 0
        cake = 0
    
        if(price == 0){
            
        }
        else{
            document.getElementById(`MoneySpent`).textContent = `-$${price}`
        }
        price = 0
        document.getElementById(`OnTheCart1`).textContent = `Apple: ${apple}`
        document.getElementById(`OnTheCart2`).textContent = `Pizza: ${pizza}`
        document.getElementById(`OnTheCart3`).textContent = `Burger ${burger}`
        document.getElementById(`OnTheCart4`).textContent = `Donut ${donut}`
        document.getElementById(`OnTheCart5`).textContent = `Cake ${cake}`
        document.getElementById(`Price`).textContent = `Price: $${price}`
        setTimeout(function(){
            document.getElementById(`MoneySpent`).textContent = ``
        }, 500)
        document.getElementById(`Money`).textContent = `Money: $${money}`
    }
}
//Remove Apple Function
document.getElementById(`RemoveBtn1`).onclick = function(){
    if(apple<=0){

    }
    else{
        price = price - applePrice
        apple--
        document.getElementById(`OnTheCart1`).textContent = `Apple: ${apple}`
        document.getElementById(`Price`).textContent = `Price: $${price}`
    }
}
//Remove Pizza Function
document.getElementById(`RemoveBtn2`).onclick = function(){
    if(pizza<=0){

    }
    else{
        price = price - pizzaPrice
        pizza--
        document.getElementById(`OnTheCart2`).textContent = `Pizza: ${pizza}`
        document.getElementById(`Price`).textContent = `Price: $${price}`
    }
}
//Remove Burger Function
document.getElementById(`RemoveBtn3`).onclick = function(){
    if(burger<=0){

    }
    else{
        price = price - burgerPrice
        burger--
        document.getElementById(`OnTheCart3`).textContent = `Burger: ${burger}`
        document.getElementById(`Price`).textContent = `Price: $${price}`
    }
}
//Remove Donut Function
document.getElementById(`RemoveBtn4`).onclick = function(){
    if(donut<=0){

    }
    else{
        price = price - donutPrice
        donut--
        document.getElementById(`OnTheCart4`).textContent = `Donut: ${donut}`
        document.getElementById(`Price`).textContent = `Price: $${price}`
    }
}
//Remove Cake Function
document.getElementById(`RemoveBtn5`).onclick = function(){
    if(cake<=0){

    }
    else{
        price = price - cakePrice
        cake--
        document.getElementById(`OnTheCart5`).textContent = `Cake: ${cake}`
        document.getElementById(`Price`).textContent = `Price: $${price}`
    }
}
