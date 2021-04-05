class PreLoader extends Phaser.Scene{
    constructor(){
        super('preloader');
    }
    preload(){
        this.load.image('roci', './assets/images/roci.png');
        this.load.image('enemy', './assets/images/enemy.png');
        this.load.image('spark', 'assets/images/blue.png');
        this.load.image('whiteFlare', 'assets/images/white-flare.png');
        this.load.image('whiteFlareTwo', 'assets/images/white-flareTwo.png');
        this.load.image('blank', 'assets/images/blank.png');
        this.load.image('pDC', 'assets/images/pDC.png');
        this.load.image('muzzleFlash', 'assets/images/muzzleFlash.png');
        this.load.image('missile', 'assets/images/missile.png');
        this.load.image('spaceImage', 'assets/images/space.png')
        this.load.spritesheet('meteor', './assets/images/meteor.png', {
            frameWidth: 188, frameHeight: 178
        });
        this.load.audio('thrusterAud', 'assets/audio/thruster.mp3');
        this.load.audio('thrusterFade', 'assets/audio/thrusterFade.mp3');
        this.load.audio('pDCAud', 'assets/audio/pDCAud.mp3');
        this.load.audio('reactorAud', 'assets/audio/reactor.mp3');
        this.load.audio('reactorAudTwo', 'assets/audio/reactorTwo.mp3');
        this.load.audio('reactorFade', 'assets/audio/reactorFade.mp3');
        this.load.audio('missileLaunch', 'assets/audio/missileLaunch.mp3');
        this.load.audio('missileExpo', 'assets/audio/missileExpo.mp3')
        
    }

 
    create() {
        this.scene.start('game')
    };
}
