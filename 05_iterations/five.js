const jutsuStyles = ["ninjutsu", "genjutsu", "taijutsu", "senjutsu", "fuinjutsu"]

// jutsuStyles.forEach( function (val){
//     console.log(val);
// } )

// jutsuStyles.forEach( (item) => {
//     console.log(item);
// } )

// function executeJutsu(item){
//     console.log(item);
// }

// jutsuStyles.forEach(executeJutsu)

// jutsuStyles.forEach( (item, index, arr)=> {
//     console.log(item, index, arr);
// } )

const myJutsuArsenal = [
    {
        jutsuName: "rasengan",
        chakraNature: "wind"
    },
    {
        jutsuName: "chidori",
        chakraNature: "lightning"
    },
    {
        jutsuName: "fireball",
        chakraNature: "fire"
    },
]

myJutsuArsenal.forEach( (item) => {
    
    console.log(item.jutsuName);
} )