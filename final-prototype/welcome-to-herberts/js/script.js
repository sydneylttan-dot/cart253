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
 * - finish the array randomizers and find a way to draw the functions
 * - add minigames
 * - add fish if possible
 */

"use strict";


//----------------------------------------------------------------------------------------------//

//VARIABLES

let shoppingListToggle = false

let leaveConfirmationDisplay = false;

let canCheckOut = false;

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
let isBroke = false


let shoppingListItems = ['Beans', 'Corn', 'Peaches', 'Ham', 'Tomato sauce', 'Soup', 'Peas', 'Tuna', 'Ice cream', 'Cookies', 'Mochi']

//array for the stock on shelf 1
const shelf1Stock = [
    { name: 'Beans', draw: drawBeans, price: 3 },
    { name: 'Corn', draw: drawCorn, price: 2 },
    { name: 'Peaches', draw: drawPeaches, price: 4 },
    { name: 'Peas', draw: drawPeas, price: 2 },
]

const shelf1Stock2 = [
    { name: 'Beans', draw: drawBeans, price: 3 },
    { name: 'Corn', draw: drawCorn, price: 2 },
    { name: 'Peaches', draw: drawPeaches, price: 4 },
    { name: 'Peas', draw: drawPeas, price: 2 },
]

//array for the stock on shelf 2
const shelf2Stock = [
    { name: 'Ham', draw: drawHam, price: 13 },
    { name: 'Tomato sauce', draw: drawTomatoSauce, price: 4 },
    { name: 'Soup', draw: drawSoup, price: 5 },
    { name: 'Tuna', draw: drawTuna, price: 10 },
]

const shelf2Stock2 = [
    { name: 'Ham', draw: drawHam, price: 13 },
    { name: 'Tomato sauce', draw: drawTomatoSauce, price: 4 },
    { name: 'Soup', draw: drawSoup, price: 5 },
    { name: 'Tuna', draw: drawTuna, price: 10 },
]

//array for the stock on the middle shelf (but i havent finished drawing the stock on this shelf yet)
const shelfMiddleStock = [
    // { name: 'Ice cream', draw: drawIceCream },
    // { name: 'Cookies', draw: drawCookies },
    // { name: 'Mochi', draw: drawMochi },
]

let choice

let stockChoice

//----------------------------------------------------------------------------------------------//

//SETUP

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
    createCanvas(1000, 800)

    // let randomShoppingListItems = random(shoppingListItems)

    for (let item of shoppingListItems) {
        choice = shuffle(shoppingListItems).slice(0, 10);
    }

    //shuffle the original stock array
    shuffle(shelf1Stock, true)
    shuffle(shelf1Stock2, true)

    shuffle(shelf2Stock, true)
    shuffle(shelf2Stock2, true)

}


//----------------------------------------------------------------------------------------------//

//DRAW LOOP

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
    background(220, 210, 200)

    sceneManager()

    shoppingListButton()
    moneyCounterDisplay()


    shoppingListDisplay()

    if (shoppingListToggle === true) {
        shoppingListCloseButton()
    }

    // print(sceneSelect.shopFront, sceneSelect.interior, sceneSelect.shelf1, sceneSelect.shelf2, sceneSelect.shelfMiddle)

    // print(sceneSelect.interior, key, leaveConfirmationDisplay)

    // for (let item of shoppingListItems) {
    //     choice = random(shoppingListItems)
    //     text(choice, 100, 100)
    // }

    if (leaveConfirmationDisplay === true) {
        leaveConfirmationScreen()
    }
}

//----------------------------------------------------------------------------------------------//

//DRAWING THE STOCK

function drawStock(shelfStock, y) {
    let slotWidth = 900 / shelfStock.length

    for (let i = 0; i < shelfStock.length; i++) {
        let item = shelfStock[i]
        let x = 50 + slotWidth * i + slotWidth / 2

        item.draw(x, y)
    }
}

//----------------------------------------------------------------------------------------------//

//UI ELEMENTS

function shoppingListButton() {
    noStroke()
    fill(255, 250, 250)
    rect(675, 700, 50, 50)
}

function shoppingListDisplay() {

    if (shoppingListToggle === true) {
        noStroke()

        fill(0, 0, 0, 50)
        rect(0, 0, 1000, 800)

        fill(255, 250, 250)
        rect(250, 100, 500, 600)

        fill(0)
        textSize(30)
        textLeading(45)
        text('Shopping List:', 280, 180)
        textSize(25)
        text(choice.join("\n"), 280, 230)
    }

}

