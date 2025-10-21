 class TodoApp {
            constructor() {
                this.todos = JSON.parse(localStorage.getItem('todos')) || [];
                this.currentFilter = 'all';
                this.initializeElements();
                this.bindEvents();
                this.render();
            }

            initializeElements() {
                this.newTodoInput = document.getElementById('new-todo');
                this.addBtn = document.getElementById('add-btn');
                this.listContainer = document.getElementById('list-container');
                this.totalTasks = document.getElementById('total-tasks');
                this.completedTasks = document.getElementById('completed-tasks');
                this.filterAll = document.getElementById('filter-all');
                this.filterActive = document.getElementById('filter-active');
                this.filterCompleted = document.getElementById('filter-completed');
                this.clearCompletedBtn = document.getElementById('clear-completed');
            }

            bindEvents() {
                // Add task events
                this.addBtn.addEventListener('click', () => this.addTodo());
                this.newTodoInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.addTodo();
                });

                // Filter events
                this.filterAll.addEventListener('click', () => this.setFilter('all'));
                this.filterActive.addEventListener('click', () => this.setFilter('active'));
                this.filterCompleted.addEventListener('click', () => this.setFilter('completed'));

                // Clear completed event
                this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
            }

            addTodo() {
                const text = this.newTodoInput.value.trim();
                if (text === '') {
                    this.showNotification('Please enter a task!', 'error');
                    return;
                }

                const todo = {
                    id: Date.now(),
                    text: text,
                    completed: false,
                    createdAt: new Date().toISOString()
                };

                this.todos.unshift(todo);
                this.newTodoInput.value = '';
                this.saveToLocalStorage();
                this.render();
                this.showNotification('Task added successfully!', 'success');
            }

            toggleTodo(id) {
                this.todos = this.todos.map(todo => 
                    todo.id === id ? { ...todo, completed: !todo.completed } : todo
                );
                this.saveToLocalStorage();
                this.render();
            }

            deleteTodo(id) {
                this.todos = this.todos.filter(todo => todo.id !== id);
                this.saveToLocalStorage();
                this.render();
                this.showNotification('Task deleted!', 'info');
            }

            setFilter(filter) {
                this.currentFilter = filter;
                
                // Update filter button styles
                [this.filterAll, this.filterActive, this.filterCompleted].forEach(btn => {
                    btn.classList.remove('bg-blue-500', 'text-white');
                    btn.classList.add('bg-gray-300', 'text-gray-700');
                });

                const activeButton = {
                    'all': this.filterAll,
                    'active': this.filterActive,
                    'completed': this.filterCompleted
                }[filter];

                activeButton.classList.remove('bg-gray-300', 'text-gray-700');
                activeButton.classList.add('bg-blue-500', 'text-white');

                this.render();
            }

            clearCompleted() {
                const completedCount = this.todos.filter(todo => todo.completed).length;
                this.todos = this.todos.filter(todo => !todo.completed);
                this.saveToLocalStorage();
                this.render();
                this.showNotification(`Cleared ${completedCount} completed tasks!`, 'info');
            }

            getFilteredTodos() {
                switch (this.currentFilter) {
                    case 'active':
                        return this.todos.filter(todo => !todo.completed);
                    case 'completed':
                        return this.todos.filter(todo => todo.completed);
                    default:
                        return this.todos;
                }
            }

            render() {
                const filteredTodos = this.getFilteredTodos();
                
                // Render todos
                this.listContainer.innerHTML = filteredTodos.map(todo => `
                    <li class="todo-item ${todo.completed ? 'completed' : ''} 
                        bg-gradient-to-r ${todo.completed ? 'from-green-500 to-emerald-600' : 'from-blue-500 to-purple-600'} 
                        text-white text-base list-none py-4 px-6 cursor-pointer select-none rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 active:scale-95 flex items-center justify-between group"
                        data-id="${todo.id}">
                        <span class="flex items-center space-x-3 flex-1">
                            <div class="check-box w-6 h-6 rounded-full border-2 ${todo.completed ? 'bg-white/20 border-white/30' : 'border-white/30'} flex items-center justify-center group-hover:border-white/50 transition-colors cursor-pointer">
                                ${todo.completed ? `
                                    <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                ` : ''}
                            </div>
                            <span class="${todo.completed ? 'line-through opacity-80' : ''}">${this.escapeHtml(todo.text)}</span>
                        </span>
                        <button class="delete-btn opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 hover:bg-white/20 rounded-lg">
                            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </li>
                `).join('');

                // Update stats
                const total = this.todos.length;
                const completed = this.todos.filter(todo => todo.completed).length;
                
                this.totalTasks.textContent = `${total} task${total !== 1 ? 's' : ''} total`;
                this.completedTasks.textContent = `${completed} completed`;

                // Show/hide clear completed button
                if (completed > 0) {
                    this.clearCompletedBtn.classList.remove('opacity-0', 'pointer-events-none');
                } else {
                    this.clearCompletedBtn.classList.add('opacity-0', 'pointer-events-none');
                }

                // Bind dynamic events
                this.bindTodoEvents();
            }

            bindTodoEvents() {
                // Toggle completion
                document.querySelectorAll('.check-box').forEach(box => {
                    box.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const li = e.target.closest('.todo-item');
                        const id = parseInt(li.dataset.id);
                        this.toggleTodo(id);
                    });
                });

                // Delete todo
                document.querySelectorAll('.delete-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const li = e.target.closest('.todo-item');
                        const id = parseInt(li.dataset.id);
                        this.deleteTodo(id);
                    });
                });

                // Edit on click (optional)
                document.querySelectorAll('.todo-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        if (!e.target.classList.contains('delete-btn') && !e.target.classList.contains('check-box')) {
                            const id = parseInt(item.dataset.id);
                            this.toggleTodo(id);
                        }
                    });
                });
            }

            saveToLocalStorage() {
                localStorage.setItem('todos', JSON.stringify(this.todos));
            }

            escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }

            showNotification(message, type = 'info') {
                // Create notification element
                const notification = document.createElement('div');
                notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg text-white transform transition-all duration-300 ${
                    type === 'error' ? 'bg-red-500' : 
                    type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`;
                notification.textContent = message;
                
                document.body.appendChild(notification);
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.style.opacity = '0';
                    notification.style.transform = 'translateX(100%)';
                    setTimeout(() => {
                        document.body.removeChild(notification);
                    }, 300);
                }, 3000);
            }
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new TodoApp();
        });