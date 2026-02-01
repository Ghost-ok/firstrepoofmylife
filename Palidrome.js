let prompt=require("prompt-sync")()
let str=prompt("Enter the words which to check");
let i=0;
let j=str.length-1;
while(j>i){
    if(str[i]==str[j]){
        console.log("This is palidrome")
        break;
    }
    else {
        console.log("not a paligdrome")
    }
    i++;
    j--;

}