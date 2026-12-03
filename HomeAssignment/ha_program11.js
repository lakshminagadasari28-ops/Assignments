// Block scope for "const" variable type

{
    const x = "Adam";
    console.log("Name: "+x);
}
console.log("Name: " + x); // const variable is block scoped, so no output will be generated here