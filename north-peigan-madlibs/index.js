


function write()
{
        let Item = document.getElementById('Item').value;
        let City = document.getElementById('City').value;
let Creat = document.getElementById('Creat').value;
let Trans = document.getElementById('Trans').value;
let Life = document.getElementById('Life').value;
let Build = document.getElementById('Build').value;
let Mons = document.getElementById('Mons').value;
let Mons2 = document.getElementById('Mons2').value;
let Weap = document.getElementById('Weap').value;
let Trans2 = document.getElementById('Trans2').value;

let dude = document.querySelector("input[name='dude']:checked").value;

document.getElementById('Output').innerHTML = `In  ${City}, a ${dude} has to deliver a ${Item} it'll be a long journey but this delivery seems important and money is tight right now, weirdly enough along the way he encounters ${Creat} and ends up in an accident so he makes the trip on ${Trans} Going to the nearest ${Life} for help he ends up at ${Build} and discovers that the owners are ${Mons} and you end up in a brutal escape against them. Knowing he still has to deliver his package he journeys on foot still hoping to deliver this package and get help for the messes he left behind. As if things weren't hard enough the city seems to be overrun by ${Mons2} and They seem to be connected to the past location previously stopped at, this point going forward we need to find a weapon so we pick up a ${Weap} and find a ${Trans2} and push forward . `;



        console.log(Item);
}