class pelota {
    
    constructor(){
        this.diam = random(20, 130);
        this.rad = this.diam / 2;

        this.posx = random(this.rad, width - this.rad);
        this.posy = random(this.rad, height - this.rad);

        this.velX = random(1, 5);
        this.velY = random(-5, 5);

    this.nuevoColor = color(random(60,200), random(0,0), random(0,0), 180);
    this.nuevoColor2 = color(random(0,0), random(0,120), random(0,120));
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
        stroke(this.nuevoColor2);
        circle( this.posx, this.posy, this.diam);
        fill(this.nuevoColor2);
        square( this.posx, this.posy, this.diam / 2);
        fill(this.nuevoColor);
        ellipse( this.posx, this.posy, this.diam / 3);
    }

}