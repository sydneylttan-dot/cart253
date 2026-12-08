/**
 * Final Prototype
 * Sydney Tan
 * 
 * Final prototype idea: Shopping Mall / Grocery Store / CART
 * make an array for possible things that can appear on the shopping list
 * randomize what's on the shelves?
 * make multiple alleys that can be entered?
 * 
 * to do:
 * - make things point and click instead of keyboard events
 * - add an array for randomized shopping list items
 * - add an array for randomized shelf elememts??????? or keep all of the elements on the shelf fixed
 * - add a money counter and reduction system
 * - add a view of the cart to see how many things have been bought
 * - self service place? where if you buy veggies, you have to type in the name of the veggie
 * - add scenes of the shelves on the right, left, and in the middle
 * - add the option to head home once shopping is done
 * - add Herbert the fish back home
 * - maybe add dialogue????????
 * 
 * - cut down on some stuff if too complicated (self service system first, and then randomized shelf elements)
 * 
 * - maybe add different minigames per shelf? 
 * - shelf 1: type the food names within a time limit to get the food --> changed to arrow key combination
 * - shelf 2: the cans move so you have to shoot them to get them (still have to pay attention to money)
 * - shelf 3: elements are available depending on the time of day the player runs the code (time gated food)
 * 
 * 
 * - find a good font
 * - add a cart view
 * - when the player leaves the grocery shop, a screen appears saying that they walked home and then boom
 * - herbert the goldfish appears
 * 
 * 
 * - NEED TO:
 * - finish the array randomizers and find a way to draw the functions DONE
 * - add minigames
 * - add fish if possible
 * - IF HERB IS TRUE, PRINT THE GOLDFISH
 * 
 * - strikethrough items in shopping list if bought?
 * - add timegated stuff
 * - add pewpew mechanics for the 2nd shelf
 * - consider splice for the items on the shelf that have been bought
 * - consider adding cart? but i really dont wanna draw one
 * - add my boy herb (maybe find a way to straight up just add a link to the project?)
 * - ive given up on fonts, it is what it is
 * - should i improve the shelf view.......................
 * - add a "items bought"?
 * - give up on point and click, too much work to change everything
 * - add controls at the bottom or in a separate tab
 */

"use strict";


//----------------------------------------------------------------------------------------------//

//VARIABLES

//variable for the current hour (for stock swap)
let currentHour = undefined

//whether the shopping list is on screen or not
let shoppingListToggle = false

//whether the UI for leaving confirmation is on screen or not
let leaveConfirmationDisplay = false;

//becomes true if the player answer 'yes' to wanting to leave
let canCheckOut = false;

//whether the cart list is open or not
let cartListDisplay = false

//fish if true
let herb = false;

//bools for the scene that is currently on screen
let sceneSelect = {
    shopFront: true,
    interior: false,
    shelf1: false,
    shelf2: false,
    shelfMiddle: false
}

//player's current balance
let bal = 70

//bool to indicate whether the player can still buy items or not
let canBuy = true

//array of items for the shopping list
let shoppingListItems = ['Beans', 'Corn', 'Peaches', 'Ham', 'Tomato sauce', 'Soup', 'Peas', 'Tuna', 'Ice cream', 'Cookies', 'Mochi']

//array for the top row of items on shelf 1
const shelf1Stock = [
    { name: 'Beans', draw: drawBeans, price: 3 },
    { name: 'Corn', draw: drawCorn, price: 2 },
    { name: 'Peaches', draw: drawPeaches, price: 4 },
    { name: 'Peas', draw: drawPeas, price: 2 },
]

//array for the bottom row of items on shelf 1
const shelf1Stock2 = [
    { name: 'Beans', draw: drawBeans, price: 3 },
    { name: 'Corn', draw: drawCorn, price: 2 },
    { name: 'Peaches', draw: drawPeaches, price: 4 },
    { name: 'Peas', draw: drawPeas, price: 2 },
]

//array for the top stock on shelf 2
const shelf2Stock = [
    { name: 'Ham', draw: drawHam, price: 13 },
    { name: 'Tomato sauce', draw: drawTomatoSauce, price: 4 },
    { name: 'Soup', draw: drawSoup, price: 5 },
    { name: 'Tuna', draw: drawTuna, price: 10 },
]

//array for the bottom stock on shelf 2
const shelf2Stock2 = [
    { name: 'Ham', draw: drawHam, price: 13 },
    { name: 'Tomato sauce', draw: drawTomatoSauce, price: 4 },
    { name: 'Soup', draw: drawSoup, price: 5 },
    { name: 'Tuna', draw: drawTuna, price: 10 },
]

//array for the top stock on the middle shelf (for day)
const shelfMiddleStock = [
    { name: 'Ice cream', draw: drawIceCream, price: 8 },
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Ice cream', draw: drawIceCream, price: 8 },
]

