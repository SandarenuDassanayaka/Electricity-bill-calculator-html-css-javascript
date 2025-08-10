document.querySelectorAll('input[name="mode"]').forEach(input => {
  input.addEventListener('change', () => {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    document.getElementById('readings-inputs').style.display = (mode === 'readings') ? 'block' : 'none';
    document.getElementById('units-inputs').style.display = (mode === 'units') ? 'block' : 'none';
  });
});

function calculateBill() {
  const mode = document.querySelector('input[name="mode"]:checked').value;
  let units = 0;

  if (mode === 'readings') {
    const last = parseInt(document.getElementById('lastReading').value);
    const current = parseInt(document.getElementById('curReading').value);
    units = current - last;
  } 
  else if (mode === 'units') {
    units = parseInt(document.getElementById('unitReading').value);
  }

  if (isNaN(units) || units < 0) {
    document.getElementById('result').innerText = "Please enter valid values.";
    return;
  }

  
  const fixedCost = 350.00;
  if (units <= 20 ) {
        totalCost = fixedCost + units * 5.00
  }
  else if (units <= 50 ){
        totalCost = fixedCost + 20 * 5.00 + (units-20) * 7.00
  }
  else{
        totalCost = fixedCost + 20 * 5.00 + 30 * 7.00 + (units - 50) * 10.00 
  }


  document.getElementById('result').innerText = `Total Bill: Rs.${totalCost.toFixed(2)}`;
}
