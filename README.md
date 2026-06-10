# Desenvolvimento de jogos com JavaScript

Esse repositório contém o meu estudo sobre o desenvolvimento de jogos com JavaScript.

Esse estudo é completamente baseado nos vídeos no canal Chris Courses.

Tópicos:

- Como desenhar usando JavaScript
- Gravidade
- Movimentação
- Scroll background
- Sprites (como plotar)

# 1 - Usando o canvas

Nós desenhamos na tela através do:

```html
<!-- index.html -->
<canvas></canvas>
```

É comum querermos que essa tag ocupe a tela inteira, a melhor maneira de fazer isso é com javascript.

```js
// Retorna a primeira tag <canvas> que for encontrada na página
var canvas = document.querySelector('canvas')

// Redimensionando
canvas.width = window.innerWidth
canvas.height = window.innerHeight

// Adiciona um ouvinte de evento para redimensionar o canvas quando a janela for redimensionada
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
```

Para de fato desenhar nós precisamos criar um contexto, é através desse objeto que manipulas de fato o canvas.

```js
var ctx = canvas.getContext('2d')
```

Agora que temos o contexto podemos desenhar diversas formas nele, por exemplo, retangulos:

```js
ctx.fillRect(x = 100, y = 50, w = 200, h = 300)
```

O arquivo completo até o momento fica assim:

```js
var canvas = document.querySelector('canvas');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var ctx = canvas.getContext('2d');

ctx.fillRect(x=100, y=100, w = 200, h = 300);

ctx.fillRect(x=400, y=100, w = 200, h = 300);

ctx.fillRect(x=700, y=100, w = 200, h = 300);
```

## 1.1 - Criando objetos no canvas

**Criando uma linha**

```js
ctx.beginPath();
// Inicio da linha
ctx.moveTo(x = 100, y = 500);
// Fim da linha
ctx.lineTo(x = 300, y = 500);
// Define a cor
ctx.strokeStyle = 'red';
// Define a espessura
ctx.lineWidth = 5;
// Desenha a linha
ctx.stroke();
```

Nós podemos ainda ir emendando linhas, basta ir adicionando mais lineTo

```js
ctx.beginPath();
// Inicio da linha
ctx.moveTo(x = 100, y = 500);
// Fim da linha
ctx.lineTo(x = 300, y = 500);
ctx.lineTo(x = 500, y = 700);
// Define a cor
ctx.strokeStyle = 'red';
// Define a espessura
ctx.lineWidth = 5;
// Desenha a linha
ctx.stroke();
```

**Criando um retangulo**

```js
// Retangulo 1
ctx.fillStyle = 'blue';
ctx.fillRect(x=100, y=100, w = 200, h = 300);

// Retangulo 2
ctx.fillStyle = 'red';
ctx.fillRect(x=400, y=100, w = 200, h = 300);

// Retangulo 3
ctx.fillStyle = 'green';
ctx.fillRect(x=700, y=100, w = 200, h = 300);
```

**Criando um circulo:**

```js
ctx.beginPath();
// Define o centro do círculo
ctx.arc(x = 500, y = 500, r = 50, startAngle = 0, endAngle = Math.PI * 2);
// Define a cor
ctx.fillStyle = 'yellow';
// Desenha o círculo
ctx.fill();
```

## 1.2 - Usando loops para criar várias imagens de uma vez

```js
for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(
        x = Math.random() * canvas.width, 
        y = Math.random() * canvas.height, 
        r = 50, 
        startAngle = 0, 
        endAngle = Math.PI * 2
    );

    // Criando uma cor aleatória
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);
    let randomColor = `rgb(${red}, ${green}, ${blue})`;
    ctx.fillStyle = randomColor;

    ctx.fill();
}
```

## 1.3 - Otimizando a criação de objetos funções construtoras

Em vez de ficar repetindo código toda vez que quisermos criar um objeto, podemos criar uma classe reutilizável.

