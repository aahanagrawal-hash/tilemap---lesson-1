scene.onOverlapTile(SpriteKind.Player, assets.tile`Closed chest`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`Open chest`)
    TreasureCount += randint(1, 3)
    info.changeScoreBy(randint(1, 3))
    tiles.setTileAt(location, assets.tile`Open chest`)
    Key = true
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    info.setLife(4)
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (tiles.tileAtLocationEquals(location, assets.tile`myTile5`) && Haskey == true) {
        tiles.setWallAt(location, false)
        tiles.setWallAt(location, BOB_THE_BUILDER.isHittingTile(CollisionDirection.Left))
        tiles.setTileAt(location, assets.tile`Open chest`)
    }
    if (tiles.tileAtLocationEquals(location, assets.tile`Door`) && Haskey == true) {
        tiles.setWallAt(location, false)
        tiles.setTileAt(location, assets.tile`Open chest`)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Pond`, function (sprite, location) {
    info.setLife(3)
    info.setLife(2)
    info.setLife(1)
    info.setLife(0)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile4`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`Middle`)
    tiles.setTileAt(location, assets.tile`Middle`)
    Keycount += 1
    Haskey = true
    Key = true
    scene.cameraShake(4, 500)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Key`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`Middle`)
    tiles.setTileAt(location, assets.tile`Middle`)
    Keycount += 1
    Haskey = false
    Key = false
})
info.onCountdownEnd(function () {
    game.gameOver(true)
    game.setGameOverMessage(true, "GAME OVER!")
    game.setGameOverEffect(true, effects.confetti)
    game.setGameOverScoringType(game.ScoringType.HighScore)
    game.reset()
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Closed chest 5`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`myTile7`)
    TreasureCount += 5
    info.changeScoreBy(5)
    tiles.setTileAt(location, assets.tile`myTile7`)
    Key = true
})
let Keycount = 0
let TreasureCount = 0
let BOB_THE_BUILDER: Sprite = null
let Key = false
let Haskey = false
info.startCountdown(60)
info.setLife(3)
info.setScore(0)
Haskey = false
Key = false
scene.setBackgroundColor(14)
tiles.setCurrentTilemap(tilemap`level1`)
BOB_THE_BUILDER = sprites.create(img`
    . . . . . . c c c . . . . . . . 
    . . . . . . c 5 b c . . . . . . 
    . . . . c c c 5 5 c c c . . . . 
    . . c c c c 5 5 5 5 c b c c . . 
    . c b b 5 b 5 5 5 5 b 5 b b c . 
    . c b 5 5 b b 5 5 b b 5 5 b c . 
    . . c 5 5 5 b b b b 5 5 5 f . . 
    . . f f 5 5 5 5 5 5 5 5 f f . . 
    . . f f f b f e e f b f f f . . 
    . . f f f 1 f b b f 1 f f f . . 
    . . . f f b b b b b b f f . . . 
    . . . e e f e e e e f e e . . . 
    . . e b f b 5 b b 5 b c b e . . 
    . . e e f 5 5 5 5 5 5 f e e . . 
    . . . . c b 5 5 5 5 b c . . . . 
    . . . . . f f f f f f . . . . . 
    `, SpriteKind.Player)
tiles.placeOnTile(BOB_THE_BUILDER, tiles.getTileLocation(2, 4))
controller.moveSprite(BOB_THE_BUILDER)
scene.cameraFollowSprite(BOB_THE_BUILDER)
