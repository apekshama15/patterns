// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let pattern = "";

//     for (let j = 1; j <= i; j++) {
//         pattern += "* ";
//     }

//     console.log(pattern);
// }


// function printRightAngledTriangle(n) {
//     for(let i = 1; i <= n; i++) {
//         let pattern = "";
//         for(let j = 1; j <= i; j++) {   
//             pattern += "* ";
//         }
//         console.log(pattern);
//     }
// }

// printRightAngledTriangle(5);



// function printRightAngledTriangle(n) {
//     for(let i = n; i >= 1; i--) {
//         let pattern = "";
//         for(let j = 1; j <= i; j++) {   
//             pattern += "* ";
//         }
//         console.log(pattern);
//     }
// }

// printRightAngledTriangle(5);




// function printPyramid(n) {

//     for (let i = 1; i <= n; i++) {
//         let pattern = "";

//         for (let j = 1; j <= n - i; j++) {
//             pattern += " ";
//         }

//         for (let k = 1; k <= (2 * i - 1); k++) {
//             pattern += "* ";
//         }

//         console.log(pattern);
//     }
// }

// printPyramid(5);


function pyramid(n) {
    for (let i = 1; i <= n; i++) {
        console.log(" ".repeat(n - i) + "* ".repeat(i));
    }
}

pyramid(5);