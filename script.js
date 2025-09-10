const form1 = document.querySelector('.form1');
const output = document.getElementById('message');

        form1.addEventListener('submit', event => {
            window.location.href="page2.html";
            const mess = document.getElementById('message');
            const formdata = new FormData(form1);
            const data = Object.fromEntries(formdata);

            fetch('https://prelim-exam.onrender.com/signup', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(messages => {
            if (messages && messages.length > 0) {
                messages.forEach(message => {
                    const p = document.createElement('p');
                    p.textContent = message.text;
                    mess.appendChild(p);
                });
            } else {
                messageContainer.textContent = 'No messages available.';
            }
            })
            .catch(error => console.log(eroor));
        });