//array for the middle stock on the middle shelf (for day)
const shelfMiddleStock2 = [
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Ice cream', draw: drawIceCream, price: 8 },
]

//array for the bottom stock on the middle shelf (for day)
const shelfMiddleStock3 = [
    { name: 'Ice cream', draw: drawIceCream, price: 8 },
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Ice cream', draw: drawIceCream, price: 8 },
]

//arrays for the night variant of the freezer slot (top)
const shelfMiddleStockN = [
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Mochi', draw: drawMochi, price: 10 },
]

//arrays for the night variant of the freezer slot (middle)
const shelfMiddleStock2N = [
    { name: 'Mochi', draw: drawMochi, price: 10 },
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Mochi', draw: drawMochi, price: 10 },
]

//arrays for the night variant of the freezer slot (bottom)
const shelfMiddleStock3N = [
    { name: 'Mochi', draw: drawMochi, price: 10 },
    { name: 'Cookies', draw: drawCookies, price: 5 },
    { name: 'Mochi', draw: drawMochi, price: 10 },
]

//for the shopping list randomizer
let choice

//detect what the player is typing in shelf 1
let userTyping = "";

//list of stuff that was bought
let cart = []

//variables for the cart text's size and leading so that they'll always fit inside the page (when there r too many items in the list)
let cartTextSize = 25
let cartTextLeading = 45

//int that serves as a timer for how long the check out text should last
let timer = 0

//----------------------------------------------------------------------------------------------//

//SETUP

/**
* set up arrays
*/
function setup() {
    createCanvas(1000, 800)

    // let randomShoppingListItems = random(shoppingListItems)

    //shuffles the shopping list
    for (let item of shoppingListItems) {
        choice = shuffle(shoppingListItems).slice(0, 10);
    }

    //shuffle the original stock arrays
    shuffle(shelf1Stock, true)
    shuffle(shelf1Stock2, true)

    //displaying the shelf stock
    stockLayout(shelf1Stock, 340)
    stockLayout(shelf1Stock2, 640)

    //shuffle the original stock arrays
    shuffle(shelf2Stock, true)
    shuffle(shelf2Stock2, true)

    //displaying the shelf stock
    stockLayout(shelf2Stock, 340)
    stockLayout(shelf2Stock2, 640)

    //shuffle the original stock arrays
    shuffle(shelfMiddleStock, true)
    shuffle(shelfMiddleStock2, true)
    shuffle(shelfMiddleStock3, true)

    //displaying the shelf stock
    stockLayout(shelfMiddleStock, 160)
    stockLayout(shelfMiddleStock2, 410)
    stockLayout(shelfMiddleStock3, 660)

    //shuffle the original stock arrays
    shuffle(shelfMiddleStockN, true)
    shuffle(shelfMiddleStock2N, true)
    shuffle(shelfMiddleStock3N, true)

    //displaying the shelf stock
    stockLayout(shelfMiddleStockN, 160)
    stockLayout(shelfMiddleStock2N, 410)
    stockLayout(shelfMiddleStock3N, 660)

}


//----------------------------------------------------------------------------------------------//

//DRAW LOOP

/**
 * draw bg, call UI functions, calls the function that manages the scenes
*/
function draw() {
    background(220, 210, 200)

    sceneManager()

    shoppingListButton()
    moneyCounterDisplay()
    viewCartButton()

    shoppingListDisplay()

    if (shoppingListToggle === true) {
        closeButton()
    }

    // print(sceneSelect.shopFront, sceneSelect.interior, sceneSelect.shelf1, sceneSelect.shelf2, sceneSelect.shelfMiddle)

    // print(sceneSelect.interior, key, leaveConfirmationDisplay)

    if (leaveConfirmationDisplay === true) {
        leaveConfirmationScreen()
    }

    if (canCheckOut === true) {
        herb = true
    }

    //this thing does nothing anymore
    //plz ignore
    // if (canBuy === false) {
    //     youreBroke()
    // }

    if (cartListDisplay === true) {
        cartListDisplayScreen()
    }

    if (cartListDisplay === true) {
        closeButton()
    }

    //sets the currentHour int to the current hour of the device
    currentHour = hour()

    //text size and leading changes for the cart list
    cartListText()

    // print(currentHour)

    // print(cartListDisplay)

    // console.log(cart[0])

    // print(cart.length)

}

//----------------------------------------------------------------------------------------------//

//STOCK MANAGEMENT

//THIS DOESNT WORK PLZ IGNORE IT
// function drawStock(shelfStock, y, y2) {
//     let slotWidth = 900 / shelfStock.length

