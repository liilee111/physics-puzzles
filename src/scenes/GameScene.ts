/**
 * GameScene is the actual gameplay 
 * create a basketball game for now to demonstrate the ball
 * trajectory and think about extension later
 */


import Phaser from 'phaser';
import { Ball } from '../entities/Ball';

export class GameScene extends Phaser.Scene {

    private ball!: Ball;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

    private vX = 0;
    private vY = 0; 
    //private readonly gravity = 0.3;
    //private readonly ballRadius = 25;

    constructor() {
        super('game-scene');
    }
    
    create(){
        this.ball = new Ball(this);
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update(){
        if(Phaser.Input.Keyboard.JustDown(this.cursors.space!)){
            this.vX = 5;
            this.vY = -10;
        }
        this.vY += 0.3;
        this.ball.sprite.x += this.vX;
        this.ball.sprite.y += this.vY;

        if (this.ball.sprite.y > this.scale.height- this.ballRadius) {
            this.ball.sprite.y = this.scale.height;
            this.vX = 0;
            this.vY = 0;
        }
         if (this.ball.sprite.x > this.scale.width) {
            this.ball.sprite.x = this.scale.width;
            this.vX = 0;
            this.vY = 0;
        }
    }
} 