// Подсказки для предметов финала
ItemEvents.modifyTooltips(event => {
  const t = k => Text.translatable('tooltip.kubejs.' + k)
  event.add('kubejs:hollow_weight', [t('hollow_weight')])
  ;['life', 'source', 'blood', 'curse'].forEach(w => event.add('kubejs:weight_' + w, [t('weight_magic')]))
  ;['atom', 'network', 'machine', 'light'].forEach(w => event.add('kubejs:weight_' + w, [t('weight_tech')]))
  ;['axis_of_balance', 'cracked_scales', 'scales_of_time', 'balanced_scales', 'altar_heart'].forEach(k => event.add('kubejs:' + k, [t(k)]))
})