//     //draws all of the items on the shelf in a randomized order
//     for (let i = 0; i < shelfStock.length; i++) {
//         let item = shelfStock[i]
//         let x = 50 + slotWidth * i + slotWidth / 2

//         item.draw(x, y)

//         //writes the price of each item below it
//         push()
//         fill(40)
//         noStroke()
//         textAlign(CENTER, CENTER)
//         textSize(20)
//         text('$' + item.price, x, y + y2)
//         pop()

//     }

//     // for (let item of stock) {
//     //     if (item.bought === true) continue
//     //     item.draw(item.x, item.y)
//     //     push()
//     //     fill(40)
//     //     noStroke()
//     //     textAlign(CENTER, CENTER)
//     //     textSize(20)
//     //     text('$' + item.price, x, y + y2)
//     //     pop()
//     // }

//     // for (let i = 0; i < shelfStock.length; i++) {
//     //     let priceTag = shelfStock[i]
//     //     let x = 50 + slotWidth * i + slotWidth / 2

//     //     priceTag.draw(x, y)
//     // }
// }

//sets the positions for the items on the shelf
function stockLayout(stock, y) {
    let slotWidth = 900 / stock.length

    for (let i = 0; i < stock.length; i++) {
        stock[i].x = 50 + slotWidth * i + slotWidth / 2
        stock[i].y = y
        stock[i].bought = false
    }
}

//draws the stock with their prices (shelf 1 and 2)
function drawStock2(stock) {
    for (let item of stock) {
        if (item.bought === true) continue
        item.draw(item.x, item.y)

        push()
        fill(40)
        noStroke()
        textAlign(CENTER, CENTER)
        textSize(20)
        text('$' + item.price, item.x, item.y + 80)
        pop()
    }
}

//draws the stock with their prices (middle shelf)
function drawStock3(stock) {
    for (let item of stock) {
        if (item.bought === true) continue
        item.draw(item.x, item.y)

        push()
        fill(40)
        noStroke()
        textAlign(CENTER, CENTER)
        textSize(20)
        text('$' + item.price, item.x, item.y + 110)
        pop()
    }
}

//if the item is too expensive, dont buy
//removes an item when bought and deducts the amount from bal
function purchaseItem(item) {

    if (bal >= item.price) {
        if (item.bought === true) return

        item.bought = true
        cart.push(item.name)
        bal -= item.price
    } else if (bal > item.price) {
        item.bought = false
    }

}

//----------------------------------------------------------------------------------------------//

//UI ELEMENTS

function shoppingListButton() {
    //rect in the back
    noStroke()
    fill(255, 250, 250)
    rect(675, 30, 50, 50, 10)

    //circles
    fill(50, 40, 40)
    circle(685, 45, 5)
    circle(685, 65, 5)

    //lines
    push()
    strokeWeight(5)
    stroke(50, 40, 40)
    line(695, 45, 715, 45)
    line(695, 65, 715, 65)
    pop()
}

function shoppingListDisplay() {

    //displays the shopping list
    if (shoppingListToggle === true) {
        noStroke()

        //layer in the bg to lower the opacity of the rest of the screen
        push()
        fill(0, 0, 0, 50)
        rect(0, 0, 1000, 800)

        //paper
        fill(255, 250, 250)
        rect(250, 100, 500, 600)

        //text with the randomized order
        fill(0)
        textSize(30)
        textLeading(45)
        text('Shopping List:', 280, 180)
        textSize(25)
        text(choice.join("\n"), 280, 230)
        pop()
    }

}

function closeButton() {

    //button
    noStroke()
    fill(255, 250, 250)
    rect(900, 50, 50, 50, 10)

    //X
    fill(50, 40, 40)
    quad(905, 55, 910, 55, 945, 95, 940, 95)
    quad(940, 55, 945, 55, 910, 95, 905, 95)
}

function viewCartButton() {
    //rect in the back
    push()
    noStroke()
    fill(255, 250, 250)
    rect(900, 730, 50, 50, 10)

    fill(0)
    textSize(25)
    textAlign(CENTER, CENTER)
    text('253', 925, 756)
    pop()

}

function cartListDisplayScreen() {

    //displays the shopping list
    if (cartListDisplay === true) {
        noStroke()

        //layer in the bg to lower the opacity of the rest of the screen
        push()
        fill(0, 0, 0, 50)
        rect(0, 0, 1000, 800)

        //paper
        fill(255, 250, 250)
        rect(250, 100, 500, 600)

        //text with the randomized order
        fill(0)
        textSize(30)
        textLeading(cartTextLeading)
        text('Cart:', 280, 180)
        textSize(cartTextSize)
        text(cart.join("\n"), 280, 230)
        pop()
    }
}

