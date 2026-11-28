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