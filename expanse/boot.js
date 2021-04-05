window.onload = function () {
    const config = {
        type: Phaser.AUTO,
        scale: {
            mode: Phaser.DOM.FIT,
            width: 1920,
            height: 1080,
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

