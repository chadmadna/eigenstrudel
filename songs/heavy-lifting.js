// @title Heavy Lifting
// @by Eigenkey

setcpm(130/4)

let snh = rand.seg(16)

_$DRUMS: stack(
  s("bd*4").vel(1.4).fold(.9),
  s("[rd hh*2]*4")
    // .sometimesBy(.2, x => x.ply("2 | 4 | 8")),
  // s("[- sd]*2").vel(1.3)
    // .sometimes(x => x.ply("2|4"))
    // .degradeBy(.3).delay(.3),
).bank("compurhythm1000").gain(.7)
.duck(2).duckdepth(.4).duckatt(.15)

_$BASS:
note("0 -3".slow(4)).euclid(7, 16).scale("d:dorian").trans(-12)
// note("-3 -4".slow(4)).scale("d:dorian").trans(-12)
  .s("wt_digital_curses").wt(tri.range(.9, 1).slow(4).seg(32)).dist("2:.5")
  .superimpose(x => x.s("tri"))
  .clip(1).rel(.3)
  .lpf(80).lpenv(tri.range(5, 8).slow(3).seg(16)).lpa(0).lpd(.1).lpq(10).lps(.3).lpr(1).att(0)
  .hpq(10).hpf(40)
  .seg(16)
  .gain(.8)

_$HIT: s("<[-!3 [sd|~]] ~>")
  .bank("moogconcertmatemg1").speed(1.7)
  .dec(.1).sus(.8).vel(2)
  .delay(.9).delays(3/16).delayfb(.7)
  .gain(.4)

$PLINK: s("metal:9").seg(16).clip(.2)
  .when("0 0 0 [1 | 0 | 0 | 0]", x => x.speed(saw.range(1, .5).seg(16)))
  .sometimesBy(.2, x => x.ply("2 | 4"))
  // .sometimesBy(.3, x => x.slow("2"))
  .room(.3)

_$PAD:
  chord("Dm7 GM7".slow(4)).voicing()
  // chord("Am7 Bo".slow(4)).voicing()
  .s("gm_piccolo")
  .att(.3).rel(.4).sus(1)
  .gain(.4)

_$BELL: n(irand(8)).scale("d:dorian")
  // .struct("x - x - x - x x - - x - - - x [-|x]")
  .s("sine").clip(2).rel(.8)
  .seg("8".slow(2)).degradeBy(.4)
  .superimpose(
    x => x
      .s("tri").dec(.3)
  )
  .superimpose(
    x => x
      .fmwave("sine")
      .fm(snh.range(3, 4).add(".05|.23"))
      .fmh(2)
      .jux(x => x.fm2(snh.range(6, 12).add(.23)))
      .fmdec(.8).fmsus(0).fmrel(.3)
  )
  .gain(.2)
  .o(2)

all(x => x.room(.4).rfade(.07).rsize(.3).postgain(.8).spectrum({ speed: 5 }))

await initHydra()

speed = .5

src(o0)
  .blend(
    osc(10, 2, .3)
    .modulate(voronoi(2, 0.01, 3), .3)
    .modulateKaleid(osc(1, 0.3, .1), .2)
    .rotate(10, .4)
    .color(.5, .9, 1)
    .hue(.9)
    .blend(
      noise(10, 20, 0.4)
      .kaleid(40)
      .modulateRotate(voronoi(4, 3, 2))
      .contrast(.2), .3), .5)
  .scrollY(.3, .9)
  .brightness(.14)
  .mult(noise(4, 0.5, 0.1)
  .contrast(0.2)
  .brightness(.3)
  .modulateScale(noise(3, .1)
    .kaleid(100))
  .modulateRotate(osc(2)))
  .modulate(src(o0), .3)
  .saturate(1.2)
  .out(o0)
