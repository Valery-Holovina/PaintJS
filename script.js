// Як отримати форму
/**
 * let form = 
 * querySelector, getElementById(), getElementsByName()[INDEX]
 * !!! document.forms[index] index = 0....N = номер форми
 * document.forms["myFormName"] // атрибут name
 * 
 * 
 * Elements
 * form.elements -> collection
 * for(let i=0; i<form.elements.length;i++)
 * item = form.elements[i]
 * 
 * 
 * Через властивість 
 * let FName = form.elements["name"]
 * 
 * Через селектор
 * let FName = document.querySelector('input[name="name'])
 * 
 * 
 * Значення елементу
 * text
 * let value = item.value
 * let value = form.elements["name"].value
 * 
 * radio
 * let value = form.elements["sex"].value //checked
 * 
 * 
 * checkbox
 *  * let value = form.elements["sex"].checked
 * 
 * select
 * * let value = form.elements["select"].value 
 * 
 * 
 * 
 * Зміна значення у полі
 * form.elements["name"].value = "New Value"
 * 
 * 
 * 
 */



// tabof23573@kudimi.com

let form = document.querySelector("#myForm");
console.log(form)
form.addEventListener("submit", function(event){
    event.preventDefault(); //скасувани відправку данних на сервер за замовчуванням
    const data = {};
    for (let el of form.elements) {
        if(!el.name) continue; // get rid of fieldsets
        if(el.type === "checkbox"){
            data[el.name] = el.checked /// name : "Lera"     data[key] =value / data.name = value
        }else if(el.type === "radio"){
            if(el.checked){
               data[el.name] = el.value 
            }
        }else{
            data[el.name] = el.value 
        }
        // console.log(`Name: ${el.name}, Type: ${el.type}, Value: ${el.value}, Checked: ${el.checked}`);
        console.log(data)
    //    document.querySelector("#output").textContent = JSON.stringify(data, null, 2);


      // FETCH API
      fetch("/your-server-endpoint.php", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(data)
})
.then(response => response.json())
.then(result => console.log("Результат:", result))
.catch(error => console.error("Помилка:", error));
    }
        
    }
)