function shoppingListCloseButton() {

    //button
    noStroke()
    fill(255, 250, 250)
    rect(900, 50, 50, 50)

    //X
    fill(50, 40, 40)
    quad(905, 55, 910, 55, 945, 95, 940, 95)
    quad(940, 55, 945, 55, 910, 95, 905, 95)
}

function moneyCounterDisplay() {
    noStroke()
    fill(255, 250, 250)
    rect(750, 700, 200, 50)

    fill(0)
    textSize(30)
    text('$' + bal, 760, 735)

    if (bal <= 0) {
        isBroke = true
    }
}

function leaveConfirmationScreen() {

    //lower screen brightness
    fill(0, 0, 0, 50)
    rect(0, 0, 1000, 800)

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
    line(300, 460, 700, 460)
    line(500, 460, 500, 525)
    pop()
}


//----------------------------------------------------------------------------------------------//

//DRAW SCENES

function drawShopFront() {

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

    //door
    // fill(190)
    // stroke(40)
    // strokeWeight(20)
    // rect(400, 350, 200, 300)

    //text
    // fill(255)
    // textAlign(CENTER)
    // textSize(30)
    // text('GROCERIES', width / 2, 280)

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

}

function drawShelf1() {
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

    drawStock(shelf1Stock, 340)
    drawStock(shelf1Stock2, 640)

    noStroke()
    fill(255, 250, 250)
    rect(75, 700, 300, 50)

    fill(50, 40, 40)
    textAlign(LEFT)
    textSize(30)
    text(key, 85, 735)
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

    drawStock(shelf2Stock, 340)
    drawStock(shelf2Stock2, 640)

    // rect(0, 0, 100, 100)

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
}

function drawCheckOut() {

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

    if (shoppingListToggle === false && mouseX > 675 && mouseX < 725 && mouseY > 700 && mouseY < 750) {
        shoppingListToggle = true
        // print('weewoo')
    }

    if (shoppingListToggle === true && mouseX > 900 && mouseX < 950 && mouseY > 50 && mouseY < 100) {
        shoppingListToggle = false
        // print('ah')
    }

    if (leaveConfirmationDisplay === true) {
        if (mouseX > 300 && mouseX < 500 && mouseY > 460 && mouseY < 525) {
            canCheckOut = true
            leaveConfirmationDisplay = false
            print('yay')
        }

        if (mouseX > 500 && mouseX < 700 && mouseY > 460 && mouseY < 525) {
            leaveConfirmationDisplay = false
        }
    }

    // if (sceneSelect.shelf2 === true) {
    //     if (shelf2Stock.name === 'Tuna') {
    //         print('tuna')
    //     }
    // }

    // print(mouseX, mouseY)
}

//will change later for point and click
function keyTyped() {

    //shopping list on/off
    //wanted to make it close on esc, did not work so changed to l
    if (key === 'l' && shoppingListToggle === true) {
        shoppingListToggle = false
    } else if (key === 'l' && shoppingListToggle === false) {
        shoppingListToggle = true
    }


    //temporary scene changes (will change to point and click later)
    if (sceneSelect.interior === true && key === '1') {
        sceneSelect.interior = false
        sceneSelect.shopFront = true
        sceneSelect.shelf1 = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = false
    }

    if (key === '2') {
        sceneSelect.interior = true
        sceneSelect.shopFront = false
        sceneSelect.shelf1 = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = false
    }

    if (sceneSelect.interior === true && key === '3') {
        sceneSelect.shelf1 = true
        sceneSelect.interior = false
        sceneSelect.shopFront = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = false
    }

    if (sceneSelect.interior === true && key === '4') {
        sceneSelect.shelf2 = true
        sceneSelect.shelf1 = false
        sceneSelect.interior = false
        sceneSelect.shopFront = false
        sceneSelect.shelfMiddle = false
    }

    if (sceneSelect.interior === true && key === '5') {
        sceneSelect.shelf1 = false
        sceneSelect.interior = false
        sceneSelect.shopFront = false
        sceneSelect.shelf2 = false
        sceneSelect.shelfMiddle = true
    }

    if (sceneSelect.interior === true && key === '6') {
        leaveConfirmationDisplay = true
    }

}


//----------------------------------------------------------------------------------------------//
//Scene specific stuff

// function typingDisplay() {
//     if (keyIsPressed === true) {
//         fill(255)
//         textSize(50)
//         text(key, 100, 100)
//     }
// }

// //----------------------------------------------------------------------------------------------//

// // FOOD STOCK FUNCTIONS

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

// //MISING ICE CREAM, COOKIES AND MOCHI