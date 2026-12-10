let value: any;
value = "saikiran";
value = 23;
value = "c";
console.log(value);

let newValue: unknown;
newValue = "choco";
value = 34;
value = "h";
console.log(newValue);

type info = {
  name: string;
  age: number;
};

function personInfo({ name, age }: info): string {
  return `Hello, im ${name} and im ${age} old..`;
}

function perInformation(data: info): unknown {
  return `hello, ${data.name} & you're ${data.age} old right?`;
}

console.log(personInfo({ name: "saikiran", age: 23 }));
console.log(perInformation({ name: "charanTej", age: 12 }));

let toolKit: {
  name: string;
  quantity: number;
  usedFor?: string;
};
toolKit = {
  name: "screw-driver",
  quantity: 2,
};

type chai = { name: string; cups: number };
let orderChai: chai = { name: "masala", cups: 2 };
let orderedItems = { name: "ginger", cups: 3, sugar: "2 cubes" };
orderChai = orderedItems;
console.log(orderChai);

type details = {
  username: string;
  password: number;
};
const res = (data: Partial<details>) => {
  console.log(`username: ${data.username} password: ${data.password}`);
};
res({ username: "maharshi" });

interface menu {
  dish: string;
  quantity: number | string;
  price: number;
}
function menuItems(itemInfo: Partial<menu>): unknown {
  return `ordered dish: ${itemInfo.dish} of quantity: ${itemInfo.quantity}, price: ${itemInfo.price}`;
}

console.log(menuItems({ dish: "chicken-biryani", quantity: 2, price: 250 }));

interface precription {
  pName: string;
  pAge: number;
  bGroup?: string;
  medicines?: string;
}

function pInfo(data: Required<precription>): void {
  console.log(`
        patient: ${data.pName},
        age: ${data.pAge},
        blood group: ${data.bGroup}
        medicines: ${data.medicines}`);
}

pInfo({
  pName: "saikiran",
  pAge: 23,
  bGroup: "O+ve",
  medicines: "multi vitamin",
});

type chaiInfo = {
  name: string;
  price: number;
  sugar: boolean;
};
const chai: Pick<chaiInfo, "name"> = {
  name: "elachi",
};
console.log("chai", chai);

// function main(name: string, age: number): number{
//   return name + age
// }
// console.log(main("hllo", 23)) //guess the o/p?

function main(info: {
  name?: string;
  age: number;
  gender?: string;
}): [number, string | undefined] {
  return [info.age, info.gender];
}
console.log(main({ age: 12, gender: "male" }));
