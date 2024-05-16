import jsx from "../framework/vDom/jsx";
import { refs } from "../framework/vDom/render";

export function PowerUp({ powerUp, id }) {
  let ref = `powerup-${powerUp.type}-${id}`;
  let className = `powerup ${powerUp.type}`;

  return {
    template: jsx('div', { class: className, ref: ref }),

    onMounted: (refs) => {
      refs[ref].style.setProperty("--x-pos", `${powerUp.x}px`);
      refs[ref].style.setProperty("--y-pos", `${powerUp.y}px`);
    },
  };
}
