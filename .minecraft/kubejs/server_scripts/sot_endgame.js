// Scale of Time: финал. Рецепты гирь, Оси, Весов и обряд на Алтаре Равновесия.
// Схема алтаря генерируется вместе с книгой Patchouli (patchouli_books/chronicle), меняйте их вместе.

let ALTAR_LAYOUT = [
  [-4, -1, -4, 'botania:livingrock_bricks'],
  [-4, -1, -3, 'botania:livingrock_bricks'],
  [-4, -1, -2, 'botania:livingrock_bricks'],
  [-4, -1, -1, 'botania:livingrock_bricks'],
  [-4, -1, 0, 'botania:livingrock_bricks'],
  [-4, -1, 1, 'botania:livingrock_bricks'],
  [-4, -1, 2, 'botania:livingrock_bricks'],
  [-4, -1, 3, 'botania:livingrock_bricks'],
  [-4, -1, 4, 'botania:livingrock_bricks'],
  [-3, -1, -4, 'botania:livingrock_bricks'],
  [-3, -1, -3, 'botania:livingrock_bricks'],
  [-3, -1, -2, 'botania:livingrock_bricks'],
  [-3, -1, -1, 'botania:livingrock_bricks'],
  [-3, -1, 0, 'botania:livingrock_bricks'],
  [-3, -1, 1, 'botania:livingrock_bricks'],
  [-3, -1, 2, 'botania:livingrock_bricks'],
  [-3, -1, 3, 'botania:livingrock_bricks'],
  [-3, -1, 4, 'botania:livingrock_bricks'],
  [-2, -1, -4, 'botania:livingrock_bricks'],
  [-2, -1, -3, 'botania:livingrock_bricks'],
  [-2, -1, -2, 'botania:livingrock_bricks'],
  [-2, -1, -1, 'botania:livingrock_bricks'],
  [-2, -1, 0, 'botania:livingrock_bricks'],
  [-2, -1, 1, 'botania:livingrock_bricks'],
  [-2, -1, 2, 'botania:livingrock_bricks'],
  [-2, -1, 3, 'botania:livingrock_bricks'],
  [-2, -1, 4, 'botania:livingrock_bricks'],
  [-1, -1, -4, 'botania:livingrock_bricks'],
  [-1, -1, -3, 'botania:livingrock_bricks'],
  [-1, -1, -2, 'botania:livingrock_bricks'],
  [-1, -1, -1, 'botania:livingrock_bricks'],
  [-1, -1, 0, 'botania:livingrock_bricks'],
  [-1, -1, 1, 'botania:livingrock_bricks'],
  [-1, -1, 2, 'botania:livingrock_bricks'],
  [-1, -1, 3, 'botania:livingrock_bricks'],
  [-1, -1, 4, 'botania:livingrock_bricks'],
  [0, -1, -4, 'extendedcrafting:black_iron_block'],
  [0, -1, -3, 'extendedcrafting:black_iron_block'],
  [0, -1, -2, 'extendedcrafting:black_iron_block'],
  [0, -1, -1, 'extendedcrafting:black_iron_block'],
  [0, -1, 0, 'extendedcrafting:crystaltine_block'],
  [0, -1, 1, 'extendedcrafting:black_iron_block'],
  [0, -1, 2, 'extendedcrafting:black_iron_block'],
  [0, -1, 3, 'extendedcrafting:black_iron_block'],
  [0, -1, 4, 'extendedcrafting:black_iron_block'],
  [1, -1, -4, 'ae2:sky_stone_brick'],
  [1, -1, -3, 'ae2:sky_stone_brick'],
  [1, -1, -2, 'ae2:sky_stone_brick'],
  [1, -1, -1, 'ae2:sky_stone_brick'],
  [1, -1, 0, 'ae2:sky_stone_brick'],
  [1, -1, 1, 'ae2:sky_stone_brick'],
  [1, -1, 2, 'ae2:sky_stone_brick'],
  [1, -1, 3, 'ae2:sky_stone_brick'],
  [1, -1, 4, 'ae2:sky_stone_brick'],
  [2, -1, -4, 'ae2:sky_stone_brick'],
  [2, -1, -3, 'ae2:sky_stone_brick'],
  [2, -1, -2, 'ae2:sky_stone_brick'],
  [2, -1, -1, 'ae2:sky_stone_brick'],
  [2, -1, 0, 'ae2:sky_stone_brick'],
  [2, -1, 1, 'ae2:sky_stone_brick'],
  [2, -1, 2, 'ae2:sky_stone_brick'],
  [2, -1, 3, 'ae2:sky_stone_brick'],
  [2, -1, 4, 'ae2:sky_stone_brick'],
  [3, -1, -4, 'ae2:sky_stone_brick'],
  [3, -1, -3, 'ae2:sky_stone_brick'],
  [3, -1, -2, 'ae2:sky_stone_brick'],
  [3, -1, -1, 'ae2:sky_stone_brick'],
  [3, -1, 0, 'ae2:sky_stone_brick'],
  [3, -1, 1, 'ae2:sky_stone_brick'],
  [3, -1, 2, 'ae2:sky_stone_brick'],
  [3, -1, 3, 'ae2:sky_stone_brick'],
  [3, -1, 4, 'ae2:sky_stone_brick'],
  [4, -1, -4, 'ae2:sky_stone_brick'],
  [4, -1, -3, 'ae2:sky_stone_brick'],
  [4, -1, -2, 'ae2:sky_stone_brick'],
  [4, -1, -1, 'ae2:sky_stone_brick'],
  [4, -1, 0, 'ae2:sky_stone_brick'],
  [4, -1, 1, 'ae2:sky_stone_brick'],
  [4, -1, 2, 'ae2:sky_stone_brick'],
  [4, -1, 3, 'ae2:sky_stone_brick'],
  [4, -1, 4, 'ae2:sky_stone_brick'],
  [-4, 0, -4, 'botania:livingrock_bricks'],
  [-4, 0, 4, 'botania:livingrock_bricks'],
  [-3, 0, 0, 'botania:mana_pool'],
  [-2, 0, -2, 'ars_nouveau:arcane_pedestal'],
  [-2, 0, 2, 'ars_nouveau:arcane_pedestal'],
  [-1, 0, 0, 'evilcraft:dark_power_gem_block'],
  [0, 0, 0, 'kubejs:altar_heart'],
  [1, 0, 0, 'fluxnetworks:flux_block'],
  [2, 0, -2, 'mekanism:steel_casing'],
  [2, 0, 2, 'mekanism:steel_casing'],
  [3, 0, 0, 'ae2:controller'],
  [4, 0, -4, 'ae2:sky_stone_brick'],
  [4, 0, 4, 'ae2:sky_stone_brick'],
  [-4, 1, -4, 'botania:livingrock_bricks'],
  [-4, 1, 4, 'botania:livingrock_bricks'],
  [4, 1, -4, 'ae2:sky_stone_brick'],
  [4, 1, 4, 'ae2:sky_stone_brick'],
  [-4, 2, -4, 'botania:gaia_pylon'],
  [-4, 2, 4, 'botania:gaia_pylon'],
  [4, 2, -4, 'mekanism:supercharged_coil'],
  [4, 2, 4, 'mekanism:supercharged_coil']
]