function cartListText() {

    //manages the cart list text size and leading so the items all fit inside the paper
    if (cart.length > 9) {
        cartTextSize = 20
        cartTextLeading = 40
        // print('wee')
    }

    if (cart.length > 12) {
        cartTextSize = 15
        cartTextLeading = 35
    }

    if (cart.length > 13) {
        cartTextSize = 15
        cartTextLeading = 30
    }

    if (cart.length > 16) {
        cartTextSize = 10
        cartTextLeading = 25
    }

}

function moneyCounterDisplay() {
    //rect
    noStroke()
    fill(255, 250, 250)
    rect(750, 30, 200, 50, 10)

    //text
    fill(0)
    textSize(30)
    text('$' + bal, 760, 65)

    //makes sure the player can't go below $0
    if (bal === 0) {
        canBuy = false
    }
}

function leaveConfirmationScreen() {

    //lower screen brightness
    fill(0, 0, 0, 50)
    rect(0, 0, 1000, 800)

    //draws the notification
    push()
    rectMode(CENTER)
    fill(255)
    rect(width / 2, height / 2, 400, 250)
    textAlign(CENTER)
    fill(0)
    text('Are you sure you want \nto check out', width / 2, height / 2 - 40)
    text('Yes', 400, 505)
    text('No', 600, 505)
    stroke(10)
    strokeWeight(1)
    line(300, 460, 700, 460)
    line(500, 460, 500, 525)
    pop()
}


//DOESNT DO ANYTHING ANYMORE
// function youreBroke() {
//     push()
//     textAlign(LEFT)
//     fill(255, 0, 0)
//     textSize(30)
//     text('Oops, seems like\nyou\'re out of money!', 85, 65)
//     pop()
// }

//----------------------------------------------------------------------------------------------//

//DRAW SCENES

function drawShopFront() {

    push()

    //bg
    fill(200, 220, 255)
    rect(0, 0, 1000, 800)

    //road
    fill(180)
    rect(0, 650, 1000, 70)
    fill(50)
    rect(0, 720, 1000, 80)

    //building (left)
    fill(140)
    rect(0, 0, 200, 660)

    //building (right)
    fill(140)
    rect(800, 0, 200, 660)

    //building (top)
    fill(190, 190, 200)
    rect(200, 0, 600, 300)
    fill(210, 210, 210)
    rect(200, 55, 600, 100)

    //shop front
    //the actual shop front
    fill(150, 120, 100)
    rect(150, 290, 700, 370)

    //green roof sign thing
    fill(40, 100, 60)
    rect(100, 250, 800, 50)
    quad(200, 100, 800, 100, 900, 250, 100, 250)

    // door
    fill(190)
    stroke(40)
    strokeWeight(20)
    rect(350, 400, 150, 250)
    rect(500, 400, 150, 250)

    //lil basket things
    noStroke()
    fill(110, 86, 65)
    rect(120, 560, 200, 100)
    rect(680, 560, 200, 100)

    //green circle plant things (left)
    fill(46, 112, 56)
    circle(160, 560, 50)
    fill(36, 92, 45)
    circle(225, 550, 41)
    fill(176, 34, 23) //this green thing
    circle(280, 560, 30) // is actually red
    fill(9, 79, 20)
    circle(200, 580, 48)
    fill(44, 122, 5)
    circle(250, 568, 56)
    fill(194, 36, 23) // this one is also red
    circle(229, 578, 30) //im sry i lied
    fill(23, 97, 1)
    circle(286, 580, 48)
    fill(9, 99, 23)
    circle(167, 580, 60)

    //green circle plant things (right)
    fill(52, 97, 8)
    circle(720, 569, 50)
    fill(27, 107, 40)
    circle(763, 556, 44)
    fill(179, 29, 9) //not green
    circle(813, 560, 30) //this thing right here
    fill(39, 128, 6)
    circle(853, 559, 39)
    fill(80, 156, 67)
    circle(844, 580, 54)
    fill(44, 133, 17)
    circle(747, 586, 56)
    fill(35, 87, 10)
    circle(797, 578, 48)
    fill(156, 31, 14) //also not green
    circle(792, 583, 32) //it's red

    //front part of the boxes
    fill(110, 86, 65)
    rect(120, 580, 200, 80)
    rect(680, 580, 200, 80)

    // // text
    noStroke()
    fill(255)
    textAlign(CENTER)
    textSize(30)
    text('GROCERIES', width / 2, 280)

    pop()

}

