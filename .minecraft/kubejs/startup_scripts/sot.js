// KubeJS 7 (NeoForge 1.21.1)
StartupEvents.registry('fluid', event => {
  event.create('cum', 'thin')
    .displayName('Suspicious Milk')
    .tint(0xFFFFFF)
    .type(type => type.rarity('epic'))
})

StartupEvents.registry('item', event => {
  event.create('scale_of_time')
    .displayName('§bScale of time')
    .rarity('epic')

  event.create('scale_of_time_1')
    .displayName('§bScale of time 2')
    .rarity('epic')
})
