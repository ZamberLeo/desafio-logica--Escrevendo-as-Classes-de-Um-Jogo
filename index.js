class Hero {
    constructor(heroName, heroAge, heroClass) {
        this.heroName = heroName;
        this.heroAge = heroAge;
        this.heroClass = heroClass;
    }
    
    heroAttack() {
        let ataque = "";
        if (this.heroClass == "mage") {
            ataque = "magia";
        } else if (this.heroClass == "warrior") {
            ataque = "espada";
        } else if (this.heroClass == "monk") {
            ataque = "artes marciais";
        } else if (this.heroClass == "ninja") {
            ataque = "shuriken";
        }
        
        console.log(`O ${this.heroClass} atacou usando ${ataque}`);
    }
}

let myHero = new Hero("Leo", 12, "mage");
myHero.heroAttack();
