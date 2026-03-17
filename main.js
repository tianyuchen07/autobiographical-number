import promptSync from "prompt-sync";
const prompt = promptSync();
function findNumOfDigit(arr, tar) { // method for finding the amount of digit n in given number
  return arr.join("").split(tar).length - 1;
}
function recursiveProcess(arr, prevArr) { //use of two arrays to facilitate both algorithms
  var boolean = true; // flagging variable
  for (var i = 0; i < arr.length; i++) { // loops through each element in the sequence
    var x = findNumOfDigit(prevArr, i);
    if (arr[i] != x) { // if the condition for digit n is not met, the digit is changed
      arr[i] = x;
      boolean = false; // the flagging variable is set to false, representing a change
    }
  } // loop terminates
  if (arr.length == 5) { // for the special case 5-digits
    prevArr = arr.slice(); // separates data-instance of two arrays, meaning that comparisons will be made between two sequences
  }
  if (!boolean) { // if a change was made in the sequence
    recursiveProcess(arr, prevArr); // initiate the function again to alter sequence again
  } else { // if no change was made in the sequence
    console.log(arr.join("")); // return the autobiographical sequence
  }
}
function defineArraySize(arr, num) { // creates an array of n length, where n is the number of digits
  for (var i = 0; i < num; i++) {
    arr.push(0); // sets all starting values to 0
  }
}
var size = prompt("Please enter the length of the number (1-10): ");
var arr = [];
defineArraySize(arr, size);
var prevArr = arr; // defines a second array in the same data-instance, meaning they are initially linked
try {
  recursiveProcess(arr, prevArr);
} catch (error) {
  console.log("this digit-count does not appear to have a solution") // cases of infinite recursion
}


