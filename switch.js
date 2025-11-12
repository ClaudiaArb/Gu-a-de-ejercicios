
        //EJERCICIOS DE CLASE
// import readline from 'readline'

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// rl.question('Ingrese un numero del 1-3:', (num)=>{
//     let numero = Number(num);

//     switch(numero){
//         case 1:
//             console.log('Numero uno');
//             break;

//             case 2:
//                 console.log('Numero dos');
//                 break;
                
//             case 3:
//                 console.log('Numero tres');
//                 break;
//                 default:
//                     console.log('Numero no valido')
//     }

//     rl.close();
// })



// import readline from 'readline'
//  const rl = readline.createInterface({
//   input: process.stdin,
//     output: process.stdout
//  });


//  const frutas=['manzana', 'banana', 'naranja', 'fresas'];

//  function precioFrutas(fruta){
//     let precio;

//     switch(fruta.toLowerCase()){
//         case 'manzana':
//             precio=0.75;
//             break;
//                case 'banana':
//             precio=0.50;
//             break;
//              case 'naranja':
//             precio=0.80;
//             break;
//              case 'fresas':
//             precio=0.80;
//             break;
//             default:
//                 precio=0
//     }
//     return precio;
//     }
//     rl.question('Ingrese el nombre de una fruta:',(fruta)=>{
//         const precio= precioFrutas(fruta);

//         if(frutas.includes(fruta.toLowerCase())){
//             console.log(`El precio de ${fruta} es $${precio.toFixed(2)}`);
//         }else{
//             console.log('Fruta no valida');
//         }
//         rl.close();
//     })
   





                                                                        //GUIA DE EJERCICIOS

//1-	Crea un programa con un menú de opciones que le permita al usuario elegir 5 opciones

//     import readline from 'readline'

//  const rl = readline.createInterface({
//   input: process.stdin,
//     output: process.stdout
//  });

//  console.log("==MENU DE OPERACIONES");
//  console.log("1.Sumar");
//   console.log("2.Restar");
//    console.log("3.Multiplicar");
//     console.log("4.Dividir");
//      console.log("5.Salir");

//      rl.question('Seleccione una opcion (1-5)',(option)=>{
//         let opcion= Number(option);
//         let resultado = 0

//      function suma(num1,num2){
//         resultado = num1 + num2
//         return resultado ; 

//      }

//        function resta(num1,num2){
//         resultado = num1 - num2
//         return resultado ; 

//      }

//       function mult(num1,num2){
//         resultado = num1 * num2
//         return resultado ; 

//      }

//        function Dividir(num1,num2){
//         resultado = num1 / num2
//         return resultado ; 

//      }

//         switch(opcion){
//             case 1:
//             case 2:
//             case 3:
//             case 4:
//             case 5:

//             rl.question('Ingrese el primer numero:',(num1)=>{
//                 rl.question('Ingrese el segundo numero:',(num2)=>{
//                  const a = parseFloat(num1);
//                  const b = parseFloat(num2);

//                  switch (opcion){
//                     case 1:
//                         console.log ('El resultado de la funcion:', suma(a,b));
//                         break;
//                         case 2:
//                         console.log ('El resultado de la funcion:', resta(a,b));
//                         break;
//                          case 3:
//                         console.log ('El resultado de la funcion:', mult(a,b));
//                         break;
//                          case 4:
//                         console.log ('El resultado de la funcion:', Dividir(a,b));
//                         break;
//                         case 5:
//                         console.log ('Fin del programa');
//                         break;
//                         default:
//                             console.log('Proceso no valido')


//                               rl.close();
//                  }
//                 })
//             })
//         }

      
//      })


     //2 -Crea una función que muestre un saludo según la hora del día en que se encuentre.

 
//  console.log("===RELOJ PERSONALIZADO===")

//  function saludo(){
//    const ahora= new Date();
//    const hora = ahora.getHours();

//    switch(true){
//       case (hora >= 6 && hora <=11):
//          console.log("Buenos dias");
//          break;
//          case (hora >= 12 && hora <=17):
//          console.log("Buenas tardes");
//          break;
//            case (hora >= 18 && hora <=23):
//          console.log("Buenas noches");
//          break;
//          case (hora >= 0 && hora <=5):
//          console.log("A dormir");
//          break;
//       default:
//          console.log("Hora no válida");
//    }
//  }

//  saludo();


//3 -Un cine desea automatizar el cálculo del precio de entrada según la edad del cliente.


//    import readline from 'readline'

//  const rl = readline.createInterface({
//   input: process.stdin,
//     output: process.stdout
//   });

//   console.log("===CINEMARK===");


// rl.question('Ingrese su edad:',(respuesta)=>{
//    const edad = parseInt(respuesta);
//    let precio;

//    switch(true){
//       case (edad <0 || edad > 100):
//          console.log('Error: edad inválida')
//          break
//       case (edad < 12):
//          precio = 3.00;
//          console.log(`Entrada para niño: El precio es de $${precio}`);
//          break;
//          case (edad >= 12 && edad <= 59):
//          precio = 5.00;
//          console.log(`Entrada para Adulto: El precio es de $${precio}`);
//          break;
//          case (edad >= 60):
//          precio = 2.50;
//          console.log(`Entrada para Adulto Mayor: El precio es de $${precio}`);
//          break;

//    }
 
//   rl.close();
//   })


  //4- Crea un programa que calcule el costo del estacionamiento según las horas que el vehículo estuvo en el parqueo.


import readline from 'readline'

 const rl = readline.createInterface({
 input: process.stdin,
   output: process.stdout
  });

  console.log("===ESTACIONAMIENTO===")

  rl.question('Ingrese la cantidad de horas que estuvo estacionado:',(cantidad)=>{
   const tiempo = parseInt(cantidad);
   let tarifa;

   switch(true){
      case (tiempo <0 || tiempo > 24):
       console.log('Error: hora inválida')
       break;
      case (tiempo <=1):
         tarifa = 2.00;
         console.log(`La tarifa a pagar es de $${tarifa}`)
         break;
          case (tiempo >= 2 && tiempo <=4):
         tarifa = 5.00;
         console.log(`La tarifa a pagar es de $${tarifa}`)
         break;
          case (tiempo >4):
         tarifa = 10.00;
         console.log(`La tarifa a pagar es de $${tarifa}`)
         break;
   }
    rl.close();
  })


