
import { Reise } from './reise.js';

const reiseInsTessin = new Reise("SG-1234", "Stephanie", ["Rene", "Susi", "Strochli"]);
const reiseNachAlbanien = new Reise("ZH-222","Bleon",["Miran","Noel"]);
reiseInsTessin.mitfahrer.push("Lisi");
console.log(reiseInsTessin.anzahlSitzplätzeBus());
const reiseAngebotIm2026 = [reiseNachAlbanien, reiseInsTessin];
console.log(reiseAngebotIm2026);


window.addEventListener('load', () => {


    const b = document.getElementById("b1");
    b.addEventListener('click', () => {

        fetch('reisen2026.json')
            .then( (response) => { return response.json() })
            .then( (json) => {
                const d = document.getElementById("d1");
                d.innerText = reiseInsTessin.kennzeichen;
              })
        


        
    });




});

