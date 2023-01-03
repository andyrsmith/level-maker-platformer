import Phaser from 'phaser'
import SceneKeys from '../consts/SceneKeys'

export default class LevelScene extends Phaser.Scene {
    private mapData!: Phaser.Tilemaps.Tilemap
    constructor() {
        super(SceneKeys.levelScene)
    }
    
    init(map) {
        this.mapData = map
    }

    preload() {
        this.load.image("tiles", "tilesets/0x72-industrial-tileset-32px-extruded.png")
        this.load.tilemapTiledJSON("starter-level", "maps/starter-level.json")
    }

    create() {
        const map = this.make.tilemap({key: "starter-level"})
        //const map = this.add.tilemap('some', this.mapData)
        const tiles = map.addTilesetImage("industrial-tileset", "tiles")
        //map.renderOrder
        map.createLayer("background", tiles)
        //map.layers.push(this.mapData)
        //this.sys.displayList.add(map.getLayer('ground')) 
        console.log(this.mapData)
        const ground = map.createLayer("ground", tiles)
        map.getLayer('ground').data = this.mapData
        //ground.data = this.mapData
        console.log(map)

        console.log('create level scene')
    }
}
