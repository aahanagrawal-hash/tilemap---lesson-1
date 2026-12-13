// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile8 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile10 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile9 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile11 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile12 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile13 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile14 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile15 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile17 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile18 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile19 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile20 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile21 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile22 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile23 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile24 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile26 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile25 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile27 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`12000c00010404040409040404040409040404040412060808080908080b08080a08080808081307060b08080a0808080809080808081010080706080808090808080908080b0808101016070908080809090f0909080808080814080807060908080c080808090808080808080808110608090809080b08090909090c090909090d06080a08090808081708080808080808090706080809090c090909080811110808091107060808080d08081109080811110808090807060b080809080e0809090808080809080807030515050509090c0c090c0c0c0c05050b02`, img`
. . . . . 2 . . . . . 2 . . . . . . 
. . . . 2 . . . . . . . . . . . . . 
. . . . . . . . . 2 . . . . . . . . 
. . . . 2 . . . 2 . . . . . . . . . 
2 . . . 2 2 2 2 2 . . . . . . . . . 
. 2 . . 2 . . . 2 . . . . . . . . . 
. . 2 . 2 . . . 2 2 2 2 2 2 2 2 2 . 
. . . . 2 . . . 2 . . . . . . . 2 . 
. . . 2 2 2 2 2 2 . . . . . . 2 . . 
. . . . . . . . 2 . . . . . . 2 . . 
. . . . 2 . . . 2 2 . . . . 2 . . . 
. . . . . 2 2 2 2 2 2 2 2 2 . . . . 
`, [myTiles.transparency16,sprites.castle.tilePath1,sprites.castle.tilePath9,sprites.castle.tilePath7,sprites.castle.tilePath2,sprites.castle.tilePath8,sprites.castle.tilePath4,sprites.castle.tilePath6,sprites.castle.tilePath5,sprites.castle.saplingOak,sprites.castle.saplingPine,sprites.dungeon.chestClosed,myTiles.tile18,myTiles.tile19,myTiles.tile3,myTiles.tile4,myTiles.tile17,myTiles.tile7,myTiles.tile9,myTiles.tile20,myTiles.tile11,myTiles.tile15,myTiles.tile24,myTiles.tile25,myTiles.tile27], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "Closed chest":
            case "tile1":return tile1;
            case "Open chest":
            case "tile2":return tile2;
            case "Key":
            case "tile3":return tile3;
            case "Door":
            case "tile4":return tile4;
            case "Empty tile":
            case "tile5":return tile5;
            case "Up right":
            case "tile6":return tile6;
            case "Up":
            case "tile8":return tile8;
            case "myTile0":
            case "tile10":return tile10;
            case "Up left":
            case "tile9":return tile9;
            case "Middle":
            case "tile11":return tile11;
            case "Right":
            case "tile12":return tile12;
            case "Left":
            case "tile13":return tile13;
            case "Down right":
            case "tile14":return tile14;
            case "Down":
            case "tile15":return tile15;
            case "Down left":
            case "tile16":return tile16;
            case "Pond":
            case "tile17":return tile17;
            case "Tree":
            case "tile18":return tile18;
            case "Sapling":
            case "tile19":return tile19;
            case "Closed chest 5":
            case "tile7":return tile7;
            case "myTile1":
            case "tile20":return tile20;
            case "myTile":
            case "tile21":return tile21;
            case "myTile2":
            case "tile22":return tile22;
            case "myTile3":
            case "tile23":return tile23;
            case "myTile4":
            case "tile24":return tile24;
            case "myTile6":
            case "tile26":return tile26;
            case "myTile5":
            case "tile25":return tile25;
            case "myTile7":
            case "tile27":return tile27;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
