class PreLoader extends Phaser.Scene{
    constructor(){
        super('preloader');
    }
    preload(){
        this.load.image('backGround', './assets/backGround.jpg');
        this.load.image('ball', './assets/ball.png');
        this.load.image('postH', './assets/postH.png');
        this.load.image('postV', './assets/postV.png');
        this.load.image('goal', './assets/goal.png');
        this.load.image('goalShadow', './assets/goalShadow.png');
        this.load.image('enemy', './assets/enemy.png');
        this.load.image('spark', './assets/spark.png');
        this.load.image('blank', './assets/blank.png');

        this.load.audio('fire', './assets/fire.mp3');
        this.load.audio('pop', './assets/pop.mp3');
    }

 
    create() {
        

        this.scene.start('game')
    };
}