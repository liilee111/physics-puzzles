import Phaser from 'phaser';

export class PowerBar {
    private vxText: Phaser.GameObjects.Text;
    private vyText: Phaser.GameObjects.Text;
    private powerX = 5;
    private powerY = 10;

    constructor(scene: Phaser.Scene) {
        this.vxText = scene.add.text(20, 20, 'Vx : 5', {
            fontSize: '24px'
        });
        this.vyText = scene.add.text(20, 60, 'Vy : 5', {
            fontSize: '24px'
        });
    }

    increaseX() {
        this.powerX = Math.min(this.powerX + 0.1, 15);
    }

    decreaseX() {
        this.powerX = Math.max(this.powerX - 0.1, 1);

    }

    getPowerX() {
        return this.powerX;
    }
    
    increaseY() {
        this.powerY = Math.min(this.powerY + 0.1, 15);
    }

    decreaseY() {
        this.powerY = Math.max(this.powerY - 0.1, 1);
    }

    getPowerY() {
        return this.powerY;
    }

    update() {
        this.vxText.setText(`Vx : ${this.powerX.toFixed(1)}`);
        this.vyText.setText(`Vy : ${this.powerY.toFixed(1)}`);
    }
}