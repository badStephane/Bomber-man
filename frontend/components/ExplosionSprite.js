import jsx from "../framework/vDom/jsx";
import { FireSprite } from "./FireSprite";

export function ExplosionSprite({ explosion }) {
  let ref = explosion.id;

  return {
    template: jsx('div', { ref: ref, class: 'explosion' },
      explosion.fires.map((fire, id) =>
        jsx(FireSprite, { fire: fire, id: id, parent: ref })
      )
    ),
  };
}
