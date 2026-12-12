# Scale of Time: Solar Panels (`sot_solar`)

Аддон к Mekanism для сборки Scale of Time: 4 уровня солнечных панелей (замена More Solar Panels).
MC 1.21.1, NeoForge 21.1.268, нужны Mekanism и Mekanism Generators 10.7.

| Уровень | Днём | Ночью |
|---|---|---|
| 1 | 512 FE/т | 0 |
| 2 | 2048 FE/т | 0 |
| 3 | 8192 FE/т | 15% |
| 4 | 32768 FE/т | 40% |

В дождь выработка x0.2, буфер = выработка x1000 тиков. Всё настраивается в
`saves/<мир>/serverconfig/sot_solar-server.toml`.

## Сборка

Нужны Java 21 и Gradle 8.x:

```
gradle build
```

Готовый jar: `build/libs/sot_solar-1.21.1-<версия>.jar`, его копия лежит в `.minecraft/mods`.
