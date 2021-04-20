class PreLoader extends Phaser.Scene{
    constructor(){
        super('preloader');
    }
    preload(){
        this.load.image('ball', './assets/ball.png');
        this.load.image('ground', './assets/ground.png');
        this.load.image('obstacle', './assets/obstacle.png');
    }

 
    create() {
        this.scene.start('game')
    };
}