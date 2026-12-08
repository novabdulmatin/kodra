const test = require("node:test");
const assert = require("node:assert/strict");
const { add, multiply } = require("../index");
test("add", () => assert.equal(add(2, 3), 5));
test("multiply", () => assert.equal(multiply(3, 4), 12));
