// @title Cheap Knockoff
// @by Eigenkey

setcpm(90/4)

$: note("b1").s("sbd").struct("x x - x - x - - x x - x x x x -")
  .duckdepth(.75).duckorbit(2).duckatt(.1)
  .fold(.6)
  // .hpf(500)
  .hpq(10).hpf(60)
  .gain(.5)

$: s("[hh|oh]*16").bank("compurhythm8000")
  .degradeBy(.6)
  .gain(.35)
  
_$: s("<~ [-!3 [sd|~]]>")
  .bank("moogconcertmatemg1")
  .dec(.1).sus(.8).vel(2)
  .delay(.9).delays(3/16).delayfb(.7)
  .gain(.3)

let snh = rand.seg(16)

$: n(irand(5)).scale("b:diminished").trans(-36)
  .clip(2).rel(.8)
  .seg("8|16".fast(8))
  .degradeBy(.1)
  // .struct("- - x - x - x x - - x - - - - x")
  .superimpose(
    x => x
      .s("tri").dec(.3).vel(1.4)
  )
  .superimpose(
    x => x
      .s("sine")
      .fmwave("sine")
      .fm(snh.range(4, 12).add(".05|.23"))
      .fmh(snh.range(2, 4))
      .jux(x => x.fm2(snh.range(6, 12).add(.23)))
      .fmdec(.4).fmsus(0).fmrel(.3)
      // .hpf(4000)
      // .lpf(300).lpq(10)
  )
  .sometimesBy(.5, x => x.fm12("13.04"))
  .always(choose(x => x.distort("3:.1:chebyshev"), x => x.distort("3:.1:asym")))
  .gain(.35)
  .o(2)

_$: s("psaltery_pluck/32").fit().chop(32).rib(.25, .25).chebyshev("1:.5").gain(1.3)

all(x => x.room(.4).rfade(.07).rsize(.3).scope())