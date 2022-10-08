import Phaser from 'phaser'

export default class LevelMakerScene extends Phaser.Scene {
    private controls!: Phaser.Cameras.Controls.FixedKeyControl
    constructor() {
        super('levelMaker')
    }

    preload() {
        this.load.image("tiles", "tilesets/0x72-industrial-tileset-32px-extruded.png")
        this.load.tilemapTiledJSON("starter-level", "maps/starter-level.json")
    }
    

    create() {
        const map = this.make.tilemap({key: "starter-level"})
        const tiles = map.addTilesetImage("industrial-tileset", "tiles")
        map.createLayer("background", tiles)
        map.createLayer("ground", tiles)

        const camera = this.cameras.main
        const cursors = this.input.keyboard.createCursorKeys()
        this.controls = new Phaser.Cameras.Controls.FixedKeyControl({
            camera: camera,
            left: cursors.left,
            right: cursors.right,
            up: cursors.up,
            down: cursors.down,
            speed: 0.5
        })

        camera.setBounds(0,0, map.widthInPixels, map.heightInPixels)
    }

    update(t: number, dt: number) {
        this.controls.update(dt)
    }
}
