/* @jsx jsx */
import jsx from "../framework/vDom/jsx";
import { store } from "../app";
import { ChatRoom } from "../components/ChatRoom";
import { ws } from "../websocket";
import { LobbyPlayers } from "../components/LobbyPlayers";
import { state } from "../store/index";

function startGame() {
  ws.send(
    JSON.stringify({
      type: "START_GAME",
    })
  );
}

export function QueueView() {
  let timer = store.state.timer;
  if (!ws) {
    window.location.href = window.location.origin + "/";
    return;
  }

  return jsx('div', { id: 'lobby-layout' },
    jsx('h2', { id: 'queueMessage' },
      timer ? `Game will start in ${String(timer)}` : "Waiting players to start game"
    ),
    jsx(LobbyPlayers, null),
    jsx(ChatRoom, null)
  );
}
