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
    execute() {
        this.scoreOutput = this.scoreInput;
        if (this.obj.name == '铁山靠墙壁') {
            this.scoreOutput = this.scoreInput + 1;
            if (this.scoreInput >= Conf_1.wallLimit) {
                this.scene.removeSceneObject(this.obj);
                this.scoreOutput = 0;
            }
        }
        else {
            this.scene.removeSceneObject(this.obj);
        }
    }
};
__decorate([
    input()
], CustomNodeTS.prototype, "scoreInput", void 0);
__decorate([
    input()
], CustomNodeTS.prototype, "obj", void 0);
__decorate([
    output()
], CustomNodeTS.prototype, "scoreOutput", void 0);
CustomNodeTS = __decorate([
    customNode()
], CustomNodeTS);
exports.CustomNodeTS = CustomNodeTS;
