import { POINTS_ARRAY } from "./Conf";

@customNode()
export class CustomNodeTS extends BasicScriptNode{
  
  @input('Prefab')
  ballPrefab: APJS.Prefab;

  @input('Prefab')
  wallPrefab: APJS.Prefab;

  @input('SceneObject')
  parent: APJS.SceneObject;

  @output()
  output: APJS.SceneObject[];
  
  @input()
  level: number = 0;

  @input()
  maxHight: number;

  tmpPrefab: APJS.SceneObject | null;

  execute() {
    console.info(`start level: ${this.level}`);
    let offsetH: number = 0;
    this.output = new Array(POINTS_ARRAY[this.level].point.length);

    for (let i = 0; i < POINTS_ARRAY[this.level].point.length; i++) {

      switch (POINTS_ARRAY[this.level].point[i].type) {
          case 0:
            this.tmpPrefab = this.ballPrefab.instantiate(this.parent);
            offsetH = this.maxHight;
            break;
          case 1:
            this.tmpPrefab = this.wallPrefab.instantiate(this.parent);
            break;
          default:
            console.log(`未知的类型: ${POINTS_ARRAY[this.level].point[i].type}`);
            break;
        }
            
      
      if (this.tmpPrefab) {
        this.output[i] = this.tmpPrefab;
        let trans = this.tmpPrefab.getComponent('ScreenTransform') as APJS.ScreenTransform;
        let pos = new APJS.Vector2f(POINTS_ARRAY[this.level].point[i].x,  POINTS_ARRAY[this.level].point[i].y + offsetH);
        trans.anchoredPosition = pos;
      }
    }
  


  }

  // onRecordReset(): void {
  //   this.output.forEach(obj=>{
  //     this.scene.removeSceneObject(obj);
  //   });
  // }
}