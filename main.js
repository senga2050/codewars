console.log('first kata: \n\n');

                                // 7 KYU: DESCENDING ORDER 

/*
Description:
Your task is to make a function that can take any non-negative integer as an argument and return it with its digits in descending order. Essentially, rearrange the digits to create the highest possible number.

Examples:
Input: 42145 Output: 54421

Input: 145263 Output: 654321

Input: 123456789 Output: 987654321

*/

function descendingOrder(n){
 let result= String(n).split('').sort((a,b)=>b-a).join('');
  return Number(result);
}
    
  console.log(descendingOrder(48363921103));
  console.log('next kata: \n\n');



                                        // 6 KYU: WHO LIKES IT?

/*
Description:
You probably know the "like" system from Facebook and other pages. People can "like" blog posts, pictures or other items. We want to create the text that should be displayed next to such an item.

Implement the function which takes an array containing the names of people that like an item. It must return the display text as shown in the examples:

[]                                -->  "no one likes this"
["Peter"]                         -->  "Peter likes this"
["Jacob", "Alex"]                 -->  "Jacob and Alex like this"
["Max", "John", "Mark"]           -->  "Max, John and Mark like this"
["Alex", "Jacob", "Mark", "Max"]  -->  "Alex, Jacob and 2 others like this"
*/

function likes(names) {
  if(names.length===0){
    return `no one likes this`;
  } else if(names.length===1) {
    return `${names[0]} likes this`;
    } else if(names.length===2){
      return `${names[0]} and ${names[1]} like this`;
    }else if(names.length===3){
      return `${names[0]}, ${names[1]} and ${names[2]} like this`;
    }else{
      return`${names[0]}, ${names[1]} and ${names.length - 2} others like this`;
    }
    
}

console.log(likes([]));
console.log(likes(["Peter"]));
console.log(likes(["Jacob", "Alex"]));
console.log(likes(["Max", "John", "Mark"]));
console.log(likes(["Alex", "Jacob", "Mark", "Max"]));

console.log('next kata: \n\n');

                                            // 6 KYU Array.diff
/*
Description:
Implement a function that computes the difference between two lists. The function should remove all occurrences of elements from the first list (a) that are present in the second list (b). The order of elements in the first list should be preserved in the result.

Examples
If a = [1, 2] and b = [1], the result should be [2].

If a = [1, 2, 2, 2, 3] and b = [2], the result should be [1, 3].
*/
       function arrayDiff(a, b) {
  let result=[];
  for(const item of a){
    if(!b.includes(item)){
      result.push(item);
    }
  }
  return result;
}
 console.log(arrayDiff([1, 2, 2, 2, 3], [2]));
 console.log('next kata: \n\n');
               
         


                                     // 7 kyu You're a square!
/*
Description:
A square of squares
You like building blocks. You especially like building blocks that are squares. And what you even like more, is to arrange them into a square of square building blocks!

However, sometimes, you can't arrange them into a square. Instead, you end up with an ordinary rectangle! Those blasted things! If you just had a way to know, whether you're currently working in vain… Wait! That's it! You just have to check if your number of building blocks is a perfect square.

Task
Given an integral number, determine if it's a square number:

In mathematics, a square number or perfect square is an integer that is the square of an integer; in other words, it is the product of some integer with itself.

The tests will always use some integral number, so don't worry about that in dynamic typed languages.

Examples
-1  =>  false
 0  =>  true
 3  =>  false
 4  =>  true
25  =>  true
26  =>  false

*/
let isSquare = function(n){
  return Number.isInteger(Math.sqrt(n))? true: false;
};
console.log(isSquare(-4));
console.log(isSquare(4));
 console.log('next kata: \n\n');

                                                  
                                                     // 7 kyu String ends with?

/*
Description:
Complete the solution so that it returns true if the first argument(string) passed in ends with the 2nd argument (also a string).

Examples:

Inputs: "abc", "bc"
Output: true

Inputs: "abc", "d"
Output: false
*/

