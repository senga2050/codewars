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
               
         
