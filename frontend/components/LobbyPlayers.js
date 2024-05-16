/* @jsx jsx */
import { store } from "../app";
import jsx from "../framework/vDom/jsx";

function leaveLobby() {
  window.location.href = window.location.origin + "/";
}

export function LobbyPlayers() {
  const lobbyPlayersNames = store.state.lobbyPlayersNames;
  
  return jsx('div', { id: 'lobby-players' },
    jsx('h3', null, 'Players'),
    jsx('ul', { id: 'lobby-players_list' },
      lobbyPlayersNames.map((playerName, i) =>
        jsx('li', null,
          jsx('div', { class: 'player-monster', id: `monster-${i}` }),
          jsx('p', { class: `player-name monster-${i}__color` }, playerName)
        )
      )
    ),
    jsx('button', { class: 'btn', onClick: leaveLobby }, 'Quit')
  );
}