```js
const canvas = document.getElementById('myCanvas');

const ctx = canvas.getContext('2d');

// Set canvas dimensions
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function Circle(x, y, radius, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
}

// Create a new circle
const myCircle = new Circle(200, 200, 50, 'blue');
const myCircle2 = new Circle(400, 200, 50, 'red');
```

Então toda vez que quisermos criar um novo círculo basta chamarmos a função Circle.

## 1.4 - Criando animações

Para criar animações podemos usar a função requestAnimationFrame() que basicamente cria um loop infinito.

```js
function animate() {
    requestAnimationFrame(animate);
    // Limpa o canvas a cada frame para evitar que os círculos se sobreponham
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    // Faça algo aqui
}

animate()
```

## 1.5 - Exemplo completo de animação

Criando vários círculos aleatórios

```js
var canvas = document.querySelector('canvas');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var ctx = canvas.getContext('2d');

function Circle(x, y, radius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
    this.draw = function() {
        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y, 
            this.radius, 
            startAngle = 0, 
            endAngle = Math.PI * 2,
            anticlockwise = false
        );
        ctx.stroke()
    }

    this.update = function() {
        if (this.x+this.radius > canvas.width || this.x-this.radius < 0) {
            this.dx = -this.dx; // Inverte a direção do movimento do círculo
        }

        if (this.y+this.radius > canvas.height || this.y-this.radius < 0) {
            this.dy = -this.dy; // Inverte a direção vertical do círculo
        }

        this.x += this.dx; // Move o círculo para a direita a cada frame
        this.y += this.dy; // Move o círculo para baixo a cada frame

        this.draw(); // Desenha o círculo no canvas
    }
}

var x = Math.random() * canvas.width ; // Posição inicial do círculo
var y = Math.random() * canvas.height // Posição vertical do círculo
var dx = (Math.random() - 0.5) * 8; // Velocidade de movimento do círculo
var dy =  (Math.random() - 0.5) * 8; // Velocidade vertical do círculo (não será usada neste exemplo)
var radius = 30; // Raio do círculo

var circle = new Circle(200, 200, 30, 3, 3); // Cria um círculo com posição inicial (200, 200), raio 30 e velocidade (3, 3)

var circles = []; // Array para armazenar os círculos

// Cria 100 círculos com posições e velocidades aleatórias
for (let i = 0; i < 100; i++) {
    var x = Math.random() * (canvas.width - 2 * radius) + radius; // Garante que o círculo não comece muito próximo das bordas do canvas
    var y = Math.random() * (canvas.height - 2 * radius) + radius; // Garante que o círculo não comece muito próximo das bordas do canvas
    var dx = (Math.random() - 0.5) * 8;
    var dy = (Math.random() - 0.5) * 8;
    var radius = 30;

    var circle = new Circle(x, y, radius, dx, dy);
    circles.push(circle);
}

function animate() {
    requestAnimationFrame(animate);
    // Limpa o canvas a cada frame para evitar que os círculos se sobreponham
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < circles.length; i++) {
        circles[i].update();
    }
}


animate();
```

## 1.6 - Interatividade

