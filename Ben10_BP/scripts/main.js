import { world, system } from "@minecraft/server";

// Alien forms the Omnitrix can dial.
const ALIENS = [
  {
    name: "Heatblast",
    effects: [
      { id: "fire_resistance", duration: 60, amplifier: 0 },
      { id: "strength", duration: 60, amplifier: 1 }
    ]
  },
  {
    name: "Four Arms",
    effects: [
      { id: "strength", duration: 60, amplifier: 3 },
      { id: "resistance", duration: 60, amplifier: 2 },
      { id: "slowness", duration: 60, amplifier: 0 }
    ]
  },
  {
    name: "XLR8",
    effects: [
      { id: "speed", duration: 60, amplifier: 3 },
      { id: "jump_boost", duration: 60, amplifier: 1 }
    ]
  }
];

const TRANSFORM_SECONDS = 60;
const cooldowns = new Map();
const alienForms = new Map();

function getKey(player) {
  return player.name;
}

world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (!player || event.itemStack.typeId !== "ben10:omnitrix") return;

  const key = getKey(player);
  const now = system.currentTick;
  const last = cooldowns.get(key) ?? 0;
  if (now - last < 80) {
    player.onScreenDisplay.setActionBar("Omnitrix recharging...");
    return;
  }
  cooldowns.set(key, now);

  const current = alienForms.get(key);
  if (current) {
    revert(player, key);
    return;
  }

  const alien = ALIENS[Math.floor(Math.random() * ALIENS.length)];
  alienForms.set(key, alien);
  applyAlien(player, alien);
});

function applyAlien(player, alien) {
  for (const e of alien.effects) {
    player.addEffect(e.id, TRANSFORM_SECONDS * 20, { amplifier: e.amplifier, showParticles: true });
  }
  player.onScreenDisplay.setActionBar(`It's Hero Time! ${alien.name}!`);
  player.dimension.spawnParticle("minecraft:large_explosion", player.location);
  player.playSound("mob.enderdragon.growl");
}

function revert(player, key) {
  const alien = alienForms.get(key);
  alienForms.delete(key);
  for (const e of alien.effects) {
    player.removeEffect(e.id);
  }
  player.onScreenDisplay.setActionBar("Omnitrix timed out! Back to Ben.");
  player.dimension.spawnParticle("minecraft:large_explosion", player.location);
  player.playSound("beacon.power.deactivate");
}

// Timer: revert when the transformation expires.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const key = getKey(player);
    const alien = alienForms.get(key);
    if (!alien) continue;
    const effect = player.getEffect(alien.effects[0].id);
    if (!effect) revert(player, key);
  }
}, 20);
