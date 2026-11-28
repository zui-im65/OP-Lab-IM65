//Bohdan Zui IM-65
//Лабораторка 6
//1
let pipe = function(...fns){
    for (const func of fns){
        if (typeof func !== "function") {
            throw new TypeError("NaF(Not a Function) error");
        }
    }
    return function(value) {
        let result = value;

        for (const func of fns) {
            result = func(result);
        }
        return result;
    };
}
const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f = pipe(inc, twice, cube);
console.log(f(5));
//2
