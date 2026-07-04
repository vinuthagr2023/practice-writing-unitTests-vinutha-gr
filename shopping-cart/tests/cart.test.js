//const cart = require('../cart.js');
const {
  addItem,
  removeItem,
  getTotalItems
} = require("../cart");

describe("Shopping Cart Module", function() {

    // Positive tests

    test("adding item to cart, when new item is added", function() {
     const cart = [];
     addItem(cart, "apple", 3);
     expect(cart).toEqual([
        {item: "apple", quantity : 3}
    ]);
}); 

    test("Remove item should remove the item from cart " , function(){
        const cart = [
        { item: "apple", quantity: 3 },
        { item: "orange", quantity: 2 }
        ];

        const updatedCart = removeItem(cart, "apple");

        expect(updatedCart).toEqual([
        { item: "orange", quantity: 2 }
        ]);
    })

    test("getTotalItems should return total quantity of items", function(){
        const cart = [
        { item: "apple", quantity: 3 },
         { item: "orange", quantity: 2 }
        ];

    expect(getTotalItems(cart)).toBe(5);
    })


  // Negative Tests
    test("removeItem should return original cart if item does not exist", function() {
        const cart = [
        { item: "apple", quantity: 3 }
    ];

        const updatedCart = removeItem(cart, "banana");

        expect(updatedCart).toEqual(cart);
    });

     test("getTotalItems should return 0 for an empty cart", function() {
       expect(getTotalItems([])).toBe(0);
         });

  // Edge Cases
     test("addItem with quantity 0", function() {
         const cart = [];

         addItem(cart, "apple", 0);

        expect(cart).toEqual([
        { item: "apple", quantity: 0 }
        ]);
    });

     test("removeItem from an empty cart", function() {
         expect(removeItem([], "apple")).toEqual([]);
     });

    test("add multiple items", function() {
        const cart = [];

        addItem(cart, "apple", 1);
        addItem(cart, "orange", 2);
        addItem(cart, "banana", 5);

    expect(getTotalItems(cart)).toBe(8);
  });

});

