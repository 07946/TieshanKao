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
let CustomNodeTS = class CustomNodeTS extends BasicScriptNode {
    execute() {
        let otherTrans = this.otherCollider.getComponent('ScreenTransform');
        this.collisionPos = otherTrans.anchoredPosition;
        this.maxHight = this.hight;
        if (this.otherCollider.name == '铁山靠墙壁') {
            let trans = this.collider.getComponent('ScreenTransform');
            this.collisionPos = new APJS.Vector2f(otherTrans.anchoredPosition.x, trans.anchoredPosition.y);
            if (this.maxHight < trans.anchoredPosition.y) {
                this.maxHight = trans.anchoredPosition.y;
            }
        }
    }
};
__decorate([
    input()
], CustomNodeTS.prototype, "collider", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "otherCollider", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "hight", void 0);
__decorate([
    output()
], CustomNodeTS.prototype, "maxHight", void 0);
__decorate([
    output()
], CustomNodeTS.prototype, "collisionPos", void 0);
CustomNodeTS = __decorate([
    customNode()
], CustomNodeTS);
exports.CustomNodeTS = CustomNodeTS;
