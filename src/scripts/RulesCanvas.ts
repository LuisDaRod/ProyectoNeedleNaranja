import { Behaviour, serializable, Camera, setActive, WaitForSeconds, getWorldPosition, Animator } from "@needle-tools/engine";
import { Object3D, Vector3 } from "three"

export class RulesCanvas extends Behaviour
{
    
    @serializable(Object3D)
    naranjo: Object3D | null = null;

    @serializable (Object3D)
    rulesCanvas: Object3D |null = null;

    targetScale: Vector3 = new Vector3(0.1, 0.1, 0.1);
    smoothing: number = 5;
    

    startGame():void{
        console.log(this.gameObject.scale.y);
        this.startCoroutine(this.beginCoroutine());
        console.log(this.gameObject.scale.y);
    }

    *beginCoroutine()
    {
        while (this.gameObject.scale.distanceTo(this.targetScale) > 0.001)
        {
            const dt = this.context.time.deltaTime;
            const alpha: number = 1 - Math.exp(-this.smoothing * dt);
            this.gameObject.scale.lerp(this.targetScale, alpha);
            yield;

        }
        if (this.naranjo != null) {setActive(this.naranjo, true);}
        if (this.rulesCanvas)setActive(this.rulesCanvas, false);
        
    }
}
