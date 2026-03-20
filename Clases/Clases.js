class Person{                        
    name;
                                                  //TODO ESTO ES LA CREACION DE UNA CLASE PUDIENDO SER PUBLICOS, PRIVADOS o ESTATICOS
    constructor(name){
        this.name = name;
    }

    greet(){
        console.log("Hola, mi nombre es: " + this.name);
    }
}

let yo = new Person("Miguel");     //instanciacion de objeto de tipo Person

yo.greet();


//para hacer una clase privada o sus propiedades o atributos usamos la almohadilla y necesitamos getters para acceder a sus datos

class Persona{
    #nombre;

    constructor(nombre){
        this.#nombre = nombre;
    }

    get nombre(){
      return this.#nombre;
    }
}

let usuario = new Persona("Miguel");

console.log(usuario.nombre);     //podemos acceder a name a traves de su getter

class Student extends Persona{             //TAMBIEN EXISTE LA HERENCIA EN JAVASCRIPT CON EL SUPER() PARA EL CONSTRUCTOR
    #nivel;

    constructor(nombre, nivel){
      super(nombre);
      this.#nivel = nivel;
    }

    get nivel(){
      return this.#nivel;
    }
}

let prueba = new Student("Miguel", 50);

console.log(prueba.nombre);
console.log(prueba.nivel);