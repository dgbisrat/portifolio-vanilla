const toggle = document.querySelector('.sun-icon');


if(localStorage.getItem('mode') === 'dark'){
    document.body.classList.add('dark-theme');
}

toggle.addEventListener('click', function(){
    document.body.classList.toggle('dark-theme');

    if(document.body.classList.contains('dark-theme')){
       localStorage.setItem('mode', 'dark')

       toggle.src = 'iconss/sun.png'
    } else{
        localStorage.setItem('mode', 'light');

        toggle.src = 'iconss/moon.png'
    }
});

