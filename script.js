

function isPalindrome(str) {

    const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, );
    //console.log(cleanedStr);
    const reversedStr = cleanedStr.split('').reverse().join('');
    //console.log(reversedStr);
    return cleanedStr === reversedStr;
}



function paindromeCheck() {
    const inputText = document.getElementById('input Text');
    const result = document.getElementById('result');


    if(isPalindrome(inputText.value)) {
        result.textContent = `"${inputText.value}" is a palindrome!`;
    } else {
        result.textContent = `"${inputText.value}" is not a palindrome.`;
    }
    result.classList.add('fadeIn');
    inputText.value = '';



}


document.getElementById('checkButton').
addEventListener('click', paindromeCheck);
