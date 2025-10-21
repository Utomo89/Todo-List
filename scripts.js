       class TodoApp {
            constructor() {
                this.todos = JSON.parse(localStorage.getItem('todos')) || [];
                this.currentFilter = 'all';
                this.currentTheme = localStorage.getItem('theme') || 'light';
                this.initializeElements();
                this.bindEvents();
                this.applyTheme(this.currentTheme);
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
                this.themeButtons = document.querySelectorAll('.theme-btn');
                this.body = document.getElementById('body');
                this.todoApp = document.getElementById('todo-app');
                this.header = document.getElementById('header');
                this.todoInput = document.getElementById('todo-input');
                this.addButton = document.getElementById('add-button');
                this.content = document.getElementById('content');
                this.stats = document.getElementById('stats');
                this.filters = document.getElementById('filters');
                this.clearSection = document.getElementById('clear-section');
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

                // Theme events
                this.themeButtons.forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const theme = e.currentTarget.dataset.theme;
                        this.applyTheme(theme);
                    });
                });
            }

            applyTheme(theme) {
                this.currentTheme = theme;
                localStorage.setItem('theme', theme);

                // Remove all theme classes
                this.body.className = this.body.className.replace(/\btheme-\w+\b/g, '');
                this.todoApp.className = this.todoApp.className.replace(/\btheme-\w+\b/g, '');
                
                // Apply new theme
                this.body.classList.add(`theme-${theme}`);
                this.todoApp.classList.add(`theme-${theme}`);

                // Update theme based on selection
                this.updateThemeStyles(theme);
                
                // Update active theme button
                this.themeButtons.forEach(btn => {
                    btn.classList.remove('ring-2', 'ring-white', 'ring-offset-2');
                    if (btn.dataset.theme === theme) {
                        btn.classList.add('ring-2', 'ring-white', 'ring-offset-2');
                    }
                });

                this.showNotification(`Theme changed to ${theme.charAt(0).toUpperCase() + theme.slice(1)}!`, 'info');
            }

            updateThemeStyles(theme) {
                const themes = {
                    light: {
                        body: 'bg-gradient-to-br from-blue-50 to-purple-100',
                        app: 'bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200',
                        header: 'bg-white',
                        input: 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-100',
                        button: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700',
                        stats: 'text-gray-500 border-gray-200/50',
                        filterActive: 'bg-blue-500 text-white',
                        filterInactive: 'bg-gray-300 text-gray-700'
                    },
                    dark: {
                        body: 'bg-gradient-to-br from-gray-900 to-gray-800',
                        app: 'bg-gradient-to-br from-gray-800 to-gray-700 border border-gray-600',
                        header: 'bg-gray-700',
                        input: 'bg-gray-600 border-gray-500 text-white placeholder-gray-300 focus:border-blue-400 focus:ring-blue-900',
                        button: 'bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800',
                        stats: 'text-gray-300 border-gray-600/50',
                        filterActive: 'bg-blue-600 text-white',
                        filterInactive: 'bg-gray-600 text-gray-300'
                    },
                    sunset: {
                        body: 'bg-gradient-to-br from-orange-100 to-pink-200',
                        app: 'bg-gradient-to-br from-orange-50 to-pink-100 border border-orange-200',
                        header: 'bg-white',
                        input: 'bg-orange-50 border-orange-200 text-gray-800 placeholder-orange-400 focus:border-orange-500 focus:ring-orange-100',
                        button: 'bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700',
                        stats: 'text-orange-600 border-orange-200/50',
                        filterActive: 'bg-orange-500 text-white',
                        filterInactive: 'bg-orange-200 text-orange-700'
                    },
                    forest: {
                        body: 'bg-gradient-to-br from-green-50 to-emerald-100',
                        app: 'bg-gradient-to-br from-green-50 to-emerald-100 border border-green-200',
                        header: 'bg-white',
                        input: 'bg-green-50 border-green-200 text-gray-800 placeholder-green-400 focus:border-green-500 focus:ring-green-100',
                        button: 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700',
                        stats: 'text-green-600 border-green-200/50',
                        filterActive: 'bg-green-500 text-white',
                        filterInactive: 'bg-green-200 text-green-700'
                    },
                    ocean: {
                        body: 'bg-gradient-to-br from-cyan-50 to-blue-100',
                        app: 'bg-gradient-to-br from-cyan-50 to-blue-100 border border-cyan-200',
                        header: 'bg-white',
                        input: 'bg-cyan-50 border-cyan-200 text-gray-800 placeholder-cyan-400 focus:border-cyan-500 focus:ring-cyan-100',
                        button: 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700',
                        stats: 'text-cyan-600 border-cyan-200/50',
                        filterActive: 'bg-cyan-500 text-white',
                        filterInactive: 'bg-cyan-200 text-cyan-700'
                    }
                };

                const style = themes[theme];

                // Apply styles
                this.body.className = `theme-transition min-h-screen py-8 ${style.body}`;
                this.todoApp.className = `todo-app max-w-md rounded-2xl overflow-hidden shadow-2xl mx-auto theme-transition ${style.app}`;
                this.header.className = `header p-6 flex items-center space-x-3 rounded-t-2xl theme-transition ${style.header}`;
                this.todoInput.className = `w-full p-4 pr-12 border-2 rounded-xl focus:ring-4 transition-all duration-300 theme-transition ${style.input}`;
                this.addButton.className = `add-btn text-white font-semibold py-4 px-6 rounded-xl cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 active:scale-95 flex items-center space-x-2 theme-transition ${style.button}`;
                this.stats.className = `mt-6 pt-4 border-t flex justify-between text-sm theme-transition ${style.stats}`;

                // Update filter buttons
                const activeFilterBtn = this.getActiveFilterButton();
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    if (btn === activeFilterBtn) {
                        btn.className = `filter-btn px-3 py-1 rounded-lg text-sm transition-all duration-200 ${style.filterActive}`;
                    } else {
                        btn.className = `filter-btn px-3 py-1 rounded-lg text-sm transition-all duration-200 ${style.filterInactive}`;
                    }
                });
            }

            getActiveFilterButton() {
                switch (this.currentFilter) {
                    case 'all': return this.filterAll;
                    case 'active': return this.filterActive;
                    case 'completed': return this.filterCompleted;
                    default: return this.filterAll;
                }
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
                this.render();
                this.updateThemeStyles(this.currentTheme); // Re-apply theme to update filter buttons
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

                // Update filter button styles
                const activeButton = this.getActiveFilterButton();
                const inactiveButtons = [this.filterAll, this.filterActive, this.filterCompleted].filter(btn => btn !== activeButton);
                
                const themeStyles = this.getCurrentThemeStyles();
                activeButton.className = `filter-btn px-3 py-1 rounded-lg text-sm transition-all duration-200 ${themeStyles.filterActive}`;
                inactiveButtons.forEach(btn => {
                    btn.className = `filter-btn px-3 py-1 rounded-lg text-sm transition-all duration-200 ${themeStyles.filterInactive}`;
                });

                // Bind dynamic events
                this.bindTodoEvents();
            }

            getCurrentThemeStyles() {
                const themes = {
                    light: {
                        filterActive: 'bg-blue-500 text-white',
                        filterInactive: 'bg-gray-300 text-gray-700'
                    },
                    dark: {
                        filterActive: 'bg-blue-600 text-white',
                        filterInactive: 'bg-gray-600 text-gray-300'
                    },
                    sunset: {
                        filterActive: 'bg-orange-500 text-white',
                        filterInactive: 'bg-orange-200 text-orange-700'
                    },
                    forest: {
                        filterActive: 'bg-green-500 text-white',
                        filterInactive: 'bg-green-200 text-green-700'
                    },
                    ocean: {
                        filterActive: 'bg-cyan-500 text-white',
                        filterInactive: 'bg-cyan-200 text-cyan-700'
                    }
                };
                return themes[this.currentTheme] || themes.light;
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
                notification.className = `fixed top-4 left-1/2 transform -translate-x-1/2 p-4 rounded-lg shadow-lg text-white transform transition-all duration-300 z-50 ${
                    type === 'error' ? 'bg-red-500' : 
                    type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`;
                notification.textContent = message;
                
                document.body.appendChild(notification);
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.style.opacity = '0';
                    notification.style.transform = 'translate(-50%, -100%)';
                    setTimeout(() => {
                        if (notification.parentNode) {
                            document.body.removeChild(notification);
                        }
                    }, 300);
                }, 3000);
            }
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            new TodoApp();
        });