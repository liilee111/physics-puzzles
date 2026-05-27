import Phaser from 'phaser';

export class Ball {
    public sprite: Phaser.GameObjects.Arc;
    constructor(scene: Phaser.Scene) {
        this.sprite = scene.add.circle(
            scene.scale.width * 0.2,
            scene.scale.height * 0.7,
            25,
            0xff6600
        );
    }

}