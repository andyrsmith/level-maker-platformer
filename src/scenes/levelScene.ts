import Phaser from 'phaser'
import SceneKeys from '../consts/SceneKeys'
import Player from '../characters/player'
import WebFontFile from '../utils/webFontFiles'

enum State {
    Playing,
    GameOver
}

export default class LevelScene extends Phaser.Scene {
    private mapData!: Array<Object>
    private player!: Player
    private map!: Phaser.Tilemaps.Tilemap
    private gameState!: State
    private spikeGroup!: Phaser.Physics.Arcade.StaticGroup

    constructor() {
        super(SceneKeys.levelScene)
    }
    
    init(map) {
        this.mapData = map
    }

    preload() {
        this.load.spritesheet("player", "tilesets/0x72-industrial-player-32px-extruded.png", 
                              {
                                  frameWidth: 32,
                                  frameHeight: 32,
                                  margin: 1,
                                  spacing: 2,
                              }
                             )

        this.load.addFile(new WebFontFile(this.load, 'Press Start 2P'))
        this.load.image("spike", "tilesets/0x72-industrial-spike.png")
    }

    create() {
        this.map = this.make.tilemap({key: "starter-level"})
        const tiles = this.map.addTilesetImage("industrial-tileset", "tiles")
        this.map.createLayer("background", tiles)
        const goal = this.map.createLayer("goal-post", tiles)
        const ground = this.map.createLayer("ground", tiles)

        this.spikeGroup = this.physics.add.staticGroup()
        console.log(this.mapData)
        this.mapData.forEach((data) => {
            //77 is spikes
            //
            if(data.index === 77) {
                //const x = data.getCenterX()
                const tile = ground.putTileAtWorldXY(data.index, data.x, data.y)
                const x = tile.getCenterX()
                const y = tile.getCenterY()
                
                const spike = this.spikeGroup.create(x, y, "spike")
                console.log(spike)
                spike.body.setSize(32,6).setOffset(0, 26)
                ground.removeTileAt(tile.x, tile.y)
            } else {

                const tile = ground.putTileAtWorldXY(data.index, data.x, data.y)
                    //this is why collision was not register try to add collision to maker scene
                //and just transfer data
                tile.setCollision(true)
            }

        })

        this.player = new Player(this,10,10)
        ground.setCollisionByProperty({collides:true})
        this.physics.world.addCollider(this.player.getSprite(), ground)
        //collider is not triggering functio
        goal.setCollisionByProperty({collides:true})
        this.physics.add.collider(this.player.getSprite(), goal, this.reachGoal, undefined, this)
        this.physics.world.addCollider(this.player.getSprite(), this.spikeGroup, this.playerSpikeCol, undefined, this)
        //debug method
        //const debugGraphics = this.add.graphics().setAlpha(0.75)
        //ground.renderDebug(debugGraphics, {
        //    tileColor: null,
        //    collidingTileColor: new Phaser.Display.Color(243,134,48,255),
        //    faceColor: new Phaser.Display.Color(40, 39, 37, 255)
        //})

        this.cameras.main.startFollow(this.player.getSprite())
        this.cameras.main.setBounds(2,0,this.map.widthInPixels,this.map.heightInPixels)
        this.gameState = State.Playing

    }

    update(d: number, dt: number) {
        if(this.player.isDead()) {
            this.playerDied()
        }

        if(this.gameState === State.Playing) {
            this.player.update(this.map.widthInPixels)
            if(this.player.getSprite().body.y > this.map.heightInPixels) {
                this.player.destroy()
            }
        }

        if(this.gameState === State.GameOver) {
            const enter = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
           const space = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
            if(Phaser.Input.Keyboard.JustDown(enter)) {
                this.scene.restart()
            }
            if(Phaser.Input.Keyboard.JustDown(space)) {
                this.scene.stop(SceneKeys.levelScene)
                this.scene.start(SceneKeys.levelMaker)
            }
        }
    }

    playerDied() {
        this.displayEndMessage("You Died")
        this.gameState = State.GameOver
    }

    reachGoal(obj1: Phaser.GameObjects.GameObject, obj2: Phaser.GameObjects.GameObject) {
        this.displayEndMessage("You made it!")
        this.gameState = State.GameOver
    }

    playerSpikeCol(obj1: Phaser.GameObjects.GameObject, obj2: Phaser.GameObjects.GameObject) {
        this.cameras.main.shake()
        this.player.destroy()
        this.playerDied()
    }


    displayEndMessage(text: string) {
const screenCenterX = this.cameras.main.worldView.x + this.cameras.main.width / 2; 
    const screenCenterY = this.cameras.main.worldView.y + this.cameras.main.height / 2;
    //const loadingText = this.add.text(screenCenterX, screenCenterY, 'Loading: 0%').setOrigin(0.5);
        //Do not like the font style    
        this.add.text(screenCenterX, 200, text, { fontFamily: '"Press Start 2P"', fontSize: '32px' }).setOrigin(0.5)
        this.add.text(screenCenterX, 250, "Press Enter to restart Level", { fontFamily: '"Press Start 2P"', fontSize: '16px' }).setOrigin(0.5)
        this.add.text(screenCenterX, 300, "Press Spacebar to Make a New Level", { fontFamily: '"Press Start 2P"', fontSize: '16px' }).setOrigin(0.5)
    }

}
