import { POINTS_ARRAY } from "./Conf";

@customNode()
export class CustomNodeTS extends BasicScriptNode{
  @input()
  leftArm: APJS.Vector2f;


  @input()
  leftHand: APJS.Vector2f;

  
  @input()
  rightArm: APJS.Vector2f;


  @input()
  rightHand: APJS.Vector2f;

  @input()
  level: number = 0;

  @output()
  outVector: APJS.Vector2f;

  @input()
  leftText: APJS.SceneObject;

  @input()
  rightText: APJS.SceneObject;

  execute() {

    if (POINTS_ARRAY[this.level].body == 0) {
      this.outVector = this.leftArm;

      if (POINTS_ARRAY[this.level].point[0].type == 1) {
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
    
      if (POINTS_ARRAY[this.level].point[0].type == 1) {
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

}

