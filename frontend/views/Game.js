import jsx from "../framework/vDom/jsx";
import { MonsterSprite } from "../components/MonsterSprite";
import { ExplosionSprite } from "../components/ExplosionSprite";
import { BombSprite } from "../components/BombSprite";
import { GameMap } from "../components/GameMap";
import { store } from "../app";
import { PowerUp } from "../components/PowerUp";
import { ChatRoom } from "../components/ChatRoom";
import { GamePlayers } from "../components/gamePlayers/GamePlayers";
import { Overlay } from "../components/Overlay";

import { ws } from "../websocket";

function leaveGame() {
  window.location.href = window.location.origin + "/";
}

export function GameView() {
  if (!ws) {
    window.location.href = window.location.origin + "/";
    return null; // Return null or another suitable value here
  }

  let players = store.state.players;
  let powerUps = store.state.powerUps;

  const allExplosions = players.reduce((prev, current) => {
    return prev.concat(current?.explosions);
  }, []);
  let allBombs = players.reduce((prev, current) => {
    return prev.concat(current?.bombs);
  }, []);

  return jsx('div', { id: 'game-layout' },
    jsx('div', { id: 'game-wrapper' },
      jsx('div', { id: 'game' },
        jsx(GameMap, null),
        store.state.winner && (
          jsx('h2', null,
            jsx(Overlay, { type: 'winner', content: `${store.state.winner} won!` })
          )
        ),
        store.state.timer && (
          jsx('h2', null,
            jsx(Overlay, { type: 'timer', content: String(store.state.timer) })
          )
        ),
        players.map((player, i) =>
          jsx(MonsterSprite, { player: player, id: i })
        ),
        allExplosions.map((explosion, i) =>
          jsx(ExplosionSprite, { explosion: explosion })
        ),
        allBombs.map((bomb, i) =>
          jsx(BombSprite, { bomb: bomb, id: i })
        ),
        powerUps.map((powerUp, i) =>
          jsx(PowerUp, { powerUp: powerUp, id: i })
        )
      ),

      // Position element relative to the game-wrapper
      jsx('div', { class: 'left-sidebar' },
        jsx(GamePlayers, null),
        jsx('button', { id: 'quit', class: 'btn', onClick: leaveGame }, 'Quit')
      ),

      // Position element relative to the game-wrapper
      jsx(ChatRoom, null)
    )
  );
}
