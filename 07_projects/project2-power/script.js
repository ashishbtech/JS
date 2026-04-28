const form = document.querySelector('form');
// this usecase will give you empty
// const chakraLevel = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const chakraLevel = parseInt(document.querySelector('#height').value);
  const stamina = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (chakraLevel === '' || chakraLevel < 0 || isNaN(chakraLevel)) {
    results.innerHTML = `Please give a valid chakra level ${chakraLevel}`;
  } else if (stamina === '' || stamina < 0 || isNaN(stamina)) {
    results.innerHTML = `Please give a valid stamina ${stamina}`;
  } else {
    const powerIndex = (stamina / ((chakraLevel * chakraLevel) / 10000)).toFixed(2);
    //show the result
    results.innerHTML = `<span>${powerIndex}</span>`;
  }
});