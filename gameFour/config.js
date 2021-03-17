const config = {
    type: Phaser.AUTO,
    scale : {
        width: 700,
        height: 600,
    }, 
    physics: {
        default: "arcade",
        arcade:{
            debug: false,
            gravity: {y : 0}
         }
    },
    scene: [PreLoader, Game, CountDownController]
};

new Phaser.Game(config);