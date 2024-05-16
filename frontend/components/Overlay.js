/* @jsx jsx */
import jsx from "../framework/vDom/jsx";

export function Overlay({ type, content }) {
  return jsx('div', { id: 'overlay' },
    jsx('div', { class: 'overlay-content', id: type },
      String(content)
    )
  );
}