function drawInterior() {

    //bg
    fill(170, 140, 130)
    rect(0, 0, 1000, 800)

    //floor (maybe add a reflection to the floor if i have time?)
    fill(210, 190, 180)
    rect(0, 500, 1000, 500)

    push()
    //shelves at the back

    rectMode(CENTER)
    stroke(170, 170, 170)
    strokeWeight(50)
    fill(240, 240, 240)
    rect(width / 2, height / 2, 375, 450)

    //glass
    noStroke()
    fill(200, 230, 255, 100)
    rect(width / 2, height / 2, 325, 400)

    pop()

    //shelves
    fill(210, 210, 220)
    quad(0, -100, 300, 100, 300, 700, 0, 900)
    quad(1000, -100, 700, 100, 700, 700, 1000, 900)

    //shelf interior
    fill(170, 170, 180)
    quad(0, 0, 250, 150, 250, 650, 0, 800)
    quad(1000, 0, 750, 150, 750, 650, 1000, 800)

    //shelves separations???
    fill(210, 210, 220)
    quad(0, 160, 250, 240, 250, 260, 0, 207)
    quad(0, 380, 250, 390, 250, 410, 0, 427)
    quad(0, 610, 250, 530, 250, 550, 0, 657)

    quad(1000, 160, 750, 240, 750, 260, 1000, 207)
    quad(1000, 380, 750, 390, 750, 410, 1000, 427)
    quad(1000, 610, 750, 530, 750, 550, 1000, 657)

}

function drawShelf1() {

    //typing minigame specific stuff
    typingDetector()

    //bg
    fill(170, 140, 130)
    rect(0, 0, 1000, 800)

    //shelf base
    fill(210, 210, 220)
    rect(0, 100, 1000, 700)

    //shelf interior
    fill(170, 170, 180)
    rect(50, 200, 900, 200)

    rect(50, 500, 900, 200)

    //call the functions that draw the suffled stock
    drawStock2(shelf1Stock)
    drawStock2(shelf1Stock2)

    //typing display
    noStroke()
    fill(255, 250, 250)
    rect(75, 30, 300, 50, 10)

    fill(50, 40, 40)
    textAlign(LEFT)
    textSize(30)
    text(userTyping, 85, 65)
}

function drawShelf2() {
    //bg
    fill(170, 140, 130)
    rect(0, 0, 1000, 800)

    //shelf base
    fill(210, 210, 220)
    rect(0, 100, 1000, 700)

    //shelf interior
    fill(170, 170, 180)
    rect(50, 200, 900, 200)

    rect(50, 500, 900, 200)

    //DOESNT WORK
    //call the functions that draw the suffled stock
    // drawStock(shelf2Stock, 340, 80)
    // drawStock(shelf2Stock2, 640, 80)

    drawStock2(shelf2Stock)
    drawStock2(shelf2Stock2)

    // rect(0, 0, 100, 100)

    //crosshair
    push()
    stroke(255, 0, 0)
    strokeWeight(3)
    noFill()
    circle(mouseX, mouseY, 80)
    line(mouseX - 50, mouseY, mouseX + 50, mouseY)
    line(mouseX, mouseY - 50, mouseX, mouseY + 50)
    pop()

}

function drawShelfMiddle() {
    //bg
    fill(240)
    rect(0, 0, 1000, 800)

    //self interior
    fill(210)
    rect(50, 50, 900, 200)

    rect(50, 300, 900, 200)

    rect(50, 550, 900, 200)


    //this thing did not change the stock prices
    // //set the stock for day/night (morning stock from 6am to 6pm / night stock from 6pm to 6am)
    // if (currentHour >= 6 && currentHour <= 17) {
    //     //call the functions that draw the suffled stock
    //     drawStock(shelfMiddleStock, 160, 110)
    //     drawStock(shelfMiddleStock2, 410, 110)
    //     drawStock(shelfMiddleStock3, 660, 110)

    //     drawStock3(shelfMiddleStock)
    //     drawStock3(shelfMiddleStock2)
    //     drawStock3(shelfMiddleStock3)
    // } else if (currentHour >= 0 && currentHour <= 5 || currentHour >= 18 && currentHour <= 23) {
    //     drawStock(shelfMiddleStockN, 160, 110)
    //     drawStock(shelfMiddleStock2N, 410, 110)
    //     drawStock(shelfMiddleStock3N, 660, 110)

    //     drawStock3(shelfMiddleStockN)
    //     drawStock3(shelfMiddleStock2N)
    //     drawStock3(shelfMiddleStock3N)
    // }

    //new thing
    //draw stock according to the time of day
    for (let row of middleShelfShift()) {
        drawStock3(row)
    }

}

function drawCheckOut() {
    push()

    //increase timer when the screen starts
    timer++

    //link to herbert the goldfish
    if (timer >= 200) {
        window.location.href = 'https://sydneylttan-dot.github.io/cart253/prototypes/prototyping-arrays/prototyping-arrays-1/'
    }

    //dark screen and text display
    fill(40)
    rect(0, 0, 1000, 800)

    fill(255)
    textAlign(CENTER, CENTER)
    textSize(60)
    text('You head home...', width / 2, height / 2)
    pop()
}


