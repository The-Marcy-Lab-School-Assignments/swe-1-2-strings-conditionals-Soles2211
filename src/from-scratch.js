const measureRain = (inches) => {
  if (inches === 0) {
    return 'drought';
  } else if (inches < 2 && inches > 0) {
    return 'dry';
  } else if (inches < 4 && inches >=2) {
    return 'average';
  } else if (inches < 6 && inches >=4) {
    return 'rainy';
  } else if (inches >= 6) {
    return 'flood';
  }
};

const happyBirthdayPet = (breed, age) => {
  if (breed === 'snake') {
    return 'Hiss hiss!';
  } else if (breed === 'cat' && age < 5) {
    return 'Mew mew!';
  } else if (breed === 'cat' && age >= 5) {
    return 'Meow meow!';
  } else if (breed === 'dog' && age < 5) {
    return 'Arf arf!';
  } else if (breed === 'dog' && age >= 5 && age < 10) {
    return 'Woof woof!';
  } else if (breed === 'dog' && age >= 10) {
    return 'Boof!';
  } else {
    return 'Happy birthday!';
  }
};

const funTypes = (jsType) => {
  if (typeof jsType === "string") {
    return "That's just some text.";
  } else if (Number.isNaN(jsType) === true) {
    return "Well, now you're just showing off."
  } else if (typeof jsType === "number") {
    return "That's a good number."
  } else if (typeof jsType === "boolean") {
    return "To bool, or not to bool?"
  } else if (typeof jsType === "undefined") {
    return "Nothing, but I didn't set that."
  } else if (jsType === null) {
    return "Nothing, and I did set that."
  } else if (Array.isArray(jsType) === true) {
    return "I order you to be indexed."
  } else if (typeof jsType === "object") {
    return "Anybody got the key?"
  }
};

const rounder = (float, roundingSetting) => {
  if (roundingSetting === "up") {
    return Math.ceil(float);
  } else if (roundingSetting === "down") {
    return Math.floor(float);
  } else if (roundingSetting === "honest") {
    return Math.round(float);
  }
};

const formatName = (first, last) => {
  let name = `${first} ${last}`;
  let newFormat = '';
  for (let i = 0; i < name.length; i++) {
      if (name[i] === ' ') {
        newFormat += name[i] + name[i + 1].toUpperCase();
        i++;
      } else if (i === 0) {
        newFormat += name[i].toUpperCase();
      } else {
        newFormat += name[i].toLowerCase();
      }
    }
    return newFormat;
};

const extractDomain = (email) => {
  return email.substring(email.indexOf("@") + 1);
};

const startsWithVowel = (str) => {
  const pattern = /[aeiouAEIOU]/d;
  let result = (pattern.test(str[0]));
  if (result === true) {
    return true;
  } else {
    return false;
  }
};

const rotate = (str, num) => {
  let newStr = str[str.length - 1] + str.substring(0, str.length - 1);
  if (num === 0) {
    newStr = str;
  }
  for (let i = 1; i < num; i++) {
    newStr = newStr[newStr.length - 1] + newStr.substring(0, newStr.length - 1);
  }
  return newStr;
};

module.exports = {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
};
