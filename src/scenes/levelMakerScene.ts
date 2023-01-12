import Phaser from 'phaser'
import eventsCenter from '../utils/EventsCenter'
import SceneKeys from '../consts/SceneKeys'
const makerWidth = 700

export default class LevelMakerScene extends Phaser.Scene {
    private controls!: Phaser.Cameras.Controls.FixedKeyControl
    private map!: Phaser.Tilemaps.Tilemap
    private graphics!: Phaser.GameObjects.Graphics
    private tileIndex!: number
    private ground!: Phaser.Tilemaps.TilemapLayer
    private selectingTile: Boolean = false
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
    private placedTiles: Array<Object> = []
    constructor() {
        super(SceneKeys.levelMaker)
    }

    preload() {
        this.load.image("tiles", "tilesets/0x72-industrial-tileset-32px-extruded.png")
        this.load.tilemapTiledJSON("starter-level", "maps/starter-level.json")
    }
    

    create() {
        this.map = this.make.tilemap({key: "starter-level"})
        const tiles = this.map.addTilesetImage("industrial-tileset", "tiles")
        this.map.createLayer("background", tiles)
        this.ground = this.map.createLayer("ground", tiles)

        const camera = this.cameras.main
        this.cursors = this.input.keyboard.createCursorKeys()
    
        this.controls = new Phaser.Cameras.Controls.FixedKeyControl({
            camera: camera,
            left: this.cursors.left,
            right: this.cursors.right,
            up: this.cursors.up,
            down: this.cursors.down,
            speed: 0.5
        })

        eventsCenter.on('tile-index', this.updateTileIndex, this)

        this.scene.run("tile-picker")
        this.graphics = this.add.graphics()

        camera.setBounds(0,0, this.map.widthInPixels, this.map.heightInPixels)
        camera.width = makerWidth
        
    }

    update(t: number, dt: number) {
        this.controls.update(dt)

        const worldPoint = this.input.activePointer.positionToCamera(this.cameras.main)
        const pointerTileXY = this.map.worldToTileXY(worldPoint.x, worldPoint.y)
        const snappedWorldPoint = this.map.tileToWorldXY(pointerTileXY.x, pointerTileXY.y)
        this.graphics.setPosition(snappedWorldPoint.x, snappedWorldPoint.y)
        if(this.input.manager.activePointer.isDown && worldPoint.x < makerWidth) {
            console.log(this.tileIndex)
            const tile = this.ground.putTileAtWorldXY(this.tileIndex, worldPoint.x, worldPoint.y)
            this.placedTiles.push({index: this.tileIndex, x: worldPoint.x, y: worldPoint.y})
        }

        if(Phaser.Input.Keyboard.JustDown(this.cursors.space)){
            //maybe pass in the layers?
            //and create the map like normal?
            //console.log(this.scene)
            const groundData = {
                data: this.map.getLayer('ground').data,
                tilemapLayer: this.map.getLayer('ground').tilemapLayer
            }
            console.log(groundData)
            //console.log(this.map.getLayer('ground'))
            const layerData = this.map.getLayer('ground')
            //console.log(this.map.getLayer('ground'))
            const data = this.map
            this.scene.stop(SceneKeys.levelMaker)
            this.scene.stop(SceneKeys.tilePicker)
            this.scene.start(SceneKeys.levelScene, this.placedTiles)
        }

        
    }

    updateTileIndex(index: number) {
        this.selectingTile = true
        this.tileIndex = index
    }
}
