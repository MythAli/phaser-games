const sceneScale = {
    width: 700,
    height: 600
};

const level = [
    [1, 0, 3],
    [2, 4, 1],
    [3, 4, 2]
];

const selectedBoxes = [];

let matchesCount = 0;

class Game extends Phaser.Scene{

    constructor(){
        super('Game');
    }

    init() {
        this.cursors = this.input.keyboard.createCursorKeys()
    }

    create() {
        
        const { width,  height } = sceneScale;

        this.openAnyBoxSound = this.sound.add('openAnyBoxSound');
        this.openWrongBoxSound = this.sound.add('openWrongBoxSound');

        this.backGround = this.add.image(width / 2, height / 2, 'backGround');
        this.player = this.physics.add.sprite(0.5 * sceneScale.width ,0.6 * sceneScale.height, 'sokoban', 52);
        this.player.setSize(40, 16);
        this.player.setOffset(12, 38);
        this.player.play('down-idle');
        this.player.setCollideWorldBounds(true);

        this.boxGroup = this.physics.add.staticGroup();

        this.createBoxes();

        this.itemGroup = this.add.group();

        const timerLabel = this.add.text(width * 0.5, 50, '45', { fontSize: 60, fill: "black", fontFamily: "Impact" })
        .setOrigin(0.5);

        this.countdown = new CountDownController(this, timerLabel)
        this.countdown.start(this.handleCountdownFinished.bind(this));

        this.physics.add.collider(this.player, this.boxGroup, this.handlePlayerBoxCollide, undefined, this);
    };

    openBox(box) {
        if (!box) {
            return;
        }

        const animalType = box.getData('animalType')
        
        let item;

        switch (animalType) {

            case 0:
                 item = this.itemGroup.get(box.x, box.y)
                 item.setTexture('bear')
                 item.setScale(0.4);
                 break

            case 1:
                 item = this.itemGroup.get(box.x, box.y)
                 item.setTexture('chicken')
                 item.setScale(0.4);
                 break;

            case 2:
                item = this.itemGroup.get(box.x, box.y)
                item.setTexture('duck')
                item.setScale(0.4);
                break;     
                
            case 3:
                item = this.itemGroup.get(box.x, box.y)
                item.setTexture('parrot')
                item.setScale(0.4);
                break;   

            case 4:
                item = this.itemGroup.get(box.x, box.y)
                item.setTexture('penguin')
                item.setScale(0.4); 
                break;       
        }

        if (!item){
            alert('error-game-line-74')
            return;
        }

        if (animalType !== 0) this.openAnyBoxSound.play();
       else this.openWrongBoxSound.play();
        

        box.setData('opened', true)

        item.setData('sorted', true)
        item.setDepth(2000);

        item.scale = 0;
        item.alpha = 0;

        this.activeBox.setFrame(10)
        this.activeBox = undefined;

        selectedBoxes.push({ box, item })

        this.tweens.add({
            targets: item,
            y: '-=50',
            alpha: 1,
            scale: 1,
            duration: 500,
            onComplete: () => {
                if (animalType === 0) {
                    this.handleBearSelected();
                    return;
                }
                if (selectedBoxes.length < 2) {
                    return;
                }
                this.checkForMatch();
            }
        })

    }

    checkForMatch() {
        const second = selectedBoxes.pop();
        const first = selectedBoxes.pop();

        if (first.item.texture !== second.item.texture) {

            this.tweens.add ({
                targets: [first.item, second.item],
                y: '+=50',
                alpha: 0,
                scale: 0,
                duration: 300,
                delay: 500,
                onComplete: () => {
                    first.box.setData('opened', false)
                    second.box.setData('opened', false)
                }
            })

            return;
        }

        matchesCount++;
        this.time.delayedCall(500, () => {
            first.box.setFrame(8)
            second.box.setFrame(8)

            if (matchesCount >= 4) {

                this.countdown.stop()

                this.player.active = false
                this.player.setVelocity(0, 0)

                const {width, height} = sceneScale;
                this.add.text(width * 0.5, height * 0.5, 'You Win!', {
                    fontSize: 60, fill: "black", fontFamily: "Impact"
                })
                .setOrigin(0.5)
            }
        })
        
    }

    handleBearSelected() {
        const { box, item } = selectedBoxes.pop();

        item.setTint(0xff0000)
        this.player.setTint(0xff0000);
        box.setFrame(7)

        this.player.active = false;
        this.player.setVelocity(0, 0);

        this.time.delayedCall(1000, () => {
            this.player.clearTint();
            item.clearTint();
            box.setFrame(10)
            box.setData('opened', false)
        

            this.tweens.add({
                targets: item,
                y: '+=50',
                alpha: 0,
                scale: 0,
                duration: 300,
                onComplete: () => {
                    this.player.active = true
                }
            })
        })
    }

    updatePlayer() {

        if (!this.player.active) {
            return;
        }

        const speed = 200;
        
        if (this.cursors.left.isDown) {
            this.player.setVelocity(-speed, 0);
            this.player.play('left-walk', true);
        }
        else if (this.cursors.right.isDown) {
            this.player.setVelocity(speed, 0);
            this.player.play('right-walk', true);
        }
        else if (this.cursors.up.isDown) {
            this.player.setVelocity(0, -speed);
            this.player.play('up-walk', true);
        }
        else if (this.cursors.down.isDown) {
            this.player.setVelocity(0, speed);
            this.player.play('down-walk', true);
        }

        else {
            this.player.setVelocity(0,0);
            const key = this.player.anims.currentAnim.key;
            const parts = key.split('-');
            const direction = parts[0];
            this.player.play(`${direction}-idle`)
        }

        const spaceJustPressed = Phaser.Input.Keyboard.JustUp(this.cursors.space)
        if (spaceJustPressed && this.activeBox) {
            this.openBox(this.activeBox);
        }
    }

    createBoxes() {
        let y = 150;
        let xPer = 0.25;

        for (let row = 0; row < level.length; row++) {

            for (let col = 0; col < level[row].length; col++) {
                const box = this.boxGroup.get(xPer * sceneScale.width, y, 'sokoban', 10);
                box.setSize(64, 32);
                box.setOffset(0, 32);
                box.setData('animalType', level[row][col])
                xPer += 0.25;
            }
            xPer = 0.25;
            y += 150;
        }
    }

    handleCountdownFinished() {
        this.player.active= false
        this.player.setVelocity(0, 0)

        const { width, height } = sceneScale
        this.add.text(width * 0.5, height * 0.5, 'You Lose!', { fontSize : 60, fill: "black", fontFamily: "Impact"})
        .setOrigin(0.5)
    }

    handlePlayerBoxCollide(player, box) {

        if (this.activeBox || box.getData('opened')) {
            return;
        }

        this.activeBox = box;
        this.activeBox.setFrame(9);
    }

    updateActiveBox() {
        if (!this.activeBox) {
            return;
        }

        const distance = Phaser.Math.Distance.Between(
            this.player.x, this.player.y,
            this.activeBox.x, this.activeBox.y
        )

        if (distance < 64) {
            return;
        }

        this.activeBox.setFrame(10);
        this.activeBox = undefined;
    }


    update() {

        this.updatePlayer();

        this.updateActiveBox();

        this.children.each(c => {
            const child = c

            if (child.getData('sorted') || child === this.backGround) {
                return;
            }

            child.setDepth(child.y);
        })

        this.countdown.update()
        
    }

}