function shaped(event, id, result, pattern, key) {
  let k = {}
  Object.keys(key).forEach(c => { k[c] = { item: key[c] } })
  event.custom({ type: 'extendedcrafting:shaped_table', pattern: pattern, key: k, result: { id: result, count: 1 } }).id('kubejs:endgame/' + id)
}

function combination(event, id, result, input, ingredients, power) {
  event.custom({
    type: 'extendedcrafting:combination',
    input: { item: input },
    ingredients: ingredients.map(i => ({ item: i })),
    result: { id: result, count: 1 },
    power_cost: power
  }).id('kubejs:endgame/' + id)
}

ServerEvents.recipes(event => {
  // Пустая гиря: основа для всех восьми гирь (Продвинутый стол 5x5)
  shaped(event, 'hollow_weight', 'kubejs:hollow_weight', [
    '  B  ',
    ' B B ',
    'CCCCC',
    'CCNCC',
    ' CCC '
  ], { B: 'extendedcrafting:black_iron_ingot', C: 'extendedcrafting:crystaltine_ingot', N: 'minecraft:nether_star' })

  // ---------- Чаша Магии ----------
  // Гиря Жизни: Терра-плита Botania
  event.custom({
    type: 'botania:terrestrial_agglomeration_plate',
    mana: 2000000,
    ingredients: [
      { item: 'kubejs:hollow_weight' },
      { item: 'botania:gaia_ingot' }, { item: 'botania:gaia_ingot' },
      { item: 'botania:gaia_ingot' }, { item: 'botania:gaia_ingot' },
      { item: 'botania:terrasteel_block' },
      { item: 'botania:dragonstone_block' },
      { item: 'botania:rune_of_mana' }
    ],
    result: { id: 'kubejs:weight_life', count: 1 }
  }).id('kubejs:endgame/weight_life')

  // Гиря Источника: Аппарат зачарования Ars Nouveau
  event.custom({
    type: 'ars_nouveau:enchanting_apparatus',
    keepNbtOfReagent: false,
    reagent: { item: 'kubejs:hollow_weight' },
    pedestalItems: [
      { item: 'ars_elemental:fire_focus' }, { item: 'ars_nouveau:source_gem_block' },
      { item: 'ars_elemental:water_focus' }, { item: 'ars_nouveau:wilden_tribute' },
      { item: 'ars_elemental:earth_focus' }, { item: 'ars_nouveau:source_gem_block' },
      { item: 'ars_elemental:air_focus' }, { item: 'ars_nouveau:wilden_tribute' }
    ],
    result: { id: 'kubejs:weight_source', count: 1 },
    sourceCost: 10000
  }).id('kubejs:endgame/weight_source')

  // Гиря Крови: Элитный стол, сердце из крови и тьмы EvilCraft
  shaped(event, 'weight_blood', 'kubejs:weight_blood', [
    '  VVV  ',
    ' VDGDV ',
    'VDPOPDV',
    'VGOHOGV',
    'VDPOPDV',
    ' VDGDV ',
    '  VVV  '
  ], {
    V: 'evilcraft:dark_power_gem', D: 'evilcraft:dark_power_gem_block', G: 'evilcraft:vengeance_essence',
    P: 'evilcraft:inverted_potentia_empowered', O: 'evilcraft:blood_orb_filled', H: 'kubejs:hollow_weight'
  })

  // Гиря Проклятия: Элитный стол, Сердце Бездны и Сердце Космоса Enigmatic Legacy
  shaped(event, 'weight_curse', 'kubejs:weight_curse', [
    '  EEE  ',
    ' EVTVE ',
    'EVSASVE',
    'ETAHCTE',
    'EVSASVE',
    ' EVTVE ',
    '  EEE  '
  ], {
    E: 'enigmaticlegacyplus:etherium_ingot', V: 'enigmaticlegacyplus:evil_essence', T: 'enigmaticlegacyplus:twisted_heart',
    S: 'enigmaticlegacyplus:astral_dust', A: 'enigmaticlegacyplus:abyssal_heart', C: 'enigmaticlegacyplus:cosmic_heart',
    H: 'kubejs:hollow_weight'
  })

  // ---------- Чаша Технологий ----------
  // Гиря Атома: Антипротонный нуклеосинтезатор Mekanism
  event.custom({
    type: 'mekanism:nucleosynthesizing',
    item_input: { count: 1, item: 'kubejs:hollow_weight' },
    chemical_input: { amount: 4000, chemical: 'mekanism:antimatter' },
    output: { count: 1, id: 'kubejs:weight_atom' },
    duration: 2000,
    per_tick_usage: false
  }).id('kubejs:endgame/weight_atom')

  // Гиря Сети: Элитный стол, AE2 + MEGA Cells
  shaped(event, 'weight_network', 'kubejs:weight_network', [
    '  FFF  ',
    ' FSQSF ',
    'FSKMKSF',
    'FQCHCQF',
    'FSKMKSF',
    ' FSQSF ',
    '  FFF  '
  ], {
    F: 'ae2:fluix_block', S: 'megacells:sky_steel_block', Q: 'ae2:quantum_entangled_singularity',
    K: 'ae2:cell_component_256k', M: 'megacells:cell_component_256m', C: 'ae2:controller', H: 'kubejs:hollow_weight'
  })

  // Гиря Машин: Камера растворения Industrial Foregoing на эфирном газе
  event.custom({
    type: 'industrialforegoing:dissolution_chamber',
    input: [
      { item: 'industrialforegoing:pink_slime_ingot' }, { item: 'industrialforegoing:machine_frame_supreme' },
      { item: 'industrialforegoing:pink_slime_ingot' }, { item: 'industrialforegoing:laser_drill' },
      { item: 'industrialforegoing:pink_slime_ingot' }, { item: 'industrialforegoing:mycelial_netherstar' },
      { item: 'industrialforegoing:pink_slime_ingot' }, { item: 'kubejs:hollow_weight' }
    ],
    inputFluid: { amount: 4000, fluid: 'industrialforegoing:ether_gas' },
    output: { count: 1, id: 'kubejs:weight_machine' },
    processingTime: 600
  }).id('kubejs:endgame/weight_machine')

  // Гиря Света: Комбинационный крафт. Святость Enigmatic Legacy + лазеры, светокамень и солнце
  combination(event, 'weight_light', 'kubejs:weight_light', 'kubejs:hollow_weight', [
    'enigmaticlegacyplus:sacred_crystal', 'enigmaticlegacyplus:pure_heart', 'enigmaticlegacyplus:ichor_bottle',
    'mekanism:laser_amplifier', 'mekanism:laser',
    'mekanism:block_refined_glowstone', 'mekanism:block_refined_glowstone',
    'sot_solar:solar_panel_4'
  ], 500000000)

  // ---------- Ось Равновесия: трофеи боссов, Абсолютный стол 9x9 ----------
  shaped(event, 'axis_of_balance', 'kubejs:axis_of_balance', [
    'C   X   C',
    ' C IOW C ',
    '  CBVBC  ',
    ' T BNB R ',
    'XF NUN HX',
    ' M BNB A ',
    '  CBEBC  ',
    ' C  X  C ',
    'C       C'
  ], {
    C: 'extendedcrafting:crystaltine_block', X: 'extendedcrafting:ender_star', B: 'extendedcrafting:black_iron_block',
    N: 'minecraft:nether_star', I: 'cataclysm:ignitium_ingot', O: 'mowziesmobs:sol_visage', W: 'cataclysm:witherite_ingot',
    V: 'cataclysm:void_core', T: 'cataclysm:tidal_claws', R: 'cataclysm:monstrous_horn', F: 'mowziesmobs:ice_crystal',
    U: 'cataclysm:cursium_ingot', H: 'mowziesmobs:wrought_helmet', M: 'cataclysm:ancient_metal_ingot',
    A: 'cataclysm:essence_of_the_storm', E: 'mowziesmobs:naga_fang'
  })

  // ---------- Весы Времени ----------
  combination(event, 'scales_of_time', 'kubejs:scales_of_time', 'kubejs:cracked_scales', [
    'kubejs:weight_life', 'kubejs:weight_source', 'kubejs:weight_blood', 'kubejs:weight_curse',
    'kubejs:weight_atom', 'kubejs:weight_network', 'kubejs:weight_machine', 'kubejs:weight_light',
    'kubejs:axis_of_balance'
  ], 2000000000)

  // Книга «Хроники Хрономанта»: на случай, если потерялась
  event.shapeless(Item.of('patchouli:guide_book[patchouli:book="patchouli:chronicle"]'), ['minecraft:book', 'minecraft:clock'])
    .id('kubejs:endgame/chronicle_book')

  // Сердце Алтаря: Элитный стол
  shaped(event, 'altar_heart', 'kubejs:altar_heart', [
    'G  N  G',
    ' LCECL ',
    ' CQSQC ',
    'NESZSEN',
    ' CQSQC ',
    ' LCECL ',
    'G  N  G'
  ], {
    G: 'botania:gaia_ingot', N: 'minecraft:nether_star', L: 'botania:mana_diamond_block', C: 'extendedcrafting:crystaltine_ingot',
    E: 'extendedcrafting:ender_star', Q: 'mekanism:ultimate_control_circuit', S: 'ars_nouveau:source_gem_block', Z: 'minecraft:beacon'
  })
})

