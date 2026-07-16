import { world } from "@minecraft/server";

world.afterEvents.playerSpawn.subscribe((event) => {
    const player = event.player;
    player.sendMessage("Hello World!!!");
});
