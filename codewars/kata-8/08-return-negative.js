// Return Negative
// 8 kyu | https://www.codewars.com/kata/55685cd7ad70877c23000102
//
// In this simple assignment you are given a number and have to make it negative. But maybe the number is already negative?
//
// ### Examples
//
// ```text
// Input:  1  =>  Output: -1
// Input: -5  =>  Output: -5
// Input:  0  =>  Output:  0
// ```
// ```javascript
// makeNegative(1);    // return -1
// makeNegative(-5);   // return -5
// makeNegative(0);    // return 0
// makeNegative(0.12); // return -0.12
// ```
//
// ### Notes
//
// - The number can be negative already, in which case no change is required.
// - Zero (0) is not checked for any specific sign. Negative zeros make no mathematical sense.

function makeNegative(num) {
    return num > 0 ? -num : num;
}
