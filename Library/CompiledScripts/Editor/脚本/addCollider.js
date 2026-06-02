const APJS = globalThis.orion['@orion/orion-sdk/EditorFramework'].APJS;

const {BasicScriptNode} = require('../BasicScriptNode');
const {
  customNode,
  component,
  input,
  output,
  serializeSceneObjectFlag,
  serializeProperty
} = require('../OrionDecorators');

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addCollider = void 0;
let addCollider = class addCollider extends APJS.BasicScriptComponent {
    constructor() {
        super(...arguments);
        this.flag = false;
        //inherted more for your logic
    }
    //called before the first frame update
    onStart() {
        // let rigidBody = this.getSceneObject().getComponent('RigidBody2D') as APJS.RigidBody2D;
        // rigidBody.useGravity = true;
        // rigidBody.enabled = true;
        // this.flag = true;
    }
    onLateUpdate() {
        if (!this.flag) {
            let rigidBody = this.getSceneObject().getComponent('RigidBody2D');
            rigidBody.useGravity = true;
            rigidBody.enabled = true;
            this.flag = true;
        }
    }
    onEnable() {
        let rigidBody = this.getSceneObject().getComponent('RigidBody2D');
        rigidBody.useGravity = true;
        rigidBody.enabled = true;
        this.flag = true;
    }
    //called once per frame
    onUpdate(deltaTime) {
    }
};
addCollider = __decorate([
    component()
], addCollider);
exports.addCollider = addCollider;
