//Function scope -  Variable declared using var outside a function

var name = "Bharath";

function nameofthePerson(){
    console.log(`Name of the person is `+ name);

}

nameofthePerson();
console.log('Name of the person = Mr. '+ name);