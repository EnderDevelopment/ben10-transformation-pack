# Ben 10 Omnitrix Add-on

A Minecraft Bedrock Edition add-on that brings the Omnitrix and Ben 10 aliens into your world. The add-on adds a usable Omnitrix item that transforms the player into a random alien form, granting each form's signature abilities for 60 seconds before the watch times out, and it adds three hostile alien mobs — Heatblast, Four Arms and XLR8 — with their own stats, behaviors and visuals.

## What it adds

- **Omnitrix item** (`ben10:omnitrix`): hold and use it to transform into a random alien form for 60 seconds. Use it again while transformed to revert early. After each use the watch recharges for 4 seconds.
- **Alien forms for the player**:
  - Heatblast: Strength II and Fire Resistance for 60 seconds.
  - Four Arms: Strength IV, Resistance II and a slight Slowness penalty for 60 seconds.
  - XLR8: Speed IV and Jump Boost II for 60 seconds.
- **Alien mobs**:
  - Heatblast: 30 HP, fire immune, 5 attack damage, targets players within 24 blocks.
  - Four Arms: 60 HP, 9 attack damage, targets players within 20 blocks.
  - XLR8: 20 HP, very fast (0.55 movement speed), 4 attack damage, targets players within 32 blocks.

Transformation and timeout effects include an action bar message, particle burst and sound. When the transformation expires, all alien effects are removed automatically.

## Install

1. Download or build the add-on package (`.mcaddon` file containing the behavior pack and resource pack).
2. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition (Windows, Android, iOS). Minecraft imports both packs automatically.
3. Create or edit a world and enable the behavior pack (required) and the resource pack (recommended for visuals).
4. Enable the following experiments if your version requires them: Beta APIs (for the script module).
5. Start the world.

## Use

1. Obtain the Omnitrix: run `/give @s ben10:omnitrix` or find it in the creative inventory under Items.
2. Hold the Omnitrix and use it (right click / long press) to transform into a random alien form.
3. Enjoy the alien's abilities for 60 seconds, or use the Omnitrix again to revert early.
4. Spawn the alien mobs naturally in the world, or summon them manually:
   - `/summon ben10:heatblast`
   - `/summon ben10:four_arms`
   - `/summon ben10:xlr8`
5. The mobs are hostile toward players and fight back when hurt, so come prepared.

## Textures (must be added by hand)

PNG textures cannot be shipped as text files. To get full custom visuals, add these files to the resource pack:

- `Ben10_RP/textures/items/omnitrix.png` — the Omnitrix item icon
- `Ben10_RP/textures/entity/heatblast.png` — Heatblast texture (64x64, mapped to the shared alien geometry)
- `Ben10_RP/textures/entity/four_arms.png` — Four Arms texture
- `Ben10_RP/textures/entity/xlr8.png` — XLR8 texture

Without these files, the item and mobs use placeholder visuals from the shared alien geometry.

## Requirements

- Minecraft Bedrock Edition 1.21.0 or newer (manifest targets 1.26.40+)
- Beta APIs experiment enabled (script module depends on `@minecraft/server` 2.9.0)

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/18313fc5-2bd4-4381-8f50-7238b7500319?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=18313fc5-2bd4-4381-8f50-7238b7500319
