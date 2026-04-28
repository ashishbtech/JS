// Immediately Invoked Function Expressions (IIFE)


(function summoningJutsu(){
    // named IIFE
    console.log(`SCROLL UNSEALED`);
})();

( (name) => {
    console.log(`SCROLL UNSEALED TWO ${name}`);
} )('Naruto')