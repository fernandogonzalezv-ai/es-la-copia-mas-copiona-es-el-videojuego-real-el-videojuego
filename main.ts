function crear_mapa () {
    tiles.setCurrentTilemap(tilemap`nivel1`)
    scene.setBackgroundImage(img`
        6666666888888888888888888888888888888885888888888888111
        6666666688888888111188888888888888888855588888888511866
        6611111111888888888811118888888888888885888888888886666
        bbb66611111166688888888888888111518888888888bbbbb666661
        ddb666666611166bbbbbb1111888888888888855111bddddb666651
        ddb66666666666bbbbbbbb155188888888885511111bddddb666511
        ddb66111116666bddddddb1155dd6666661111bbbbbbbbbbb611166
        bbbbbbbbb11166bddddddb111111d66666661bddddbbddddbbbbb66
        ddbbbbbbb11116bddddddb111dddd66666666bddddbdddddbdddbb6
        ddbdddddb66666bbbbbbbb1dd666666666666bddddbdddddcdddbb6
        bbbdddddb66666bbdddddb666666666666666bbbbbbbbbbbcbbbbc6
        ddbdddddb66666bbdddddb666111166665511bdddbbbdddbcddddcb
        ddbbbbbbbbbbbbbbdddddb666666611116666bdddbbddddbcddddcb
        ddbddddbbddddbbbbbbbbbbbbbbbbb6666666bdddbbbbbbbcbbbbcb
        bbbddddbbddddbddddddbdbdddddbc6666666bbbbbbddddbcbddbcb
        ddbddddbbddddbddddddbdbdddddbcbbbbbccbdbddbddddbcbddbcb
        ddbbbbbbbbbbbbddddddbdbdddddbbdddddbcbdbddbbbbbbcbbbbcb
        bbbdbdddbddddbbbbbbbbbbbbbbbbbdddddbbbdbddcdddbcdddddcb
        bbbdbdddbddddbddddbddbbddddddbbbbbbbbbbbbbcdddbcdddddcb
        ddbdbdddbbbbbbddddbddcbdddddddbddddddbbbbbcdddbccbbbbcb
        ddbdbdddbddddbddddbddcbdddddddbbbbbbbcbddccbbbcbcbbbccb
        ddcdbdddcddddbbbbbbbbccbbbbbbbcddddbbcbbbccbbbcbcbbcccb
        bbcdbdddcddddbddddcbccccbbbbbccddddbccbbcccdddccbbbcccb
        bccbbbcccbcccbbbbccccccccccccccccccccccccccbbbcbbbccccc
        ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        `)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Omega_Zero.isHittingTile(CollisionDirection.Bottom)) {
        Omega_Zero.vy = -200
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    The_Runner.unfollow()
    Omega_Zero.unfollow()
})
let The_Runner: Sprite = null
let Omega_Zero: Sprite = null
Omega_Zero = sprites.create(assets.image`Omega Zero`, SpriteKind.Player)
The_Runner = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Enemy)
The_Runner.follow(Omega_Zero, 50)
controller.moveSprite(Omega_Zero)
crear_mapa()
Omega_Zero.follow(The_Runner, 60)
