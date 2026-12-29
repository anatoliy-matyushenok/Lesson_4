const name: string = "Александр";

const text: string = `Я, ${name}, учу TYPESCRIPT`;

//Написать программу, которая выводит text в нижнем регистре с вашим именем, если имя не совпадает, то заменить его

//Решение
const yourName: string = "Анатолий";

if (name.includes(yourName)) {
  console.log(text.toLocaleLowerCase);
} else {
  const firstNameIndex = text.indexOf(name);
  const lastNameIndex = firstNameIndex + name.length;
  const lastTextAfterName = text.slice(lastNameIndex);
  const newText: string = text.slice(0, firstNameIndex).concat(yourName).concat(lastTextAfterName);
  console.log(newText.toLocaleLowerCase);
}
