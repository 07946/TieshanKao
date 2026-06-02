import { POINTS_ARRAY, wallLimit } from "./Conf";

@customNode()
export class CustomNodeTS extends BasicScriptNode{


  @input()
  scoreInput: number;

  @input()
  obj: APJS.SceneObject;

  @output()
  scoreOutput: number;

  execute() {
    this.scoreOutput = this.scoreInput;
    if (this.obj.name == '铁山靠墙壁') {
      this.scoreOutput = this.scoreInput + 1;
      if (this.scoreInput >= wallLimit) {
        this.scene.removeSceneObject(this.obj);
        this.scoreOutput = 0;
      }
      
    } else {
      this.scene.removeSceneObject(this.obj);
    }
  }
}