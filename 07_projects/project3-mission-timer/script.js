const missionClock = document.getElementById('clock');
// const missionClock = document.querySelector('#clock')

setInterval(function () {
  let time = new Date();
  // console.log(time.toLocaleTimeString());
  missionClock.innerHTML = time.toLocaleTimeString();
}, 1000);