```js
var canvas = document.querySelector('canvas');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var ctx = canvas.getContext('2d');

var mouse = {
    x: undefined,
    y: undefined
};

var maxRadius = 40; // Raio máximo que o círculo pode atingir quando o mouse estiver próximo
// var minRadius = 2; // Raio mínimo do círculo (tamanho original)

var colorArray = [
    '#2C3E50',
    '#E74C3C',
    '#ECF0F1',
    '#3498DB',
    '#2980B9'
];

// Adiciona um ouvinte de evento para redimensionar o canvas quando a janela for redimensionada
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    init(); // Recria os círculos para se ajustarem ao novo tamanho do canvas
});

window.addEventListener('mousemove', function(event) {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    // console.log('Mouse movido para: (' + mouse.x + ', ' + mouse.y + ')');
});

function Circle(x, y, radius, dx, dy) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = dx;
    this.dy = dy;
    this.color = colorArray[Math.floor(Math.random() * colorArray.length)];
    this.minRadius = radius; // Armazena o raio original do círculo para que ele possa retornar a esse tamanho quando o mouse não estiver próximo

    this.draw = function() {
        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y, 
            this.radius, 
            startAngle = 0, 
            endAngle = Math.PI * 2,
            anticlockwise = false
        );
        ctx.fillStyle = this.color; // Define a cor de preenchimento do círculo
        ctx.fill();
        ctx.stroke()
    }

    this.update = function() {
        if (this.x+this.radius > canvas.width || this.x-this.radius < 0) {
            this.dx = -this.dx; // Inverte a direção do movimento do círculo
        }

        if (this.y+this.radius > canvas.height || this.y-this.radius < 0) {
            this.dy = -this.dy; // Inverte a direção vertical do círculo
        }

        this.x += this.dx; // Move o círculo para a direita a cada frame
        this.y += this.dy; // Move o círculo para baixo a cada frame

        // Interatividade com o mouse: se o mouse estiver próximo do círculo, aumente seu raio
        if (mouse.x - this.x < 50 && mouse.x - this.x > -50 && mouse.y - this.y < 50 && mouse.y - this.y > -50) {
            if (this.radius < maxRadius) {
                this.radius = this.radius + 10; // Aumenta o raio do círculo em 1 a cada frame enquanto o mouse estiver próximo
            }
        } else if (this.radius > this.minRadius) { // Se o mouse não estiver próximo, reduza o raio do círculo de volta ao tamanho original
            this.radius--;
        }

        this.draw(); // Desenha o círculo no canvas
    }
}

var x = Math.random() * canvas.width ; // Posição inicial do círculo
var y = Math.random() * canvas.height // Posição vertical do círculo
var dx = (Math.random() - 0.5) * 8; // Velocidade de movimento do círculo
var dy =  (Math.random() - 0.5) * 8; // Velocidade vertical do círculo (não será usada neste exemplo)
var radius = 30; // Raio do círculo

var circle = new Circle(200, 200, 30, 3, 3); // Cria um círculo com posição inicial (200, 200), raio 30 e velocidade (3, 3)

var circles = []; // Array para armazenar os círculos

// Cria 100 círculos com posições e velocidades aleatórias
var quantidadeCirculos = 1000;
for (let i = 0; i < quantidadeCirculos; i++) {
    var x = Math.random() * (canvas.width - 2 * radius) + radius; // Garante que o círculo não comece muito próximo das bordas do canvas
    var y = Math.random() * (canvas.height - 2 * radius) + radius; // Garante que o círculo não comece muito próximo das bordas do canvas
    var dx = (Math.random() - 0.5) * 8;
    var dy = (Math.random() - 0.5) * 8;
    var radius = Math.random() * 3 + 1; // Raio aleatório entre 1 e 4

    var circle = new Circle(x, y, radius, dx, dy);
    circles.push(circle);
}

function init() {
    circles = []; // Limpa o array de círculos para evitar que eles se acumulem quando a janela for redimensionada
    for (let i = 0; i < quantidadeCirculos; i++) {
        var x = Math.random() * (canvas.width - 2 * radius) + radius;
        var y = Math.random() * (canvas.height - 2 * radius) + radius;
        var dx = (Math.random() - 0.5) * 8;
        var dy = (Math.random() - 0.5) * 8;
        var radius = Math.random() * 3 + 1; // Raio aleatório entre 1 e 4

        var circle = new Circle(x, y, radius, dx, dy);
        circles.push(circle);
    }
}

function animate() {
    requestAnimationFrame(animate);
    // Limpa o canvas a cada frame para evitar que os círculos se sobreponham
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < circles.length; i++) {
        circles[i].update();
    }
}


animate();
```

## 1.7 - Criando gravidade

```js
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
```

## 1.8 - colision detection
