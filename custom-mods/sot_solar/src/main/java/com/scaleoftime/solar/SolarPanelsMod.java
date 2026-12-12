package com.scaleoftime.solar;

import net.minecraft.core.registries.Registries;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.BlockItem;
import net.minecraft.world.item.CreativeModeTab;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.block.SoundType;
import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraft.world.level.material.MapColor;
import net.neoforged.bus.api.IEventBus;
import net.neoforged.fml.ModContainer;
import net.neoforged.fml.common.Mod;
import net.neoforged.fml.config.ModConfig;
import net.neoforged.neoforge.capabilities.Capabilities;
import net.neoforged.neoforge.capabilities.RegisterCapabilitiesEvent;
import net.neoforged.neoforge.registries.DeferredBlock;
import net.neoforged.neoforge.registries.DeferredHolder;
import net.neoforged.neoforge.registries.DeferredRegister;

import java.util.EnumMap;
import java.util.Map;

@Mod(SolarPanelsMod.MODID)
public class SolarPanelsMod {
    public static final String MODID = "sot_solar";

    public static final DeferredRegister.Blocks BLOCKS = DeferredRegister.createBlocks(MODID);
    public static final DeferredRegister.Items ITEMS = DeferredRegister.createItems(MODID);
    public static final DeferredRegister<BlockEntityType<?>> BLOCK_ENTITIES =
            DeferredRegister.create(Registries.BLOCK_ENTITY_TYPE, MODID);
    public static final DeferredRegister<CreativeModeTab> TABS =
            DeferredRegister.create(Registries.CREATIVE_MODE_TAB, MODID);

    public static final Map<SolarTier, DeferredBlock<SolarPanelBlock>> PANELS = new EnumMap<>(SolarTier.class);

    static {
        for (SolarTier tier : SolarTier.values()) {
            DeferredBlock<SolarPanelBlock> block = BLOCKS.register(tier.id(), () -> new SolarPanelBlock(tier,
                    BlockBehaviour.Properties.of().mapColor(MapColor.COLOR_BLUE).strength(3.5F, 8.0F)
                            .sound(SoundType.METAL).requiresCorrectToolForDrops()));
            ITEMS.register(tier.id(), () -> new BlockItem(block.get(), new Item.Properties()));
            PANELS.put(tier, block);
        }
    }

    @SuppressWarnings("DataFlowIssue")
    public static final DeferredHolder<BlockEntityType<?>, BlockEntityType<SolarPanelBlockEntity>> PANEL_BE =
            BLOCK_ENTITIES.register("solar_panel", () -> BlockEntityType.Builder.of(SolarPanelBlockEntity::new,
                    PANELS.values().stream().map(DeferredBlock::get).toArray(SolarPanelBlock[]::new)).build(null));

    public static final DeferredHolder<CreativeModeTab, CreativeModeTab> TAB = TABS.register("main",
            () -> CreativeModeTab.builder()
                    .title(Component.translatable("itemGroup.sot_solar"))
                    .icon(() -> new ItemStack(PANELS.get(SolarTier.FOUR).get()))
                    .displayItems((params, out) -> PANELS.values().forEach(b -> out.accept(b.get())))
                    .build());

    public SolarPanelsMod(IEventBus bus, ModContainer container) {
        BLOCKS.register(bus);
        ITEMS.register(bus);
        BLOCK_ENTITIES.register(bus);
        TABS.register(bus);
        bus.addListener(this::registerCapabilities);
        container.registerConfig(ModConfig.Type.SERVER, SolarConfig.SPEC);
    }

    private void registerCapabilities(RegisterCapabilitiesEvent event) {
        event.registerBlockEntity(Capabilities.EnergyStorage.BLOCK, PANEL_BE.get(),
                (be, side) -> side == null || side != net.minecraft.core.Direction.UP ? be.getEnergy() : null);
    }
}
