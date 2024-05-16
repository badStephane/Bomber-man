import jsx from "../framework/vDom/jsx";
import { store } from "../app";

export function GameMap() {
  let map_data = store.state.map;
  return {
    template: jsx('div', { id: 'gamemap' },
      map_data.map((tile, index) => {
        switch (tile) {
          case 2:
            return jsx('div', { key: index, class: 'wall_block' });
          case 1:
            return jsx('div', { key: index, class: 'breakable_block' });
          default:
            return jsx('div', { key: index, class: 'floor_block' });
        }
      })
    ),
  };
}
