import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene';

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1d1d1d',
    scene: [GameScene]
};

new Phaser.Game(config);
// function preload ()
// {
// }

// function create ()
// {
// }

// function update ()
// {
// }