@customNode()
export class CustomNodeTS extends BasicScriptNode{
  @input()
  parent: APJS.SceneObject;

  execute() {
    var children = this.parent.getChildren();
    children.forEach(obj=>{
      this.scene.removeSceneObject(obj);
    });
  }

}