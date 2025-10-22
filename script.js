const display = document.querySelector(".display");
let buffer = "0";
let secondBuffer = "0";
let digits = 0;
let decimalDigits = 0;
let solveIEEE754Approximation = false;
let previousOperation = "none";
let isDecimalPointPlaced = false;
let oneTimeAccess = false;

const buttons = document.querySelectorAll("button");
const numButtons = (Array.from(buttons)).filter(button => !isNaN(parseInt(button.textContent)));
numButtons.forEach(button => {
  button.addEventListener("click", (event) => {
    if (buffer === "0") {
      buffer = String(event.target.textContent);
      display.textContent = parseFloat(buffer);
      digits += 1;
      if (isDecimalPointPlaced) {
        decimalDigits += 1;
      }
    }
    else if (!(digits >= 8)){
      buffer += String(event.target.textContent);
      display.textContent = parseFloat(buffer);
      digits += 1;
      if (isDecimalPointPlaced) {
        decimalDigits += 1;
      }
    }
  });
});
    
document.querySelectorAll(".ops").forEach(op => {
  op.addEventListener("click", event => {
    if (!event.target.classList.contains("larr") && previousOperation === "none") {
      event.target.style.transition = "background-color 0.3s ease-in-out";
      event.target.style.backgroundColor = "tomato";
    }
  })
})

document.querySelector(".decimal-point").addEventListener("click", () => {
  if (!isDecimalPointPlaced) {
    buffer += '.';
    isDecimalPointPlaced = true;
    display.textContent = buffer;
  }
});

document.querySelector(".C").addEventListener("click", () => {
  previousOperation = "none";
  secondBuffer = "0";
  buffer = "0";
  document.querySelectorAll(".ops").forEach(op => {
    op.style.transition = "background-color 0.3s ease-in-out";
    op.style.backgroundColor = "orange";
  });
  isDecimalPointPlaced = false;
  digits = 0;
  decimalDigits = 0;
  display.textContent = parseFloat(buffer);
});

document.querySelector(".larr").addEventListener("click", () => {
  if (digits <= 1 && !isDecimalPointPlaced) {
    buffer = "0";
    digits = 0;
  }
  else {
    if (buffer.charAt(buffer.length - 1) === '.') {
      isDecimalPointPlaced = false;
    }
    buffer = buffer.slice(0, -1);
    digits -= 1;
    if (decimalDigits !== 0) {
      decimalDigits -= 1;
    }
  }
  display.textContent = buffer;
});

document.querySelector(".plus").addEventListener("click", () => {
  if (previousOperation === "none") {
    previousOperation = "plus";
    secondBuffer = buffer;
    buffer = "0";
    digits = 0;
    decimalDigits = 0;
    isDecimalPointPlaced = false;
    display.textContent = parseFloat(buffer);
  }
});

document.querySelector(".minus").addEventListener("click", () => {
  if (previousOperation === "none") {
    previousOperation = "minus";
    secondBuffer = buffer;
    buffer = "0";
    digits = 0;
    decimalDigits = 0;
    isDecimalPointPlaced = false;
    display.textContent = parseFloat(buffer);
  }
});

document.querySelector(".multiply").addEventListener("click", () => {
  if (previousOperation === "none") {
    previousOperation = "multiply";
    secondBuffer = buffer;
    buffer = "0";
    digits = 0;
    decimalDigits = 0;
    isDecimalPointPlaced = false;
    display.textContent = parseFloat(buffer);
  }
});

document.querySelector(".divide").addEventListener("click", () => {
  if (previousOperation === "none") {
    previousOperation = "divide";
    secondBuffer = buffer;
    buffer = "0";
    digits = 0;
    decimalDigits = 0;
    isDecimalPointPlaced = false;
    display.textContent = parseFloat(buffer);
  }
});

