const form1 = document.querySelector('.form1');

        form1.addEventListener('submit', event => {
            window.location.href="page2.html";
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
            .then(data => console.log(data))
            .catch(error => console.log(eroor));
        });