const gameOptions = {
  // enemyOneReactorEmitter: null,
  // enemyTwoReactorEmitter: null,
  // enemyThreeReactorEmitter: null,
  // enemyFourReactorEmitter: null,
  // enemyFiveReactorEmitter: null,
  // enemyShipsDistancing: ((4096 / 3) - 600) / 4,
  player: {
    playerAccelaration: 0,
    reactorEmitterSpeed: 3000,
    reactorDistance: 78,
    reactorScaling: 0.1,
    thrustersDistance: 37.5,
    thrusterEmitterSpeed: 500,
  },
  pDCs: {
    defenceCircleRotationRate: Math.PI / 233,
  },
  missiles: {
    switchToMissile: false,
    missilesNumber: 10,
    missileThrustDistance: 5,
    missileReactorDistance: 9.5,
    missileRotationSpeed: 0.015,
    missileFiredVelocity: 1500,
    missileThrustEmitterSpeed: 250,
    minLaunchDistance: 50,
    missileEjectVelocity: 200,
  },
  meteors: {
    number: 10,
    scale: [25, 50],
    yRadius: (178 / 2) * 0.25,
    xRadius: (188 / 2) * 0.25,
    velocity: [100, 250],
    rotationSpeed: [50, 100],
  },
};

class Game extends Phaser.Scene {
  constructor() {
    super("game");
  }

  init() {
    this.worldBounds = this.physics.world.bounds;
    this.cursors = this.input.keyboard.createCursorKeys();
    this.mouse = this.input;
    this.mouseClick = this.input.mousePointer;
  }

  create() {
    // Declaring Groups:
    this.missileGroup;
    this.expoGroup;
    this.meteorGroup;
    this.pDCGroup;
    this.pDCTargetGroup;
    this.firedPDCGroup;
    this.enemyShips;

    // Frames:
    this.frame = 0;

    // Audio files:
    this.addAuds();

    // Adding background:
    this.background = this.add
      .tileSprite(
        0,
        0,
        this.game.config.width,
        this.game.config.height,
        "spaceImage"
      )
      .setOrigin(0);

    // Adding Missiles:
    this.addMissiles(gameOptions.missiles);
    this.addExplosions();

    // Adding Meteors:
    this.addMeteors(gameOptions.meteors);

    // Adding Player:
    this.addPlayer(gameOptions.player);

    // Adding PDCs:
    this.addPDCs();

    // Adding colliders:
    this.physics.add.collider(
      this.missileGroup,
      this.meteorGroup,
      this.expload
    );
    this.physics.add.collider(
      this.missileGroup,
      this.worldBounds,
      this.boundResetMissile
    );

    // Adding enemy ships:
    // this.enemyShips = this.physics.add.group();
    // this.enemyOne = this.enemyShips.create(300, -50, 'enemy');
    // this.enemyTwo = this.enemyShips.create(300 + gameOptions.enemyShipsDistancing, -50, 'enemy');
    // this.enemyThree = this.enemyShips.create(300 + 2 * gameOptions.enemyShipsDistancing, -50, 'enemy');
    // this.enemyFour = this.enemyShips.create(300 + 3 * gameOptions.enemyShipsDistancing, -50, 'enemy');
    // this.enemyFive = this.enemyShips.create(300 + 4 * gameOptions.enemyShipsDistancing, -50, 'enemy');

    // this.enemyOne.setImmovable(true);
    // this.enemyTwo.setImmovable(true);
    // this.enemyThree.setImmovable(true);
    // this.enemyFour.setImmovable(true);
    // this.enemyFive.setImmovable(true);

    // this.positionEnemyShips(this.enemyOne, 350, 0, 300);
    // this.positionEnemyShips(this.enemyTwo, 350, 1, 200);
    // this.positionEnemyShips(this.enemyThree, 300, 2, 300);
    // this.positionEnemyShips(this.enemyFour, 250, 3, 200);
    // this.positionEnemyShips(this.enemyFive, 250, 4, 300);
    /* Reactor Emitters */

    // gameOptions.enemyOneReactorEmitter = this.reactorParticles.createEmitter({
    //     angle: -90,
    //     speed: 200,
    //     lifespan: { min: 30, max: 70 },
    //     blendMode: 'ADD'
    // });
    // gameOptions.enemyTwoReactorEmitter = this.reactorParticles.createEmitter({
    //     angle: -90,
    //     speed: 200,
    //     lifespan: { min: 30, max: 70 },
    //     blendMode: 'ADD'
    // });

    // gameOptions.enemyThreeReactorEmitter = this.reactorParticles.createEmitter({
    //     angle: -90,
    //     speed: 200,
    //     lifespan: { min: 30, max: 70 },
    //     blendMode: 'ADD'
    // });
    // gameOptions.enemyFourReactorEmitter = this.reactorParticles.createEmitter({
    //     angle: -90,
    //     speed: 200,
    //     lifespan: { min: 30, max: 70 },
    //     blendMode: 'ADD'
    // });
    // gameOptions.enemyFiveReactorEmitter = this.reactorParticles.createEmitter({
    //     angle: -90,
    //     speed: 200,
    //     lifespan: { min: 30, max: 70 },
    //     blendMode: 'ADD'
    // });

    // gameOptions.enemyOneReactorEmitter.startFollow(this.enemyOne);
    // gameOptions.enemyTwoReactorEmitter.startFollow(this.enemyTwo);
    // gameOptions.enemyThreeReactorEmitter.startFollow(this.enemyThree);
    // gameOptions.enemyFourReactorEmitter.startFollow(this.enemyFour);
    // gameOptions.enemyFiveReactorEmitter.startFollow(this.enemyFive);

    // Event listeners:

    /* Player spin sound */
    this.input.keyboard.on(
      "keydown",
      function (e) {
        if (e.key == "ArrowLeft" || e.key == "ArrowRight") {
          this.player.props.thrusterAud.play();
          this.player.props.playthrusterFadeAud = true;
        }
      },
      this
    );

    /* Audio fade */
    this.reactorAud.once("complete", () => {
      this.reactorAudTwo.play();
    });

    /* Missile tagret selection */
    this.targetCount = 1;
    this.meteorGroup.getChildren().forEach(function (meteor) {
      meteor.on("pointerdown", () => {
        if (this.targetCount > gameOptions.missiles.missilesNumber) {
          this.targetCount = 1;
        }
        if (gameOptions.missiles.switchToMissile === true) {
          this.missileGroup.children.entries[
            this.targetCount - 1
          ].props.missileTarget = meteor;
          this.targetCount++;
        }
      });
    }, this);

    /* Switching to missiles / Controlling PDCs */
    this.input.keyboard.on(
      "keydown",
      function (e) {
        if (e.key === "m" || e.key === "M") {
          if (gameOptions.missiles.switchToMissile === false) {
            gameOptions.missiles.switchToMissile = true;
          } else if (gameOptions.missiles.switchToMissile === true) {
            gameOptions.missiles.switchToMissile = false;
          }
        }
        const P = this.pDCGroup.props;
        if (e.key === "1") {
          P.defenceCircle = false;
          P.defenceCircleStart = false;
          this.time.delayedCall(300, () => {
            this.activatePDCs(
              "topLeft-a",
              "topRight-d",
              "centerLeft-d",
              "centerRight-d",
              "bottom-d"
            );
          });
        } else if (e.key === "2") {
          P.defenceCircle = false;
          P.defenceCircleStart = false;
          this.time.delayedCall(300, () => {
            this.activatePDCs(
              "topLeft-a",
              "topRight-a",
              "centerLeft-d",
              "centerRight-d",
              "bottom-d"
            );
          });
        } else if (e.key === "3") {
          P.defenceCircle = false;
          P.defenceCircleStart = false;
          this.time.delayedCall(300, () => {
            this.activatePDCs(
              "topLeft-a",
              "topRight-a",
              "centerLeft-a",
              "centerRight-d",
              "bottom-d"
            );
          });
        } else if (e.key === "4") {
          P.defenceCircle = false;
          P.defenceCircleStart = false;
          this.time.delayedCall(300, () => {
            this.activatePDCs(
              "topLeft-a",
              "topRight-a",
              "centerLeft-a",
              "centerRight-a",
              "bottom-d"
            );
          });
        } else if (e.key === "5") {
          P.defenceCircle = false;
          P.defenceCircleStart = false;
          this.time.delayedCall(300, () => {
            this.activatePDCs(
              "topLeft-a",
              "topRight-a",
              "centerLeft-a",
              "centerRight-a",
              "bottom-a"
            );
          });
        } else if (e.key === "6") {
          this.activatePDCs(
            "topLeft-d",
            "topRight-d",
            "centerLeft-d",
            "centerRight-d",
            "bottom-d"
          );
          if (P.defenceCircleStart === true) P.defenceCircleStart = false;
          else if (P.defenceCircleStart === false) {
            P.defenceCircle = true;
            this.time.delayedCall(300, () => {
              P.defenceCircleStart = true;
            });
          }
        }
      },
      this
    );

    this.rect = Phaser.Geom.Rectangle.Clone(this.cameras.main);
  }

