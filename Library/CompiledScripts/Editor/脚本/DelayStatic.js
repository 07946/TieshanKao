const APJS = globalThis.orion['@orion/orion-sdk/EditorFramework'].APJS;

const {BasicScriptNode} = require('../BasicScriptNode');
const {
  customNode,
  component,
  input,
  output,
  serializeSceneObjectFlag,
  serializeProperty,
  label, readOnly, slider, spinBox, dropDown,
  textArea, header, showIf, tooltip, separator,
  space, groupBegin, groupEnd, disablePin,
} = require('../OrionDecorators');

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DelayStatic = void 0;
let DelayStatic = class DelayStatic extends APJS.BasicScriptComponent {
    constructor() {
        super(...arguments);
        this.delayStaticTime = 0.5;
        this._timer = 0;
        this._hasSet = false;
    }
    //called before the first frame update
    onStart() {
        let node = this.getSceneObject();
        this._rigid = node.getComponent('RigidBody2D');
        this._rigid.static = true;
    }
    //called once per frame
    onUpdate(deltaTime) {
        this._timer += deltaTime;
        if (this._timer >= this.delayStaticTime && !this._hasSet) {
            this._hasSet = true;
            this._rigid.static = false;
        }
    }
};
__decorate([
    input()
], DelayStatic.prototype, "delayStaticTime", void 0);
DelayStatic = __decorate([
    component()
], DelayStatic);
exports.DelayStatic = DelayStatic;