//----------------------------------------------------------------------------------------------//

//SCENE MANAGER

function sceneManager() {
    if (sceneSelect.interior === true) {
        drawInterior()
    }

    if (sceneSelect.shopFront === true) {
        drawShopFront()
    }

    if (sceneSelect.shelf1 === true) {
        drawShelf1()
    }

    if (sceneSelect.shelf2 === true) {
        drawShelf2()
    }

    if (sceneSelect.shelfMiddle === true) {
        drawShelfMiddle()
    }

    if (canCheckOut === true) {
        drawCheckOut()
    }
}


//----------------------------------------------------------------------------------------------//

//EVENTS

function mouseClicked() {

    //open the shopping list if the the player clicks on the shopping list button
    if (shoppingListToggle === false && mouseX > 675 && mouseX < 725 && mouseY > 30 && mouseY < 80) {
        shoppingListToggle = true
        // print('weewoo')
    }

    //close the shopping list if the player clicks on the X
    if (shoppingListToggle === true && mouseX > 900 && mouseX < 950 && mouseY > 50 && mouseY < 100) {
        shoppingListToggle = false
        // print('ah')
    }

    //leads the player to the next scene if they answer that they wanna leave
    if (leaveConfirmationDisplay === true) {
        if (mouseX > 300 && mouseX < 500 && mouseY > 460 && mouseY < 525) {
            canCheckOut = true
            leaveConfirmationDisplay = false
            print('yay')
        }

        //closes the notification if the player answers 'no'
        if (mouseX > 500 && mouseX < 700 && mouseY > 460 && mouseY < 525) {
            leaveConfirmationDisplay = false
        }
    }

    //display cart list when clicking on 253 button
    if (cartListDisplay === false && mouseX > 900 && mouseX < 950 && mouseY > 730 && mouseY < 780) {
        cartListDisplay = true
    }

    //close cart list when clicking on x
    if (cartListDisplay === true && mouseX > 900 && mouseX < 950 && mouseY > 50 && mouseY < 100) {
        cartListDisplay = false
    }

    //shooting minigame
    if (sceneSelect.shelf2 === true) {

        let allShelf2 = [...shelf2Stock, ...shelf2Stock2,]

        //if the player clicks on an item and has enough money for it, remove it
        for (let item of allShelf2) {
            if (item.bought === false && mouseX > item.x - 40 && mouseX < item.x + 40 && mouseY > item.y - 60 && mouseY < item.y + 60) {
                purchaseItem(item)
            }
        }
    }

    //selecting stock from middle shelf
    if (sceneSelect.shelfMiddle === true) {

        let allShelf3 = middleShelfShift().flat()

        //if the player clicks on an item and has enough money for it, remove it
        for (let item of allShelf3) {
            if (item.bought === false && mouseX > item.x - 40 && mouseX < item.x + 40 && mouseY > item.y - 60 && mouseY < item.y + 60) {
                purchaseItem(item)
            }
        }
    }

    // print(mouseX, mouseY)
}

//will change later for point and click
//aha i did not
function keyTyped() {

    //shopping list on/off
    //wanted to make it close on esc, did not work so changed to l
    // if (key === 'l' && shoppingListToggle === true) {
    //     shoppingListToggle = false
    // } else if (key === 'l' && shoppingListToggle === false) {
    //     shoppingListToggle = true
    // }


    //temporary scene changes (will change to point and click later)
    //once again, did not change it lol

    //go to entrance
    if (sceneSelect.interior === true && key === '1') {
        sceneSelect.interior = false
        sceneSelect.shopFront = true
        sceneSelect.shelf1 = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = false
    }

    //go to corridor/lobby
    if (key === '2') {
        sceneSelect.interior = true
        sceneSelect.shopFront = false
        sceneSelect.shelf1 = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = false
    }

    //go to shelf 1
    if (sceneSelect.interior === true && key === '3') {
        sceneSelect.shelf1 = true
        sceneSelect.interior = false
        sceneSelect.shopFront = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = false
    }

    //go to shelf 2
    if (sceneSelect.interior === true && key === '4') {
        sceneSelect.shelf2 = true
        sceneSelect.shelf1 = false
        sceneSelect.interior = false
        sceneSelect.shopFront = false
        sceneSelect.shelfMiddle = false
    }

    //go to middle shelf
    if (sceneSelect.interior === true && key === '5') {
        sceneSelect.shelf1 = false
        sceneSelect.interior = false
        sceneSelect.shopFront = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = true
    }

    //check out confirmation screen pops up
    if (sceneSelect.interior === true && key === '6') {
        leaveConfirmationDisplay = true
    }

    //typing detector/display
    //only detects letter keys
    if (sceneSelect.shelf1 === true && canBuy === true) {
        if (/^[a-zA-Z]$/.test(event.key)) {
            userTyping += event.key
        }

        //if the word typed matches the name of a product, remove said product
        //ty pippin :')
        //lower case and upper case both work
        for (let items of [...shelf1Stock, ...shelf1Stock2]) {
            if (!items.bought && userTyping.toLowerCase() === items.name.toLowerCase()) {
                userTyping = ""
                purchaseItem(items)
            }
        }
    }

}

