import Phaser from 'phaser'
import SceneKeys from '~/consts/SceneKeys'

export default class MapScene extends Phaser.Scene {
    constructor() {
        super(SceneKeys.map)
    }

    preload()  {     
        this.load.image("tiles", "tilesets/0x72-industrial-tileset-32px-extruded.png")
        this.load.tilemapTiledJSON("starter-level", "maps/starter-level.json")
    }

    create() {
        this.map = this.make.tilemap({key: "starter-level"})
        const tiles = this.map.addTilesetImage("industrial-tileset", "tiles")
        this.map.createLayer("background", tiles)
        this.ground = this.map.createLayer("ground", tiles)
    }
}
