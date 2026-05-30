import Phaser from 'phaser';

export class Hoop {
    public sprite: Phaser.GameObjects.Arc;
    constructor(scene: Phaser.Scene) {
        this.sprite = scene.add.circle(
            700, 
            600, 
            10,  
            0xffffff
        );
        //this.sprite.setStrokeStyle(3, 0xffffff);
    }
}