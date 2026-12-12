// Scale of Time: финал (Весы Времени, гири, Ось, Сердце Алтаря)
// Названия и описания лежат в assets/kubejs/lang/*.json

StartupEvents.registry('item', event => {
  const weights = ['life', 'source', 'blood', 'curse', 'atom', 'network', 'machine', 'light']
  weights.forEach(w => {
    event.create('weight_' + w).rarity('epic').maxStackSize(1)
  })
  event.create('axis_of_balance').rarity('epic').maxStackSize(1)
  event.create('hollow_weight').rarity('rare').maxStackSize(16)
  event.create('cracked_scales').rarity('rare').maxStackSize(1)
  event.create('scales_of_time').rarity('epic').maxStackSize(1).component('minecraft:enchantment_glint_override', true)
  event.create('balanced_scales').rarity('epic').maxStackSize(1).component('minecraft:enchantment_glint_override', true)
})

StartupEvents.registry('block', event => {
  event.create('altar_heart')
    .soundType('amethyst')
    .hardness(8)
    .resistance(1200)
    .lightLevel(1.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .parentModel('minecraft:block/cube_bottom_top')
    .textures({
      top: 'kubejs:block/altar_heart_top',
      bottom: 'kubejs:block/altar_heart_side',
      side: 'kubejs:block/altar_heart_side'
    })
    .item(i => i.rarity('epic'))
})
