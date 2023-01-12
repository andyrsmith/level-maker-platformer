import Phaser from 'phaser'
import SceneKeys from '../consts/SceneKeys'
import Player from '../characters/player'

export default class LevelScene extends Phaser.Scene {
    private mapData!: Array<Object>
    private player!: Player

    constructor() {
        super(SceneKeys.levelScene)
    }
    
    init(map) {
        this.mapData = map
    }

    preload() {
        this.load.image("tiles", "tilesets/0x72-industrial-tileset-32px-extruded.png")
        this.load.spritesheet("player", "tilesets/0x72-industrial-tileset-32px-extruded.png", 
                              {
                                  frameWidth: 32,
                                  frameHeight: 32,
                                  margin: 1,
                                  spacing: 2,
                              }
                             )
        this.load.tilemapTiledJSON("starter-level", "maps/starter-level.json")
    }
    create() {
        //const map = new Phaser.Tilemaps.Tilemap(this, this.mapData)
        const map = this.make.tilemap({key: "starter-level"})
        const tiles = map.addTilesetImage("industrial-tileset", "tiles")
        map.createLayer("background", tiles)
        //const ground = map.getLayer('ground')
        const ground = map.createLayer("ground", tiles)
        //ground.data = mapData
        this.mapData.forEach((data) => {
            console.log(data.index)
            const tile = ground.putTileAtWorldXY(data.index, data.x, data.y)
            //this is why collision was not register try to add collision to maker scene
            //and just transfer data
            tile.setCollision(true)
        })
        const player = new Player(this,10,10)
        //this.cameras.main.startFollow(player)
        //this.cameras.main.setBounds(2,0,map.widthInPixels,map.heightInPixels)
        ground.setCollisionByProperty({collides:true})
        this.physics.world.addCollider(player.getSprite(), ground)
        //
        const debugGraphics = this.add.graphics().setAlpha(0.75)
        ground.renderDebug(debugGraphics, {
            tileColor: null,
            collidingTileColor: new Phaser.Display.Color(243,134,48,255),
            faceColor: new Phaser.Display.Color(40, 39, 37, 255)
        })

    }
}
