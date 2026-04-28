// const jutsuStyles = ["ninjutsu", "genjutsu", "taijutsu", "senjutsu", "fuinjutsu"]


// const values = jutsuStyles.forEach( (item) => {
//     //console.log(item);
//     return item
// } )

// console.log(values);

const missionLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newLevels = missionLevels.filter( (num) => {
//     return num > 4
// } )

// const newLevels = []

// missionLevels.forEach( (num) => {
//     if (num > 4) {
//         newLevels.push(num)
//     }
// } )

// console.log(newLevels);


const bingoBook = [
    { title: 'Scroll One', genre: 'Forbidden', publish: 1981, edition: 2004 },
    { title: 'Scroll Two', genre: 'Summoning', publish: 1992, edition: 2008 },
    { title: 'Scroll Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Scroll Four', genre: 'Summoning', publish: 1989, edition: 2010 },
    { title: 'Scroll Five', genre: 'Medical', publish: 2009, edition: 2014 },
    { title: 'Scroll Six', genre: 'Forbidden', publish: 1987, edition: 2010 },
    { title: 'Scroll Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Scroll Eight', genre: 'Medical', publish: 2011, edition: 2016 },
    { title: 'Scroll Nine', genre: 'Summoning', publish: 1981, edition: 1989 },
  ];

  let userScrolls = bingoBook.filter( (bk) => bk.genre === 'History')

  userScrolls = bingoBook.filter( (bk) => { 
    return bk.publish >= 1995 && bk.genre === "History"
})
  console.log(userScrolls);