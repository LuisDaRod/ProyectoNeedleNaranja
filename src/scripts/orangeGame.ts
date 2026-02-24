import { Behaviour, PointerEventData, serializable, setActive } from "@needle-tools/engine";
import { Object3D, Vector3 } from "three";

export class orangeGame extends Behaviour
{
    private _hovered: boolean = false;

    @serializable(Object3D)
    victoryCanvas: Object3D | null = null;

    @serializable(Object3D)
    link: Object3D | null = null;


    onPointerClick() {
        console.log("Click en " + this.gameObject.name);
        this._hovered = true;
        if (this.victoryCanvas != null && this.link) 
        {
            setActive(this.victoryCanvas, true);
            this.startCoroutine(this.victoryScreen())
        }
    }

    onBeforeRender(): void {
        if (this._hovered)
        {
            this.gameObject.scale.lerp(new Vector3(1.4, 1.4, 1.4), this.context.time.deltaTime/.2);
            this._hovered = false;
        }
    }

    *victoryScreen()
    {
        if (this.victoryCanvas && this.link){
            const targetPos: Vector3 = new Vector3(this.link.position.x, -500, this.link.position.z);
            const startPos: Vector3 = this.link.position;
            const duration: number = 2.0;
            let elapsed = 0;

            while (this.link.position.distanceTo(targetPos) > 0.001)
            {
                elapsed += this.context.time.deltaTime;
                const t = Math.min(elapsed / duration, 1);

                this.link.position.lerpVectors(startPos, targetPos, t);
                yield;
            }
        }
    }
}