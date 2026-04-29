// default exports
const hello = require("./message")

// named exports
const {multiply, divide} = require("./calculator")

hello()
console.log(multiply(4, 3))
console.log(divide(15, 3))