import sum from "./sum.js";

// Multiple testing
describe("test for sum fnx",()=>{

    test("adds 2+2 equal to 4",()=>{
        expect(sum(2,2)).toBe(4);
     });
     test("adds 5+(-2) equal to 3",()=>{
        expect(sum(5,-2)).toBe(3);
     });
     test("adds 5+20 equal to 25",()=>{
        expect(sum(5,20)).toBe(25);
     });
})


// single testing

// test("adds 2+2 equal to 4",()=>{
//     expect(sum(2,2)).toBe(4);
// });