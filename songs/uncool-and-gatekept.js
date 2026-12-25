// @title Uncool and Gatekept
// @by Eigenkey

setcpm(140/4)

const cutoffFunc = x => x.mul(0).add(50).pow(x.div(100)).sub(1).mul(19980).div(49).add(20)

_$KICK: s("bd*4").bank("emusp12")
  .room(.1).rsize(2).rlp(5000)
  .duck(3).duckdepth(.3).duckatt(60/140).asym(.5).o(1)

_$TOMS: s("[bd bd bd [bd ht]!2 lt ht*2 lt*2] [bd sd - - - - - -]".slow(2))
  .bank("tr505 concertmatemg1".slow(2)).hpf(200)
  .delay("0 .9".slow(2)).delays(1/4).delayfb(.5)
  .room(.2)
  .gain("<.5 .7>").o(2)

_$SNARE: s("[- [rolandjd990_sd, linnlm2_sd]]*2").fold("2:.6")

_$PERCS: s("perc:1 perc:0!2 perc:1 perc:0!2 perc:1 perc:0".fast(2)).bank("9000").speed(1.1)
  .dec(.05).sus(.5)
  .speed(1.5)
  .compressor("-20:10:10:.005:02")
  .pan(tri.range(.4, .6).fast(3))
  .room(.1).rlp(600)
  .gain(.3).o(2)

_$HATS: s("hh*4".fast(4)).bank("bossdr110 bossdr220".fast(4))
  .speed(tri.range(1, 1.3).slow(4))
  .pan(tri.range(.2, .8).fast(3))
  .gain(.4).o(2)

_$CYM: s("[rd]*8").vel(".4 1".fast(4)).bank("rolandmc303")
  .gain(1).o(2)

_$KSH: s("white")
  .hpf(3000)
  .struct("<[x - x x - x x x]*2>")
  .clip(.75).room(.6).fold(2)
  .pan(square.range(.3, .7).fast(8))
  .gain(.5).o(2)

_$ACCENT: s("bossdr110_cr".slow(8)).hpf(6000).adsr("0:2:0:0").delay(.4).delayfb(.9).gain(1).o(4)
_$RISER: s("white").cubic(2).seg(16).bpf(saw.range(400, 8000).slow(8)).bpq(5).gain(.4).o(2).delay(.4).o(4)

_$BASSMID: s("wt_digital_basique")
  .note("0")
  // .note("0 1 2 3")
  // .note("<0 4 1 6>")
  .scale("f:phrygian").trans(-24).seg(16)
  .superimpose(x => x.fm(3.01).fmh(3.01))
  .wt(tri.range(0.5, 0.75).slow(8))
  .att(0).rel(.4)
  .chebyshev(".4:.5")
  .hpf(100)
  .lpf(tri.range(10, 40).apply(cutoffFunc).slow(5)).lpq(10)
  .gain(.6).o(3)


_$BASSLO: 
  // note("0").seg(16)
  note("0 1 2 3").seg(16)
  // note("<0 4 1 6>").seg(16)
  // note("0 _ 0 _ 0 _ 0 7 0 7 0 _ 0 0 -7 0@17".slow(2)).dec("[.4@15 .6] 1".slow(2))
  .s("square")
  .lpf(40).lpe(5).lpd(.1).lps(.3).lpq(2)
  .fm(sine.range(6, 9).slow(3)).fmh(1.01).fmdec(.15).fmsus(.3)
  .scale("f:phrygian").trans(-24)
  .fold(.5)
  .room(.3)
  .gain(.8).o(4)

$PADS:
  note("<[-7,0] [-8, -1] [-6, 1] [0,-3]>")
  .scale("f:phrygian").s("gm_guitar_harmonics")
  .att(.1).rel(.4)
  .hpf(300)
  .gain(1).o(3)

_$LEAD:
  note("0 1 2 3").scale("f:phrygian").trans(24).seg(32)
  .s("supersaw").det(tri.range(.5, 1).slow(3))
  .att(.1).rel(.3)
  .hpf(2000).lpf(12000)
  .gain(1).o(3)

all(x => x.postgain(.9))

await initHydra()

src(o0)
  .add(
    solid(0, 0, 0)
    .add(
      voronoi(1000, 5)
      .mask(noise(200, 0.3))
      .contrast(.9)
      // .brightness(H(saw.range(0, -.2).fast(4)))
            .brightness(-.05)
      .modulateScale(noise(100), .4, .1))
  )
  .scale(H("[9 8 11 7 14 10 13 9]"))
    .modulate(o0, H(saw.range(.05, 0).fast(4)))
  .out(o0)