const buttons= document.querySelectorAll('.button');
const body= document.querySelector('body');

buttons.forEach(function(button){
    console.dir(button);

    button.addEventListener('click',function(e){
        console.log(e);
        console.log(e.target);
        
        // if(e.target.id==='grey'){
        //     body.style.backgroundColor='grey';
        // }
        // if(e.target.id==='white'){
        //     body.style.backgroundColor='white';
        // }
        // if(e.target.id==='blue'){
        //     body.style.backgroundColor='blue';
        // }
        // if(e.target.id==='yellow'){
        //     body.style.backgroundColor='yellow';
        // }
        // if(e.target.id==='pink'){
        //     body.style.backgroundColor='pink';
        // }

        switch(e.target.id){
            case 'grey':
                body.style.backgroundColor='grey';
                break;
            case 'white':
                body.style.backgroundColor='white';
                break;
            case 'blue':
                body.style.backgroundColor='blue';
                break;
            case 'yellow':
                body.style.backgroundColor='yellow';
                break;
            case 'pink':
                body.style.backgroundColor='pink';
                break;
            default:
                console.log('unknown color');                
        }
    });
});
