// Problem 1:
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num: number) => num % 2 === 0);
};


// Problem 2:
const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};



// Problem 3:
type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
};



// Problem 4:
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};



// Problem 5:
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface BookWrithReadStatus extends Book {
  isRead: boolean;
}

const toggleReadStatus = (Book: Book): BookWrithReadStatus => {
  return {
    ...Book,
    isRead: true,
  };
};

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};


// Problem 6:
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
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


// Problem 7:
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter((num: number) => arr2.includes(num));
};


