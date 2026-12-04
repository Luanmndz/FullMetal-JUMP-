// pegaa o gif do personagem e coloca em varival 
const edward = document.querySelector('.edward');

// pega a imagem do obstaculo
const pipe = document.querySelector('.pipe');

const nuvem = document.querySelector('.nuvens');

const inicio = document.querySelector('.inicio');

const gameover = document.querySelector('.caixa-gameover');

const restart = document.querySelector('.restart');

// funcao de animacao de pulo, quando ativado pelo keydown ele adiciona a class de jump do css
// e depois de um tempo definido pelo setTimeout ele remove essa class
const jump = () => {
    edward.classList.add('jump');

    setTimeout(() => {

        edward.classList.remove('jump');

    }, 600);
}
// loop para rodar o jogo enquanto nao encostar no boneco
const loop = setInterval(() => {

    // ve a posicao esquerda do obstaculo atravesz do offsetLeft, para calcular quando vai encostar no persoangem
    const pipePosition = pipe.offsetLeft;

//     // window.getComputedStyle(edward).bottom pega qualquer estilo css que foi aplicado
//     // no elemento que está entre parentesesm,depois eu coloco 
//     // . e o que eu quero pegar do css do elemento, isso por que nao existe um offsetBottom
//     // .replace('px', '') tira o px e coloca nada no lugar dele, otimiza o tempo tirando o px do numero
//     // mas ainda está como string, entao coloquei um + antes do window, que faz converter de string para numero, por isso precisei tirar o px
    const edwardPosition = +window.getComputedStyle(edward).bottom.replace('px', '')

//     console.log(edwardPosition);
    
//     // verifica se a posicao do obstaculo bateu na posicao do persoangem e verifica a altura do persoangemm
    if (pipePosition <= 20 && pipePosition > 0 && edwardPosition < 230  ) {

        // se o obstaculo encostar na posicao onde o personagem está, ele remove a animacao do obstaculo (pipe)
        pipe.style.animation = 'none';

        // coloca a posicao dele, na onde ele parou
        pipe.style.left = `${pipePosition}px`;

        edward.style.animation = 'none';
        edward.style.bottom = `${edwardPosition}px`;

        edward.src = './img/edward-game-over.gif';
        edward.style.width = '120px';
        edward.style.marginLeft = '15px';
        nuvem.style.display = 'none';
        edward.style.bottom = '140px';

        pipe.style.display = 'none';

        gameover.style.display = 'flex';
        
        restart.addEventListener('click', () => {
            window.location.replace("./index.html")
        })
                
        clearInterval(loop);
    };

}, 10);

// keydown ouve cada tecla teclada do teclado
document.addEventListener('keydown', jump);

function carregar(){
    // pipe.classList.remove('animepipe');
    // pipe.style.display = 'none';

    // nuvem.classList.remove('animenuvem');
    // nuvem.style.display = 'none';

    //  

    document.addEventListener('keydown' && 'click', () => {
        pipe.style.display = 'block';
        pipe.classList.add('animepipe');

        nuvem.style.display = 'block';
        nuvem.classList.add('animenuvem');

        edward.style.display = 'block';

        inicio.style.display = 'none';

       
    });

}
document.addEventListener('click', jump);

function carregar(){
    // pipe.classList.remove('animepipe');
    // pipe.style.display = 'none';

    // nuvem.classList.remove('animenuvem');
    // nuvem.style.display = 'none';

    //  

    document.addEventListener('keydown', () => {
        pipe.style.display = 'block';
        pipe.classList.add('animepipe');

        nuvem.style.display = 'block';
        nuvem.classList.add('animenuvem');

        edward.style.display = 'block';

        inicio.style.display = 'none';

       
    });
    document.addEventListener('click', () => {
        pipe.style.display = 'block';
        pipe.classList.add('animepipe');

        nuvem.style.display = 'block';
        nuvem.classList.add('animenuvem');

        edward.style.display = 'block';

        inicio.style.display = 'none';

       
    });

}

document.addEventListener('DOMContentLoaded', carregar)