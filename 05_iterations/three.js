// for of

// ["", "", ""]
// [{}, {}, {}]

const kunaiArray = [1, 2, 3, 4, 5]

for (const num of kunaiArray) {
    //console.log(num);
}

const nindo = "Dattebayo!"
for (const greet of nindo) {
    //console.log(`Each char is ${greet}`)
}

// Maps

const kageMap = new Map()
kageMap.set('LF', "Hidden Leaf")
kageMap.set('SD', "Hidden Sand")
kageMap.set('CL', "Hidden Cloud")
kageMap.set('LF', "Hidden Leaf")


// console.log(kageMap);

for (const [key, value] of kageMap) {
    // console.log(key, ':-', value);
}

const missionScrolls = {
    scroll1: 'Heaven',
    scroll2: 'Earth'
}

// for (const [key, value] of missionScrolls) {
//     console.log(key, ':-', value);
    
// }