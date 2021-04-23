let gameOptions = {
    playerSpeed: 150,
    numberOfHBoxes: 3,
    numberOfVBoxes: 3,
    animalRandomizer: [1,2,3,4,5,1,2,3,4],
    openBoxes: [],
}

class Game extends Phaser.Scene{

    constructor(){
        super('game');
    };

    init() {
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    create() {
        this.frame = 0;

        //Groups: 
        this.boxGroup;
        this.animalGroup;

        this.backGround = this.add.image(0.5 * this.game.config.width, 0.5 * this.game.config.height, 'backGround');

        this.createBoxes();

        this.player = this.physics.add.sprite(0.5 * this.game.config.width, 0.6 * this.game.config.height, 'sokoban', 52).setSize(32, 32);
        this.player.setOffset(16, 38);
        this.player.anims.play('down-idle', true);

        this.physics.add.collider(this.player, this.boxGroup);
    };

    findIndex = (value) => {
        const name = value;
        const parts = name.split('-');
        return parts[0];
    }

    randomizeAnimal = (val) => {
        let a = gameOptions.animalRandomizer;
        let animal;
        let ran = Phaser.Math.Between(0, 9 - val);
        let num = a[ran];
        a.splice(ran, 1);
        if (num === 1) animal = 'chicken'; if (num === 2) animal = 'duck'; if (num === 3) animal = 'parrot'; if (num === 4) animal = 'penguin'; if (num === 5) animal = 'bear';
        return animal;
    }


    createBoxes = () => {
        this.boxGroup = this.physics.add.group();
        // this.animalGroup = this.physics.add.group();
        const leftSpace = (this.game.config.width - this.backGround.width) / 2;
        const topSpace = (this.game.config.height - this.backGround.height) / 2;
        let boxNum = 1;

        for (let i = 1; i < gameOptions.numberOfHBoxes + 1; i++) {
            for (let j = 1; j < gameOptions.numberOfVBoxes + 1; j++) {
                const animal = this.physics.add.image(leftSpace + i * (this.backGround.width / (gameOptions.numberOfHBoxes + 1)), topSpace + j * (this.backGround.height / (gameOptions.numberOfVBoxes + 1)), this.randomizeAnimal(boxNum)).setScale(0);
                const box = this.physics.add.image(leftSpace + i * (this.backGround.width / (gameOptions.numberOfHBoxes + 1)), topSpace + j * (this.backGround.height / (gameOptions.numberOfVBoxes + 1)), 'sokoban', 10);
                box.animal = animal;
                box.activated = false;
                box.matched = false;
                this.boxGroup.add(box);
                boxNum++
            }
        }
        this.boxGroup.getChildren().forEach( (box) => {
            box.setImmovable(true);
            box.setSize(64, 32);
            box.setOffset(0, 32);
        });
    }
    
    freezePlayer = (bol) => {
        if (bol === true) {
            this.player.setTint(0xff0000);
            this.player.active = false;
            this.player.setVelocity(0, 0);
            this.player.body.enable = false;
        }
        else if (bol === false) {
            this.player.clearTint();
            this.player.active = true;
            this.player.body.enable = true;
        }
        else {
            return;
        }
        
    }

    updatePlayer = () => {
        const leftSpace = (this.game.config.width - this.backGround.width) / 2;
        const topSpace = (this.game.config.height - this.backGround.height) / 2;
        if (this.player.x < leftSpace + this.backGround.width && this.player.x > leftSpace && this.player.y < topSpace + this.backGround.height && this.player.y > topSpace) {
            if (this.player.active === true) {
                if (this.cursors.right.isDown) {
                    this.player.setVelocity(gameOptions.playerSpeed, 0);
                    this.player.anims.play('right-walk', true);
                }
                else if (this.cursors.left.isDown) {
                    this.player.setVelocity(-gameOptions.playerSpeed, 0);
                    this.player.anims.play('left-walk', true);
                }
                else if (this.cursors.up.isDown) {
                    this.player.setVelocity(0, -gameOptions.playerSpeed);
                    this.player.anims.play('up-walk', true);
                }
                else if (this.cursors.down.isDown) {
                    this.player.setVelocity(0, gameOptions.playerSpeed);
                    this.player.anims.play('down-walk', true);
                }
                else {
                    this.player.setVelocity(0, 0);
                    const direction = this.findIndex(this.player.anims.currentAnim.key);
                    this.player.anims.play(`${direction}-idle`, true);
                }
            }
        }
        else {
            let v;
            let direction = this.findIndex(this.player.anims.currentAnim.key);
            if (direction === 'right') v = [-10, 0];
            else if (direction === 'left') v = [10, 0];
            else if (direction === 'up') v = [0, 10];
            else if (direction === 'down') v = [0, -10];
            this.player.x = this.player.x + v[0];
            this.player.y = this.player.y + v[1];
            this.player.anims.play(`${direction}-idle`, true);
        }
        
        const spaceJustPressed = Phaser.Input.Keyboard.JustDown(this.cursors.space);
        this.boxGroup.getChildren().forEach( (box) => {
            const o = gameOptions.openBoxes;
            if (spaceJustPressed && Phaser.Math.Distance.Between(this.player.x, this.player.y, box.x, box.y) < 60 && box.activated === false && box.matched === false) {
                box.activated = true;
                box.setFrame(8);
                this.tweens.add({
                    targets: box.animal,
                    y: '-=50',
                    alpha: 1,
                    scale: 0.4,
                    duration: 500,
                    onComplete: () => {
                        o.unshift(box);
                        this.reset = () => {
                            this.tweens.add({
                                targets: [o[0].animal, o[1].animal],
                                y: '+=50',
                                alpha: 1,
                                scale: 0,
                                duration: 500,
                                onComplete: () => {
                                    o[0].activated = false; o[1].activated = false;
                                    o[0].setFrame(10); o[1].setFrame(10);
                                    o.splice(0,2);
                                }
                            });
                        }
                        if (o.length % 2 === 0) {
                            if (o[0].animal.texture.key === o[1].animal.texture.key) {
                                o[0].matched = true; o[1].matched = true;
                                o[0].setFrame(9); o[1].setFrame(9);
                                o.splice(0,2);
                            }
                            else {
                                if (o[0].animal.texture.key === 'bear') {
                                    o[0].setFrame(7);
                                    this.freezePlayer(true);
                                    this.time.delayedCall(1000, () => {this.reset(); this.freezePlayer(false);});
                                }
                                else if (o[1].animal.texture.key === 'bear') {
                                    o[1].setFrame(7);
                                    this.freezePlayer(true);
                                    this.time.delayedCall(1000, () => {this.reset(); this.freezePlayer(false);});
                                }
                                else {
                                    this.reset();
                                }
                            }
                        }
                        else {
                            if (box.animal.texture.key === 'bear') {
                                o[0].setFrame(7);
                                this.freezePlayer(true);
                                this.time.delayedCall(1000, () => {
                                    this.freezePlayer(false);
                                    this.tweens.add({
                                        targets: [o[0].animal],
                                        y: '+=50',
                                        alpha: 1,
                                        scale: 0,
                                        duration: 500,
                                        onComplete: () => {
                                            o[0].activated = false;
                                            o[0].setFrame(10);
                                            o.splice(0,1);
                                        }
                                    });
                                });
                            }
                        }
                    }
                });
            };
            
        });
        
    }
    

    update() {
        this.frame++;

        this.updatePlayer();
        
        // Setting depths:
        this.children.each(c => {
            if (c != this.backGround) c.setDepth(c.y);
        });

        // if (this.frame % 400 === 0) console.log(this.player);
    };

}