function solution(str, ending){
  if(ending.length ===0) return true;
  let lastPart= ending.length;
  
  return str.slice(-lastPart) === ending? true: false;
}
console.log(solution("apple", "ple"));
 console.log('next kata: \n\n');




                                                   // 7 kyu Shortest Word
/*
Description:
Simple, given a string of words, return the length of the shortest word(s).

String will never be empty and you do not need to account for different data types.

*/

function findShort(s) {
  const words = s.split(" "); // Converting string into an array of words
  let shortest = words[0].length;

  for (const word of words) {
    if (word.length < shortest) {
      shortest = word.length; // Updating shortest when a smaller word is found from the array
    }
  }

  return shortest;
}

console.log(findShort("Teacher Kamali likes too much milk"));
console.log('next kata: \n\n');




                                      // 6 kyu Sum of Digits / Digital Root
/*
Description:
Digital root is the recursive sum of all the digits in a number.

Given n, take the sum of the digits of n. If that value has more than one digit, continue reducing in this way until a single-digit number is produced. The input will be a non-negative integer.

Examples
    16  -->  1 + 6 = 7
   942  -->  9 + 4 + 2 = 15  -->  1 + 5 = 6
132189  -->  1 + 3 + 2 + 1 + 8 + 9 = 24  -->  2 + 4 = 6
493193  -->  4 + 9 + 3 + 1 + 9 + 3 = 29  -->  2 + 9 = 11  -->  1 + 1 = 2
*/

function digitalRoot(n) {
  if(String(n).length < 2) return n;
  
  let summation = String(n).split('').reduce((acc, cur)=> acc + Number(cur),0);
  return digitalRoot(summation);
}
console.log(digitalRoot(47));
console.log('next kata: \n\n');


// 6 kyu Counting Duplicates
/*
Description:
Count the number of Duplicates
Write a function that will return the count of distinct case-insensitive alphabetic characters and numeric digits that occur more than once in the input string. The input string can be assumed to contain only alphabets (both uppercase and lowercase) and numeric digits.

Example
"abcde" -> 0 # no characters repeats more than once
"aabbcde" -> 2 # 'a' and 'b'
"aabBcde" -> 2 # 'a' occurs twice and 'b' twice (`b` and `B`)
"indivisibility" -> 1 # 'i' occurs six times
"Indivisibilities" -> 2 # 'i' occurs seven times and 's' occurs twice
"aA11" -> 2 # 'a' and '1'
"ABBA" -> 2 # 'A' and 'B' each occur twice
*/

function duplicateCount(text){
  let texts= text.toLowerCase().split('');
  
  let arrayOfDup=texts.filter(n=> texts.indexOf(n) !== texts.lastIndexOf(n));
 
 
 
  return new Set(arrayOfDup).size ;
}


console.log(duplicateCount("weRt131E"));
console.log('next kata: \n\n');

                                                   // 6 kyu Find the unique number
/*
escription:
There is an array with some numbers. All numbers are equal except for one. Try to find it!

findUniq([ 1, 1, 1, 2, 1, 1 ]) === 2
findUniq([ 0, 0, 0.55, 0, 0 ]) === 0.55
It’s guaranteed that array contains at least 3 numbers.
*/

function findUniq(arr) {
 return arr.filter(n=> arr.indexOf(n) === arr.lastIndexOf(n))[0];
}
console.log(findUniq([ 0, 0, 0.55, 0, 0 ]));
console.log('next kata: \n\n');


                                                    // 6 kyu Split Strings

/*
Description:
Complete the solution so that it splits the string into strings of two characters in a list/array (depending on the language you use). If the string contains an odd number of characters then it should replace the missing second character of the final pair with an underscore ('_').

Examples:

* 'abc' =>  ['ab', 'c_']
* 'abcdef' => ['ab', 'cd', 'ef']
*/
function solution(str){
   let result= [];
  for (let i=0; i<str.length; i+=2){
    let twos= str[i] + (str[i+1] || "_");
    result.push(twos)
  }
  return result;
}
console.log(solution("abcdefg"));