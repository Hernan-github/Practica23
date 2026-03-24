function calcularIMC(){
    if (document.getElementById("peso").value == "" || document.getElementById("altura").value == "") {
        alert("Por favor, ingrese ambos números.");
        return;
    }else if(document.getElementById("altura").value >2 ){
        alert("Ingresa la estatura en metros, no en centímetros.");
        return;
    }else{
        let p = parseFloat(document.getElementById("peso").value);
        let h = parseFloat(document.getElementById("altura").value);
        let imc = p / (h * h);
        
        document.getElementById("imc").innerHTML = imc.toFixed(2);
        
        if (imc < 18.5) {
            document.getElementById("condicion").innerHTML = "Delgada Extrema";
        } else if (imc < 25) {
            document.getElementById("condicion").innerHTML = "Peso normal";
        } else if (imc < 30) {
            document.getElementById("condicion").innerHTML = "Sobrepeso";
        } else if (imc < 35) {
            document.getElementById("condicion").innerHTML = "Obesidad";
        }else {
            document.getElementById("condicion").innerHTML = "Obesidad Extrema";
        }
    }
}