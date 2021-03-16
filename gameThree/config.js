let game;
let config = {
    type: Phaser.AUTO,
    backgroundColor:0x87ceeb,
    scale: {
        parent: "thegame",
        width: 750,
        height: 500
    },
    physics: {
        default: "arcade",
        arcade:{
            debug: false
         }
    },
    scene: playGame
};

game = new Phaser.Game(config);