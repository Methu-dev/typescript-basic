// array, object

let bazarList: string[] = ["apple", "milk", "vejitable", "watermalon"]
bazarList.push("pinat");
// console.log(bazarList)
 

let mixarray: (string | number)[] = ["dheros", "badam", "chekhen", 12, 43, "ada"];
mixarray.pop()
// console.log(mixarray)

// triple 

let nameAndRoll: (string | number | null | undefined)[] = ["methu", 79, null]
nameAndRoll.push(undefined)
console.log(nameAndRoll)

let cuple: [string, string]= ["methu", "other persion"]
cuple.push("sandra")
// console.log(cuple)