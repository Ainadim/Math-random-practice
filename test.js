document.querySelector('#roll-button').addEventListener('click', function () {
    const math = Math.floor(Math.random() * 6) + 1
    console.log(math);
    document.querySelector('#dice').innerHTML = `${math}`

    add_Data_History(math)
})
let count = 0;
const add_Data_History = (math) => {
    const roll_History = document.querySelector('#roll-history')
    count++
    const li_Element = document.createElement('li')
    li_Element.innerHTML = `Roll ${count} : <span>${math}</span>`

    roll_History.appendChild(li_Element);

}