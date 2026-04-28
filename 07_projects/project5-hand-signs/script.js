const jutsuDisplay = document.getElementById('insert');

window.addEventListener('keydown', (e) => {
  jutsuDisplay.innerHTML = `
    <div class='color'>
    <table>
    <tr>
      <th>Hand Sign</th>
      <th>Chakra Code</th> 
      <th>Jutsu Code</th>
    </tr>
    <tr>
      <td>${e.key === ' ' ? 'Space' : e.key}</td>
      <td>${e.keyCode}</td> 
      <td>${e.code}</td>
    </tr>
    
  </table>
    </div>
  `;
});