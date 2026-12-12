//Терралезвие / Terrasteel Sword
<recipetype:extendedcrafting:table>.addShaped("terrasteel_sword", 0, <item:botania:terra_blade>, [
	[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:botania:terrasteel_ingot>], 
	[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:botania:manasteel_ingot>, <item:botania:terrasteel_ingot>], 
	[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:botania:manasteel_ingot>, <item:botania:terrasteel_ingot>, <item:minecraft:air>], 
	[<item:botania:livingwood_twig>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:botania:manasteel_ingot>, <item:botania:terrasteel_ingot>, <item:minecraft:air>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:botania:livingwood_twig>, <item:minecraft:netherite_sword>, <item:botania:terrasteel_ingot>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:botania:livingwood_twig>, <item:botania:livingwood_twig>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>], 
	[<item:botania:livingwood_twig>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:livingwood_twig>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>]
]);

//Землекрушитель / Terrasteel Pickaxe
<recipetype:extendedcrafting:table>.addShaped("terrasteel_pickaxe", 0, <item:botania:terra_shatterer>, [
	[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:botania:terrasteel_ingot>, <item:botania:terrasteel_ingot>, <item:botania:mana_tablet>, <item:minecraft:netherite_pickaxe>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:livingwood_twig>, <item:botania:mana_tablet>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:livingwood_twig>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:minecraft:air>, <item:botania:livingwood_twig>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:minecraft:air>], 
	[<item:minecraft:air>, <item:botania:livingwood_twig>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:botania:terrasteel_ingot>, <item:minecraft:air>], 
	[<item:botania:livingwood_twig>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>, <item:minecraft:air>]
]);

//Удаление старых рецептов / Deleting old recipes
craftingTable.remove(<item:botania:terra_blade>);
craftingTable.remove(<item:botania:terra_shatterer>);