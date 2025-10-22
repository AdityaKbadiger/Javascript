console.log('hello');
function add(a,b){
  console.log(a+b);
}
function  mul(a, b){
  //console.log(a*b);
  return a*b;
}
add(2,3)
let a = mul(2,3);
console.log(a);
function sum(){
  for(let i=0; i<arguments.length; i++){
    console.log(arguments[i]);
  }
}
//argument is an object in js the arguments are stored in the arguments object
// 

sum(1,2,3,4,5,6,7,8,9,10);
// by using spread operator 
function sum2(...array){
  ans =0;
  for(let i=0; i<array.length; i++){
    ans += array[i];
  }
  return ans;
}
let ne= sum(1,2,3,4,5,6,7,8,10);
console.log(ne);
const arr = ['hello', 'aditya']

function print(n){
  console.log(n);
}
arr.forEach(n => {
  print(n)
  
});
//.map will return new array and foreach will not return new array
const numbers =[1,2, 3, 4];
//function double(n){
 // return n*2;
//}
const newarray = numbers.map(n =>{
  return n*2;;
  

})
console.log(newarray);