let year = 2023;

if (year == "2023"){
    console.log("son iguales");
}

if (year === "2023"){                 //no entraria porque no tienen el mismo tipo uno es string y otro number
    console.log("son iguales");
}

if (year > 2022){
    console.log("si, es mayor");
}

if (year < 2022){
    console.log("si, es mayor");
}

if (year <= 2025){
    console.log("si, es menor");
}

if (year > 2021 && year < 2026){
    console.log("si, esta entre 2021 y 2026");
}

year = false;

if (year >= 2021 || year == false){
    console.log("si, es false");
}

if (!year){
  console.log("es no verdadero")
}