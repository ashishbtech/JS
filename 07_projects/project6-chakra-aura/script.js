//generate a random chakra aura

const randomChakraAura = function () {
  const hex = '0123456789ABCDEF';
  let aura = '#';
  for (let i = 0; i < 6; i++) {
    aura += hex[Math.floor(Math.random() * 16)];
  }
  return aura;
};

let chakraIntervalId;
const startChakraFlow = function () {
  if (!chakraIntervalId) {
    chakraIntervalId = setInterval(changeAuraColor, 1000);
  }

  function changeAuraColor() {
    document.body.style.backgroundColor = randomChakraAura();
  }
};
const stopChakraFlow = function () {
  clearInterval(chakraIntervalId);
  chakraIntervalId = null;
};

document.querySelector('#start').addEventListener('click', startChakraFlow);

document.querySelector('#stop').addEventListener('click', stopChakraFlow);