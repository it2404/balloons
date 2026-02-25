class Balloon {
    constructor(x, y, size, color, speed) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.speed = speed;
    }


    update() {
        this.y -= this.speed; // Balón stoupá vzhůru
    }

    display() {
        fill(this.color);
        noStroke();
        ellipse(this.x, this.y, this.size); // Kreslí balón jako kruh
    }

    isClicked(mx, my) {
        let d = dist(mx, my, this.x, this.y);
        return d < this.size / 2; // Kontrola, zda bylo kliknuto na balón
    }

    isOffScreen() {
        return this.y + this.size / 2 < 0; // Kontrola, zda balón zmizel z obrazovky
    }
}