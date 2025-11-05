const NP = 300;
let pelotas = [];

function setup() {
    createCanvas(windowWidth, windowHeight);
        
    for (let i = 0; i < NP; i++) {
    let nuevaPelota = new pelota();
    pelotas[i] = nuevaPelota;
    }    
    rectMode(CENTER);
}


function draw() {
    background(20, 0, 40);

    for (let i = 0; i < NP; i++) {
        pelotas[i].actualizar();
        pelotas[i].visualizar();
    }    
  
}


