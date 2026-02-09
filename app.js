const btn = document.querySelector('.btn');
const body = document.body;

btn.addEventListener('click', function () {

    body.classList.toggle('dark-theme');

    let className = body.className;

    if (className === 'light-theme') {
        this.textContent = 'Dark Theme';
        console.log('light theme');
    } else {
        this.textContent = 'Light Theme';
        console.log('dark theme');
    }

});
