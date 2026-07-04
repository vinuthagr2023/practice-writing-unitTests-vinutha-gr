let cart =[];
// Adds an item to the cart
function addItem(cart, item, quantity){
    cart.push({item,quantity});
    return cart;
}

/*addItem(cart,"apple",3);
addItem(cart,"orange",3);
addItem(cart,"banana",5);
console.log("cart after items added",cart);
addItem(cart,"orange",-9);
addItem(cart,"",8);
addItem(cart, "banana",0);
console.log("cart after items added",cart);*/


// Removes an item from the cart
function removeItem(cart, item){
    return cart.filter(entry => entry.item !== item); 
}

/*cart= removeItem(cart,"apple");
//cart= removeItem(cart,"banana");
console.log("cart after item remove", cart);*/


//Returns the total number of items in the cart.
function getTotalItems(cart){
    return cart.reduce((total,entry) => total + entry.quantity ,0);
}

//console.log("Total items in cart",getTotalItems(cart));

module.exports = {addItem,removeItem,getTotalItems};