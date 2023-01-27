import Phaser from 'phaser'

export default class Player {
    private scene!: Phaser.Scene
    private sprite!: Phaser.Physics.Arcade.Sprite
    private keys!: {Object: Phaser.Input.Keyboard.Key}
    private dead: boolean

    constructor(scene, x, y) {
        this.scene = scene
        this.dead = false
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

        this.scene.anims.create({
            key: "player-run",
            repeat: -1, frames: this.scene.anims.generateFrameNames("player",{ start: 8, end: 15 }),
            frameRate: 12
        })



        const {LEFT, RIGHT, UP, W, A, D, SPACE } = Phaser.Input.Keyboard.KeyCodes
        this.keys = this.scene.input.keyboard.addKeys({
            left: LEFT,
            right: RIGHT,
            up: UP,
            w: W,
            a: A,
            d: D,
            space: SPACE
        })
    }

    update(mapWidth: number) {
        const onGround = this.sprite.body.blocked.down
        const acceleration = onGround ? 600 : 200

        if(this.sprite.body.width +this.sprite.body.x > mapWidth || this.sprite.body.x < 0) {
            this.sprite.setAccelerationX(0)
            this.sprite.setVelocityX(0)
        }

        if(this.keys.left.isDown && this.sprite.body.x > 0) {
            this.sprite.setAccelerationX(-acceleration)
            this.sprite.setFlipX(true)
            //BUG: player floats about first platform
        } else if(this.keys.right.isDown && this.sprite.body.x + this.sprite.body.width < mapWidth) {
            this.sprite.setAccelerationX(acceleration)
            this.sprite.setFlipX(false)
        } else {
            this.sprite.setAccelerationX(0)
        }

        if(this.keys.up.isDown && onGround) {
            this.sprite.setVelocityY(-500)
        }

        if(onGround) {
            if(this.sprite.body.velocity.x !== 0) this.sprite.anims.play("player-run", true)
            else this.sprite.anims.play("idle", true)
        } else {
            this.sprite.anims.stop()
            this.sprite.setTexture("player", 10)
        }
    }

    getSprite() {
        return this.sprite
    }

    isDead() {
        return this.dead
    }

    destroy() {
        this.dead = true
        this.sprite.destroy()
    }
}
