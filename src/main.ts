import Phaser from 'phaser'
import LevelMakerScene from './scenes/levelMakerScene'
import TilePickerScene from './scenes/TilePickerScene'
import LevelScene from './scenes/levelScene'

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
    scene: [LevelMakerScene, TilePickerScene, LevelScene]
}

export default new Phaser.Game(config)
