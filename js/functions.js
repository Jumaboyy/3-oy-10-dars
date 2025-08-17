// ====== 1-misol =======

function showAgeD(showAge){
    console.log(`Sizning yoshingiz: ${showAge}`)
}


// ====== 2-misol =======

function addNumbersD(x, y){
    console.log(`Yig'indisi: ${x+y}`)
}

// ====== 3-misol =======

function nameD(name){
    console.log(`Assalomu alaykum ${name}`)
}

// ====== 4-misol =======

function fullNameD(firstName, lastName){
    console.log(`To'liq ism: ${firstName}  ${lastName}`)
}

// ====== 5-misol =======

function rectangleD(x,y){
     let rusult = 2*(x+y)
    console.log(`To'rtburchakning perimetri: ${rusult}`)
}

// ====== 6-misol =======

function triangleD(x,y,z){
    let perimeter= x+y+z
    let perimeter_face=perimeter/2
    let triangle_face=Math.trunc(Math.sqrt((perimeter_face/2)*(perimeter_face-x)*(perimeter_face-y)*(perimeter_face-z)))
    console.log(`A tomini: ${x}`)
    console.log(`B tomini: ${y}`)
    console.log(`C tomini: ${z}`)
    console.log(`Perimetri: ${perimeter}`)
    console.log(`Yuzasi: ${triangle_face}`)
}

// ====== 7-misol =======

function squareD(x){
    let result= Math.pow(x,2)
    console.log(`Kvadrati: ${result}`)
}

// ====== 8-misol =======

function animalinfoD(name, age){
    console.log(`Bu ${name}  ${age} yoshda!!!`)
}

// ====== 9-misol =======

function sayHelloD(word){
    console.log(`-> ${word} <-`)
}


// ====== 10-misol =======

function printNameD(name1, name2, name3, name4, name5){
    console.log(`Ismi: ${name1}`)
    console.log(`Ismi: ${name2}`)
    console.log(`Ismi: ${name3}`)
    console.log(`Ismi: ${name4}`)
    console.log(`Ismi: ${name5}`)
};


export { showAgeD, addNumbersD, nameD, fullNameD,  rectangleD, triangleD, squareD, animalinfoD, sayHelloD, printNameD };