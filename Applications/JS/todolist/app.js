const formAddTodo = document.querySelector('.form-add-todo')
const todosContainer = document.querySelector('.todos-container')
const inputSearchTodo = document.querySelector('.form-search input')

const addTodo = inputValue => {
  todosContainer.innerHTML += `
  <li
    class="list-group-item d-flex justify-content-between align-items-center" data-todo="${inputValue}"
    >
      <span>${inputValue}</span>
      <i class="far fa-trash-alt"  data-trash="${inputValue}"></i>
  </li> 
  `

  formAddTodo.reset()
}

const removeTodo = clickedElement => {
  const dataTrashValue = clickedElement
  const todo = document.querySelector(`[data-todo="${clickedElement}"]`)

  if (dataTrashValue) {
    todo.remove()
  }
}

formAddTodo.addEventListener('submit', event => {
  event.preventDefault()

  const inputValue = event.target.add.value
  addTodo(inputValue)
})

todosContainer.addEventListener('click', event => {
  const dataTrashValue = event.target.dataset.trash
  removeTodo(dataTrashValue)
})

const filterTodos = (todos, inputValue, returnMatchedTodos) =>
  todos.filter(todo => {
    const matchedTodo = todo.textContent.toLowerCase().includes(inputValue)
    return returnMatchedTodos ? matchedTodo : !matchedTodo
  })

const manipulateClasses = (todos, classToAdd, classToRemove) =>
  todos.forEach(todo => {
    todo.classList.add(classToAdd)
    todo.classList.remove(classToRemove)
  })

const hiddenTodos = (todos, inputValue) => {
  const hideTodo = filterTodos(todos, inputValue, false)
  manipulateClasses(hideTodo, 'hidden', 'd-flex')
}

const showTodos = (todos, inputValue) => {
  const showTodo = filterTodos(todos, inputValue, true)
  manipulateClasses(showTodo, 'd-flex', 'hidden')
}

inputSearchTodo.addEventListener('input', event => {
  const inputValue = event.target.value.trim()
  const todos = Array.from(todosContainer.children)

  hiddenTodos(todos, inputValue)
  showTodos(todos, inputValue)
})
