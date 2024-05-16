/* @jsx jsx */
import jsx from "../framework/vDom/jsx";

export function BombSprite({ bomb, id }) {
  return {
    template: jsx('div', { ref: `bomb-${id}`, class: 'bomb' }),
    onMounted: (refs) => {
      refs[`bomb-${id}`].style.setProperty("--x-pos", bomb.x);
      refs[`bomb-${id}`].style.setProperty("--y-pos", bomb.y);
    },
  };
}
