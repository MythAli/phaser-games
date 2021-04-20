window.onload = function () {
    const config = {
        type: Phaser.AUTO,
        scale: {
            width: 750,
            height: 600,
        },
        physics: {
            default: "arcade",
            arcade:{
                debug: false,
                gravity: {y : 0}
            }
        },
        scene: [PreLoader, Game]
    };
    const myGame = new Phaser.Game(config);
}