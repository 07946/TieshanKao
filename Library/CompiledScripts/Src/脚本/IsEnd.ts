import { POINTS_ARRAY } from "./Conf";
@customNode()
export class CustomNodeTS extends BasicScriptNode{
  @input()
  level: number

  @output()
  isEnd: boolean = false;

  execute() {
    this.isEnd = this.level >= POINTS_ARRAY.length - 1;
      //user logic
      //this.scene
  }
}