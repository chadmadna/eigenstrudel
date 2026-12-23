// @title Secret Third Thing
// @by Eigenkey

setcpm(86/4)

const cutoff = slider(10.665, 5, 60)
const cutoffFunc = x => x.mul(0).add(50).pow(x.div(100)).sub(1).mul(19980).div(49).add(20)

_$: s("psaltery_pluck/32").fit().chop(32).rib(.25, .25).chebyshev("1:.5")

$: stack(
  s("bd*4").bank("m1")
  ,s("[- rd]*2").bank("dr110").vel(.5).speed("<1.1!7 1.3>")
  ,s("<[-!7 hh*2] [- [-!5 hh*2 hh!2]]>").bank("tr909").vel(.5)
  ,s("akailinn_sh!2 - compurhythm8000_perc -!2 <- [[- emumodular_perc*2] mc202_perc*2]>@2").vel(.3).room(.4)
  // .chop(32).dec(1/64).sus(.5).vel(.7)
).gain(.6)

_$: note("<[ds4@3 - ds4 ds4@2 -]!3 [ds4@2 - b4@5]>").s("gm_orchestra_hit")
  .vel(.7)
  .room(.3).delays(1/16).delay(.4)

$: 
note("0!5 7 7b 7 3 3 0 5 0 5 4 5").scale("d#:minor").trans(-24)
  .s("supersaw").det(.4)
  .lpf(
    // perlin.range(5, 40)
    cutoff
    .seg(64).apply(cutoffFunc))
  .lpq(5).lpd(.2)
  .sinefold(.5)
  .room(.4)
  .gain(1.2)

all(x => x.postgain(1.2))