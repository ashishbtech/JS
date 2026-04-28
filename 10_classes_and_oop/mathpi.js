const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

const ramen = {
    name: 'miso ramen',
    price: 250,
    isAvailable: true,

    orderRamen: function(){
        console.log("ramen nhi bni");
    }
}

console.log(Object.getOwnPropertyDescriptor(ramen, "name"));

Object.defineProperty(ramen, 'name', {
    //writable: false,
    enumerable: true,
    
})

console.log(Object.getOwnPropertyDescriptor(ramen, "name"));

for (let [key, value] of Object.entries(ramen)) {
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);
    }
}