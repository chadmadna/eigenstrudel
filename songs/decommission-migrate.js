// @title Decommission/Migrate
// @by Eigenkey

setcpm(140/4)

const cutoffFunc = x => x.mul(0).add(50).pow(x.div(100)).sub(1).mul(19980).div(49).add(20)

_$KICK: s("bd*4").bank("9000")
  .room(.1).rsize(4).rlp(5000)
  .duck(4).duckdepth(.5).duckatt(60/140).fold(1)

_$RHYTHM: s("lt lt - lt lt - lt - lt lt - - lt lt ht -").bank("9000")
  .room(.1).rsize(4).rlp(5000).hpf(60)
  .gain(.8)

_$PERC: s("lt lt ht lt ht - ht - lt ht ht - lt - ht lt").bank("ace")
  .speed(1.2)
  .pan(square.range(.3, .7).fast(2)).delays(3/16).delay(.3)
  .gain(.6)

_$CYM: s("[oh rd]".fast(4)).bank("tr909").speed("1.5 1.2".fast(4))
  .superimpose(x => x.delay(.9).delayfb(".8").pan(tri.range(.1, .9).fast(3)))
  .gain(.3).room(.3)

_$CLAP: stack(
  s("cp*4").bank("yamahary30"),
  s("cp*4").bank("compurhythm8000").pan(.65).late(1/60),
  s("cp*4").bank("rolandmc303").pan(.35).late(1/64),
)
  .gain(.4)
  .room(.7).rsize(2).rfade(.1).rlp(5000)
  .o(3)

_$ACCENT: s("bossdr110_cr".slow(8)).hpf(6000).adsr("0:2:0:0").delay(.7).delayfb(.9).delays(1/8).gain(.9).o(4)
_$RISER: s("white").cubic(3).seg(16).bpf(saw.range(200, 2000).slow(8)).bpq(5).delay(.7).delayfb(.9).delays(1/8).gain(.6).o(4)

_$ONESD: s("-!7 [-!3 sd]".slow(4)).delays(1/16).delay("-!7 [0!2 0 .5]".slow(4)).delayfb(.99).room("-!7 [-!2 0 1]".slow(4)).o(2).fold(1)

_$PADS:
  note("-14,-7")
  // note("-14,-7,[8 9 10 11]")
  .scale("b:dorian").s("pipeorgan_quiet_pedal").trans(-12)
  .att(.1).rel(.3)
  .fold(2)
  .room(.7).delays(5/16).delay(.3)
  // .jux(trans(5))
  .gain(.9)

$HI: n(irand(3)).scale("b:dorian").s("ocarina_vib").trans(12)
  .seg(16).degradeBy(.3)
  .att(.2).rel(20)
  .gain(.4)

_$BASS: s("square").fm(slider(3.284, 1, 5)).room(.2)
  .note("0 0 0 0 7 0 0 7")
  // .pickF("1 0 0 1 1 0 1 0 1 1 0 0 1 1", [x => x.note("0"), x => x.n("<7 10 9 11>")])
  // .note("0!3 [0 7]!2 0 7 0 -!8".slow(2)).delay("[0!7 .8] .8".slow(2)).cubic(.3).dec(.15).room(.6)
  .seg(16).scale("b:dorian").trans(-36)
  .superimpose(x => x.s("supersaw").fold(1).fm(3.2).det(.1))
  .fmh("2.02").fmwave("sine").fmdec(.5).fmsus(.3)
  .hpf(slider(65, 0, 65).apply(cutoffFunc))
  .lpf(slider(6, 0, 6, .1).apply(cutoffFunc)).lpe(sine.range(5, 6).slow(7).seg(32)).lpq(5).lpr(.2)
  .o(5).delays(3/16).delayfb(.8)
  .gain(1.1)

await initHydra()

speed = .4

src(o0)
  .blend(
    osc(10, 0, 0).colorama(.9)
  .kaleid(2)
  .rotate(() => (time % 0.3) * 4)
  .kaleid(3)
  .modulateRotate(noise(20, 3))
  .rotate(() => time % 3)
  .scale(1, height / width)
    .blend(
      osc(1, 2, 1)
      .kaleid(7)
      .contrast(.2), .3), .1)
  .modulate(src(o0), .03)
  .scale(1)
  .brightness(0).contrast(1.08)
  .hue(.9)
  .out(o0)
