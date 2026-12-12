//Bohdan Zui IM-65
//Лабораторка 8
//1
const iterate = function(object, callback){
    for (const key of Object.keys(object)) {
        callback(key, object[key], object);
    }
}
const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
    console.log({ key, value });
});
//2
const store = function(value){
    return function(){
        return value;
    };
}
const read = store(5);
const value = read();
console.log(value);
//3
const contract = function(fn) {
    const types = Array.prototype.slice.call(arguments, 1);

    return function() {
        const args = Array.prototype.slice.call(arguments);

        for (let i = 0; i < args.length; i++) {
            if (typeof args[i] !== types[i].name.toLowerCase()) {
                throw TypeError("Argument error " + (i + 1));
            }
        }
        let result = fn.apply(null, args);
        let resultType = types[types.length - 1];

        if (typeof result !== resultType.name.toLowerCase()) {
            throw TypeError("Result data type error");
        }

        return result;
    };
}

const add = function(a, b) {
    return a + b;
}

let addNumbers = contract(add, Number, Number, Number);
let res = addNumbers(10, 3);
console.dir(res);
const concat = function(s1, s2) {
    return s1 + s2;
}
let concatStrings = contract(concat, String, String, String);
let res2 = concatStrings("Hello ", "world!");

console.dir(res2);