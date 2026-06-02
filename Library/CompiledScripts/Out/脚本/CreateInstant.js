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
exports.CustomNodeTS = void 0;
const Conf_1 = require("./Conf");
let CustomNodeTS = class CustomNodeTS extends BasicScriptNode {
    constructor() {
        super(...arguments);
        this.level = 0;
        // onRecordReset(): void {
        //   this.output.forEach(obj=>{
        //     this.scene.removeSceneObject(obj);
        //   });
        // }
    }
    execute() {
        console.info(`start level: ${this.level}`);
        let offsetH = 0;
        this.output = new Array(Conf_1.POINTS_ARRAY[this.level].point.length);
        for (let i = 0; i < Conf_1.POINTS_ARRAY[this.level].point.length; i++) {
            switch (Conf_1.POINTS_ARRAY[this.level].point[i].type) {
                case 0:
                    this.tmpPrefab = this.ballPrefab.instantiate(this.parent);
                    offsetH = this.maxHight;
                    break;
                case 1:
                    this.tmpPrefab = this.wallPrefab.instantiate(this.parent);
                    break;
                default:
                    console.log(`未知的类型: ${Conf_1.POINTS_ARRAY[this.level].point[i].type}`);
                    break;
            }
            if (this.tmpPrefab) {
                this.output[i] = this.tmpPrefab;
                let trans = this.tmpPrefab.getComponent('ScreenTransform');
                let pos = new APJS.Vector2f(Conf_1.POINTS_ARRAY[this.level].point[i].x, Conf_1.POINTS_ARRAY[this.level].point[i].y + offsetH);
                trans.anchoredPosition = pos;
            }
        }
    }
};
__decorate([
    input('Prefab')
], CustomNodeTS.prototype, "ballPrefab", void 0);
__decorate([
    input('Prefab')
], CustomNodeTS.prototype, "wallPrefab", void 0);
__decorate([
    input('SceneObject')
], CustomNodeTS.prototype, "parent", void 0);
__decorate([
    output()
], CustomNodeTS.prototype, "output", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "level", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "maxHight", void 0);
CustomNodeTS = __decorate([
    customNode()
], CustomNodeTS);
exports.CustomNodeTS = CustomNodeTS;
