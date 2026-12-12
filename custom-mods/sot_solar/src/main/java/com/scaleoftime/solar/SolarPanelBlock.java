package com.scaleoftime.solar;

import com.mojang.serialization.MapCodec;
import net.minecraft.ChatFormatting;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.TooltipFlag;
import net.minecraft.world.level.BlockGetter;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.BaseEntityBlock;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.RenderShape;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.entity.BlockEntityTicker;
import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.BlockHitResult;
import net.minecraft.world.phys.shapes.CollisionContext;
import net.minecraft.world.phys.shapes.VoxelShape;
import org.jetbrains.annotations.Nullable;

import java.util.List;

public class SolarPanelBlock extends BaseEntityBlock {
    private static final VoxelShape SHAPE = Block.box(0, 0, 0, 16, 6, 16);
    private final SolarTier tier;
    private final MapCodec<SolarPanelBlock> codec;

    public SolarPanelBlock(SolarTier tier, Properties props) {
        super(props);
        this.tier = tier;
        this.codec = simpleCodec(p -> new SolarPanelBlock(tier, p));
    }

    public SolarTier getTier() {
        return tier;
    }

    @Override
    protected MapCodec<? extends BaseEntityBlock> codec() {
        return codec;
    }

    @Override
    protected RenderShape getRenderShape(BlockState state) {
        return RenderShape.MODEL;
    }

    @Override
    protected VoxelShape getShape(BlockState state, BlockGetter level, BlockPos pos, CollisionContext ctx) {
        return SHAPE;
    }

    @Override
    public @Nullable BlockEntity newBlockEntity(BlockPos pos, BlockState state) {
        return new SolarPanelBlockEntity(pos, state);
    }

    @Override
    public @Nullable <T extends BlockEntity> BlockEntityTicker<T> getTicker(Level level, BlockState state, BlockEntityType<T> type) {
        return level.isClientSide ? null : createTickerHelper(type, SolarPanelsMod.PANEL_BE.get(), SolarPanelBlockEntity::serverTick);
    }

    @Override
    protected InteractionResult useWithoutItem(BlockState state, Level level, BlockPos pos, Player player, BlockHitResult hit) {
        if (!level.isClientSide && level.getBlockEntity(pos) instanceof SolarPanelBlockEntity be) {
            player.displayClientMessage(Component.translatable("message.sot_solar.status",
                    String.format("%,d", be.getEnergy().getEnergyStored()),
                    String.format("%,d", be.getEnergy().getMaxEnergyStored()),
                    String.format("%,d", be.getLastGenerated())), true);
        }
        return InteractionResult.sidedSuccess(level.isClientSide);
    }

    @Override
    public void appendHoverText(ItemStack stack, Item.TooltipContext ctx, List<Component> tooltip, TooltipFlag flag) {
        tooltip.add(Component.translatable("tooltip.sot_solar.generation", String.format("%,d", tier.generation()))
                .withStyle(ChatFormatting.GRAY));
        int night = (int) Math.round(tier.generation() * tier.nightFactor());
        tooltip.add(night > 0
                ? Component.translatable("tooltip.sot_solar.night", String.format("%,d", night)).withStyle(ChatFormatting.DARK_AQUA)
                : Component.translatable("tooltip.sot_solar.day_only").withStyle(ChatFormatting.DARK_GRAY));
        tooltip.add(Component.translatable("tooltip.sot_solar.capacity", String.format("%,d", tier.capacity()))
                .withStyle(ChatFormatting.GRAY));
    }
}
