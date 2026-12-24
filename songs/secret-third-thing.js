// @title Secret Third Thing
// @by Eigenkey

setcpm(86/4)

samples('github:yaxu/clean-breaks')

const cutoffFunc = x => x.mul(0).add(50).pow(x.div(100)).sub(1).mul(19980).div(49).add(20)

_$AMBIENT: s("psaltery_bow,pipeorgan_quiet".slow(4)).scrub("{.25@16}".div(4)).speed(.2).diode(3).att(.1).rel(.4).o(9)

_$RISER: s("supersaw*32").det(1).fmh(saw.range(1, 8).slow(4)).hpf(100).fm(saw.range(4, 7).slow(4)).chebyshev(.3).gain(.25).room(1).o(10).delay(.8)

$DRUMS: stack(
  s("bd*4").bank("m1").cubic(.3).duck("9:10").duckatt(.25).duckdepth("9:.6").duckdepth("10:.3")
  // ,s("[- rd]*2").bank("dr110").vel(.7).speed("<1.1!7 1.3>").pan(.65)
  ,s("<[hh*2 oh]!3 [hh hh*2 oh hh]>".fast(4)).bank("tr808").vel(.7).pan(saw.range(.2, .8))
  ,s("<[-!7 hh*2] [- [-!5 hh*2 hh bd]]>").bank("casiovl1").vel(.7)
  // ,s("akailinn_sh!2 - compurhythm8000_perc -!2 <- [[- emumodular_perc*2] mc202_perc*2]>@2").vel(.3).room(.4).pan(square.range(.25, .75).fast(7))
    // .chop(32).dec(1/64).sus(.5).vel(.7)
  // ,s("perc:0 - perc:1 perc:2".fast(4)).bank("ace").pan(square.range(.1, .9).fast(3)).delay(.4).speed(1.5).vel(.8)
).gain(.8)

_$HARD: s("<[[bd,sd,cp] - hh hh oh - hh hh [bd,sd,cp] - [bd,sd,cp] hh oh - hh hh]!3 [[bd,sd,cp] - hh hh oh - [bd,sd,cp] - oh - hh hh oh - hh hh]>").bank("bossdr220").room(.4).vel(.5)

$LEAD: note("<[d#4@3 _ d#4 d#4@2 _]!3 [d#4@2 _ b4@5]>").trans(-24)
  .superimpose(x => x.s("supersaw").det(.3).fm(5.3).fmdec(.8).fmh(3.01))
  .lpe(4).lpf(200).lpd(.8)
  .sinefold(.3)
  .adsr("0:.8:.2:.4")
  .gain(.6)

_$PADS: n(irand(5)).scale("d#:minor").seg(16)
  .trans(24)
  .s("supersaw").det(.4).rel(6).vel(.3)
  .hpf(1000).hpq(4)
  .lpf(slider(60.08, 0, 80).seg(64).apply(cutoffFunc)).lpq(5)

$BASS: 
  note("0!5 7 7b 7 3 3 0 5 0 5 4 5").scale("d#:minor").trans(-24)
  .superimpose(x => x.s("square"))
  .s("supersaw").det(.4)
  .lpf(
    // perlin.range(5, 40)
    slider(21.38, 5, 50)
    .seg(64).apply(cutoffFunc))
  .lpq(5).lpd(.2).lpe(2).lpq(6)
  .sinefold(.5)
  .room(.4)
  .gain(.8)

all(x => x.postgain(.9))

await initHydra()

osc(4, .5).modulate(noise(10, .4))
  .modulate(voronoi(100, .4, .4).modulate(o0))
  .modulateRotate(shape(440, 4).blend(o0, .95))
  .kaleid(8)
  .mask(shape(100, .6, .8).modulate(noise(30, .1)))
  .modulateScale(osc(14, .1, .1).contrast(.4).rotate(0).kaleid(100).modulate(o0), .3)
  .rotate(() => time % 360 * .1)
  .pixelate(400, 400)
  .brightness(-.02)
  .contrast(1.2)
  .modulate(o0, .01)
  .out(o0)