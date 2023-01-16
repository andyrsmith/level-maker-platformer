import Phaser from 'phaser'
import SceneKeys from '../consts/SceneKeys'
import Player from '../characters/player'

export default class LevelScene extends Phaser.Scene {
    private mapData!: Array<Object>
    private player!: Player
    private map!: Phaser.Tilemaps.Tilemap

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
    }
    create() {
        this.map = this.make.tilemap({key: "starter-level"})
        const tiles = this.map.addTilesetImage("industrial-tileset", "tiles")
        this.map.createLayer("background", tiles)
        const ground = this.map.createLayer("ground", tiles)

        this.mapData.forEach((data) => {
            console.log(data.index)
            const tile = ground.putTileAtWorldXY(data.index, data.x, data.y)
            //this is why collision was not register try to add collision to maker scene
            //and just transfer data
            tile.setCollision(true)
        })
        this.player = new Player(this,10,10)
        //this.cameras.main.startFollow(player)
        //this.cameras.main.setBounds(2,0,map.widthInPixels,map.heightInPixels)
        ground.setCollisionByProperty({collides:true})
        this.physics.world.addCollider(this.player.getSprite(), ground)
        //
        const debugGraphics = this.add.graphics().setAlpha(0.75)
        ground.renderDebug(debugGraphics, {
            tileColor: null,
            collidingTileColor: new Phaser.Display.Color(243,134,48,255),
            faceColor: new Phaser.Display.Color(40, 39, 37, 255)
        })

        this.cameras.main.startFollow(this.player.getSprite())
        this.cameras.main.setBounds(2,0,this.map.widthInPixels,this.map.heightInPixels)

    }

    update(d: number, dt: number) {
        if(!this.player.isDead()) {
            this.player.update()
            if(this.player.getSprite().body.y > this.map.heightInPixels) {
                this.player.destroy()
            }
        }

        if(this.player.isDead()) {
            const enter = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
            if(Phaser.Input.Keyboard.JustDown(enter)) {
                this.scene.restart()
            }
                
        }
    }
}
