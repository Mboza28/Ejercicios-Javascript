

let validPhone = new RegExp("/\+34\s?[6789]\d{8}$/");

let isValid = validPhone.exec("+34 666000777");

console.log(isValid);