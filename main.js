class Mashina{
    constructor(brand, model){
        this.brand = brand
        this.model = model
    }
    hayda(){
        alert(`${this.brand} ${this.model} harakatlanmoqda`)
    }
    tormoz(){
        alert(`${this.brand} ${this.model} tormoz berdi`)
    }
}
let car = new Mashina(prompt("Mashina brandini kiriting"), prompt("Mashina modelini kiriting"))
car.hayda()
car.tormoz()

class BankAccount{
    constructor(ism, balans){
        this._ism = ism
        this._balans = balans
    }
    get ism(){
        return this._ism
    }
    get balans(){
        return this._balans
    }
    deposit(summa){
        if(summa > 0){
            this._balans += summa
            alert(`Summa ${summa} qoshildi`)
        }else{
            alert("Summa kirituvchi xatolik")
        }
    }
}

let account = new BankAccount(prompt("Ismni kiriting"), Number(prompt("Balansni kiriting")))
alert(`Ism: ${account.ism}, Balans: ${account.balans}`)
account.deposit(Number(prompt("Summani kiriting")))


class Transport{
    constructor(name){
        this.name = name
    }
    move(){
        alert(`${this.name} harakatlanmoqda`)
    }
}
class Velosopid extends Transport{
    constructor(name, brand){
        super(name)
        this.brand = brand
    }
    honk(){
        alert(`${this.name} ${this.brand} signal chalayapti`)
    }
}
let velo = new Velosopid("Velosopid", "Kama")
velo.move()
velo.honk()

class Animal{
   speak(){
    alert("Hayvon ovoz chiqarmoqda")
   }
}
let hayvon = new Animal()
hayvon.speak()
class Cat extends Animal{
    speak(){
        alert("Mushuk miyovlayapti")
    }
}
let myCat = new Cat()
myCat.speak()
class Dog extends Animal{
    speak(){
        alert("Kuchukcha vovullayapti")
    }
}
let myDog = new Dog()
myDog.speak()

class Ishchi{
    constructor(ism, oylik){
        this.ism = ism
        this.oylik = oylik
    }
    malumot(){
        alert(`Ism: ${this.ism}, Oylik: ${this.oylik}$`)
    }
}
let yangiIshchi = new Ishchi(prompt("Ismni kiriting"), Number(prompt("Oylikni kiriting")))
yangiIshchi.malumot()