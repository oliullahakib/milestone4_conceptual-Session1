function findAddress(obj) {
    console.log(typeof obj.society)
    if (typeof obj.street === "undefined") {
        obj.street = "__"
    }
     if (typeof obj.house === "undefined") {
        obj.house = "__"
    }
    if (typeof obj.society === "undefined") {
        obj.society = "__"
    }

    return `${obj.street},${obj.house}, ${obj.society}`

}

let object = {street: 10,house: "15A",society: "Earth Perfect"}

console.log(findAddress(object));
