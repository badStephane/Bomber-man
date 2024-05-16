/* @jsx jsx */
import jsx from "../../framework/vDom/jsx";

function createLivesHTML(player) {
  let lives = [];
  for (let i = 0; i < player.lives; i++) {
    lives.push(jsx('img', { src: "/heart.png" }));
  }

  return lives;
}

export function PlayerCard({ player, id }) {
  let placeholderPlayer = false;

  if (!player) {
    placeholderPlayer = true;
    player = {
      name: "Default",
      lives: 3,
      active_powerups: {
        speed: 0,
        flames: 0,
        bombs: 0,
      },
    };
  }

  let lives = createLivesHTML(player);
  let playerDead = player.lives < 1 || player.movement === "died";

  return {
    template: jsx('div', { class: placeholderPlayer || playerDead ? "invincible" : "" },
      jsx('p', { class: 'player-name' }, player.name),
      jsx('div', { class: 'player-status' },
        jsx('div', { class: `player-monster${placeholderPlayer ? " monster-1" : ` monster-${id}`}`, id: `monster-${placeholderPlayer ? 1 : id}` }),
        !playerDead && jsx('div', { class: 'lives' }, lives)
      ),

      jsx('div', { class: 'player-power_ups' },
        jsx('div', null,
          jsx('img', { src: "/increase_speed.png" }),
          jsx('span', { class: 'power-up__count', id: 'increase-speed-count' }, String(player["active_powerups"].speed))
        ),

        jsx('div', null,
          jsx('img', { src: "/increase_flames.png" }),
          jsx('span', { class: 'power-up__count', id: 'increase-flames-count' }, String(player["active_powerups"].flames))
        ),

        jsx('div', null,
          jsx('img', { src: "/increase_bombs.png" }),
          jsx('span', { class: 'power-up__count', id: 'increase-bombs-count' }, String(player["active_powerups"].bombs))
        )
      )
    ),
  };
}
