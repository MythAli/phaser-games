let gameOptions = {
    obstacleDistance: [120, 170],
    ballGravity : 3000,
    bounceVelocity : 1300,
    mouseClickVelocity : 1200,
    obstaclesSpeed: 200,
}
let score = 0;
let highScore;

class playGame extends Phaser.Scene{
    constructor(){
        super({key:"playGame"});
        this.start = false;
    }
    preload(){
        this.load.image('ground', './assets/ground.png');
        this.load.image('ball', './assets/ball.png');
        this.load.image('obstacle', './assets/obstacle.png');
    };

    create() {
        this.ground = this.physics.add.image(375, 450,'ground')
        this.ground.setImmovable(true);
        this.obstacleGroup = this.physics.add.group();
        this.obstacleX = game.config.width;
        for (let i = 0; i < 10; i++) {
            let obstacle = this.obstacleGroup.create(this.obstacleX, this.ground.getBounds().top, 'obstacle')
            obstacle.setOrigin(0.5, 1);
            obstacle.setImmovable(true);
            this.obstacleX += Phaser.Math.Between(gameOptions.obstacleDistance[0], gameOptions.obstacleDistance[1]);
        }
        this.obstacleGroup.setVelocityX(-gameOptions.obstaclesSpeed);
        this.player = this.physics.add.image(100, 100, 'ball').setScale(0.5);
        this.player.setCircle(12.5)
        this.player.body.gravity.y = gameOptions.ballGravity;
        this.player.setBounce(1);

        this.input.on('pointerdown', this.boost, this)
    
        this.scoreText = this.add.text(16, 16, `Score: ${score}`, {fontSize: '32px', fill: '#000'})
        
    };

    boost() {
        this.player.body.velocity.y = gameOptions.mouseClickVelocity;
    }

    farthestRightObstacle() {
        let farthestObstacle = 0;
        this.obstacleGroup.getChildren().forEach((obstacle) => {
            farthestObstacle = Math.max(farthestObstacle, obstacle.x);
        })
        return farthestObstacle;
    }

    update() {
    
        this.physics.world.collide(this.player, this.ground, () => {
            this.player.body.velocity.y = - gameOptions.bounceVelocity;
            if (this.start) score++;
            this.scoreText.setText(`Score: ${score}`);
        });

        this.physics.world.collide(this.player, this.obstacleGroup, () => {
            this.scene.pause();
        });

        this.obstacleGroup.getChildren().forEach((obstacle) => {
            if (obstacle.getBounds().right < 0) {
                obstacle.x = this.farthestRightObstacle() + Phaser.Math.Between(gameOptions.obstacleDistance[0], gameOptions.obstacleDistance[1]);
            }
            if (obstacle.getBounds().right < 100) {
                this.start = true;
            }
        });
        
    };

}
