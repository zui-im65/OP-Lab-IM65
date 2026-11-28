//Bohdan Zui IM-65
//Лабораторка 4
//1
let sum = function(...args){
    console.log("First:\n")
    let result = 0;
    for (let i = 0; i < args.length; i++){
        result += args[i];
    }
    return result;
}
console.log(sum(2, 2, 3));
//2
sum = function(...args){
    console.log("Second:\n")
    let result = 0;
    for (const arg of args){
        result += arg;
    }
    return result;
}
console.log(sum(2, 2, 3));
//3
sum = function(...args){
    console.log("Third:\n")
    let result = 0;
    let i = 0;
    while (args.length > i){
        result += args[i];
        i++;
    }
    return result;
}
console.log(sum(2, 2, 3));
//4
sum = function(...args){
    console.log("Fourth:\n")
    let result = 0;
    let i =0
    if (args.length === 0){
        return 0;
    }
    else{
        do{
            result += args[i];
            i++;
        }
        while (args.length > i);
        return result;
    }
}
console.log(sum(2, 2, 3));
//5
sum = function(...args) {
    console.log("Fifth:\n")
    return args.reduce((acc, item) => acc + item, 0);
}
console.log(sum(2, 2, 3));
//6
let massage = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
let max = function(matrix){
    console.log("Sixth:\n")
    let select = matrix[0][0];
    for (let i = 0; i < matrix.length; i++){
        const row = matrix[i];

        for (let j = 0; j < row.length; j++){
            const cell = row[j];
                if(select < cell){
                    select = cell;
                }
        }
    }

    return select;
}

console.log(max(massage));
//7
console.log("Sevent:\n")
const persons = {
    lenin_is_mushroom: { born: 1870, died: 1924 },
    mao_aliexpress: { born: 1893, died: 1976 },
    gandhi: { born: 1869, died: 1948 },
    darth_hirohito: { born: 1901, died: 1989 },
};
let age_control = function(...args){
    let age = {};
    for (const name in persons){
        const person = persons[name];
        age[name] = person.died - person.born;
    }
    return age;
}
module.exports = {age_control};
console.log(age_control(persons));