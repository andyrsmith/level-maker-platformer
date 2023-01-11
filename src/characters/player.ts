import Phaser from 'phaser'

export default class Player {
    private scene!: Phaser.Scene
    private sprite!: Phaser.Physics.Arcade.Sprite

    constructor(scene, x, y) {
        this.scene = scene
        this.sprite = scene.physics.add.sprite(x,y,"player", 0)
            .setDrag(1000,0)
            .setMaxVelocity(300,400)
            .setSize(18,24)
            .setOffset(7,9)

        this.scene.anims.create({
            key: "idle",
            repeat: -1,
            frames: this.scene.anims.generateFrameNames("player", {start: 0, end:3}),
            frameRate: 3
        })
    }

    getSprite() {
        return this.sprite
    }

}
