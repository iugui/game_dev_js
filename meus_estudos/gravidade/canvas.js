const canvas = document.getElementById('my-canvas')

// Dimensionando o canvas
canvas.width = window.innerWidth
canvas.height = window.innerHeight

// Redimensionando o canvas
window.addEventListener('resize', function(event){
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    init()
})

// Criando o contexto
const ctx = canvas.getContext('2d')

const gravidade = 3;

class Player{
    constructor(x = 0, y = 0, width = 300, height = 300, color = 'red'){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }

    draw(){
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height)
    }

    update(){
        this.draw()
        // Aplicando a gravidade enquanto o personagem não estiver no chão.
        if (this.y + this.height <= canvas.height){
            this.y += gravidade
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