function keyPressed() {
    //delete button
    //I DIDNT KNOW KEYTYPED WORKED FOR TYPED KEYS ONLY I SPENT SO LONG TRYING TO FIGURE OUT WHAT WASN'T WORKING
    //SAME THING FOR ARROW KEYS AND ESC
    if (event.key === 'Backspace') {
        userTyping = userTyping.slice(0, -1)
        return false
    }

    //closes shopping list with esc if it's up
    if (event.key === 'Escape') {
        if (shoppingListToggle === true) {
            shoppingListToggle = false
        }
    }

    //closes cart list with esc if it's up
    if (event.key === 'Escape') {
        if (cartListDisplay === true) {
            cartListDisplay = false
        }
    }
}

//not an event but related to an event so here it is
function typingDetector() {
    if (userTyping.length > 10) {
        canBuy = false
    } else {
        canBuy = true
    }
}

function middleShelfShift() {
    //changes the stock for the middle shelf according to the time of day (resets at 6 AM and 6 PM)
    if (currentHour >= 6 && currentHour <= 17) {
        return [shelfMiddleStock, shelfMiddleStock2, shelfMiddleStock3]
    } else {
        return [shelfMiddleStockN, shelfMiddleStock2N, shelfMiddleStock3N]
    }
}

//----------------------------------------------------------------------------------------------//

// FOOD STOCK FUNCTIONS

function drawBeans(x, y) {
    //beans
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(225)
    rect(x - 40, y - 55, 80, 110)
    fill(200, 120, 100)
    rect(x - 40, y - 55, 80, 45)
    fill(225)
    strokeWeight(5)
    stroke(160, 210, 210)
    quad(x - 30, y - 30, x + 30, y - 30, x + 25, y + 30, x - 25, y + 30)
    fill(40)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(12)
    textStyle(BOLD)
    text('BEANS', x, y)
    pop()
}

function drawCorn(x, y) {
    //corn
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(220, 200, 120)
    rect(x - 40, y - 55, 80, 110)
    fill(80, 150, 80)
    rect(x - 40, y - 55, 80, 70)
    fill(180, 20, 20)
    strokeWeight(5)
    stroke(190, 180, 60)
    quad(x - 30, y - 30, x + 30, y - 30, x + 25, y + 30, x - 25, y + 30)
    fill(250)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(12)
    textStyle(BOLD)
    text('CORN', x, y)
    pop()
}

function drawPeaches(x, y) {
    //peaches
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(235, 143, 113)
    rect(x - 40, y - 55, 80, 110)
    fill(80, 120, 80)
    rect(x - 40, y - 55, 80, 60)
    fill(191, 26, 4)
    strokeWeight(5)
    stroke(220, 190, 80)
    ellipse(x, y - 25, 65, 40)
    fill(250)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(11)
    textStyle(BOLD)
    text('PEACHES', x, y - 25)
    pop()
}

function drawHam(x, y) {
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(7, 11, 122)
    rect(x - 40, y - 55, 80, 33)
    rect(x - 40, y - 17, 80, 33)
    rect(x - 40, y + 21, 80, 33)

    strokeWeight(5)
    stroke(220, 190, 80)

    fill(250, 223, 50)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(14)
    textStyle(BOLD)
    text('HAM', x, y - 39)
    text('HAM', x, y - 1)
    text('HAM', x, y + 37)
    pop()
}

function drawTomatoSauce(x, y) {
    // tomato sauce
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(220, 50, 50)
    rect(x - 40, y - 55, 80, 110)
    fill(80, 120, 80)
    rect(x - 40, y - 55, 80, 70)
    fill(180, 20, 20)
    strokeWeight(5)
    stroke(220, 190, 80)
    quad(x - 30, y - 30, x + 30, y - 30, x + 25, y + 30, x - 25, y + 30)
    fill(250)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(12)
    textStyle(BOLD)
    text('TOMATO\nSAUCE', x, y)
    pop()
}

function drawSoup(x, y) {
    //beans
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(225)
    rect(x - 40, y - 55, 80, 110)
    fill(184, 21, 9)
    rect(x - 40, y - 55, 80, 45)
    fill(201, 161, 0)
    circle(x, y - 10, 10)

    fill(255)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(12)
    textStyle(BOLD)
    text('HERBERT\'S', x, y - 30)

    fill(184, 21, 9)
    textSize(10)
    text('soup', x, y + 7)
    text('soupe', x, y + 19)
    pop()
}

