import { POINTS_ARRAY } from "./Conf";

@customNode()
export class CustomNodeTS extends BasicScriptNode{


  @input()
  objs: APJS.SceneObject[]

  execute() {
    for (let i = 0; i < this.objs.length; i++) {

        // let trans = this.objs[i].getComponent('ScreenTransform') as APJS.ScreenTransform;
        // let pos = new APJS.Vector2f(POINTS_ARRAY[0][i].x, POINTS_ARRAY[0][i].y);
        // trans.anchoredPosition = pos;

        let rigidbody = this.objs[i].getComponent('RigidBody2D') as APJS.RigidBody2D;
        rigidbody.static = false;
        // let rigidbody = tmpPrefab.getComponent('RigidBody2D') as APJS.RigidBody2D;

        // rigidbody.enabled = false;
        // tmpPrefab.enabled = true;

        // rigidbody.enabled = true;
        
      //   // let rigidbody = tmpPrefab.addComponent('RigidBody2D') as APJS.RigidBody2D;

      //   // // rigidbody.useGravity = false;
      //   // rigidbody.freezeX = true;
      //   // rigidbody.freezeY = true;
        
      //   // let rigidbody = tmpPrefab.getComponent('RigidBody2D') as APJS.RigidBody2D;
      //   // rigidbody.useGravity = true;
      //   // let collider = tmpPrefab.addComponent('CircleCollider2D') as APJS.CircleCollider2D;
      //   // collider.fitImage = true;
      // }

    }
  }
}