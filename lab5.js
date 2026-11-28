//Bohdan Zui IM-65
//Лабораторка 5
//1
let seq = function(f) {
    return function(g) {
        if (typeof g === 'number') {
            return f(g);
        }

        return seq(function(x) {
            return f(g(x));
        });
    };
}
console.log(
    seq(x => x + 7)
    (x => x * 2)(5));

console.log(
    seq(x => x * 2)
    (x => x + 7)(5));

console.log(
    seq(x => x + 1)
    (x => x * 2)
    (x => x / 3)
    (x => x - 4)(7));
//2
let array = function(...args) {
    const items = [];
    function retriever(index){
        return items[index];
    }
    retriever.push = function(value){
        return items.push(value);
    }
    retriever.pop = function(){
        return items.pop();
    }
    return retriever
};
const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); // Выводит: first
console.log(arr(1)); // Выводит: second
console.log(arr(2)); // Выводит: third

console.log(arr.pop()); // Выводит: third
console.log(arr.pop()); // Выводит: second
console.log(arr.pop()); // Выводит: first

console.log(arr.pop()); // Выводит: undefined