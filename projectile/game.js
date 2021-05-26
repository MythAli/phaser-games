let gameOptions = {
    
}

class Game extends Phaser.Scene{

    constructor(){
        super('game');
    };

    init() {
        this.mouseClick = this.input.mousePointer;
        this.worldBounds = this.physics.world.bounds; 
    }

    create() {
        this.frame = 0;

        //Groups: 
        this.firedBalls;
        this.magazineBalls;
        this.rects;

        this.addBackGround();
        this.addCannon();
        // this.addGoal();
        this.addGoals();
        this.addAudio();

        this.input.on('pointerup', (pointer) =>{
            if (this.firedBalls.reloading === true || this.cannon.props.k === 123) return;
            this.cannon.props.release = true;
        });  
    };

    findIndex = (value) => {
        const name = value;
        const parts = name.split('-');
        return parts[0];
    }

    calcAngle = (value) => {
        let xAngle = Math.cos(value);
        let yAngle = Math.sin(value);
        return Math.atan2(yAngle, xAngle);
    }

    adjustPosition = (vec, vecAngle, vecMagnitude, target, relative) => {
        vec = this.physics.velocityFromRotation(vecAngle, vecMagnitude);
        target.x = relative.x + vec.x;
        target.y = relative.y + vec.y;
    }

    addAudio = () => {
        this.fireAud = this.sound.add('fire', {rate: 1.3, volume: 0.5});
        this.popAud = this.sound.add('pop');
    }

    addBackGround = () => {
        const backGround = this.add.graphics();
        backGround.fillGradientStyle(0xfff600, 0xffcf07, 0xffa80f, 0xfe8116, 0xfe5a1d, 1);
        backGround.fillRect(0, 0, 1920, 937);
    }

    fire = () => {
        const c = this.cannon.props;
        const ball = this.firedBalls.children.entries[0];
        const speed = 90 * c.fireSpeed;
        const fire = this.fireAud;
        ball.setData('fired', true);
        ball.body.gravity.y = 300;
        ball.body.velocity.x = (speed * Math.cos(c.fireAngle))
        ball.body.velocity.y = (-Math.sqrt(Math.pow(speed, 2) - (Math.pow(speed * Math.cos(c.fireAngle), 2))));
        ball.body.angularVelocity = 200;
        fire.play();
        const nL = this.firedBalls.numberLoaded;
        if (nL >= 0) {
            this.time.delayedCall(1000, () => {
                const newBall = this.physics.add.image(0, 0, 'ball');
                newBall.setData('fired', false);
                this.firedBalls.children.entries.unshift(newBall);
                this.adjustLoading(nL);
                this.firedBalls.getChildren().forEach((ball) =>{
                    ball.body.setCollideWorldBounds(true, 0.5, 0.5);
                    ball.setBounce(0.25, 0.25)
                });
                this.time.delayedCall(1000, () => {this.firedBalls.reloading = false;}); 
            });
        }
        c.speedRecorded = false;
        c.fireSpeed = 0;
        this.firedBalls.reloading = true;
    }

    addSpring = (y, k) => {
        
        this.path = new Phaser.Curves.Path(7, y);
        this.path.lineTo(- 7, y);
        const max = 14;
        const h = - k / max;
        let maxY;
        for (let i = 0; i < max; i++) {
            if (i % 2 === 0)
            {
                this.path.lineTo(7, y + h * (i + 1));
            }
            else
            {
                this.path.lineTo(- 7, y + h * (i + 1));
            }
            if (i === max - 1) maxY = y + h * (i + 1);
        }
        this.path.lineTo(7, maxY);
    }

