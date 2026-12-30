let noteForm = document.getElementById('container_add_note')
let noteInput = document.getElementById('txt_add_note')
let notes = document.querySelector('.notes')

let counter = Number(localStorage.getItem('counter'))


for(let i = 1; i <= counter; i++)
{
    let key = `note${i}`
    let value = localStorage.getItem(key)

    console.log(key,value)
    if(value != null)
    {
        addNoteToDOM(key,value)

        let isChecked = localStorage.getItem(`note${i}_checked`) === 'true'
        let container = notes.querySelector(`[data-key="note${i}"]`)
        let checkbox = container.querySelector('.checkbox')
        checkbox.checked = isChecked
    }
}


noteForm.addEventListener('submit', function(e){
    e.preventDefault() 
    
    counter = counter + 1
    localStorage.setItem('counter', counter)

    let key = `note${counter}`
    let value = noteInput.value

    localStorage.setItem(key,value)

    addNoteToDOM(key, value)
})

notes.addEventListener('click', function(e){

    let container = e.target.closest('.container_new_note')
    
    if(e.target.classList.contains("btn_delete"))
    {
        let key = container.getAttribute('data-key')
        localStorage.removeItem(key)
        localStorage.removeItem(`${key}_checked`)
        
        container.remove()
    }
})


notes.addEventListener('change', function(e){

    let container = e.target.closest('.container_new_note')

    if(e.target.classList.contains("checkbox"))
    {
        let key = container.getAttribute('data-key')
        
        localStorage.setItem(`${key}_checked`, e.target.checked)
    }
})

function addNoteToDOM(key, noteName) {
    notes.insertAdjacentHTML('beforeend', `
            <div class="container_new_note" data-key="${key}">
                <input class="checkbox" type="checkbox">  

                <div class="note_name_display">${noteName}</div>

                <button class="btn_delete">Delete</button>
            </div>
    `);
}
