//1
let months = {
  1: "იანვარი", 2: "თებერვალი", 3: "მარტი", 4: "აპრილი",
  5: "მაისი", 6: "ივნისი", 7: "ივლისი", 8: "აგვისტო",
  9: "სექტემბერი", 10: "ოქტომბერი", 11: "ნოემბერი", 12: "დეკემბერი"
};
console.log("7.1", months);

//2
let person = {
  სახელი: "ნატო",
  გვარი: "შონია",
  გენდერი: "მდედრობითი"
};
console.log("7.2", `${person.სახელი} ${person.გვარი} (${person.გენდერი})`);

//3
let now = new Date();
let date = {
  day: now.getDate(),
  month: now.getMonth() + 1,
  year: now.getFullYear()
};
console.log("7.3", `${date.day}/${date.month}/${date.year}`);

//4
let objFix = {
  "11key": "მნიშვნელობა1",
  "key-8": "მნიშვნელობა2",
  key4: "მნიშვნელობა3"
};
console.log("7.4", objFix);

//5 პასუხი: city10

//6
let products = {
  pr1: "ბანანი", pr2: "მარწყვი", pr3: "მსხალი",
  pr4: "მარწყვი", pr5: "ატამი", pr6: "საზამთრო", pr7: "მარწყვი"
};
for (let key in products) {
  if (products[key] === "მარწყვი") {
    products[key] = "ალუბალი";
  }
}
console.log("7.6", products);

//7
const car = {
  model: { manufacturer: "BMW", mark: "X6" },
  color: "black",
  is_left_hand_drive: false,
  number_of_doors: 5
};
console.log("7.7", car.model.manufacturer, car.color);

//8
car.color = "white";
car.is_left_hand_drive = true;
console.log("7.8", car);

//9
let obj2 = { a: 7, b: 8, c: 9 };
for (let key in obj2) {
  obj2[key] = obj2[key] ** 2;
}
console.log("7.9", obj2);

//10
const book = {
  title: "JavaScript: The Definitive Guide",
  author: "David Flanagan",
  publisher: "O'Reilly Media",
  year_of_publication: 2011
};
console.log("7.10 keys", Object.keys(book));
console.log("7.10 values", Object.values(book));

//11
const book1 = {
  title: "JavaScript: The Definitive Guide",
  author: "David Flanagan"
};
const year = { year_of_publication: 2011 };
const mergeBook = { ...book1, ...year };
console.log("7.11", mergeBook);

//12
const user = {
  userName: "superadmin",
  password: "Godzilla"
};
let { userName, password } = user;
console.log("7.12", userName, password);

//13
const canEnrollToCourse = (student) => student.paydVolum >= 1125;

//14
const getTotalAmount = (purchases) =>
  purchases.amountPaid.reduce((sum, num) => sum + num, 0);

//15
const getFullModelOfCar = (car) =>
  `${car.manufacturer.name} ${car.model}`;

//16
const getTotalPrice = (purchases) =>
  purchases.reduce((sum, item) => sum + item.price, 0);

//17
const getAveragePrice = (purchases) => {
  let total = purchases.reduce((sum, item) => sum + item.price, 0);
  return total / purchases.length;
};

//18
let product = {
  weight: 2,
  quantity: 5,
  price: 30,
  photo: "image.jpg"
};
console.log("7.18 keys", Object.keys(product));
console.log("7.18 values", Object.values(product));
for (let key in product) {
  console.log(key, product[key]);
}

//19
let person2 = {
  firstName: "ნათია",
  age: 30,
  sayHello() {
    console.log(`გამარჯობა ${this.firstName}`);
  }
};
person2.sayHello();

//20
let product2 = {
  weight: 2,
  quantity: 3,
  price: 50,
  photo: "image.jpg",
  onstock() {
    if (this.quantity === 0) {
      return "მარაგი ამოიწურა";
    } else {
      return `მარაგში არის ${this.quantity} პროდუქტი`;
    }
  }
};
console.log("7.20", product2.onstock());

//21
const student = {
  studentName: "პეტრე მგელაძე",
  paydVolum: 700
};

function changeProperty(key, value, obj) {
  obj[key] = value;
}

changeProperty("studentName", "როინი ვეკუა", student);
changeProperty("paydVolum", 900, student);

console.log("7.21", student);
