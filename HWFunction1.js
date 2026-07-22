function getArrayParams(...arr) {

  if (arr.length === 0) {
    return null; // или можно выбросить ошибку
  }

  let min = arr[0];
  let max = arr[0];
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];

    if (current > max) max = current;
    if (current < min) min = current;

    sum += current;
  }

  const avg = sum / arr.length;
  const roundedAvg = Number(avg.toFixed(2)); 

  return { min, max, avg: roundedAvg };
  
}