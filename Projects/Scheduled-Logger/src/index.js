fetch('/logs')
    .then(res => res.text())
    .then(data => {
        document.body.innerHTML += `<pre>${data}</pre>`;
    });