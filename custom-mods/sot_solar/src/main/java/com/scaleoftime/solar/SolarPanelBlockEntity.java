package com.scaleoftime.solar;

import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.HolderLookup;
import net.minecraft.nbt.CompoundTag;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.biome.Biome;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.state.BlockState;
import net.neoforged.neoforge.capabilities.Capabilities;
import net.neoforged.neoforge.energy.IEnergyStorage;

public class SolarPanelBlockEntity extends BlockEntity {
    private static final Direction[] OUTPUTS = {Direction.DOWN, Direction.NORTH, Direction.SOUTH, Direction.WEST, Direction.EAST};

    private final SolarTier tier;
    private int stored;
    private int lastGenerated = -1;
    private final Storage energy = new Storage();

    public SolarPanelBlockEntity(BlockPos pos, BlockState state) {
        super(SolarPanelsMod.PANEL_BE.get(), pos, state);
        this.tier = state.getBlock() instanceof SolarPanelBlock b ? b.getTier() : SolarTier.ONE;
    }

    public IEnergyStorage getEnergy() {
        return energy;
    }

    public int getLastGenerated() {
        return Math.max(0, lastGenerated);
    }

    public static void serverTick(Level level, BlockPos pos, BlockState state, SolarPanelBlockEntity be) {
        be.tick(level, pos);
    }

    private void tick(Level level, BlockPos pos) {
        int capacity = tier.capacity();
        if (stored > capacity) stored = capacity;
        // Sky / weather checks are cheap but only need doing a few times a second.
        if (level.getGameTime() % 10 == 0 || lastGenerated < 0) {
            lastGenerated = computeGeneration(level, pos);
        }
        if (lastGenerated > 0 && stored < capacity) {
            stored = Math.min(capacity, stored + lastGenerated);
            setChanged();
        }
        if (stored > 0) pushEnergy(level, pos);
    }

    private int computeGeneration(Level level, BlockPos pos) {
        if (!level.dimensionType().hasSkyLight() || !level.canSeeSky(pos.above())) return 0;
        double factor = level.isDay() ? 1.0 : tier.nightFactor();
        if (factor > 0 && level.isRainingAt(pos.above()) ) {
            factor *= SolarConfig.RAIN_FACTOR.get();
        } else if (factor > 0 && level.isRaining()) {
            Biome biome = level.getBiome(pos).value();
            if (biome.getPrecipitationAt(pos) != Biome.Precipitation.NONE) factor *= SolarConfig.RAIN_FACTOR.get();
        }
        return (int) Math.round(tier.generation() * factor);
    }

    private void pushEnergy(Level level, BlockPos pos) {
        for (Direction dir : OUTPUTS) {
            if (stored <= 0) return;
            IEnergyStorage target = level.getCapability(Capabilities.EnergyStorage.BLOCK, pos.relative(dir), dir.getOpposite());
            if (target == null || !target.canReceive()) continue;
            int sent = target.receiveEnergy(stored, false);
            if (sent > 0) {
                stored -= sent;
                setChanged();
            }
        }
    }

    @Override
    protected void saveAdditional(CompoundTag tag, HolderLookup.Provider registries) {
        super.saveAdditional(tag, registries);
        tag.putInt("Energy", stored);
    }

    @Override
    protected void loadAdditional(CompoundTag tag, HolderLookup.Provider registries) {
        super.loadAdditional(tag, registries);
        stored = tag.getInt("Energy");
    }

    private class Storage implements IEnergyStorage {
        @Override public int receiveEnergy(int toReceive, boolean simulate) { return 0; }
        @Override public int extractEnergy(int toExtract, boolean simulate) {
            int out = Math.min(stored, Math.max(0, toExtract));
            if (!simulate && out > 0) { stored -= out; setChanged(); }
            return out;
        }
        @Override public int getEnergyStored() { return stored; }
        @Override public int getMaxEnergyStored() { return tier.capacity(); }
        @Override public boolean canExtract() { return true; }
        @Override public boolean canReceive() { return false; }
    }
}
