import CL_Cliente from "./CL_Cliente.js";
import CL_Empresa from "./CL_Empresa.js";

const cliente1 = new CL_Cliente("Juan", 2, 20, 1);
const cliente2 = new CL_Cliente("Ana", 1,19, 2);
const cliente3 = new CL_Cliente("Lyn", 2,18, 2);
const cliente4 = new CL_Cliente("Mary", 1, 15, 2);

const empresa = new CL_Empresa();

empresa.procesarCliente(cliente1);
empresa.procesarCliente(cliente2);  
empresa.procesarCliente(cliente3)
empresa.procesarCliente(cliente4);


alert(`Cantidad de mujeres mayores de edad: ${empresa.CantidadMujeresMayoresEdad()}`);
alert(`Edad de la mujer más joven: ${empresa.MujerMasJoven()}`);
alert(`Promedio de edad de los clientes: ${empresa.PromedioEdadClientes()}`);

console.log(`Cantidad de mujeres mayores de edad: ${empresa.CantidadMujeresMayoresEdad()}`);
console.log(`Edad de la mujer más joven: ${empresa.MujerMasJoven()
}`);
console.log(`Promedio de edad de los clientes: ${empresa.PromedioEdadClientes()
}`);
let salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `Cantidad de mujeres mayores de edad: ${empresa.CantidadMujeresMayoresEdad()}<br>Edad de la mujer más joven: ${empresa.MujerMasJoven()}<br>Promedio de edad de los clientes: ${empresa.PromedioEdadClientes()}`;
    }
else console.error("No se pudo encontrar el elemento con el id 'salida'.");
console.log('Salida actualizada en el elemento HTML con id "salida".');

