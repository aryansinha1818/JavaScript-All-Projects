// Why 16777215?
// The largest 6-digit hex number is FFFFFF in hexadecimal.
// In decimal (base 10), FFFFFF equals 16777215.
// So, when you use Math.random() * 16777215, you generate a random number anywhere between 0 (which is #000000) and 16777215 (which is #FFFFFF). This covers all possible hex color codes.

// In short, 16777215 is used to ensure that the random number can be converted into any possible 6-digit hex color code, giving you a full spectrum of colors.
const getColor = () => {
  // hex code
  const randomNumber = Math.floor(Math.random() * 1677215);
  const randomCode = "#" + randomNumber.toString(16);
};

document.getElementById("btn").addEventListener("click", getColor);

//
getColor();
