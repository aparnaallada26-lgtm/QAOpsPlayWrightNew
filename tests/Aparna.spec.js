const {test, expect} = require('@playwright/test')

test("Count A and l in a name", async()=>{

    const name = "Aparna Allada";
    const aCount = name.match(/a/gi);
    console.log(aCount);

});