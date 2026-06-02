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
    }
    execute() {
        if (Conf_1.POINTS_ARRAY[this.level].body == 0) {
            this.outVector = this.leftArm;
            if (Conf_1.POINTS_ARRAY[this.level].point[0].type == 1) {
                this.leftText.enabled = false;
                this.rightText.enabled = false;
            }
            else {
                if (this.leftArm.y > this.rightHand.y) {
                    this.outVector = new APJS.Vector2f(-1000, 0);
                }
                this.leftText.enabled = true;
            }
        }
        else {
            this.outVector = this.rightArm;
            if (Conf_1.POINTS_ARRAY[this.level].point[0].type == 1) {
                this.leftText.enabled = false;
                this.rightText.enabled = false;
            }
            else {
                if (this.rightArm.y > this.leftHand.y) {
                    this.outVector = new APJS.Vector2f(-1000, 0);
                }
                this.rightText.enabled = true;
            }
        }
        // switch (POINTS_ARRAY[this.level].body) {
        //   case 0:
        //     this.outVector = this.leftArm;
        //     break;
        //   case 1:
        //     this.outVector = this.rightArm;
        //     break;
        //   case 2:
        //     this.outVector = this.leftHand;
        //     break;
        //   case 3:
        //     this.outVector = this.rightHand;
        //     break;
        //   default:
        //     console.log(`未知的类型: ${POINTS_ARRAY[this.level].body}`);
        //     break;
        // }
    }
};
__decorate([
    input()
], CustomNodeTS.prototype, "leftArm", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "leftHand", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "rightArm", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "rightHand", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "level", void 0);
__decorate([
    output()
], CustomNodeTS.prototype, "outVector", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "leftText", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "rightText", void 0);
CustomNodeTS = __decorate([
    customNode()
], CustomNodeTS);
exports.CustomNodeTS = CustomNodeTS;