  addAuds = () => {
    this.thrusterAud = this.sound.add("thrusterAud", {
      volume: 0.8,
      loop: "true",
    });
    this.pDCAud = this.sound.add("pDCAud", { volume: 0.9, loop: "true" });
    this.reactorAud = this.sound.add("reactorAud", { volume: 0.2 });
    this.reactorAudTwo = this.sound.add("reactorAudTwo", {
      volume: 0.2,
      loop: "true",
    });
    this.reactorFadeAud = this.sound.add("reactorFade", { volume: 0.2 });
    this.thrusterFadeAud = this.sound.add("thrusterFade", { volume: 0.6 });
    this.missileLaunchAud = this.sound.add("missileLaunch", { volume: 0.4 });
    this.missileThrust = this.sound.add("thrusterAud", { volume: 0.8 });
    this.missileExpoAud = this.sound.add("missileExpo", { volume: 1 });
  };

  radians_to_degrees = (radians) => {
    let pi = Math.PI;
    return radians * (180 / pi);
  };

  findNameIndex = (value) => {
    const name = value.name[0];
    const parts = name.split("-");
    return parts[1];
  };

  positionBackground = (property, value) => {
    property.play(value);
    property.setVelocityY(300);
    property.setOrigin(0, 1);
  };

  // positionEnemyShips = (property, distancingOne, distancingTwo, y) => {
  //     this.physics.moveTo(property, distancingOne + distancingTwo * gameOptions.enemyShipsDistancing, y, 200);
  //     property.setOrigin(0.5, 0.5)
  // };

  adjustAngle = (property, angle) => {
    property.angle.propertyValue = this.radians_to_degrees(angle);
  };

  activatePDCs = function (pDCOne, pDCTwo, pDCThree, pDCFour, pDCFive) {
    let vol = 0.5;
    for (let i = 0; i < 5; i++) {
      const p = this.pDCGroup.children.entries[i].props;
      const n = arguments[i].split("-")[1];
      if (n === "a") {
        p.pDCFire = true;
        vol += 0.1;
      } else if (n === "d") p.pDCFire = false;
    }
    if (vol === 0.5) vol = 1;
    this.pDCAud.volume = vol;
  };

  missileThrustersRightTurn = (value) => {
    value.missileThrustLeftTop.on = true;
    value.missileThrustRightBottom.on = true;
  };

  missileThrustersLeftTurn = (value) => {
    value.missileThrustRightTop.on = true;
    value.missileThrustLeftBottom.on = true;
  };

  missileThrustersRightTurnOff = (value) => {
    value.missileThrustLeftTop.on = false;
    value.missileThrustRightBottom.on = false;
  };

  missileThrustersLeftTurnOff = (value) => {
    value.missileThrustRightTop.on = false;
    value.missileThrustLeftBottom.on = false;
  };

  firePDC = (property, coordinates, rotate, muzzleFlash, destination) => {
    property = this.firedPDCGroup.create(coordinates.x, coordinates.y, "pDC");
    property.setOrigin(0.5, 1);
    property.rotation = rotate + Math.PI / 2;
    this.physics.moveTo(property, destination.x, destination.y, 2000);
    muzzleFlash.on = true;
  };

  getKeyByValue = (object, value) => {
    return Object.keys(object).find((key) => object[key] === value);
  };

  boundResetMissile = (missile) => {
    let p = missile.props;
    p.missileReactorEmitter.on = false;
    this.missileThrustersRightTurnOff(p);
    this.missileThrustersLeftTurnOff(p);
    missile.active = false;
    p = {};
    this.addMissiles(gameOptions.missiles, missile);
    missile.setAcceleration(0, 0);
    missile.setVelocity(0, 0);
  };

  expload = (missile, meteor) => {
    let p = missile.props;
    const number = this.findNameIndex(missile);
    const e = this.expoGroup.children.entries[number - 1].props;
    const expo = this.missileExpoAud;
    if (p.missileFire === true) expo.play();
    p.missileFire = false;
    p.contact = true;
    e.expoReactorEmitter.x.propertyValue = missile.x;
    e.expoReactorEmitter.y.propertyValue = missile.y;
    e.expoReactorEmitter.active = true;
    p.missileReactorEmitter.on = false;
    missile.visible = false;
    missile.active = false;
    missile.setAcceleration(0, 0);
    missile.setVelocity(0, 0);
    this.missileThrustersRightTurnOff(p);
    this.missileThrustersLeftTurnOff(p);
    const n = this.meteorGroup.children.entries.indexOf(meteor);
    const m = this.meteorGroup.spawnCoordinates;
    const rangeX = Phaser.Math.Between(
      this.game.config.width + gameOptions.meteors.xRadius,
      5 * this.game.config.width
    );
    const rangeY = Phaser.Math.Between(m[`start-${n + 1}`], m[`end-${n + 1}`]);
    this.meteorGroup.children.entries[n].x = rangeX;
    this.meteorGroup.children.entries[n].y = rangeY;
    let resetMissile = () => {
      if (e.expoReactorEmitter.active === false) {
        p = {};
        this.addMissiles(gameOptions.missiles, missile);
        missile.setAcceleration(0, 0);
        missile.setVelocity(0, 0);
      } else {
        this.time.delayedCall(10, () => {
          resetMissile();
        });
      }
    };
    resetMissile();
  };

  calcAngle = (value) => {
    let xAngle = Math.cos(value);
    let yAngle = Math.sin(value);
    return Math.atan2(yAngle, xAngle);
  };