function drawPeas(x, y) {
    //corn
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(43, 130, 56)
    rect(x - 40, y - 55, 80, 110)
    fill(216, 242, 241)
    rect(x - 40, y - 55, 80, 50)
    fill(43, 130, 56)
    triangle(x - 40, y - 20, x - 40, y + 10, x + 10, y - 10)
    triangle(x + 40, y - 15, x + 40, y + 10, x - 10, y - 3)

    fill(21, 158, 46)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(12)
    textStyle(BOLD)
    text('HERBERT\'S', x, y - 30)


    fill(255)
    rect(x - 30, y + 10, 60, 30)
    fill(184, 13, 7)
    textSize(10)
    text('sweet\npeas', x, y + 25)
    pop()
}

function drawTuna(x, y) {
    push()
    noStroke();
    rectMode(CORNER);
    fill(200)
    rect(x - 40, y - 60, 80, 120)
    fill(237, 130, 116)
    rect(x - 40, y - 55, 80, 33)
    rect(x - 40, y - 17, 80, 33)
    rect(x - 40, y + 21, 80, 33)

    strokeWeight(3)
    stroke(46, 121, 242)

    fill(20, 39, 184)
    rect(x - 30, y - 50, 60, 23)
    rect(x - 30, y - 12, 60, 23)
    rect(x - 30, y + 26, 60, 23)

    fill(227, 141, 30)
    noStroke()
    textAlign(CENTER, CENTER)
    textSize(14)
    textStyle(BOLD)
    text('TUNA', x, y - 39)
    text('TUNA', x, y - 1)
    text('TUNA', x, y + 37)
    pop()
}

function drawIceCream(x, y) {
    push();
    noStroke();
    rectMode(CORNER);
    fill(30, 82, 150);
    rect(x - 50, y - 70, 100, 160);
    fill(109, 152, 209)
    circle(x, y - 5, 80)
    fill(143, 107, 71)
    triangle(x - 14, y + 14, x + 23, y - 4, x + 36, y + 45)
    fill(48, 33, 17)
    circle(x, y - 5, 50)
    fill(217, 194, 169)
    circle(x + 5, y - 10, 30)
    fill(158, 88, 44)
    circle(x + 5, y - 9, 15)

    textAlign(CENTER, CENTER)
    textSize(14)
    stroke(255, 230, 230)
    strokeWeight(5)
    textStyle(BOLD)
    fill(207, 2, 2)
    text('Ice Cream', x, y + 70)
    pop();
}

function drawCookies(x, y) {
    push();
    noStroke();
    rectMode(CORNER);
    fill(64, 39, 20);
    rect(x - 50, y - 70, 100, 160);
    fill(196, 31, 31)
    triangle(x - 10, y - 50, x + 10, y - 50, x - 10, y - 20)
    triangle(x + 10, y - 50, x - 10, y - 50, x + 10, y - 20)

    push()
    textAlign(CENTER, CENTER);
    textSize(9);
    textStyle(BOLD);
    fill(255);
    text("H's", x, y - 43);
    pop()

    push()
    textAlign(CENTER, CENTER)
    textSize(14)
    textStyle(BOLD)
    text('Cookies', x, y - 5)
    pop()

    noStroke()
    fill(125, 88, 65);
    circle(x, y + 40, 60);
    fill(84, 49, 27)
    circle(x - 6, y + 57, 3)
    circle(x + 15, y + 42, 5)
    circle(x + 4, y + 36, 4)
    circle(x - 11, y + 32, 6)
    circle(x + 16, y + 58, 5)
    circle(x + 1, y + 23, 6)
    circle(x - 19, y + 48, 5)
    pop();
}

function drawMochi(x, y) {
    push();
    noStroke();
    rectMode(CORNER);
    fill(230, 165, 62);
    rect(x - 50, y - 70, 100, 160);

    fill(240, 202, 141);
    circle(x, y + 40, 90);
    fill(230, 165, 62);
    stroke(242, 221, 187);
    strokeWeight(5);
    textAlign(CENTER, CENTER);
    textSize(18);
    textStyle(BOLD);
    text("Mochi", x, y - 25);

    noStroke();
    fill(212, 128, 32);
    quad(x - 49, y + 76, x + 11, y + 87, x + 47, y + 69, x - 1, y + 60);
    fill(255);
    quad(x - 43, y + 65, x + 29, y + 62, x + 49, y + 74, x - 29, y + 82);

    strokeWeight(5);
    stroke(242, 221, 187);
    fill(247, 187, 89);
    ellipse(x - 23, y + 60, 30, 20);
    fill(242, 221, 187);
    ellipse(x + 28, y + 58, 28, 25);

    pop();
}