// ---------- Обряд ----------
const ritualBusy = {}

function rotate(dx, dz, r) {
  if (r === 0) return [dx, dz]
  if (r === 1) return [-dz, dx]
  if (r === 2) return [-dx, -dz]
  return [dz, -dx]
}

function checkAltar(block) {
  let best = null
  for (let r = 0; r < 4; r++) {
    let missing = []
    ALTAR_LAYOUT.forEach(e => {
      let p = rotate(e[0], e[2], r)
      let b = block.offset(p[0], e[1], p[1])
      if (String(b.id) !== e[3]) missing.push({ x: b.x, y: b.y, z: b.z, need: e[3] })
    })
    if (missing.length === 0) return { ok: true, missing: [] }
    if (best === null || missing.length < best.length) best = missing
  }
  return { ok: false, missing: best }
}

function startRitual(server, block, player) {
  let name = player ? player.username : '@a'
  let key = block.x + ',' + block.y + ',' + block.z
  ritualBusy[key] = true
  let x = block.x + 0.5, y = block.y + 1, z = block.z + 0.5
  let dim = String(block.level.dimension)
  let run = cmd => server.runCommandSilent('execute in ' + dim + ' run ' + cmd)

  run(`playsound minecraft:block.beacon.activate block @a ${x} ${y} ${z} 4 0.5`)
  run(`playsound minecraft:block.end_portal.spawn block @a ${x} ${y} ${z} 2 0.8`)
  run(`title ${name} times 10 60 20`)
  run(`title ${name} subtitle {"text":"Чаши начинают выравниваться...","color":"light_purple"}`)
  run(`title ${name} title {"text":"Обряд Равновесия","color":"gold"}`)

  for (let t = 0; t < 200; t += 4) {
    server.scheduleInTicks(t, () => {
      run('time add 600')
      run(`particle minecraft:portal ${x - 2} ${y} ${z} 0.6 1.5 0.6 0.5 40 force`)
      run(`particle minecraft:end_rod ${x + 2} ${y} ${z} 0.6 1.5 0.6 0.05 15 force`)
      run(`particle minecraft:enchant ${x} ${y + 1} ${z} 0.3 0.3 0.3 1.5 30 force`)
    })
  }
  let corners = [[-4, -4], [-4, 4], [4, -4], [4, 4]]
  corners.forEach((c, i) => {
    server.scheduleInTicks(40 + i * 30, () => run(`summon minecraft:lightning_bolt ${block.x + c[0] + 0.5} ${block.y + 3} ${block.z + c[1] + 0.5}`))
  })
  server.scheduleInTicks(200, () => {
    run(`particle minecraft:totem_of_undying ${x} ${y + 1} ${z} 0.5 1 0.5 0.8 300 force`)
    run(`particle minecraft:flash ${x} ${y + 1} ${z} 0 0 0 0 1 force`)
    run(`playsound minecraft:ui.toast.challenge_complete master @a ${x} ${y} ${z} 1 1`)
    run(`title ${name} times 20 100 40`)
    run(`title ${name} subtitle {"text":"Весы Времени уравновешены. Путь домой открыт.","color":"aqua"}`)
    run(`title ${name} title {"text":"Равновесие","color":"gold","bold":true}`)
    delete ritualBusy[key]
    // Награда: в руки игроку, а если он вышел или что-то пошло не так, выпадает над Сердцем
    try {
      if (player && !player.isRemoved()) player.give(Item.of('kubejs:balanced_scales'))
      else block.popItem(Item.of('kubejs:balanced_scales'))
    } catch (e) {
      console.error('Обряд: не удалось выдать награду: ' + e)
      block.popItem(Item.of('kubejs:balanced_scales'))
    }
  })
}

BlockEvents.rightClicked('kubejs:altar_heart', event => {
  let player = event.player
  if (String(event.hand) !== 'MAIN_HAND') return
  let block = event.block
  let key = block.x + ',' + block.y + ',' + block.z
  if (event.item.id !== 'kubejs:scales_of_time') {
    if (event.item.isEmpty()) player.setStatusMessage('§5Сердце Алтаря ждёт Весы Времени')
    return
  }
  // event.cancel() в KubeJS 7 сразу прерывает обработчик, поэтому вызываем его последним
  if (ritualBusy[key]) { event.cancel(); return }

  let res = checkAltar(block)
  if (!res.ok) {
    player.tell('§cАлтарь Равновесия не завершён. Не хватает блоков: §f' + res.missing.length)
    res.missing.slice(0, 5).forEach(m => player.tell(' §7' + m.x + ' ' + m.y + ' ' + m.z + ' §e' + Item.of(m.need).hoverName.string))
    player.tell('§7Схема есть в книге «Хроники Хрономанта», её можно показать голограммой.')
    event.cancel()
    return
  }

  event.item.shrink(1)
  startRitual(event.server, block, player)
  event.cancel()
})

