@customNode()
export class CustomNodeTS extends BasicScriptNode{
  @input()
  collider: APJS.SceneObject;

  @input()
  otherCollider: APJS.SceneObject;

  @input()
  hight: number;

  @output()
  maxHight: number;

  @output()
  collisionPos: APJS.Vector2f;

  execute() {
    let otherTrans = this.otherCollider.getComponent('ScreenTransform') as APJS.ScreenTransform;
    this.collisionPos = otherTrans.anchoredPosition;

    this.maxHight = this.hight;
    if (this.otherCollider.name == '铁山靠墙壁') {
      let trans = this.collider.getComponent('ScreenTransform') as APJS.ScreenTransform;
      this.collisionPos = new APJS.Vector2f(otherTrans.anchoredPosition.x, trans.anchoredPosition.y);
      if (this.maxHight < trans.anchoredPosition.y) {
        this.maxHight = trans.anchoredPosition.y;
      }
    }
    
  }
}