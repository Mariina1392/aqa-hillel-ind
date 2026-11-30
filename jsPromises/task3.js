const baseUrl = 'https://jsonplaceholder.typicode.com';

async function getTodoById(id) {
    try {
        const response = await fetch(`${baseUrl}/todos/${id}`);
        const todo = await response.json();
        return todo;
    } catch (error) {
        console.error('Error fetching todo:', error);
        throw error;
    }
}

async function getUserById(id) {
    try {
        const response = await fetch(`${baseUrl}/users/${id}`);
        const user = await response.json();
        return user;
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
}

Promise.all([getTodoById(1), getUserById(1)])
    .then(([todo, user]) => {
        console.log('Todo:', todo);
        console.log('User:', user);
    })
    .catch(error => {
        console.error('Error:', error);
    });

Promise.race([getTodoById(1), getUserById(1)])
    .then(result => {
        console.log('First resolved:', result);
    })
    .catch(error => {
        console.error('Error:', error);
    });
