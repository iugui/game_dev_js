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

