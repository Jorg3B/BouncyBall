class pelota {
    
    constructor(){
        this.diam = random(20, 130);
        this.rad = this.diam / 2;

        this.posx = random(this.rad, width - this.rad);
        this.posy = random(this.rad, height - this.rad);

        this.velX = random(1, 5);
        this.velY = random(-5, 5);

this.nuevoColor = color(random(30,200), random(10,50), random(10,50), 200);
    }

    actualizar(){
    
        if (this.posx + this.rad >= width || this.posx - this.rad <= 0) {
        this.velX *= -1;
    }

    if (this.posy + this.rad >= height || this.posy - this.rad <= 0) {
        this.velY *= -1;
    }

        this.posx += this.velX;
        this.posy += this.velY;
    
    }

    visualizar(){
    
        fill(this.nuevoColor);
        strokeWeight(2);
        stroke("#5f20ddff");
        circle( this.posx, this.posy, this.diam);
    
    }

}