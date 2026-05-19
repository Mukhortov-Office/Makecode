player.onChat("sea2", function () {
    player.teleport(world(-30, -61, -30))
    blocks.fill(
    WATER,
    world(-30, -61, -30),
    world(-50, -61, -50),
    FillOperation.Replace
    )
})
player.onChat("nosea", function () {
    player.teleport(world(10, -61, 10))
    blocks.fill(
    AIR,
    world(10, -61, 10),
    world(-10, -61, -10),
    FillOperation.Replace
    )
})
player.onChat("sea", function () {
    player.teleport(world(10, -61, 10))
    blocks.fill(
    WATER,
    world(10, -61, 10),
    world(-10, -61, -10),
    FillOperation.Replace
    )
})
player.onChat("nosea3", function () {
    player.teleport(world(50, -61, 50))
    blocks.fill(
    AIR,
    world(50, -61, 50),
    world(100, -61, 100),
    FillOperation.Replace
    )
})
player.onChat("nosea2", function () {
    player.teleport(world(-30, -61, -30))
    blocks.fill(
    AIR,
    world(-30, -61, -30),
    world(-50, -61, -50),
    FillOperation.Replace
    )
})
player.onChat("sea3", function () {
    player.teleport(world(50, -61, 50))
    blocks.fill(
    WATER,
    world(50, -61, 50),
    world(100, -61, 100),
    FillOperation.Replace
    )
})
