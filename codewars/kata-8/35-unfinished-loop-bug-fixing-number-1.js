// Unfinished Loop - Bug Fixing #1
// 8 kyu | https://www.codewars.com/kata/55c28f7304e3eaebef0000da
//
// Oh no, Timmy's created an infinite loop! Help Timmy find and fix the bug in his unfinished for loop!

function createArray(number) {
    const newArray = [];
  
    for (let counter = 1; counter <= number; counter++) {
        newArray.push(counter);
    }
    return newArray;
}
