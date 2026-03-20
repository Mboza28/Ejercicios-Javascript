let html = "<html><body><h1 class=\"h1 font text\">Formación técnica</h1></body></html>"

let expression = new RegExp(/<h1.*class="(.*)">.*<\/h1>/);    //forma de obtener la clase de un tag concreto de html buscando el (.*)

let result = expression.exec(html);

console.log(result[1]);                                       //el resultado de la expresion regular devuelve un objeto al que hay que acceder [1]

let expression2 = new RegExp(/<h1.*class=".*">(.*)<\/h1>/);   //aqui obtenemos el contenido del tag en concreto cambiando de lugar el (.*)

result = expression2.exec(html);

console.log(result[1]);

let expression3 = new RegExp(/<h1.*class=".*">(?<texto>.*)<\/h1>/);   //podemos acceder al resultado marcando lo buscado como una etiqueta texto

result = expression3.exec(html);                                      

console.log(result.groups.texto);                                     //aqui buscamos directamente esa etiqueta


let phone = new RegExp(/\+34\s?([0-9]+)\s?([0-9]+)\s?([0-9]+)\s?/);   //expresion para verificar un numero de telefono valido de españa

let isValid = phone.exec("+34 600 123 456");

console.log(isValid !== null);

isValid = phone.exec("+34600123456");         //con el \s? decimos que puede llevar espacios o no para ser valido, no es necesario

console.log(isValid !== null);

isValid = phone.exec("+34 1 2 3");            //esto daria tambien verdadero cuando no deberia de dar verdadero para eso hay que corregir la RegExp

console.log(isValid !== null);

let phone2 = new RegExp(/\+34\s?([0-9]{3})\s?([0-9]{3})\s?([0-9]{3})\s?/);   //con el {3} obligamos que sean 3 bloques de 3 numeros para ser valido

isValid = phone2.exec("+34 1 2 3");

console.log(isValid !== null);

isValid = phone2.exec("+34 600 123 456");

console.log(isValid !== null);