document.querySelector(".equals").addEventListener("click", () => {
  let bufferDigits = isDecimalPointPlaced ? buffer.slice(buffer.indexOf('.') + 1).length : 0;
  let secondBufferDigits = secondBuffer.includes('.') ? secondBuffer.slice(secondBuffer.indexOf('.') + 1).length : 0;
  decimalDigits = Math.max(bufferDigits, secondBufferDigits);
  document.querySelectorAll(".ops").forEach(op => {
    op.style.transition = "background-color 0.3s ease";
    op.style.backgroundColor = "orange";
  });
  if (buffer.includes("0.") || secondBuffer.includes("0.") && previousOperation !== "multiply") {
     solveIEEE754Approximation = true;
     buffer *= 1000000
     secondBuffer *= 1000000
  }
  switch (previousOperation) {
    case "plus":
      buffer = (parseFloat(secondBuffer) + parseFloat(buffer)).toString();
      if (solveIEEE754Approximation) {
        buffer = String(buffer / 1000000);
        secondBuffer = String(secondBuffer / 1000000);
      }
      digits = buffer.includes('.') ? buffer.split('.').join("").length : buffer.length;
      if (digits > 8) {
        display.textContent = '';
        display.innerHTML = `<abbr title="${buffer}">${buffer.substring(0, 8)}...</abbr>`;
        document.querySelector("abbr").style.textDecoration = "none";
      }
      else {
       display.textContent = (parseFloat(buffer).toFixed(decimalDigits)).toString().slice(buffer.indexOf('.' + 1)) === '0' ? parseFloat(buffer).toFixed(0) : parseFloat(buffer).toFixed(decimalDigits); 
      }
      isDecimalPointPlaced = buffer.includes('.');
      previousOperation = "none";
      break;
    case "minus":
      buffer = (parseFloat(secondBuffer) - parseFloat(buffer)).toString();
      if (solveIEEE754Approximation) {
        buffer = String(buffer / 1000000);
        secondBuffer = String(secondBuffer / 1000000);
      }
      digits = buffer.includes('.') ? buffer.split('.').join("").length : buffer.length;
      if (digits > 8) {
        display.textContent = '';
        display.innerHTML = `<abbr title="${buffer}">${buffer.substring(0, 8)}...</abbr>`;
        document.querySelector("abbr").style.textDecoration = "none";
      }
      else {
       display.textContent = (parseFloat(buffer).toFixed(decimalDigits)).toString().slice(buffer.indexOf('.' + 1)) === '0' ? parseFloat(buffer).toFixed(0) : parseFloat(buffer).toFixed(decimalDigits); 
      }
      previousOperation = "none";
      isDecimalPointPlaced = buffer.includes('.');
      break;
    case "multiply":
      let decimalPlaces = 0
      
      if (buffer.toString().includes('.')) {
        decimalPlaces += buffer.toString().split('.')[1].length;
      }
      if (secondBuffer.toString().includes('.')) {
        decimalPlaces += secondBuffer.toString().split('.')[1].length;
      }
      buffer = (BigInt(buffer.toString().replace('.', '')) * BigInt(secondBuffer.toString().replace('.', ''))).toString();
      
      if (decimalPlaces > 0) {
        buffer = buffer.toString().padStart(decimalPlaces, '0')
        buffer = `${buffer.slice(0, -decimalPlaces)}.${buffer.slice(-decimalPlaces)};`
      }
      if (isDecimalPointPlaced) {
        buffer = buffer.toString().replace(/0+$/, '').replace(/\.$/, '')
        isDecimalPointPlaced = false;
      }
      digits = buffer.includes('.') ? buffer.split('.').join("").length : buffer.length;
      if (digits > 8) {
        display.textContent = '';
        display.innerHTML = <abbr title="${buffer}">${buffer.substring(0, 8)}...</abbr>;
        document.querySelector("abbr").style.textDecoration = "none";
      }
      else {
       display.textContent = (parseFloat(buffer).toFixed(decimalDigits)).toString().slice(buffer.indexOf('.' + 1)) === '0' ? parseFloat(buffer).toFixed(0) : parseFloat(buffer).toFixed(decimalDigits); 
      }
      previousOperation = "none";
      isDecimalPointPlaced = buffer.includes('.');
      break;
    case "divide":
      buffer = (parseFloat(secondBuffer) / parseFloat(buffer)).toString();
      digits = buffer.includes('.') ? buffer.split('.').join("").length : buffer.length;
      if (digits > 8) {
        display.textContent = buffer;
        display.textContent = '';
        display.innerHTML = `<abbr title="${buffer}">${buffer.substring(0, 8)}...</abbr>`;
        document.querySelector("abbr").style.textDecoration = "none";
      }
      else {
       display.textContent = (parseFloat(buffer).toFixed(decimalDigits)).toString().slice(buffer.indexOf('.' + 1)) === '0' ? parseFloat(buffer).toFixed(0) : parseFloat(buffer).toFixed(decimalDigits); 
      }
      previousOperation = "none";
      isDecimalPointPlaced = buffer.includes('.');
    solveIEEE754Approximation = false;
  }
});
