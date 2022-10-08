import Phaser from 'phaser'
import LevelMakerScene from './scenes/levelMakerScene'

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {y: 1000},
            debug: false
        }
    },
    scene: [LevelMakerScene]
}

export default new Phaser.Game(config)
