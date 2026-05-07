function filterEvenNumbers(numbers: number[]): number[] {
  let evenNumbers: number[] = numbers.filter((num) => num % 2 === 0);
  return evenNumbers;
}


function reverseString(str: string): string {
  const splitStr = str.split("");
  const reverseStr: string[] = [];

  for (let i = splitStr.length - 1; i >= 0; i--) {
    reverseStr.push(splitStr[i]);
  }
  return reverseStr.join("");
}

type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
  if (typeof value === "string") {
    return "String";
  } else if (typeof value === "number") {
    return "Number";
  }
  return "Unknown";
}



function getProperty<O, K extends keyof O>(obj: O, key: K): O[K] {
    return obj[key]
}



interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book):Book & { isRead: boolean }{
    return {
        ...book,
        isRead:true,
    }
}


class Person {
    name: string;
    age: number;
    constructor( name: string,  age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}



function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((value) => arr2.includes(value));
}