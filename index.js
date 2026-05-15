var drums = document.querySelectorAll('.drum');
 
for(let i = 0; i<drums.length;i++){
    drums[i].addEventListener('click', function() {
        
    let buttonInnerHTML = this.innerHTML; 
    noise(buttonInnerHTML);

    this.classList.add('white_text');
    setTimeout(()=>{
        this.classList.remove('white_text');
    },200)

    })
};

document.addEventListener('keydown',function(event){

    noise(event.key);

    for(let i = 0; i < drums.length; i++){
        if (drums[i].innerHTML === event.key){
            drums[i].classList.add('white_text');

            setTimeout(() => {
                drums[i].classList.remove('white_text');
            }, 200);
        }
    }

})

function noise(key){
    switch (key) {
        case 'w':
            var tom1 = new Audio('./sounds/tom-1.mp3');
            tom1.play();                
            break;

        case 'a':
            var tom2 = new Audio('./sounds/tom-1.mp3');
            tom2.play();                
            break;

        case 's':
            var tom3 = new Audio('./sounds/tom-2.mp3');
            tom3.play();                
            break;

        case 'd':
            var tom4 = new Audio('./sounds/tom-3.mp3');
            tom4.play();                
            break;

        case 'j':
            var crash = new Audio('./sounds/crash.mp3');
            crash.play();                
            break;

        case 'k':
            var kick = new Audio('./sounds/kick-bass.mp3');
            kick.play();                
            break;

        case 'l':
            var snare = new Audio('./sounds/snare.mp3');
            snare.play();                
            break;
    
        default: console.log(drum_text)
            break;
    }
}

