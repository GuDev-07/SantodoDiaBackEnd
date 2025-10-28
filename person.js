class Person{
    constructor(name){
        this.name = name;
    }

    sayMyName(){
        return `Meu name is ${this.name}`;
    }
}

module.exports = {
    Person, 
};
