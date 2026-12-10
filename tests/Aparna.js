// repetitive character count: A is displaying 4 times.
// A - 4
// l - 2

const n="Aparna Allada"

let aCount = 0;
let lCount = 0;



for(let i = 0; i<n.length; i++)
{
    const char = n[i].toLowerCase();
    if (char === 'a')
    {
        aCount++;
    }
    if(char == 'l')
    {

        lCount++;
    }
}
console.log("A count: ", aCount);
console.log("L count: ",lCount);
