/**
 * GameScene is the actual gameplay 
 * create a basketball game for now to demonstrate the ball
 * trajectory and think about extension later
 */


import Phaser from 'phaser';
import { Ball } from '../entities/Ball';
import { PowerBar } from '../ui/PowerBar';
import { Hoop } from '../entities/Hoop';

export class GameScene extends Phaser.Scene {

    private ball!: Ball;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private powerBar!: PowerBar;
    private hoop!: Hoop;

    private vX = 0;
    private vY = 0; 
    private readonly gravity = 0.3;
    private readonly ballRadius = 25;
    private keyA!: Phaser.Input.Keyboard.Key;
    private keyD!: Phaser.Input.Keyboard.Key;
    private keyW!: Phaser.Input.Keyboard.Key;
    private keyS!: Phaser.Input.Keyboard.Key;
    private hasShot = false; // only one shot is allowed 

    constructor(){
        super('game-scene');
    }
    
    create(){
        this.ball = new Ball(this);
        this.powerBar = new PowerBar(this);
        this.hoop = new Hoop(this);
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyA = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.A
        );

        this.keyD = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.D
        );
        
        this.keyW = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.W
        );

        this.keyS = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.S
        );
    }

    update(){
        // power bar
        if (this.keyD.isDown) {
            this.powerBar.increaseX();
        }
        if (this.keyA.isDown) {
            this.powerBar.decreaseX();
        }
        if (this.keyW.isDown) {
            this.powerBar.increaseY();
        }
        if (this.keyS.isDown) {
            this.powerBar.decreaseY();
        }
        this.powerBar.update();

        if(!this.hasShot && Phaser.Input.Keyboard.JustDown(this.cursors.space!)){
            this.vX = this.powerBar.getPowerX();
            this.vY = -this.powerBar.getPowerY();
            this.hasShot = true;
        }
        this.vY += this.gravity;
        this.ball.sprite.x += this.vX;
        this.ball.sprite.y += this.vY;
        // ground
        if (this.ball.sprite.y > this.scale.height - this.ballRadius){
            this.ball.sprite.y = this.scale.height - this.ballRadius;
            this.vX = 0;
            this.vY = 0;
        }
        // celling
        if (this.ball.sprite.y < this.ballRadius) {
            this.ball.sprite.y = this.ballRadius;
            this.vX = 0;
            this.vY = 0;
        }
        // right
        if (this.ball.sprite.x > this.scale.width - this.ballRadius){
            this.ball.sprite.x = this.scale.width - this.ballRadius;
            this.vX = 0;
            this.vY = 0;
        }
        // hoop
        const dx = this.ball.sprite.x - this.hoop.sprite.x;
        const dy = this.ball.sprite.y - this.hoop.sprite.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 30) {
            console.log('SCORE!');
        }
    }
} 