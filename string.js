let string="hello"
console.log(string.toUpperCase())
console.log(string.substr(2,4));
console.log(string.length)
  
    let str="hello"
    let strin=str.split("")
    let i=0;
    let  j=string.length-1;
    while(j>i){
        [strin[i],strin[j]]=[strin[j],strin[i]];
        i++;
        j--;
        
    } str=strin.join("")
      console.log(str)
       let b=typeof(str);
       console.log(b);

    console.log(str.charAt(2))
    console.log(string.indexOf("o"))
    console.log(string.slice(2,4))
    console.log(str.charCodeAt(3));
    console.log(str.includes("ll"))
    