    addCannon = () => {
        // Container:
        this.cannon = this.add.container(this.game.config.width / 2, 800);
        this.cannon.setSize(150, 150);
        this.physics.world.enable(this.cannon);
        this.cannon.props = {
            k: 123,
            fireSpeed: 0,
            firedAngle: 0,
            release: false,
            speedRecorded: false,
        };

        // Spring:
        this.spring = this.add.graphics();
        this.addSpring(115, 123);

        // Cannon rectangles:
        const rects = this.add.graphics();
        rects.fillStyle(0x282828, 1.0);
        const rectVLeft = rects.fillRoundedRect(-20, -30, 10, 140, { tl: 4, tr: 4, bl: 0, br: 0 });
        const rectVRight = rects.fillRoundedRect(10, -30, 10, 140, { tl: 4, tr: 4, bl: 0, br: 0 });
        const rectBase = rects.fillRoundedRect(-20, 100, 40, 20, { tl: 0, tr: 0, bl: 7, br: 7 });
        const rectBall = rects.fillRoundedRect(-50, -30, 30, 63, { tl: 4, tr: 0, bl: 3, br: 3 });
        const springBackground =  this.add.rectangle(0, -11, 20, -123, 0x282828 , 1);
        springBackground.setOrigin(0.5, 1);

        // Cannon stationary balls:
        this.magazineBalls = this.physics.add.group();
        const ballOne = this.magazineBalls.create(-35, -18, 'ball'); ballOne.body.angularVelocity = 10;
        const ballTwo = this.magazineBalls.create(-35, 2, 'ball'); ballTwo.body.angularVelocity = 10;
        const ballThree = this.magazineBalls.create(-35, 22, 'ball'); ballThree.body.angularVelocity = 10;

        // Cannon moving balls:
        this.firedBalls = this.physics.add.group();
        this.firedBalls.reloading = true;
        this.firedBalls.numberLoaded = 3;
        const firedBall = this.firedBalls.create(0, 0, 'ball');
        firedBall.visible = false;
        firedBall.setData('fired', false);
        firedBall.body.setCollideWorldBounds(true, 0.5, 0.5);
        firedBall.setBounce(0.25, 0.25);
        const ballAnchor = this.physics.add.image(0, -27.5, 'ball');
        ballAnchor.visible = false;

        // Adding to container:
        this.cannon.add([rects, ballAnchor, springBackground, this.spring, ballOne, ballTwo, ballThree]);

        // Game start ball load:
        this.time.delayedCall(100, () => {
            this.firedBalls.children.entries[0].visible = true;
            this.firedBalls.numberLoaded--;
            this.adjustLoading(this.firedBalls.numberLoaded);
            this.firedBalls.reloading = false;
        }); 
    }

    // addGoal = () => {
    //     this.rects = this.physics.add.staticGroup();
    //     const ranges = [Phaser.Math.Between(300, 600), Phaser.Math.Between(1300, 1600)]
    //     const x = ranges[Phaser.Math.Between(0, 1)];
    //     const y = Phaser.Math.Between(300, 500);
    //     const rectLeft = this.rects.create(x -50, y, 'postV'); rectLeft.setScale(0.5, 1);
    //     const rectBase = this.rects.create(x, y + 62.5, 'postH'); rectBase.setScale(0.8, 0.5);
    //     const rectRight = this.rects.create(x + 50, y, 'postV'); rectRight.setScale(0.5, 1);
    //     this.tweens.add({
    //         targets: [rectLeft, rectRight],
    //         duration: 3000,
    //         y: y - 100,
    //         yoyo: true,
    //         repeat: -1,
    //         ease: 'Sine.easeInOut'
    //     });
        
    //     this.tweens.add({
    //         targets: rectBase,
    //         duration: 3000,
    //         y: y - 100 + 62.5,
    //         yoyo: true,
    //         repeat: -1,
    //         ease: 'Sine.easeInOut'
    //     });
        
    //     this.physics.add.collider(this.firedBalls, this.rects, (ball, rect) => {
    //         // ball.body.velocity.x = 0.01 * ball.body.velocity.x;
    //         // ball.body.velocity.y = 0.01 * ball.body.velocity.y;
    //     });
    // };

