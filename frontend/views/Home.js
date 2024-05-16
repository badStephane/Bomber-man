/* @jsx jsx */
import jsx from "../framework/vDom/jsx";
import { store } from "../app";

import { defineWebSocket } from "../websocket";
import { Overlay } from "../components/Overlay";

function createWebSocketConn(e) {
  e.preventDefault();

  const inputElem = e.target.elements["name"];
  if (inputElem.value === "") {
    console.log("Empty name");
    return;
  }
  defineWebSocket(inputElem.value);

  store.dispatch("savePlayerName", inputElem.value);
}

export function HomeView() {
  return jsx('div', { id: 'home-layout' },
    jsx('h1', null, 'B O M B E R M A N'),
    jsx('form', { onSubmit: createWebSocketConn, id: 'username-form' },
      jsx('label', { htmlFor: 'name' }, 'Enter your nickname '),
      jsx('input', { type: 'text', id: 'name', required: true, maxLength: 9 }),

    )
  );
}
