let fruitd = ['Apple ', 'Banana','Mango', 'Cherry'];
fruits.pop();
fruits.push('Orange');
console.log('fruits:',fruits);
let person={
    name:'Sok',
    age:25,
    isStudent: true 
};
person.age = 26;
console.log('person obj:',person);



const person ={ name:"voleak",age: 25,city: "Phnom Penh "};
for (let key in person){
    comsole.log(`${key}: ${person[key]}`);
}