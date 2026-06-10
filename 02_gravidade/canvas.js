// Selecionando a tag canvas do HTML
const canvas = document.querySelector('canvas');

// Obtendo o contexto de renderização 2D do canvas
const ctx = canvas.getContext('2d');

const gravity = 1;
const friction = 0.59;

// Definindo a largura e altura do canvas para preencher toda a janela
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Redimensionando o canvas quando a janela for redimensionada
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    init();
});

const mouse = {
  x: innerWidth / 2,
  y: innerHeight / 2
}

window.addEventListener('mousemove', (event) => {
  mouse.x = event.clientX
  mouse.y = event.clientY
})

window.addEventListener('click', () => {
  init();
});

const colors = ['#2185C5', '#7ECEFD', '#dda743', '#FF7F66'];

// Função para gerar um número aleatório entre um intervalo
function randomIntFromRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Função para gerar uma cor aleatória a partir do array de cores
function randomColor(colors) {
    return colors[Math.floor(Math.random() * colors.length)];
}

// Objects
class Ball {
  constructor(x, y, radius, color, dy, dx) {
    this.x = x
    this.y = y
    this.dx = dx
    this.dy = dy
    this.radius = radius
    this.color = color
  }

  draw() {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false)
    ctx.fillStyle = this.color
    ctx.fill()
    ctx.closePath()
  }

  update() {
    if (this.y + this.radius + 1 > canvas.height) {
      // Simula o efeito de quicar, invertendo a direção do movimento vertical e aplicando o atrito
      this.dy = - this.dy * friction
    } else{
      // Aplica a gravidade, aumentando a velocidade vertical
      this.dy += gravity
    }

    if (this.x + this.radius + 1 > canvas.width || this.x - this.radius - 1 <= 0) {
      // Simula o efeito de quicar nas paredes laterais, invertendo a direção do movimento horizontal e aplicando o atrito
      this.dx = - this.dx * friction
    }

    this.x += this.dx
    this.y += this.dy
    this.draw()
  }
}

// Implementation

const numberOfBalls = 400
let ballArray = []
function init() {
  ballArray = []
  // Função que desenha as bolas
  for (let i = 0; i < numberOfBalls; i++) {
    const radius = randomIntFromRange(8, 30)
    const x = randomIntFromRange(radius, canvas.width - radius)
    const y = randomIntFromRange(0, canvas.height - radius)
    const dy = randomIntFromRange(-2, 2)
    const dx = randomIntFromRange(-2, 2)
    ballArray.push(new Ball(x, y, radius, randomColor(colors), dy, dx))
  }
}

// Animation Loop
function animate() {
  requestAnimationFrame(animate)
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  //ctx.fillText('HTML CANVAS BOILERPLATE', mouse.x, mouse.y)
  
  ballArray.forEach(ball => ball.update())
}

init()
animate()