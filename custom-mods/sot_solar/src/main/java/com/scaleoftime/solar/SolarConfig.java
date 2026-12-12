package com.scaleoftime.solar;

import net.neoforged.neoforge.common.ModConfigSpec;

public final class SolarConfig {
    public static final ModConfigSpec SPEC;
    public static final ModConfigSpec.IntValue CAPACITY_TICKS;
    public static final ModConfigSpec.DoubleValue RAIN_FACTOR;

    static {
        ModConfigSpec.Builder b = new ModConfigSpec.Builder();
        b.comment("Scale of Time: Solar Panels. Energy is in FE (Mekanism shows 1 FE = 2.5 J).").push("panels");
        for (SolarTier tier : SolarTier.values()) {
            b.push("tier" + tier.level);
            tier.generation = b.comment("Peak generation in FE/t on a clear day")
                    .defineInRange("generation", tier.defaultGeneration, 0, Integer.MAX_VALUE / 2);
            tier.nightFactor = b.comment("Share of peak generation produced at night (0 = nothing)")
                    .defineInRange("nightFactor", tier.defaultNightFactor, 0.0, 1.0);
            b.pop();
        }
        CAPACITY_TICKS = b.comment("Internal buffer = peak generation * this many ticks")
                .defineInRange("capacityTicks", 1000, 1, 100000);
        RAIN_FACTOR = b.comment("Generation multiplier while it rains or snows over the panel")
                .defineInRange("rainFactor", 0.2, 0.0, 1.0);
        b.pop();
        SPEC = b.build();
    }

    private SolarConfig() {}
}
