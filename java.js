let todos = [];
  const input = document.getElementById('todoInput');
  const addBtn = document.getElementById('addBtn');
  const list = document.getElementById('todolist')



  
  

  
  addBtn.addEventListener('click', addTodo);

  
  input.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') addTodo();
  });

  function addTodo() {
    const todotext = input.value.trim();
    if (todotext) {
      todos.push({ text: todotext, completed: false });
      input.value = '';
      renderTodos();
    }
  }

  function renderTodos() {
      console.log(todos);

    list.innerHTML = '';
    todos.forEach((todo, index) => {
      const li = document.createElement('li');
      li.textContent = todo.text; 
      li.className = todo.completed ? 'completed' : '';
      li.addEventListener('click', () => toggleComplete(index));

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', (e) => {
        deleteTodo(index);
      });

      li.appendChild(deleteBtn);
      list.appendChild(li);
      
    });
  }

  function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
  }

  function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
  }

