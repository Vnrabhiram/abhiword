let para = document.getElementById('text');
let timer = document.getElementById('time');
let ans = document.getElementById('message');
let result = document.getElementById('result');
let count = 0;
let t;

function displaytext() {
    result.textContent = ''
    timer.textContent = 0;
    clearInterval(t);
    let options = {
        method: 'GET'
    };
    fetch('https://apis.ccbp.in/random-quote', options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            para.textContent = jsonData.content
        })
}

function submit() {
    clearInterval(t);
    timer.textContent = count;
    if (ans.value === para.textContent) {
        result.classList.add('green')
        result.textContent = 'You typed correct Sentence!!'
    } else {
        t = setInterval(function() {
            count++;
            timer.textContent = count;
        }, 1000)
        result.classList.remove('green')
        result.classList.add('red')
        result.textContent = 'You typed incorrect Sentence!!'
    }
}

function display() {
    ans.value = ''
    displaytext();
}

function submit1() {
    submit();
}

function timerset() {

    count = 0;
    t = setInterval(function() {
        count++;
        timer.textContent = count;
    }, 1000)
}