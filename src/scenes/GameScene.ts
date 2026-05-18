import Phaser from 'phaser';
// actual gameplay 
export class GameScene extends Phaser.Scene {

    private block!: Phaser.GameObjects.Rectangle;

    constructor() {
        super('game-scene');
    }
    create() {
        this.block = this.add.rectangle(
            100,
            300,
            50,
            50,
            0x00ff00
        );

    }
    update() {
        this.block.x += 1;
    }
}