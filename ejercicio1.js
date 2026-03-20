class Empleado{
    constructor(nombre,cargo, salario){
       this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true; 
    }
    presentarse(){
        return "Hola " + this.nombre + " mi cargo es " + this.cargo
    }
    calcularSalarioAnual(){
        return this.salario * 12
    }
    desactivar(){
        this.activo = false
        return "el empleoado " + this.nombre + " se ha desactivado"
    }
    info(){
        return "Hola " + this.nombre + " - su cargo es :" + this.cargo + " - su salario es : " + this.salario + " - estado : " + this.activo
    }
}

class Lider extends Empleado {
    constructor(nombre, salario, equipo){
        super(nombre, "Lider de equipo", salario); 
        this.equipo = equipo;
    }
    presentarEquipo(){
        return " - los nombres del equipo son : " + this.equipo.join(", ")
    }
    agregarMiembro(nombre){
        this.equipo.push(nombre)
        return " - se ha agregado a " + nombre + " al equipo"
    }
    info(){
        return super.info() + " - numero de personas : " + this.equipo.length
    }
}

let empleado1 = new Empleado("Juan", "Dev", 2000);
let empleado2 = new Empleado("Ana", "Designer", 2200);
let empleado3 = new Empleado("Pedro", "QA", 1800);
let empleado4 = new Empleado("Lucia", "Soporte", 1500);
//----------------------------------------------------//
let lider1 = new Lider("Carlos", 4000, ["Juan", "Ana"]);
let lider2 = new Lider("Marta", 4500, ["Pedro", "Lucia"]);

let nominaMensual = empleado1.salario + empleado2.salario + empleado3.salario + empleado4.salario + lider1.salario + lider2.salario;

console.log("Costo mensual total: " + nominaMensual);
console.log("Costo anual total: " + (nominaMensual * 12));

console.log(empleado3.desactivar());
console.log(empleado3.info());
console.log(lider1.info());
console.log(lider1.presentarEquipo());
console.log(lider2.info());
console.log(lider2.presentarEquipo());