import Phaser from 'phaser'
import eventsCenter from './../utils/EventsCenter'
import SceneKeys from './../consts/SceneKeys'

export default class TilePicker extends Phaser.Scene {
    private map!: Phaser.Tilemaps.Tilemap
    private startBox!: Phaser.GameObjects.Rectangle
    
    constructor() {
        super(SceneKeys.tilePicker)
    }

    preload() {
        this.load.tilemapTiledJSON("tile-picker", "maps/tile-picker.json")
    }


    create() {
        this.map = this.make.tilemap({key: "tile-picker"})
        const tiles = this.map.addTilesetImage("0x72-industrial-tileset", "tiles")
        const tileKey = this.map.createLayer("UI-layer", tiles)
        tileKey.setX(700)
        tileKey.setY(30)
       // const rect = new Phaser.Geom.Rectangle(750,350,50,50)
        //const graphics = this.add.graphics({fillStyle: { color: 0x0000ff}})
        this.startBox = this.add.rectangle(750,350,50,50,0xff0000)
        //graphics.fillRectShape(rect)
        //graphics.setInteractive(rect, () => {
        //    if(this.input.manager.activePointer.isDown) {
        //        console.log('hi')
        //    }
        //})
    }

    update(t: number, dt: number) {
        const worldPoint = this.input.activePointer.positionToCamera(this.cameras.main)
        const pointerTileXY = this.map.worldToTileXY(worldPoint.x, worldPoint.y)
        //maybe I can tell when this is release and set the is down property in other scene to false
        if(this.input.manager.activePointer.isDown) {
            //click does register but math is off in box
            if((worldPoint.x > this.startBox.x && worldPoint.x < this.startBox.x + 50)
                && (worldPoint.y > this.startBox.y && worldPoint.y < this.startBox.y + 50)) {
                    console.log('click')
                }
            //this should only trigger within the scene area
            const tile = this.map.getTileAt(pointerTileXY.x, pointerTileXY.y)
            if(tile) {
                console.log('click')
                const tileIndex = tile.index
                eventsCenter.emit('tile-index', tile.index)
            }
            
        }
    }
}
