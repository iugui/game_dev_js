const canvas = document.getElementById('my-canvas')

// Dimensionando o canvas
function resizeCanvas(){
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
}

resizeCanvas()

// Redimensionando o canvas
window.addEventListener('resize', function(event){
    resizeCanvas()

    init()
})

// Criando o contexto
const ctx = canvas.getContext('2d')

const gravidade = 2;

const botoes = {
    a : {pressionado: false},
    d : {pressionado: false}
}

class Player{
    constructor(x = 0, y = 0, width = 300, height = 300, color = 'red'){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.velocidadeX = 0;
        this.velocidadeY = 0;
    }

    draw(){
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }

    update(){

        this.draw()

        // GRAVIDADE (sempre afeta a velocidade)
        this.velocidadeY += gravidade

        // MOVIMENTO HORIZONTAL
        this.velocidadeX = 0

        if(botoes.a.pressionado && this.x > 0){
            this.velocidadeX = -5
        }

        if(botoes.d.pressionado){
            this.velocidadeX = 5
        }

        // APLICA MOVIMENTO
        this.x += this.velocidadeX
        this.y += this.velocidadeY

        // CHÃO
        if(this.y + this.height > canvas.height){
            this.y = canvas.height - this.height
            this.velocidadeY = 0
        }
    }
}

// Criando o jogador
const player = new Player(100,100,20,20);

// Desenhando o personagem
function init(){
    player.draw()
}

// Animação
function animate(){
    requestAnimationFrame(animate)
    ctx.clearRect(x=0, y=0, w = canvas.width, h = canvas.height)
    player.update()
}

init()
animate()

window.addEventListener('keydown', function(event){
    switch(event.key){
        case 'w':
             // só pula se estiver no chão (evita “double jump” infinito)
            if(player.y + player.height >= canvas.height){
                player.velocidadeY = -50
            }
            break;
        case 'a':
            botoes.a.pressionado = true;
            break;
        case 'd':
            botoes.d.pressionado = true;
            break;
    }
})

window.addEventListener('keyup', function(event){
    switch(event.key){
        case 'a':
            botoes.a.pressionado = false;
            break;
        case 'd':
            botoes.d.pressionado = false;
            break;
    }
})