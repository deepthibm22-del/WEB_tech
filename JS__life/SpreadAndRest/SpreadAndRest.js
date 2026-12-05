// !spread-->unpacking the values is called spread operator
// !rest-->packing the values.both works with (...)3 dots is calld as rest operation.it works on arrays,object,function
// let array=['somu','rani','krithi']
// let copyArray=[array]
// console.log("Before adding");

// console.log(copyArray);      //?[ 'somu', 'rani', 'krithi' ]
// console.log(array);          //?[ 'somu', 'rani', 'krithi' ]

// copyArray.push('deepthi')
// console.log("After adding");

// console.log(copyArray);      //?[ 'somu', 'rani', 'krithi', 'deepthi' ]
// console.log(array);          //?[ 'somu', 'rani', 'krithi' ]

// ~combine multiple arrays
// let arr1=["rani","sonu"]
// let arr2=["raja","ramu"]
// let NewMergedArray=[...arr1,...arr2]
// console.log(NewMergedArray);   //?[ 'rani', 'sonu', 'raja', 'ramu' ]          

// ~updating the array
//  let arr1=["rani","sonu"]
//  let updArray=[...arr1,"flag"]
//  console.log(updArray);         //?[ 'rani', 'sonu', 'flag' ]
   

// ~min and max-->in min and max we cannot perform operation so we cann use spraed .
// let arr=[1,2,3,4,5]
// console.log(Math.min(...arr));    //?1

// ~using spread with object-->when we use spread in obj it will not copy refernce address.it will not effect  orginal array
// let Info1={
//     name:"somu",
//     age:80
// }
// let Info2={
//     name:"ramu",
//     age:20
// }
// let newObj={...Info1,...Info2}    //?{ name: 'ramu', age: 20 }it will override the info1

// console.log(newObj);

// ~spread with function
// function addition(a,b,c,d,e){
//     let result=a+b+c+d+e
//     console.log(result);
// }
// let marks=[89,65,56,78,98]

 // addition(marks[0],marks[1],marks[2],marks[3],marks[4])//instead of this we can use spread
// addition(...marks)             //?386



// ~spread with string-->to convert string to array we use split.we can also use spread for this 
// let str='Javascript'
// console.log(...str);              //?J a v a s c r i p t
// console.log([...str]);               //?[ 'J', 'a', 'v', 'a', 's', 'c', 'r', 'i','p', 't']


// ~REST .works like positional args
// function addition(name,l_name,...marks){
    // let result=a+b+c+d+e
    // console.log(result);
    // console.log(name);
    // console.log(l_name);
    // console.log(marks);    
// }
// let marks=[89,65,56,78,98]
// addition(...marks)
// addition(10,20)
// addition(10,20,30)//waant to access like this sometimes instead of thiswe will store it or we use rest
// addition(10,20,30,80)

// addition("somu",'l_name',80,56)      //?somu,lname,[ 80, 56 ]


// ~destructuring array using rest
// let array=[1,2,2,3,3,4,44654,786,54]
// let[num1,num2,num3,...others]=array
// console.log(...others);               //?3 4 44654 786 54

// ~destructuring object using rest
let userdata={
    first_name:'deepthi',
    age:21

}
let{first_name,age,...result}=userdata// we can use allias instead of objname
console.log(result);







