@component()
export class DelayStatic extends APJS.BasicScriptComponent {
  
  @input()
  delayStaticTime: number = 0.5;

  private _timer: number = 0;
  private _hasSet: boolean = false;
  private _rigid:  APJS.RigidBody2D;
  //called before the first frame update
  onStart() {
    let node = this.getSceneObject();
    this._rigid = node.getComponent('RigidBody2D') as APJS.RigidBody2D;
    this._rigid.static = true;
  }

  //called once per frame
  onUpdate(deltaTime: number) {
    this._timer += deltaTime;
    if (this._timer >= this.delayStaticTime && !this._hasSet) {
        this._hasSet = true; 
        this._rigid.static = false;
    }
  }
}
