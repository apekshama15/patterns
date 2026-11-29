let n = 5;

for (let i = 1; i <= n; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern);
}

console.log("----------------------------------");



function printRightAngledTriangle(n) {
    for(let i = 1; i <= n; i++) {
        let pattern = "";
        for(let j = 1; j <= i; j++) {   
            pattern += "* ";
        }
        console.log(pattern);
    }
}

printRightAngledTriangle(5);
console.log("----------------------------------");



function printRightAngledTriangle(n) {
    for(let i = n; i >= 1; i--) {
        let pattern = "";
        for(let j = 1; j <= i; j++) {   
            pattern += "* ";
        }
        console.log(pattern);
    }
}

printRightAngledTriangle(5);
console.log("----------------------------------");




function printPyramid(n) {

    for (let i = 1; i <= n; i++) {
        let pattern = "";

        for (let j = 1; j <= n - i; j++) {
            pattern += " ";
        }

        for (let k = 1; k <= (2 * i - 1); k++) {
            pattern += "* ";
        }

        console.log(pattern);
    }
}

printPyramid(5);
console.log("----------------------------------");



function printPyramid(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}

console.log("----------------------------------");


function pyramid(n) {
    for (let i = 1; i <= n; i++) {
        console.log(" ".repeat(n - i) + "* ".repeat(i));
    }
}

pyramid(5);
console.log("----------------------------------");


function printDiamond(n) {
    for(let i=1;i<=n;i++){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
    for(let i=n-1;i>=1;i--){
        let line = ""
        for(let k=1;k<=n-i;k++){
            line += " "
        }
        for(let j=1;j<=i;j++){
            line += "* "
        }
        console.log(line)
    }
}
printDiamond(5)

console.log("----------------------------------");


function numberPyramid(n) {

    for (let i = 1; i <= n; i++) {

        let pattern = "";

        pattern += " ".repeat(n - i);

        pattern += String(i).repeat(2 * i - 1);

        console.log(pattern);
    }
}

numberPyramid(5);
console.log("----------------------------------");



function pascalTriangle(n) {

    for (let i = 0; i < n; i++) {

        let pattern = "";
        let num = 1;

        pattern += " ".repeat(n - i);

        for (let j = 0; j <= i; j++) {

            pattern += num + " ";

            num = num * (i - j) / (j + 1);
        }

        console.log(pattern);
    }
}

pascalTriangle(5);