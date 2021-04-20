const gameOptions = {
    ballGravity: 2200,
    initialSpaceBetween: [790/6 - 10, 790/6],
    reSpawnSpaceBetween: [790/6 - 50, 790/6 + 50],
    obstacleVelocity: 300,
    ballBounceVelocity: 1000,
}

class Game extends Phaser.Scene{

    constructor(){
        super('game');
    };

    create() {
        this.player = this.physics.add.image(100, 140, 'ball').setScale(0.5);
        this.player.body.gravity.y = gameOptions.ballGravity;
        this.player.setBounce(1);
        this.player.setCircle(25);
        
        this.ground = this.physics.add.image(375, 500, 'ground');
        this.ground.setImmovable(true);


        this.input.on('pointerdown', this.boost, this)

        this.obstacles = this.physics.add.group();
        for (let i = 1; i < 10; i++) {
            let obstacle = this.physics.add.image(375 + i * Phaser.Math.Between(gameOptions.initialSpaceBetween[0], gameOptions.initialSpaceBetween[1]), this.ground.getBounds().top, 'obstacle');
            obstacle.setOrigin(0.5, 1);
            this.obstacles.add(obstacle);
            this.obstacles.getChildren().forEach((obstacle) => {
                obstacle.setVelocityX(- gameOptions.obstacleVelocity);
                obstacle.setImmovable(true);
            })
        }

        this.physics.add.collider(this.player, this.ground, this.bounce);
        this.physics.add.collider(this.player, this.obstacles, this.gameOver);

        this.scoreValue = 0;
        this.score = this.add.text(20, 20, `Score: ${this.scoreValue}`, { fontFamily: 'Georgia, "Goudy Bookletter 1911", Times, serif' });
        
    };

    bounce = (ball, ground) => {
        ball.setVelocityY(- gameOptions.ballBounceVelocity)
    }

    boost = () => {
        this.player.body.setVelocityY(gameOptions.ballGravity - 400);
    }

    gameOver = () => {
        this.player.setTint('0xff0000')
        this.scene.pause();
    }

    farthestRightObstacle = () => {
        let farthestObstacle = 0;
        this.obstacles.getChildren().forEach((obstacle) => {
            farthestObstacle = Math.max(farthestObstacle, obstacle.x);
        })
        return farthestObstacle;
    }


    updateOpstacle = () => {
        this.obstacles.getChildren().forEach((obstacle) => {
            if (obstacle.getBounds().right < 0) {
                obstacle.x = this.farthestRightObstacle() + Phaser.Math.Between(gameOptions.reSpawnSpaceBetween[0], gameOptions.reSpawnSpaceBetween[1]);
                this.scoreValue++;
                this.score.text = `Score: ${this.scoreValue}`;
            }
        }); 
    }

    update() {
        this.updateOpstacle();
    };

}