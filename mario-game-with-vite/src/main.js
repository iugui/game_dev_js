import platform from './assets/platform.png'
import hills from './assets/hills.png'
import background from './assets/background.png'
import platformSmallTall from './assets/platformSmallTall.png'
import spriteRunLeft from './assets/spriteRunLeft.png'
import spriteRunRight from './assets/spriteRunRight.png'
import spriteStandLeft from './assets/spriteStandLeft.png'
import spriteStandRight from './assets/spriteStandRight.png'


const canvas = document.querySelector('canvas')

const ctx = canvas.getContext('2d')

function resizeCanvas(){
    //canvas.width = window.innerWidth
    //canvas.height = window.innerHeight
    canvas.width = 1024
    canvas.height = 576
}

resizeCanvas()

window.addEventListener('resize', function(event){
    resizeCanvas()
})


const gravity = 0.5

class Platform {
    constructor({x,y, image}){
        this.position = {
            x: x,
            y: y
        }
        this.image = image
        this.width = image.width
        this.height = image.height
        
    }
    /*
    draw(){
        ctx.beginPath()
        ctx.fillStyle = 'blue'
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height)
        ctx.closePath()
    }
    */
    draw(){
        ctx.drawImage(this.image, this.position.x, this.position.y)
    }
}

class GenericObject {
    constructor({x,y, image}){
        this.position = {
            x: x,
            y: y
        }
        this.image = image
        this.width = image.width
        this.height = image.height
        
    }

    draw(){
        ctx.drawImage(this.image, this.position.x, this.position.y)
    }
}

class Player{
    constructor(){
        this.speed = 10
        this.position = {
            x: 100,
            y: 100,
        };
        this.velocity = {
            x: 0,
            y: 0
        }
        this.width = 67;
        this.height = 150;
        this.image = createImage(spriteStandRight)
        this.frames = 0
        this.sprites = {
            stand: {
                right: createImage(spriteStandRight)
            },
            run: {
                right: createImage(spriteRunRight)
            }
        }
    }

    // Methods
    draw() {
        ctx.beginPath()
        //ctx.fillStyle = 'red'
        ctx.drawImage(
            this.image, 
            177 * this.frames, 0, 177, 400, // linha para atualizar os sprites
            this.position.x, 
            this.position.y, 
            this.width, this.height
        )
        //ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        ctx.closePath()
    }

    update(){
        this.frames++
        if (this.frames > 28){
            this.frames = 0
        }
        this.draw()
        this.position.y += this.velocity.y
        this.position.x += this.velocity.x
        if (this.position.y + this.height + this.velocity.y <= canvas.height){
            this.velocity.y += gravity
        } else {
            // Esse código faz o objeto parar quando encosta no chão.
            //this.velocity.y = 0
        }
        
    }
}

function createImage(imageSrc){
    const image = new Image()
    image.src = imageSrc
    return image
}

let platformImage = createImage(platform)
let platformSmallTallImage = createImage(platformSmallTall)

let player

//const platform = new Platform()
let platforms

let genericObjets

const keys = {
    up: {pressed: false},
    left: {pressed: false},
    down: {pressed: false},
    right: {pressed: false}
}

let scrollOffset = 0;

function init(){
    platformImage = createImage(platform)

    player = new Player()

    //const platform = new Platform()
    platforms = [
        new Platform({x: platformImage.width * 4 + 400 + platformSmallTallImage.width, y: 270, image:platformSmallTallImage}),
        new Platform({x: -1,y: 470, image:platformImage}), 
        new Platform({x: platformImage.width-3, y: 470, image:platformImage}),
        new Platform({x: platformImage.width * 2 + 200, y: 470, image:platformImage}),
        new Platform({x: platformImage.width * 3 + 400, y: 470, image:platformImage}),
        new Platform({x: platformImage.width * 4 + 400, y: 470, image:platformImage}),
        new Platform({x: platformImage.width * 5 + 900, y: 470, image:platformImage}),
    ]

    genericObjets = [
        // Atenção: O objeto que for instanciado primeiro ficará mais atrás na imagem
        new GenericObject({x: -1, y:-1,image: createImage(background)}),
        new GenericObject({x: 0, y:0,image: createImage(hills)}),
    ]

    scrollOffset = 0;
}



function animate(){
    requestAnimationFrame(animate)
    //ctx.clearRect(0,0,canvas.width, canvas.height)
    ctx.fillStyle = 'white'
    ctx.fillRect(0,0,canvas.width, canvas.height)

    genericObjets.forEach(genericObjet =>{
        genericObjet.draw()
    })
    
    platforms.forEach(platform => {
        platform.draw()
    })
    //platform.draw()
    player.update()

    // movimentando o personagem
    if (keys.right.pressed && player.position.x < 450){
        player.velocity.x = player.speed
    } else if((keys.left.pressed && player.position.x > 50) || (keys.left.pressed && scrollOffset === 0 && player.position.x >0)) {
        player.velocity.x = -player.speed
    } else{
        player.velocity.x = 0

        if (keys.right.pressed){
            scrollOffset += player.speed
            platforms.forEach(platform => {
                platform.position.x -= player.speed
            })
            genericObjets.forEach(genericObjet => {
                genericObjet.position.x -= player.speed * 0.67
            })     
        } else if (keys.left.pressed && scrollOffset > 0){
            scrollOffset -= player.speed
            platforms.forEach(platform => {
                platform.position.x += player.speed
            })
            genericObjets.forEach(genericObjet => {
                genericObjet.position.x += player.speed * 0.67
            }) 
        }
    }

    // platform colision detection
    platforms.forEach(platform => {
        if (player.position.y + player.height <= platform.position.y 
            && player.position.y + player.height + player.velocity.y >= platform.position.y
            && player.position.x + player.width >= platform.position.x
            && player.position.x <= platform.position.x + platform.width
        ){
            player.velocity.y = 0
        }
    })  

    // win condition
    if (scrollOffset > platformImage.width * 5 + 500){
        console.log('You WIN!')
    }

    // loose condition
    if (player.position.y > canvas.height){
        init()
    }
    
}

init()
animate()

window.addEventListener('keydown', function(event){
    switch(event.key){
        case 'w':
            player.velocity.y -= 20
            break
        case 'a':
            keys.left.pressed = true
            break
        case 'd':
            keys.right.pressed = true
            break
        case 's':
            break
    }
})

window.addEventListener('keyup', function(event){
    switch(event.key){
        case 'w':
            //player.velocity.y = 0
            break
        case 'a':
            keys.left.pressed = false
            break
        case 'd':
            //player.velocity.x = 0
            keys.right.pressed = false
            break
        case 's':
            break
    }
})
