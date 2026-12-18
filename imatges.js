/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

        var Paraula = "";
        var Vides = 7;
        var Lletres = "";
    
    function comprobar(){    
            var lletra = document.getElementById("lletra").value;
            document.getElementById("lletra").value = "";
            lletra = lletra.toLowerCase();
       
        // Accés a tots els accents de cada vocal i la seva lletra definifda.
        switch (lletra){
        case "á":
        case "à":
            lletra = "a";
            break;
        case "é":
        case "è":
            lletra = "e";
            break;
        case "í":
        case "ì":
            lletra = "i";
            break;
        case "ó":
        case "ò":
            lletra = "o";
            break;
        case "ú":
        case "ù":
            lletra = "u";
            break;
    }
            // Incloure la lletra "a" fins la "m", també incloure la "ç".
            if (((lletra >= "a") && (lletra <= "m")) || (lletra == "ç"))  {
                document.getElementById("miau").play();
                alert("has acertat");
                // En la paraula posar un espai per diferenciar millor cada lletra.
                Paraula = Paraula + lletra + " ";
                document.getElementById("Paraula").innerHTML = Paraula;
            
            // Incloure de la lletra "n" fins la "z", també incloure la "ñ.
            } else {
                 if (((lletra >= "n") && (lletra <= "z")) || (lletra == "ñ")) {
                document.getElementById("boom_cloud").play();
                alert("has fallat");
                Lletres = Lletres + lletra + " ";
                document.getElementById("Lletres").innerHTML = Lletres;
                // Restar 1 vida per cada lletra fallida.
                Vides = Vides - 1;
                document.getElementById("Vides").innerHTML = Vides;
                MostraImatge();
              }

            // Per als nombres.
            else {
                window.alert("caracter incorrecto");
            }
    } 
            
            // Si arribes a 0 vides (alert: has perdut) i funció d'atura.
            if (Vides <= 0) {
                document.getElementById("cat-fight").play();
                document.getElementById("bell_toll_x3").play();
                window.alert("has perdut");
                atura();
            // Si omples el 14 espais de la Paraula, surti alert: has guanyat. 
            // 14 perquè s'incloien els espais + 7 vides (7 espais + 7 vides = 14). 
            } else {
                if (Paraula.length >= 14){
                document.getElementById("cheer").play();
                window.alert("has guanyat");
                atura();
              }
            }
       }
         // Funció d'atura el progra, una vegada haver guanyat o perdut.
         function atura(){
          document.getElementById("lletra").disabled = true;
          document.getElementById("comprobar").disabled = true;
       }
         // Amagam totes les imatges del penjat
         function AmagaImatge(){
           document.getElementById("ahorcado_0").hidden = true; 
           document.getElementById("ahorcado_1").hidden = true;
           document.getElementById("ahorcado_2").hidden = true;
           document.getElementById("ahorcado_3").hidden = true;
           document.getElementById("ahorcado_4").hidden = true;
           document.getElementById("ahorcado_5").hidden = true;
           document.getElementById("ahorcado_6").hidden = true;
         }
         // Mostram la imatge que correspondi que correspondi amb les vides
          function MostraImatge(){
            switch(Vides){
                case 6:
                  document.getElementById("ahorcado_6").hidden = false;
                  break;
                case 5:
                  document.getElementById("ahorcado_6").hidden = true;
                  document.getElementById("ahorcado_5").hidden = false;
                  break;
                case 4:
                  document.getElementById("ahorcado_5").hidden = true;
                  document.getElementById("ahorcado_4").hidden = false;
                  break;
                case 3:
                  document.getElementById("ahorcado_4").hidden = true;
                  document.getElementById("ahorcado_3").hidden = false;
                  break;
                case 2:
                  document.getElementById("ahorcado_3").hidden = true;
                  document.getElementById("ahorcado_2").hidden = false;
                  break;
                case 1:
                  document.getElementById("ahorcado_2").hidden = true;
                  document.getElementById("ahorcado_1").hidden = false;
                  break;
                case 0:
                  document.getElementById("ahorcado_1").hidden = true;
                  document.getElementById("ahorcado_0").hidden = false;
                  break;
            }  
         }
        // Amagam les imatges del moix, la imatge 2 i la 3
        function Amagamoix(){
           document.getElementById("disfraz3").hidden = true; 
           document.getElementById("disfraz2").hidden = true;
       }