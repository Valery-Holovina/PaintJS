/**
 * Отримати поле
 */

const canvas = document.querySelector("#myCanvas");
// отримати графіку
let ctx = canvas.getContext("2d") //3d, 4d!!!

//малювання
//Rect

// ctx.fillStyle = "blue"
// ctx.fillRect(50,50, 100, 80)

// ctx.strokeStyle = "red"
// ctx.strokeRect(50,50, 100, 80)

// ctx.clearRect(60,60,20,20)



// //Circle
// ctx.beginPath();
// // ctx.arc(150,150,50,0,Math.PI *2) //whole circle
// // ctx.arc(150,150,50,Math.PI, Math.PI *2 )
// ctx.arc(150,150,50,0, Math.PI *2 )
// ctx.fillStyle = "green"
// ctx.fill();


// //SMILE
// ctx.beginPath();
// ctx.arc(150,150,50,0, Math.PI * 2); 
// ctx.fillStyle = "green";
// ctx.fill();
// ctx.closePath();


// ctx.beginPath();
// ctx.arc(130,135,7,0,Math.PI * 2);
// ctx.fillStyle = "red";
// ctx.fill();
// ctx.closePath();


// ctx.beginPath();
// ctx.arc(170,135,7,0,Math.PI * 2);
// ctx.fillStyle = "red";
// ctx.fill();
// ctx.closePath();


// ctx.beginPath();
// ctx.arc(150,160,25,0,Math.PI); 
// ctx.strokeStyle = "black";
// ctx.lineWidth = 4;
// ctx.stroke();
// ctx.closePath();



// //Line
// ctx.beginPath();
// ctx.moveTo(10,10)
// ctx.lineTo(200,300)
// ctx.strokeStyle = "red"
// ctx.stroke();
// ctx.closePath();



// House base
// ctx.beginPath();
// ctx.rect(100, 150, 200, 150); 
// ctx.fillStyle = "#d5a46d"; 
// ctx.fill();
// ctx.closePath();

// // Roof (triangle)
// ctx.beginPath();
// ctx.moveTo(100, 150);  
// ctx.lineTo(200, 70);   
// ctx.lineTo(300, 150);   
// ctx.fillStyle = "#853626ff";  
// ctx.fill();
// ctx.closePath();

// // Door
// ctx.beginPath();
// ctx.rect(180, 220, 40, 80);
// ctx.fillStyle = "#442617ff";
// ctx.fill();
// ctx.closePath();



// let x = 0;
// function animate(){
//     ctx.clearRect(0,0,canvas.width, canvas.height);
//     ctx.fillRect(x,50,50,50);
//     if(x>=canvas.width-50)
//         x=0
//     else
//     x+=2;
//     requestAnimationFrame(animate)
// }
// animate()







