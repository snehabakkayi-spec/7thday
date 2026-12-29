let number =5
let fact =1
for (let i= 1; i <= number ; i++  ){
    fact = fact * i
}
console.log("5 factorial number is :", fact)



let a=0
let b=1
for (let i=1; i<=10; i++){
    console.log(a)
    let c = a + b 
    a = b
    b = c
}


let num=7 
let count = 0
for (let  i =1 ; i<=n ; i++){
    if (num %i == 0){
        count++

    }
}
if (count == 2 ){
    console.log(n+"is prime number");

}
else{
    console.log(n + "not prime number");
}
