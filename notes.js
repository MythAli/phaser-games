/*
To check more specific documentation:
phser.io >> LEARN >> API Docs
*/

// Config options 
/* https://newdocs.phaser.io/docs/3.53.1/Phaser.Types.Core.GameConfig */






// Draw circle:
this.anything = this.add.circle(x, y, radius, color, alpha);
/* alpha is opacity from 0 to 1, color is in hex: 0xffffff */


//Adding physics to shapes:
this.physics.add.existing(this.anything, boolean);
/* If boolean is true: Body is static, else it is not*/


//Setting or Adjusting velocity:
this.anything.body.setVelocity(x, y);


//Setting world bounds interaction:
this.anything.body.setCollideWorldBounds(true, bounceX, bounceY);


//Setting collider between elements: 
this.physics.add.collider(this.anything, this,anything);


//Setting bounce for elements: 
this.anything.body.setBounce(1, 1);


//Draw rectangle:
this.anything = this.add.rectangle(x, y, width, height, color, alpha);
/* alpha is opacity from 0 to 1, color is in hex: 0xffffff */


//Input keyboard arrows and space buttons:
this.anything = this.input.keyboard.createCursorKeys();
/* so for example: */
this.cursors = this.input.keyboard.createCursorKeys();

    //Use these buttons:
    if (this.cursors.up.isDown) {
        console.log("up");
    }

    else if (this.cursors.down.isDown) {
        console.log("down");
    };


//Moving static body;
this.anything.y -= 10;
this.anything.body.updateFromGameObject();


//Phaser random number between two numbers:
Phaser.Math.Between(-200, 200);


//Example of angle and vectors:
const x = this.scale.width * 0.5;
const y = this.scale.height * 0.5;
const rect = this.add.rectangle(x, y, 100, 50, 0xff0000, 1);
rect.angle = 45;
const vec = this.physics.velocityFromAngle(rect.angle, 70);
this.add.circle(x + vec.x, y + vec.y, 10, 0xffffff, 1);

//Mouse x and y pointer position:
this.input.x;
this.input.y;
    /* Example */
    this.mouse = this.input;
    this.mouse.x;
    this.mouse.y;


//Mouse click event:
this.input.mousePointer;
this.input.mousePointer;
    /* Example */
    this.mouseClick = this.input.mousePointer;
    if(this.mouseClick.isDown);


//Loading images and sprite sheets inside preload:
this.load.image('key', 'src');
this.load.spritesheet('key', 'src');


//Adding static images and sprite sheets:
this.anything = this.add.image(x, y, 'key');
this.anything = this.add.spritesheet(x, y, 'key');


//Adding non-static images and sprite sheets:
this.anything = this.physics.add.image(x, y, 'key');
this.anything = this.physics.add.spritesheet(x, y, 'key');


//Changing the image's or sprite's origin or reference point:
this.anything = this.add.image(x, y, 'key');
this.anything.setOrigin(x, y)


//Define angle between image and mouse position:
    /* Inside init() or create() add the following */
    this.mouse = this.input;
    /* Inside create() add the following */
    this.anything = this.physics.add.image(x, y, 'key');
    /* Inside update() add the following */
    this.angle = Phaser.Math.Angle.Between(this.anything.x, this.anything.y, this.mouse.x, this.mouse.y);


//Rotate image using angle:
/* Angles start on the horizontal right pointing x-axis and increase clock-wise */
    /* Inside init() or create() add the following */
    this.mouse = this.input;
    /* Inside create() add the following */
    this.anything = this.physics.add.image(x, y, 'key');
    /* Inside update() add the following */
    this.angle = Phaser.Math.Angle.Between(this.anything.x, this.anything.y, this.mouse.x, this.mouse.y);
    this.anything.setRotation(this.angle);


//Moving or firing an image:
this.anything = this.physics.add.image(x, y, 'key');
if (/*any event or function*/ z > 0) {
this.physics.moveTo(this.anything, x, y, velocity);
}


//Detecing world bounds and what passes them:
this.physics.world.bounds; 
    /* Example */
    this.worldBounds = this.physics.world.bounds; 
    if (this.anything.x > this.worldBounds.width || this.anything.y > this.worldBounds.height || this.anything.x < 0 || this.anything.y < 0) {
        /* Execute something */
    }


//Creating a group of physical images:
this.anyGroup = this.physics.add.group();
this.anyGroup.create(x, y, 'key')
this.anyGroup.create(x2, y2, 'key2')
;
;
; etc

/* 
remove: remove one member from the group (and the scene, if specified)
clear: remove all members from the group (and the scene, if specified)
destroy: clear, then disconnect the group from the scene
*/

//or

this.anyGroup = this.physics.add.group({
    key: 'key',
    repeat: number,
    setXY: {x: x, y: y, stepX: number, stepY: number}
});


//Detecting image collision or overlap:
this.physics.add.overlap(this.anything1,this.anything2,/*function,*/null,this);
/* The function takes 2 parameters, each parameter referring to one of the images  */
    /* Example */
    function function1(hehe, haha) {
        /* The parameters can be anything, they will still reffer to the images inputed above */
        hehe.disableBody(true, true);
        haha.disableBody(true, true);
    }

    
//Removing image:
if (something) {
    this.anything.disableBody(true, true);
}


