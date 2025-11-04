/*  
    Password Strength Rules:
        - Minimum length should be 8 characters
        - At least one lowercase chaacter
        - At least one uppercase character
        - At least one special character ($!*%)
        - At least have one number

        Additional rules:
            - Should not contain name, email, birthday, ect.
            - should not be simple passwords (Password123, etc.)
    
    #Category:
     - Strong (5 or 4 rules met)
     - Medium (3 or 2 rules met)
     - Weak (only 1 met)

*/
function validatePassword(pwd) {
    
    //Check: Password is empty or null
    if(!pwd){
        //alert("Invalid input!");
        document.getElementById('invalid-alert').style.display = 'block'
        document.getElementById('length-check').innerText = '😠'
        document.getElementById('number-check').innerText = '😠'
        document.getElementById('special-check').innerText = '😠'
        document.getElementById('lowercase-check').innerText = '😠'
        document.getElementById('uppercase-check').innerText = '😠'
         document.getElementById('uppercase-container').classList.add('list-group-item-danger')
         document.getElementById('length-container').classList.add('list-group-item-danger')
         document.getElementById('number-container').classList.add('list-group-item-danger')
         document.getElementById('lowercase-container').classList.add('list-group-item-danger')
         document.getElementById('special-char-container').classList.add('list-group-item-danger')
        return
    }
    let score = 0
    //Check: minimum length should be 8 characters
    if(pwd.length >= 8){
        document.getElementById('length-check').innerText = '✅'
        document.getElementById('length-container').classList.add('list-group-item-success')
        score++
    } else{
        document.getElementById('length-check').innerText = '🚫'
        document.getElementById('length-container').classList.add('list-group-item-danger')
    }

    //Check: At least one number
    // Interate through each character of the password string
    let containsDigit = false
    for(let i = 0; i < pwd.length; i++){ 
        // Check whether the character is = any of the characters in digits
        if(!isNaN(Number(pwd[i]))){
            document.getElementById('number-check').innerText = '✅'
            document.getElementById('number-container').classList.add('list-group-item-success')
            score++
            containsDigit = true
            break
        }
    }
    if(!containsDigit){
        document.getElementById('number-check').innerText = '🚫'
        document.getElementById('number-container').classList.add('list-group-item-danger')
    }
    
    //Check: Special Characters
    const specialChar = ['!', '@', '#', '$', '%','^','&','*','+','-','_','=']
    let containsChar = false
    for(let i = 0; i < pwd.length; i++){ 
        // Check whether the character is = any of the characters in digits
        if(specialChar.includes(pwd[i])){
            document.getElementById('special-check').innerText = '✅'
            document.getElementById('special-char-container').classList.add('list-group-item-success')
            score++
            containsChar = true
            break
        }
    }
    if(!containsChar){
        document.getElementById('special-check').innerText = '🚫'
        document.getElementById('special-char-container').classList.add('list-group-item-danger')
    }

    //Check: Lowercase Characters
    // a: iterate through each character of the password string
    //b check whether the character is >='a' && <= 'z'
    let lowerCase = false
    for(let i = 0; i < pwd.length; i++){
        let char = pwd[i]
        if(char >= 'a' && char <= 'z'){
            document.getElementById('lowercase-check').innerText = '✅'
            document.getElementById('lowercase-container').classList.add('list-group-item-success')
            score++
            lowerCase = true
            break
        }
    }
    if(!lowerCase){
        document.getElementById('lowercase-check').innerText = '🚫'
        document.getElementById('lowercase-container').classList.add('list-group-item-danger')
    }

    //Check: Uppercase Characters
    let upperCase = false
    for(let i = 0; i < pwd.length; i++){
        let char = pwd[i]
        if(char >= 'A' && char <= 'Z'){
            document.getElementById('uppercase-check').innerText = '✅'
            document.getElementById('uppercase-container').classList.add('list-group-item-success')
            score++
            upperCase = true
            break
        }
    }
    if(!upperCase){
        document.getElementById('uppercase-check').innerText = '🚫'
        document.getElementById('uppercase-container').classList.add('list-group-item-danger')
    }
    
    if(score >= 5){
        document.getElementById('strong-pwd').style.display = 'block'
    } else if(score >= 3){
        document.getElementById('med-pwd').style.display = 'block'
    } else{
        document.getElementById('weak-pwd').style.display = 'block'
    }
}
const inputPassword = prompt("Enter your Password")
validatePassword(inputPassword)
console.log("If you can read this, you're cool 😎")
