//Bohdan Zui IM-65
//Лабораторка 7
//1
const array = ['Kiev', 'Beijing', 'Lima', 'Zhytomyr Empire'];
let removeElement = function(array, item){
    const index = array.indexOf(item);
    if (index !== -1) {
        array.splice(index, 1);
    }
}
removeElement(array, 'Lima');
removeElement(array, 'Berlin');
removeElement(array,"New-York");
console.log(array);
//2
const ligmaballs = ['Skibidi', 'Brainrot', 'TunTungSavour', 'Amogus']
removeElement = function(array, ...items){
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const index = array.indexOf(item);
        if (index !== -1) {
            array.splice(index, 1);
        }
    }
}
removeElement(ligmaballs, 'Skibidi', 'Brainrot');
console.log(ligmaballs);
//3
let unique = function(array){
    const result = [];
    for (let i = 0; i < array.length; i++) {
        const item = array[i];
        if (!result.includes(item)) {
            result.push(item);
        }
    }
    return result;

}
console.log(unique([1,2,3,3,3,4,5,7,6,7]));
console.log(unique(["Hello","Hello","Hello!","Same","Same"]));
//4
let difference = function(array1, array2) {
    const output_arr = [];
    for (let i = 0; i < array1.length; i++) {
        const item = array1[i];
        if (array2.indexOf(item) === -1) output_arr.push(item);
    }
    return output_arr;
};
const array1 = [7, -2, 10, 5, 0];
const array2 = [0, 10];
const output_arr = difference(array1, array2);
console.log(output_arr);
// Result: [7, -2, 5]