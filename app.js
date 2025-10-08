var firstName = prompt('enter first name');
var lastName = prompt('enter last name');

console.log('Welcom Mr. ' + firstName + ' ' + lastName);

var favPhone = prompt ('your favourit phone');

var lenthOfUserinput = favPhone.length;

console.log(favPhone);
console.log(lenthOfUserinput);


var country = 'pakistan';

var tyPe = typeof country;
console.log(tyPe)

var indexOfN =country.indexOf('n');

console.log('index of n is ' + indexOfN);

var h_world = 'hello world';

for(var i = h_world.length -1 ; i >= 0 ; i--){
    if(h_world[i]=== 'l') {
        console.log('last index of l is ' + i);
        break;
    }
}

var lastindex = h_world.lastIndexOf ('l');
console.log('last index of l is ' + lastindex);
var typeofvar = typeof h_world
console.log(typeofvar + ' : ' + h_world);

var countryType =typeof country;
var index3 = country[3];

console.log(countryType);
console.log(index3);


var city = 'hyderabad';

var nameChange = city.replace ('hyder', 'Islam');

console.log('city name before ' + city)
console.log( 'city name after ' + nameChange)



var message = '“Ali and Sami are best friends. They play cricket and football together.';

var newMassage = message.replaceAll('and' , '&');
console.log('message with and :  ' + message)

console.log( 'message  with &  : '  + newMassage)

var number = 472;

var stringNum = number.toString()

console.log(number)
console.log('type  ' + typeof number)
console.log('type  ' + typeof stringNum)

var fruit = prompt('enter to convert to uppercase')
var upperCase = fruit.toUpperCase ();

console.log(upperCase);
