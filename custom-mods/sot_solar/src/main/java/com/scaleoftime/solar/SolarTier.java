package com.scaleoftime.solar;

import net.neoforged.neoforge.common.ModConfigSpec;

public enum SolarTier {
    ONE(1, 512, 0.0),
    TWO(2, 2048, 0.0),
    THREE(3, 8192, 0.15),
    FOUR(4, 32768, 0.40);

    public final int level;
    final int defaultGeneration;
    final double defaultNightFactor;
    ModConfigSpec.IntValue generation;
    ModConfigSpec.DoubleValue nightFactor;

    SolarTier(int level, int defaultGeneration, double defaultNightFactor) {
        this.level = level;
        this.defaultGeneration = defaultGeneration;
        this.defaultNightFactor = defaultNightFactor;
    }

    public String id() {
        return "solar_panel_" + level;
    }

    /** Peak generation in FE/t (clear day, open sky). */
    public int generation() {
        return generation != null && SolarConfig.SPEC.isLoaded() ? generation.get() : defaultGeneration;
    }

    public double nightFactor() {
        return nightFactor != null && SolarConfig.SPEC.isLoaded() ? nightFactor.get() : defaultNightFactor;
    }

    public int capacity() {
        long cap = (long) generation() * (SolarConfig.SPEC.isLoaded() ? SolarConfig.CAPACITY_TICKS.get() : 1000);
        return (int) Math.min(Integer.MAX_VALUE, cap);
    }
}