  adjustPosition = (vec, vecAngle, vecMagnitude, target, relative) => {
    vec = this.physics.velocityFromRotation(vecAngle, vecMagnitude);
    target.x = relative.x + vec.x;
    target.y = relative.y + vec.y;
  };

  findMissileEjectAngle = (majorAngle, minorAngle) => {
    let ejectAngle;
    if (majorAngle < 0 && majorAngle > -Math.PI) {
      if (minorAngle >= 0 && minorAngle <= Math.PI / 2) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation + Math.PI / 3),
          Math.cos(this.player.rotation + Math.PI / 3)
        );
      } else if (minorAngle >= -Math.PI / 2 && minorAngle < 0) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation - Math.PI / 3),
          Math.cos(this.player.rotation - Math.PI / 3)
        );
      } else if (minorAngle > Math.PI / 2 && minorAngle <= Math.PI) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation + (2 * Math.PI) / 3),
          Math.cos(this.player.rotation + (2 * Math.PI) / 3)
        );
      } else if (minorAngle < -Math.PI / 2 && minorAngle >= -Math.PI) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation - (2 * Math.PI) / 3),
          Math.cos(this.player.rotation - (2 * Math.PI) / 3)
        );
      }
    } else if (majorAngle < Math.PI && majorAngle > 0) {
      if (minorAngle >= 0 && minorAngle <= Math.PI / 2) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation - (2 * Math.PI) / 3),
          Math.cos(this.player.rotation - (2 * Math.PI) / 3)
        );
      } else if (minorAngle >= -Math.PI / 2 && minorAngle < 0) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation - (2 * Math.PI) / 3),
          Math.cos(this.player.rotation - (2 * Math.PI) / 3)
        );
      } else if (minorAngle > Math.PI / 2 && minorAngle <= Math.PI) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation - Math.PI / 3),
          Math.cos(this.player.rotation - Math.PI / 3)
        );
      } else if (minorAngle < -Math.PI / 2 && minorAngle >= -Math.PI) {
        ejectAngle = Math.atan2(
          Math.sin(this.player.rotation + Math.PI / 3),
          Math.cos(this.player.rotation + Math.PI / 3)
        );
      }
    }
    return ejectAngle;
  };

  addMissiles = (config, currentMissile) => {
    if (!currentMissile) this.missileGroup = this.physics.add.group();
    let missileProps = {};

    for (let i = 1; i < config.missilesNumber + 1; i++) {
      const reactorParticles = this.add.particles("spark");
      const thrustTwoParticles = this.add.particles("whiteFlareTwo");
      const missileReactorEmitter = reactorParticles.createEmitter({
        angle: -180,
        speed: 700,
        emitX: 100,
        emitY: 100,
        lifespan: { min: 1.38, max: 1.5 },
        blendMode: "ADD",
        on: false,
      });

      // Missiles thrusters emmiters:
      const emitter = thrustTwoParticles.createEmitter({
        angle: 90,
        speed: config.missileThrustEmitterSpeed,
        lifespan: { min: 10, max: 15 },
        blendMode: "ADD",
        on: false,
      });

      const emitterTwo = thrustTwoParticles.createEmitter({
        angle: -90,
        speed: config.missileThrustEmitterSpeed,
        lifespan: { min: 10, max: 15 },
        blendMode: "ADD",
        on: false,
      });

      const emitterThree = thrustTwoParticles.createEmitter({
        angle: 90,
        speed: config.missileThrustEmitterSpeed,
        lifespan: { min: 10, max: 15 },
        blendMode: "ADD",
        on: false,
      });

      const emitterFour = thrustTwoParticles.createEmitter({
        angle: -90,
        speed: config.missileThrustEmitterSpeed,
        lifespan: { min: 10, max: 15 },
        blendMode: "ADD",
        on: false,
      });

      let missile, missileReactor, missileThrusterOne, missileThrusterTwo;
      if (!currentMissile) {
        missile = this.physics.add.image(
          this.worldBounds.width / 2,
          this.worldBounds.height - 160,
          "missile"
        );
        missileReactor = this.physics.add.image(
          this.worldBounds.width / 2 - 2,
          this.worldBounds.height - 160,
          "blank"
        );
        missileThrusterOne = this.physics.add.image(
          this.worldBounds.width / 2 - 1,
          this.worldBounds.height - 160,
          "blank"
        );
        missileThrusterTwo = this.physics.add.image(
          this.worldBounds.width / 2 - 1,
          this.worldBounds.height - 160,
          "blank"
        );
      } else {
        missileReactor = currentMissile.props.missileReactor;
        missileThrusterOne = currentMissile.props.missileThrusterOne;
        missileThrusterTwo = currentMissile.props.missileThrusterTwo;
      }

      missileProps = {
        missileReactor: missileReactor,
        missileThrusterOne: missileThrusterOne,
        missileThrusterTwo: missileThrusterTwo,
        missileReactorEmitter: missileReactorEmitter,
        missileThrustRightTop: emitter,
        missileThrustLeftTop: emitterTwo,
        missileThrustRightBottom: emitterThree,
        missileThrustLeftBottom: emitterFour,
        missileAnchorOne: 0,
        missileAnchorTwo: 0,
        missileAnchorSeekerOne: true,
        missileAnchorSeekerTwo: true,
        missileDirected: false,
        missileFired: false,
        missileFire: false,
        playMissileLaunch: true,
        playMissileThrust: true,
        missileLaunchAud: null,
        missileThrustAud: null,
        missileFiredAngle: null,
        launchDistance: 0,
        missileX: 0,
        missileY: 0,
        missileEjectAngle: 0,
        missileAccelerationYAngle: 0,
        missileAccelerationXAngle: 0,
        missileAccelerationAngle: 0,
        missileReactorYAngle: 0,
        missileReactorXAngle: 0,
        missileReactorAngle: 0,
        missileReactorVec: null,
        missileThrusterOneVec: null,
        missileThrusterTwoVec: null,
        missileThrustYAngle: 0,
        missileThrustXAngle: 0,
        missileThrustAngle: 0,
        missileThrustYAngleTwo: 0,
        missileThrustXAngleTwo: 0,
        missileThrustAngleTwo: 0,
        missileVec: null,
        contact: false,
        killVelocity: false,
        missileTarget: null,
      };

      //Positioning emitters:
      missileProps.missileReactorEmitter.startFollow(
        missileProps.missileReactor
      );
      missileProps.missileThrustRightTop.startFollow(
        missileProps.missileThrusterOne
      );
      missileProps.missileThrustLeftTop.startFollow(
        missileProps.missileThrusterOne
      );
      missileProps.missileThrustRightBottom.startFollow(
        missileProps.missileThrusterTwo
      );
      missileProps.missileThrustLeftBottom.startFollow(
        missileProps.missileThrusterTwo
      );

      if (!currentMissile) {
        missile.props = missileProps;
        missile.name = [`missile-${i}`];
        this.missileGroup.add(missile);
      } else {
        currentMissile.props = missileProps;
        currentMissile.props.missileTarget = null;
        currentMissile.visible = true;
        currentMissile.active = true;
      }
    }
  };

  addExplosions = () => {
    this.expoGroup = this.physics.add.group();
    let expoProps = {};
    for (let i = 1; i < gameOptions.missiles.missilesNumber + 1; i++) {
      const expoParticles = this.add.particles("spark");
      const expoReactorEmitter = expoParticles.createEmitter({
        x: 0,
        y: 0,
        alpha: 1,
        speed: { min: -800, max: 800 },
        angle: { min: 0, max: 360 },
        scaleX: 1,
        scaleY: 1,
        lifespan: 60,
        blendMode: "SCREEN",
        active: false,
      });
      let expo;
      expo = this.physics.add.image(-1, -1, "blank");
      expo.visible = false;

      expoProps = {
        expoReactorEmitter: expoReactorEmitter,
        expoPartOne: false,
        expoPartTwo: false,
      };
      expo.props = expoProps;
      this.expoGroup.add(expo);
    }
  };

  addPlayer = (config) => {
    const reactorParticles = this.add.particles("spark");
    const reactorEmitter = reactorParticles.createEmitter({
      angle: 90,
      speed: 700,
      scaleX: 1,
      scaleY: 1,
      lifespan: { min: 13.8, max: 15 },
      blendMode: "ADD",
      on: false,
    });

    this.player = this.physics.add.image(
      this.worldBounds.width / 2,
      this.worldBounds.height - 160,
      "roci"
    );
    const reactor = this.physics.add.image(
      this.worldBounds.width / 2,
      this.worldBounds.height - 75,
      "blank"
    );
    const thrusterTop = this.physics.add.image(
      this.worldBounds.width / 2,
      this.worldBounds.height - 195,
      "blank"
    );
    const thrusterBottom = this.physics.add.image(
      this.worldBounds.width / 2,
      this.worldBounds.height - 110,
      "blank"
    );

    const thrusterParticles = this.add.particles("whiteFlare");
    let thrusters = {};
    for (let i = 1; i < 5; i++) {
      thrusters[`t-${i}`] = thrusterParticles.createEmitter({
        angle: 0,
        speed: config.thrusterEmitterSpeed,
        lifespan: { min: 0, max: 20 },
        blendMode: "ADD",
        on: false,
      });
    }

    const playerProps = {
      reactor: reactor,
      thrusterTop: thrusterTop,
      thrusterBottom: thrusterBottom,
      reactorEmitter: reactorEmitter,
      thrusterRTEmitter: thrusters["t-1"],
      thrusterLTEmitter: thrusters["t-2"],
      thrusterRBEmitter: thrusters["t-3"],
      thrusterLBEmitter: thrusters["t-4"],
      accelerationAngle: 0,
      reactorAngle: 0,
      thrusterRAngle: 0,
      thrusterLAngle: 0,
      reactorVec: null,
      thrusterTVec: null,
      thrusterBVec: null,
      reactorAud: this.reactorAud,
      reactorAudTwo: this.reactorAudTwo,
      reactorFadeAud: this.reactorFadeAud,
      thrusterAud: this.thrusterAud,
      thrusterFadeAud: this.thrusterFadeAud,
      playthrusterFadeAud: false,
    };

    playerProps.reactorEmitter.startFollow(playerProps.reactor);
    playerProps.thrusterRTEmitter.startFollow(playerProps.thrusterTop);
    playerProps.thrusterLTEmitter.startFollow(playerProps.thrusterTop);
    playerProps.thrusterRBEmitter.startFollow(playerProps.thrusterBottom);
    playerProps.thrusterLBEmitter.startFollow(playerProps.thrusterBottom);

    this.player.props = playerProps;
  };

  addMeteors = (confiG) => {
    this.meteorGroup = this.physics.add.group();
    let meteorSpawnCoordinates = {};
    const meteorYSpawnArea =
      (this.game.config.height - confiG.number * 2 * confiG.yRadius) /
      confiG.number;
    const m = meteorSpawnCoordinates;
    for (let i = 1; i < confiG.number + 1; i++) {
      m[`end-0`] = 0;
      m[`start-${i}`] = m[`end-${i - 1}`] + confiG.yRadius * 2;
      if (i === 1) m[`start-${i}`] = confiG.yRadius;
      m[`end-${i}`] = m[`start-${i}`] + meteorYSpawnArea;
      if (i === confiG.number) this.meteorGroup.spawnCoordinates = m;
    }

    for (let i = 1; i < confiG.number + 1; i++) {
      let m = meteorSpawnCoordinates;
      const rangeX = Phaser.Math.Between(
        this.game.config.width + confiG.xRadius,
        5 * this.game.config.width
      );
      const rangeY = Phaser.Math.Between(m[`start-${i}`], m[`end-${i}`]);
      const meteorShape = Math.floor(Phaser.Math.Between(0, 26));
      const meteor = this.meteorGroup
        .create(rangeX, rangeY, "meteor", meteorShape)
        .setInteractive();
      const scale = Phaser.Math.Between(confiG.scale[0], confiG.scale[1]);
      meteor.setScale(scale / 100);
      meteor.setVelocityX(
        -Phaser.Math.Between(confiG.velocity[0], confiG.velocity[1])
      );
      meteor.body.angularVelocity = Phaser.Math.Between(
        confiG.rotationSpeed[0],
        confiG.rotationSpeed[1]
      );
      meteor.setImmovable(true);
    }
  };

  addPDCs = () => {
    this.pDCGroup = this.physics.add.group();
    this.pDCTargetGroup = this.physics.add.group();
    this.firedPDCGroup = this.physics.add.group();

    let pDCProps = {};
    let pDCTargetProps = {};
    let pDCGroupProps = {
      defenceCircle: false,
      defenceCircleStart: false,
      audioInZone: true,
      audioOn: true,
      rotation: 0,
    };
    this.pDCGroup.props = pDCGroupProps;

    for (let i = 1; i < 6; i++) {
      let pDCName;
      if (i === 1) pDCName = "topLeft";
      if (i === 2) pDCName = "topRight";
      if (i === 3) pDCName = "centerLeft";
      if (i === 4) pDCName = "centerRight";
      if (i === 5) pDCName = "bottom";
      const muzzleFlashParticles = this.add.particles("muzzleFlash");
      const muzzleFlash = muzzleFlashParticles.createEmitter({
        lifespan: { min: 10, max: 15 },
        speed: 150,
        blendMode: "ADD",
        on: false,
      });

      const pDC = this.physics.add
        .image(this.worldBounds.width / 2, this.worldBounds.height - 75, "pDC")
        .setVisible(false);
      const pDCTarget = this.physics.add
        .image(
          this.worldBounds.width / 2,
          this.worldBounds.height - 75,
          "blank"
        )
        .setVisible(false);

      pDCProps = {
        pDCFire: true,
        muzzleFlash: muzzleFlash,
        XAngle: 0,
        YAngle: 0,
        angle: 0,
        vec: null,
        firedAngle: 0,
      };

      pDCTargetProps = {
        XAngle: 0,
        YAngle: 0,
        angle: 0,
        vec: null,
        firedAngle: 0,
      };

      pDCProps.muzzleFlash.startFollow(pDC);

      pDC.props = pDCProps;
      pDC.name = pDCName;
      pDCTarget.props = pDCTargetProps;
      pDCTarget.name = pDCName;

      this.pDCGroup.add(pDC);
      this.pDCTargetGroup.add(pDCTarget);
    }
  };

  updatePlayer = (config) => {
    const p = this.player.props;

    // Player angles & vectors:
    p.accelerationAngle = this.calcAngle(this.player.rotation - Math.PI / 2);
    p.reactorAngle = this.calcAngle(this.player.rotation + Math.PI / 2);
    p.thrusterRAngle = this.calcAngle(this.player.rotation);
    p.thrusterLAngle = this.calcAngle(this.player.rotation - Math.PI);
    this.adjustPosition(
      p.reactorVec,
      p.reactorAngle,
      config.reactorDistance,
      p.reactor,
      this.player
    );
    this.adjustPosition(
      p.thrusterTVec,
      p.accelerationAngle,
      config.thrustersDistance,
      p.thrusterTop,
      this.player
    );
    this.adjustPosition(
      p.thrusterBVec,
      p.reactorAngle,
      config.thrustersDistance,
      p.thrusterBottom,
      this.player
    );
    this.adjustAngle(p.reactorEmitter, p.reactorAngle);
    this.adjustAngle(p.thrusterRTEmitter, p.thrusterRAngle);
    this.adjustAngle(p.thrusterLTEmitter, p.thrusterLAngle);
    this.adjustAngle(p.thrusterRBEmitter, p.thrusterRAngle);
    this.adjustAngle(p.thrusterLBEmitter, p.thrusterLAngle);

    // Controlling ship:

    /* Thrusters */
    if (this.cursors.right.isDown) {
      this.player.body.angularVelocity += 0.3;
      p.thrusterRBEmitter.on = true;
      p.thrusterLTEmitter.on = true;
      p.thrusterLBEmitter.on = false;
      p.thrusterRTEmitter.on = false;
    } else if (this.cursors.left.isDown) {
      this.player.body.angularVelocity -= 0.3;
      p.thrusterLBEmitter.on = true;
      p.thrusterRTEmitter.on = true;
      p.thrusterRBEmitter.on = false;
      p.thrusterLTEmitter.on = false;
    } else {
      p.thrusterLBEmitter.on = false;
      p.thrusterRTEmitter.on = false;
      p.thrusterRBEmitter.on = false;
      p.thrusterLTEmitter.on = false;
      p.thrusterAud.stop();
      if (p.playthrusterFadeAud === true) {
        p.thrusterFadeAud.play();
        p.playthrusterFadeAud = false;
      }
    }

    /* Reactor */
    const upJustPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up);
    const downJustPressed = Phaser.Input.Keyboard.JustDown(this.cursors.down);

    if (upJustPressed) {
      if (config.playerAccelaration < 20) {
        p.reactorEmitter.scaleX.propertyValue += config.reactorScaling;
        p.reactorEmitter.scaleY.propertyValue += config.reactorScaling;
        config.playerAccelaration += 5;
        if (config.playerAccelaration === 5) p.reactorAud.play();
        if (
          config.playerAccelaration === 10 ||
          config.playerAccelaration === 15 ||
          config.playerAccelaration === 20
        ) {
          p.reactorAud.volume += 0.05;
          p.reactorAudTwo.volume += 0.05;
          p.thrusterAud.volume += 0.2;
        }
      }
      p.reactorEmitter.on = true;
    } else if (downJustPressed) {
      if (config.playerAccelaration > 0) {
        p.reactorEmitter.scaleX.propertyValue -= config.reactorScaling;
        p.reactorEmitter.scaleY.propertyValue -= config.reactorScaling;
        config.playerAccelaration -= 5;
      }
      if (
        config.playerAccelaration === 15 ||
        config.playerAccelaration === 10 ||
        config.playerAccelaration === 5
      ) {
        p.reactorAud.volume -= 0.05;
        p.reactorAudTwo.volume -= 0.05;
        p.thrusterAud.volume -= 0.2;
      }
      if (config.playerAccelaration <= 0) {
        p.reactorEmitter.on = false;
        p.reactorAud.stop();
        p.reactorAudTwo.stop();
        p.reactorFadeAud.play();
      }
    }

    if (p.reactorEmitter.on === true) {
      this.player.setAccelerationX(
        config.playerAccelaration * Math.cos(p.accelerationAngle)
      );
      if (p.accelerationAngle > 0) {
        this.player.setAccelerationY(
          Math.sqrt(
            Math.pow(config.playerAccelaration, 2) -
              Math.pow(
                config.playerAccelaration * Math.cos(p.accelerationAngle),
                2
              )
          )
        );
      } else if (p.accelerationAngle <= 0) {
        this.player.setAccelerationY(
          -Math.sqrt(
            Math.pow(config.playerAccelaration, 2) -
              Math.pow(
                config.playerAccelaration * Math.cos(p.accelerationAngle),
                2
              )
          )
        );
      }
    }
  };

  updateMissiles = (config) => {
    this.missileGroup.getChildren().forEach((missile) => {
      const p = missile.props;
      const number = this.findNameIndex(missile);
      const e = this.expoGroup.children.entries[number - 1].props;

      // Missile angles & vectors:
      p.missileAccelerationAngle = this.calcAngle(missile.rotation);
      p.missileReactorAngle = this.calcAngle(missile.rotation + Math.PI);
      p.missileThrustAngle = this.calcAngle(missile.rotation + Math.PI / 2);
      p.missileThrustAngleTwo = this.calcAngle(missile.rotation - Math.PI / 2);
      this.adjustPosition(
        p.missileReactorVec,
        p.missileReactorAngle,
        config.missileReactorDistance,
        p.missileReactor,
        missile
      );
      this.adjustPosition(
        p.missileThrusterOneVec,
        p.missileAccelerationAngle,
        config.missileThrustDistance,
        p.missileThrusterOne,
        missile
      );
      this.adjustPosition(
        p.missileThrusterTwoVec,
        p.missileReactorAngle,
        config.missileThrustDistance,
        p.missileThrusterTwo,
        missile
      );
      this.adjustAngle(p.missileReactorEmitter, p.missileReactorAngle);
      this.adjustAngle(p.missileThrustRightTop, p.missileThrustAngle);
      this.adjustAngle(p.missileThrustLeftTop, p.missileThrustAngleTwo);
      this.adjustAngle(p.missileThrustRightBottom, p.missileThrustAngle);
      this.adjustAngle(p.missileThrustLeftBottom, p.missileThrustAngleTwo);

      // Before fire:
      if (p.missileFire === false) {
        missile.x = this.player.x;
        missile.y = this.player.y;
        missile.rotation = this.player.props.accelerationAngle;
      }

      // Missile eject:
      let targetAngle;
      if (
        this.mouseClick.isDown &&
        p.missileFire === false &&
        config.switchToMissile === true &&
        p.missileTarget !== null &&
        e.expoReactorEmitter.active === false
      ) {
        p.missileX = this.player.x;
        p.missileY = this.player.y;
        targetAngle = Phaser.Math.Angle.Between(
          this.player.x,
          this.player.y,
          p.missileTarget.x,
          p.missileTarget.y
        );
        p.missileEjectAngle = this.findMissileEjectAngle(
          p.missileAccelerationAngle,
          targetAngle
        );

        p.missileFire = true;
        if (p.playMissileThrust === true) {
          p.missileThrustAud = this.missileThrust;
          p.missileThrustAud.play();
          p.playMissileThrust = false;
        }
      }

      if (
        (p.missileDirected === false && p.missileFire === true) ||
        (p.launchDistance <= config.minLaunchDistance && p.missileFire === true)
      ) {
        if (p.launchDistance === 0) {
          missile.setVelocityX(
            config.missileEjectVelocity * Math.cos(p.missileEjectAngle)
          );
          if (targetAngle > 0) {
            missile.setVelocityY(
              Math.sqrt(
                Math.pow(120, 2) -
                  Math.pow(120 * Math.cos(p.missileEjectAngle), 2)
              )
            );
          } else if (targetAngle <= 0) {
            missile.setVelocityY(
              -Math.sqrt(
                Math.pow(120, 2) -
                  Math.pow(120 * Math.cos(p.missileEjectAngle), 2)
              )
            );
          }
        }
        p.launchDistance += 1;
      }

      if (p.launchDistance >= config.minLaunchDistance) {
        p.missileFired = true;
      }

      // Selecting missile target
      if (p.missileTarget !== null) {
        p.missileFiredAngle = Phaser.Math.Angle.Between(
          missile.x,
          missile.y,
          p.missileTarget.x,
          p.missileTarget.y
        );
      }

      // Spinning missile:
      if (p.missileFire === true) {
        if (p.missileFiredAngle >= 0 && missile.rotation >= 0) {
          if (
            Math.abs(p.missileFiredAngle - missile.rotation) >=
            config.missileRotationSpeed + 0.001
          ) {
            if (p.missileFiredAngle > missile.rotation) {
              missile.rotation += config.missileRotationSpeed;
              this.missileThrustersRightTurn(p);
              this.missileThrustersLeftTurnOff(p);
            }
            if (p.missileFiredAngle < missile.rotation) {
              missile.rotation -= config.missileRotationSpeed;
              this.missileThrustersLeftTurn(p);
              this.missileThrustersRightTurnOff(p);
            }
          } else {
            p.missileDirected = true;
          }
        } else if (p.missileFiredAngle <= 0 && missile.rotation <= 0) {
          if (
            Math.abs(p.missileFiredAngle - missile.rotation) >=
            config.missileRotationSpeed + 0.001
          ) {
            if (p.missileFiredAngle > missile.rotation) {
              missile.rotation += config.missileRotationSpeed;
              this.missileThrustersRightTurn(p);
              this.missileThrustersLeftTurnOff(p);
            }
            if (p.missileFiredAngle < missile.rotation) {
              missile.rotation -= config.missileRotationSpeed;
              this.missileThrustersLeftTurn(p);
              this.missileThrustersRightTurnOff(p);
            }
          } else {
            p.missileDirected = true;
          }
        } else if (p.missileFiredAngle >= 0 && missile.rotation <= 0) {
          if (p.missileAnchorSeekerOne === true) {
            p.missileAnchorOne = -missile.rotation;
            p.missileAnchorSeekerOne = false;
            p.missileAnchorSeekerTwo = true;
          }
          if (p.missileAnchorOne + p.missileFiredAngle <= Math.PI) {
            if (
              Math.abs(p.missileFiredAngle + missile.rotation) >=
                config.missileRotationSpeed + 0.001 ||
              missile.rotation < -(config.missileRotationSpeed + 0.001)
            ) {
              missile.rotation += config.missileRotationSpeed;
              this.missileThrustersRightTurn(p);
              this.missileThrustersLeftTurnOff(p);
            }
          } else if (p.missileAnchorOne + p.missileFiredAngle >= Math.PI) {
            if (
              Math.abs(p.missileFiredAngle + missile.rotation) >=
                config.missileRotationSpeed + 0.001 ||
              missile.rotation < -(config.missileRotationSpeed + 0.001)
            ) {
              missile.rotation -= config.missileRotationSpeed;
              this.missileThrustersLeftTurn(p);
              this.missileThrustersRightTurnOff(p);
            }
          }
        } else if (p.missileFiredAngle <= 0 && missile.rotation >= 0) {
          if (p.missileAnchorSeekerTwo === true) {
            p.missileAnchorTwo = -missile.rotation;
            p.missileAnchorSeekerTwo = false;
            p.missileAnchorSeekerOne = true;
          }
          if (p.missileAnchorTwo + p.missileFiredAngle >= -Math.PI) {
            if (
              Math.abs(p.missileFiredAngle + missile.rotation) >=
                config.missileRotationSpeed + 0.001 ||
              missile.rotation > config.missileRotationSpeed + 0.001
            ) {
              missile.rotation -= config.missileRotationSpeed;
              this.missileThrustersLeftTurn(p);
              this.missileThrustersRightTurnOff(p);
            }
          } else if (p.missileAnchorTwo + p.missileFiredAngle <= -Math.PI) {
            if (
              Math.abs(p.missileFiredAngle + missile.rotation) >=
                config.missileRotationSpeed + 0.001 ||
              missile.rotation > config.missileRotationSpeed + 0.001
            ) {
              missile.rotation += config.missileRotationSpeed;
              this.missileThrustersRightTurn(p);
              this.missileThrustersLeftTurnOff(p);
            }
          }
        }
      }

      // Firing missile
      if (p.missileDirected === true && p.missileFired === true) {
        if (p.contact === false) {
          p.missileReactorEmitter.on = true;
        } else {
          p.missileReactorEmitter.on = false;
        }

        this.missileThrustersRightTurnOff(p);
        this.missileThrustersLeftTurnOff(p);
        if (missile.enable !== false) {
          if (p.killVelocity === false) {
            missile.setVelocity(0);
            p.killVelocity = true;
          }
          this.physics.moveTo(
            missile,
            p.missileTarget.x,
            p.missileTarget.y,
            config.missileFiredVelocity
          );
          if (p.playMissileLaunch === true) {
            p.missileThrustAud.stop();
            p.missileLaunchAud = this.missileLaunchAud;
            p.missileLaunchAud.play();
            p.playMissileLaunch = false;
          }
        }
      }

      // Resetting missiles exiting world:
      if (
        this.player.x < this.worldBounds.width &&
        this.player.y < this.worldBounds.height &&
        this.player.x > 0 &&
        this.player.y > 0
      ) {
        if (
          missile.x > this.worldBounds.width ||
          missile.y > this.worldBounds.height ||
          missile.x < 0 ||
          missile.y < 0
        ) {
          this.boundResetMissile(missile);
        }
      }
    }, this);
  };

  updateExplosions = () => {
    this.expoGroup.getChildren().forEach((expo) => {
      const e = expo.props;
      if (e.expoReactorEmitter.active === true) {
        if (
          e.expoPartOne === false &&
          e.expoReactorEmitter.scaleX.propertyValue <= 45
        ) {
          e.expoReactorEmitter.scaleX.propertyValue += 4.5;
          e.expoReactorEmitter.scaleY.propertyValue += 4.5;
          e.expoReactorEmitter.alpha.propertyValue -= 0.015;
        } else if (
          e.expoPartOne === false &&
          e.expoReactorEmitter.scaleX.propertyValue <= 90
        ) {
          e.expoReactorEmitter.scaleX.propertyValue += 3.75;
          e.expoReactorEmitter.scaleY.propertyValue += 3.75;
          e.expoReactorEmitter.alpha.propertyValue -= 0.015;
        } else if (
          e.expoPartOne === false &&
          e.expoReactorEmitter.scaleX.propertyValue <= 135
        ) {
          e.expoReactorEmitter.scaleX.propertyValue += 3;
          e.expoReactorEmitter.scaleY.propertyValue += 3;
          e.expoReactorEmitter.alpha.propertyValue -= 0.015;
        }
        if (e.expoReactorEmitter.scaleX.propertyValue >= 135) {
          e.expoPartOne = true;
          e.expoPartTwo = true;
          e.expoReactorEmitter.alpha.propertyValue = 0.8;
        }
        if (
          e.expoPartTwo === true &&
          e.expoReactorEmitter.lifespan.propertyValue >= 0
        ) {
          e.expoReactorEmitter.lifespan.propertyValue -= 1;
        } else if (
          e.expoPartTwo === true &&
          e.expoReactorEmitter.lifespan.propertyValue <= 0 &&
          e.expoReactorEmitter.scaleX.propertyValue >= 0
        ) {
          e.expoReactorEmitter.alpha.propertyValue -= 0.0015;
          e.expoReactorEmitter.scaleX.propertyValue -= 0.1;
          e.expoReactorEmitter.scaleY.propertyValue -= 0.1;
        }
        if (e.expoReactorEmitter.scaleX.propertyValue <= 0) {
          e.expoReactorEmitter.scaleX.propertyValue = 0;
          e.expoReactorEmitter.scaleY.propertyValue = 0;
          e.expoReactorEmitter.active = false;
          e.expoPartOne = false;
          e.expoPartTwo = false;
          e.expoReactorEmitter.scaleX.propertyValue = 1;
          e.expoReactorEmitter.scaleY.propertyValue = 1;
          e.expoReactorEmitter.alpha.propertyValue = 1;
          e.expoReactorEmitter.lifespan.propertyValue = 60;
        }
      }
    }, this);
  };

  updateMeteors = (confiG) => {
    this.meteorGroup.getChildren().forEach((meteor) => {
      if (meteor.x + confiG.xRadius * 2 < 0) {
        const n = this.meteorGroup.children.entries.indexOf(meteor);
        const m = this.meteorGroup.spawnCoordinates;
        const rangeX = Phaser.Math.Between(
          this.game.config.width + confiG.xRadius,
          5 * this.game.config.width
        );
        const rangeY = Phaser.Math.Between(
          m[`start-${n + 1}`],
          m[`end-${n + 1}`]
        );
        this.meteorGroup.children.entries[n].x = rangeX;
        this.meteorGroup.children.entries[n].y = rangeY;
      }
    }, this);
  };

  updatePDCs = (config) => {
    const pG = this.pDCGroup.props;
    const pDCAud = this.pDCAud;
    const frame = this.frame;
    const pL = this.player.props;
    let pDCs = {};
    let pDCsTargets = {};

    this.pDCGroup.getChildren().forEach((pDC) => {
      const p = pDC.props;

      if (pDC.name === "topLeft") {
        p.angle = this.calcAngle(
          this.player.rotation - Math.PI + Math.atan(48 / 13)
        );
        this.adjustPosition(
          p.vec,
          p.angle,
          Math.sqrt(Math.pow(48, 2) + Math.pow(13, 2)),
          pDC,
          this.player
        );
        p.firedAngle = Phaser.Math.Angle.Between(
          pDC.x,
          pDC.y,
          this.mouse.x,
          this.mouse.y
        );
        pDCs.p1 = pDC;
      }

      if (pDC.name === "topRight") {
        p.angle = this.calcAngle(this.player.rotation - Math.atan(48 / 13));
        this.adjustPosition(
          p.vec,
          p.angle,
          Math.sqrt(Math.pow(48, 2) + Math.pow(13, 2)),
          pDC,
          this.player
        );
        p.firedAngle = Phaser.Math.Angle.Between(
          pDC.x,
          pDC.y,
          this.mouse.x,
          this.mouse.y
        );
        pDCs.p2 = pDC;
      }

      if (pDC.name === "centerLeft") {
        p.angle = this.calcAngle(
          this.player.rotation - Math.PI + Math.atan(7 / 24)
        );
        this.adjustPosition(
          p.vec,
          p.angle,
          Math.sqrt(Math.pow(24, 2) + Math.pow(7, 2)),
          pDC,
          this.player
        );
        p.firedAngle = Phaser.Math.Angle.Between(
          pDC.x,
          pDC.y,
          this.mouse.x,
          this.mouse.y
        );
        pDCs.p3 = pDC;
      }

      if (pDC.name === "centerRight") {
        p.angle = this.calcAngle(this.player.rotation - Math.atan(7 / 24));
        this.adjustPosition(
          p.vec,
          p.angle,
          Math.sqrt(Math.pow(24, 2) + Math.pow(7, 2)),
          pDC,
          this.player
        );
        p.firedAngle = Phaser.Math.Angle.Between(
          pDC.x,
          pDC.y,
          this.mouse.x,
          this.mouse.y
        );
        pDCs.p4 = pDC;
      }

      if (pDC.name === "bottom") {
        p.angle = pL.reactorAngle;
        this.adjustPosition(p.vec, p.angle, 30, pDC, this.player);
        p.firedAngle = Phaser.Math.Angle.Between(
          pDC.x,
          pDC.y,
          this.mouse.x,
          this.mouse.y
        );
        pDCs.p5 = pDC;
      }
    });

    if (this.pDCGroup.props.defenceCircle === true) {
      this.pDCTargetGroup.getChildren().forEach((pDCTarget) => {
        const p = pDCTarget.props;
        const d = gameOptions.player.reactorDistance;

        if (pDCTarget.name === "topLeft") {
          p.angle = this.calcAngle(
            pL.accelerationAngle - Math.PI / 5 + pG.rotation
          );
          this.adjustPosition(p.vec, p.angle, d, pDCTarget, this.player);
          p.firedAngle = Phaser.Math.Angle.Between(
            pDCs.p1.x,
            pDCs.p1.y,
            pDCTarget.x,
            pDCTarget.y
          );
          pDCsTargets.p1 = pDCTarget;
        }

        if (pDCTarget.name === "topRight") {
          p.angle = this.calcAngle(
            pL.accelerationAngle + Math.PI / 5 + pG.rotation
          );
          this.adjustPosition(p.vec, p.angle, d, pDCTarget, this.player);
          p.firedAngle = Phaser.Math.Angle.Between(
            pDCs.p2.x,
            pDCs.p2.y,
            pDCTarget.x,
            pDCTarget.y
          );
          pDCsTargets.p2 = pDCTarget;
        }

        if (pDCTarget.name === "centerLeft") {
          p.angle = this.calcAngle(
            pL.reactorAngle + (2 * Math.PI) / 5 + pG.rotation
          );
          this.adjustPosition(p.vec, p.angle, d, pDCTarget, this.player);
          p.firedAngle = Phaser.Math.Angle.Between(
            pDCs.p3.x,
            pDCs.p3.y,
            pDCTarget.x,
            pDCTarget.y
          );
          pDCsTargets.p3 = pDCTarget;
        }

        if (pDCTarget.name === "centerRight") {
          p.angle = this.calcAngle(
            pL.reactorAngle - (2 * Math.PI) / 5 + pG.rotation
          );
          this.adjustPosition(p.vec, p.angle, d, pDCTarget, this.player);
          p.firedAngle = Phaser.Math.Angle.Between(
            pDCs.p4.x,
            pDCs.p4.y,
            pDCTarget.x,
            pDCTarget.y
          );
          pDCsTargets.p4 = pDCTarget;
        }

        if (pDCTarget.name === "bottom") {
          p.angle = this.calcAngle(
            this.player.rotation + Math.PI / 2 + pG.rotation
          );
          this.adjustPosition(p.vec, p.angle, d, pDCTarget, this.player);
          p.firedAngle = Phaser.Math.Angle.Between(
            pDCs.p5.x,
            pDCs.p5.y,
            pDCTarget.x,
            pDCTarget.y
          );
          pDCsTargets.p5 = pDCTarget;
        }
      });
    }

    if (
      this.mouseClick.isDown &&
      gameOptions.missiles.switchToMissile === false &&
      pG.defenceCircle === false &&
      pDCs.p1.props.pDCFire === true
    ) {
      if (frame % 8 == 0) {
        if (pDCs.p1.props.pDCFire === true) {
          this.firePDC(
            this.pDC,
            pDCs.p1,
            pDCs.p1.props.firedAngle,
            pDCs.p1.props.muzzleFlash,
            this.mouse
          );
        }
        if (pDCs.p2.props.pDCFire === true) {
          this.firePDC(
            this.pDC,
            pDCs.p2,
            pDCs.p2.props.firedAngle,
            pDCs.p2.props.muzzleFlash,
            this.mouse
          );
        }
        if (pDCs.p3.props.pDCFire === true) {
          this.firePDC(
            this.pDC,
            pDCs.p3,
            pDCs.p3.props.firedAngle,
            pDCs.p3.props.muzzleFlash,
            this.mouse
          );
        }
        if (pDCs.p4.props.pDCFire === true) {
          this.firePDC(
            this.pDC,
            pDCs.p4,
            pDCs.p4.props.firedAngle,
            pDCs.p4.props.muzzleFlash,
            this.mouse
          );
        }
        if (pDCs.p5.props.pDCFire === true) {
          this.firePDC(
            this.pDC,
            pDCs.p5,
            pDCs.p5.props.firedAngle,
            pDCs.p5.props.muzzleFlash,
            this.mouse
          );
        }
        if (pG.audioOn === true && pDCs.p1.props.pDCFire === true) {
          pDCAud.play();
          pG.audioOn = false;
        }
        if (pG.audioInZone === false) {
          pDCAud.stop();
        }
      }
    } else if (pG.defenceCircle === true && pG.defenceCircleStart === true) {
      pG.rotation += config.defenceCircleRotationRate;
      if (pG.rotation >= (2 * Math.PI) / 5) {
        config.defenceCircleRotationRate = -config.defenceCircleRotationRate;
      } else if (pG.rotation <= -(2 * Math.PI) / 5) {
        config.defenceCircleRotationRate = -config.defenceCircleRotationRate;
      }

      if (frame % 8 == 0) {
        this.firePDC(
          this.pDC,
          pDCs.p1,
          pDCsTargets.p1.props.firedAngle,
          pDCs.p1.props.muzzleFlash,
          pDCsTargets.p1
        );
        this.firePDC(
          this.pDC,
          pDCs.p2,
          pDCsTargets.p2.props.firedAngle,
          pDCs.p2.props.muzzleFlash,
          pDCsTargets.p2
        );
        this.firePDC(
          this.pDC,
          pDCs.p3,
          pDCsTargets.p3.props.firedAngle,
          pDCs.p3.props.muzzleFlash,
          pDCsTargets.p3
        );
        this.firePDC(
          this.pDC,
          pDCs.p4,
          pDCsTargets.p4.props.firedAngle,
          pDCs.p4.props.muzzleFlash,
          pDCsTargets.p4
        );
        this.firePDC(
          this.pDC,
          pDCs.p5,
          pDCsTargets.p5.props.firedAngle,
          pDCs.p5.props.muzzleFlash,
          pDCsTargets.p5
        );

        if (pG.audioOn === true) {
          pDCAud.play();
          pG.audioOn = false;
        }
        if (pG.audioInZone === false) {
          pDCAud.stop();
        }
      }
    } else {
      pDCAud.stop();
      pG.audioOn = true;
    }

    if (
      this.player.x > 1.5 * this.worldBounds.width ||
      this.player.y > 1.5 * this.worldBounds.height ||
      this.player.x < -0.5 * this.worldBounds.width ||
      this.player.y < -0.5 * this.worldBounds.height
    ) {
      pG.audioOn = false;
      pDCAud.stop();
    }

    if (frame % 11 == 0) {
      pDCs.p1.props.muzzleFlash.on = false;
      pDCs.p2.props.muzzleFlash.on = false;
      pDCs.p3.props.muzzleFlash.on = false;
      pDCs.p4.props.muzzleFlash.on = false;
      pDCs.p5.props.muzzleFlash.on = false;
    }

    this.firedPDCGroup.getChildren().forEach(function (firedPDC) {
      if (
        firedPDC.x > 1.5 * this.worldBounds.width ||
        firedPDC.y > 1.5 * this.worldBounds.height ||
        firedPDC.x < -0.5 * this.worldBounds.width ||
        firedPDC.y < -0.5 * this.worldBounds.height
      ) {
        firedPDC.destroy();
      }
    }, this);
  };

  update() {
    this.frame++;

    // Updating player:
    this.updatePlayer(gameOptions.player);

    // Updating missile:
    this.updateMissiles(gameOptions.missiles);
    this.updateExplosions();

    // Updating meteors:
    this.updateMeteors(gameOptions.meteors);

    // updating PDCs:
    this.updatePDCs(gameOptions.pDCs);

    // Looping background
    this.background.tilePositionY -= 0.1;
    Phaser.Actions.WrapInRectangle(this.player, this.rect, 72);

    // if (this.frame % 1000 === 0) {
    //     console.log(this.meteorGroup)
    // }

    // Controlling enemy ships:
    // if (this.enemyOne.x >= 350 && this.enemyOne.active === true) {
    //     this.enemyOne.setVelocity(0, 0);
    //     gameOptions.enemyOneReactorEmitter.on = false;
    // }
    // if (this.enemyTwo.x >= 350 + gameOptions.enemyShipsDistancing && this.enemyTwo.active === true){
    //     this.enemyTwo.setVelocity(0, 0);
    //     gameOptions.enemyTwoReactorEmitter.on = false;
    // }
    // if (this.enemyThree.y >= 300 && this.enemyThree.active === true) {
    //     this.enemyThree.setVelocity(0, 0);
    //     gameOptions.enemyThreeReactorEmitter.on = false;
    // }
    // if (this.enemyFour.x <= 250 + 3 * gameOptions.enemyShipsDistancing && this.enemyFour.active === true) {
    //     this.enemyFour.setVelocity(0, 0);
    //     gameOptions.enemyFourReactorEmitter.on = false;
    // }
    // if (this.enemyFive.x <= 250 + 4 * gameOptions.enemyShipsDistancing && this.enemyFive.active === true) {
    //     this.enemyFive.setVelocity(0, 0);
    //     gameOptions.enemyFiveReactorEmitter.on = false;
    // }
  }
}
