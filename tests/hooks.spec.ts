// Hooks - A special method which perfom a setup and tear down process.

// test.beforeAll(){...} - It will execute once before running any of the test cases
// test.beforeEach(){...} - It will run once before running each and every test cas
// pre-condition/common steps of all the test cases

// test(){...}

// test.afterEach(){...} - It will run once after running each and every test case - Close the browser

// test.afterAll(){...} - It will execute once after running all the test cases


import {test, expect} from '@playwright/test'

test.beforeAll(async ()=>{
    console.log("Before All");
})

test.beforeEach(async ()=>{
    console.log("Before Each");
})

test("Test1", async ()=>{
    console.log("Test1")
})

test("Test2", async ()=>{
    console.log("Test2")
})

test("Test3", async ()=>{
    console.log("Test3")
})


test.afterEach(async ()=>{
    console.log("After Each")
})

test.afterAll(async ()=>{
    console.log("After All")
})



