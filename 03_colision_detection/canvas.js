const canvas = document.querySelector('canvas');

// Obtendo o contexto de renderização 2D do canvas
const ctx = canvas.getContext('2d');

// Definindo a largura e altura do canvas para preencher toda a janela
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Redimensionando o canvas quando a janela for redimensionada
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const mouse = {
  x: innerWidth / 2,
  y: innerHeight / 2
}

window.addEventListener('mousemove', (event) => {
  mouse.x = event.clientX
  mouse.y = event.clientY
})

const colors = ['#2185C5', '#7ECEFD', '#dda743', '#FF7F66'];

// Função para gerar um número aleatório entre um intervalo
function randomIntFromRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Função para gerar uma cor aleatória a partir do array de cores
function randomColor(colors) {
    return colors[Math.floor(Math.random() * colors.length)];
}

// Função para calcular a distância entre dois pontos
function getDistance(x1, y1, x2, y2) {
  const xDistance = x2 - x1
  const yDistance = y2 - y1
  return Math.hypot(xDistance, yDistance)
}

class Circle {
  constructor(x, y, radius, color) {
    this.x = x
    this.y = y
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
    
    this.draw()
  }
}

// Implementation
let circle1;
let circle2;
function init() {
    circle1 = new Circle(500, 500, 100, 'black')
    circle2 = new Circle(400, 400, 30, 'red')
}

// Animation Loop
function animate() {
  requestAnimationFrame(animate)
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  circle2.x = mouse.x
  circle2.y = mouse.y

  circle1.update()
  circle2.update()

  if (getDistance(circle1.x, circle1.y, circle2.x, circle2.y) < circle1.radius + circle2.radius) {
    circle1.color = 'blue'
  } else {
    circle1.color = 'black'
  }
}

init();
animate();