    addGoals = () => {
        

        this.goal = this.physics.add.image(300, 300, 'goal').setScale(0.25 ,0.45);
        this.goal.setImmovable(true);
        this.goalShadow = this.physics.add.image(300, 300, 'goalShadow').setScale(0.25 ,0.45);
        this.goalShadow.visible = false;
    
        const circle = new Phaser.Geom.Circle(this.goal.x, this.goal.y, 220);

        this.rotatingEnemies = this.physics.add.group({ key: 'enemy', repeat: 5});
        this.rotatingEnemies.getChildren().forEach((enemy) => {
            enemy.scaleX = 0.5;
            enemy.scaleY = 0.5;
        })

        Phaser.Actions.PlaceOnCircle(this.rotatingEnemies.getChildren(), circle);

        this.tween = this.tweens.addCounter({
            from: 250,
            to: 150,
            duration: 3000,
            ease: 'Sine.easeInOut',
            repeat: -1,
            yoyo: true
        });

        // this.tweens.add({
        //     targets: [this.goal, this.rotatingEnemies.getChildren()],
        //     duration: 3000,
        //     y: 500,
        //     yoyo: true,
        //     repeat: -1,
        //     ease: 'Sine.easeInOut'
        // });

        this.physics.add.collider(this.firedBalls, this.goal, (goal, ball) => {
            this.goalShadow.visible = true;
            this.time.delayedCall(200, () => {this.goalShadow.visible = false;})
        })
        this.physics.add.collider(this.firedBalls, this.rotatingEnemies, (ball, enemy) => {
            enemy.destroy();
            ball.body.velocity.x = - ball.body.velocity.x;
            ball.body.velocity.y = - ball.body.velocity.y;
            const pop = this.popAud;
            pop.play();
        })
    }

    adjustLoading = (val) => {
        for (let i = 3; i > val; i--) {
            this.magazineBalls.children.entries[i - 1].visible = false;
        }
        this.firedBalls.numberLoaded--;
        if (val === 0) return;
        for (let i = 0; i < val; i++) {
            this.magazineBalls.children.entries[i].visible = true;
        }
    }

    updateCannon = () => {
        // Mouse movement:
        const c = this.cannon.props;
        const mouseDirection = Phaser.Math.Angle.Between(this.cannon.x, this.cannon.y, this.input.x, this.input.y);
        if (mouseDirection > - Math.PI && mouseDirection < 0) {
            this.cannon.rotation = mouseDirection + Math.PI / 2;
            c.fireAngle = this.calcAngle(mouseDirection);
        };
        
        // Updating anchor ball:
        const ball =  this.cannon.list[1]
        ball.y = this.path.curves[15].p0.y - 10;

        // Updating ball before firing & reloadinging:
        const firedBall = this.firedBalls.children.entries[0];
        if (firedBall.getData('fired') === false) {
            let ballVec;
            this.adjustPosition(ballVec, this.cannon.rotation + Math.PI / 2, ball.y, firedBall, this.cannon)
        }

        // Extending spring & calling firing function:
        if (this.firedBalls.reloading === true) return;
        if (c.release === true && c.k < 123) {
            if (c.speedRecorded === false) {
                c.fireSpeed = 369 / c.k;
                c.speedRecorded = true;
                this.fireAud.volume = 1.5 * (130 - c.k) / 100;
                c.k > 61 ? this.fireAud.rate = c.k / 61 : this.fireAud.rate = c.k / 20;
            }
            c.k =  c.k + c.fireSpeed;
            this.addSpring(115, c.k);
            this.cannon.list[2].height = - (c.k);
        }
        else {
            if (c.release === true) this.fire();
            c.release = false;
        }
    };

    updateGoals = () => {
        Phaser.Actions.RotateAroundDistance(this.rotatingEnemies.getChildren(), { x: this.goal.x, y: this.goal.y }, 0.005, this.tween.getValue());
    }

    update(time, delta) {
        this.frame++;

        this.updateCannon();
        this.updateGoals();

        // Refreshing goals:
        // this.rects.getChildren().forEach((child) => {
        //     child.refreshBody();
        // })

        // Redrawing spring:
        this.spring.clear();
        this.spring.lineStyle(4, 0x545454, 1);
        this.path.draw(this.spring);

        // Compressing spring with mouseClick:
        if (this.firedBalls.reloading === true) return;
        const c = this.cannon.props;
        if(this.mouseClick.isDown && c.k >= 30) {
            c.k = c.k - 0.5;
            this.addSpring(115, c.k);
            this.cannon.list[2].height = this.cannon.list[2].height + 0.5
        };


        // if (this.frame % 400 === 0) console.log(delta);
    }

}