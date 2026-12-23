// @title It's Probably Nothing
// @by Eigenkey

setcpm(110/4)

// creds to walfie: https://gist.github.com/walfie/b049d32368cb579a5980d4fb49d416ba
const romanChordMapping = { i: 0, ii: 1, iii: 2, iv: 3, v: 4, vi: 5, vii: 6 }; register('romanChord', function (scaleName, pat) { return pat.as("roman:chordSuffix").fmap(({ roman, chordSuffix}) => { const lower = roman.toLowerCase(); return n(romanChordMapping[lower]).scale(scaleName).fmap(value => { return value.note.slice(0, -1) + (roman == lower ? 'm' : '') + (chordSuffix || ''); }).chord(); }).outerJoin(); });
const cutoffFunc = x => x.mul(0).add(50).pow(x.div(100)).sub(1).mul(19980).div(49).add(20)

BASS$:
  note("7 10 11 0 0 _ 0 0 _ 0 0 _ 3 7 9 13")
  // note("7 _ 7 _ 0 0 _ 0 0 _ 7 0 _ 0 0 _")
  .scale("a:minor").trans(-24)
  .s("square").fm(perlin.range(3.3, 3.9)).fmh(slider(3, 1, 4, 1))
  .fmdec(.3).fmsus(.6).lpf(200).lpe(5).lps(.2).lpd(.5)
  .superimpose(x => x.s("sine").trans(-12)) // bassier sub
  .delays(1/32).delay(.4).dist(.6)
  .gain(.65)


_$KICK: s("bd*4").fold(.6).duck(2).duckdepth(.4).duckatt(.3)

_$RHYTHM: s("sbd*2 [sh sd - sbd] sbd sbd").fold(1.2)

_$PERCS:
  // s("bd - sd - - sd - bd bd - sd - bd bd - [sd,sh*3]")
  s("sd - sd sd - sd sh*4 - sh sh sd sd*4 sh - sd bd")
  .bank("akaixr10").crush(4)

_$CLAP: stack(
  s("cp*8").bank("yamahary30"),
  s("cp*4").bank("compurhythm8000").pan(.65),
  s("cp*4").bank("rolandmc303").pan(.35),
)
  .gain(.5)
  .room(.7).rsize(2).rfade(.1).rlp(5000)

_$CYM: s("rd hh*2".fast(4)).bank("tr909")
  .speed(perlin.range(1, 1.3))
  .when("0 1".fast(4), x => x
    .sometimesBy(.3, x => x.ply("2 | 4").clip("3".div("2 | 4")))
  )
  .gain(.6).room(.3)

_$PADS: n(irand(9)).scale("a:minor").trans(7)
  .s("pipeorgan_loud_pedal").euclid(7, 16).late(.5).chop(16)
  .delays(1/16).delay(.4).delayfb(.8).room(1).rsize(12)
  .juxBy(.5, x => x.euclid(9, 16))
  .gain(slider(0.1788, 0, 0.3))

_$LEAD:
  note("<10 6s 7 ->".slow(2))
  // note("<10 7 7 8>".slow(2))
  .rel(.5).att(.3)
  .scale("a:minor")
  .s("recorder_alto_vib")
  .room(.3).delay(.5)
  .gain(1.6)

_$KEYS:
  "<ii:7b5 V:7b9 [i -@31]@2>".slow(2)
  // "<i:6 VI:M7 ii:7b5 V:7b9b13>".slow(2)
  .romanChord("a:minor").voicing()
  .s("supersaw").det(.2).rel(.2).seg(32)
  .lpf(slider(60, 5, 60).apply(cutoffFunc)).lpq(8)
  .room(.8)
  .gain(.4)
  .o(2)

await initHydra()

src(o0)
  .blend(voronoi(30, .11, .6).colorama(.8)
    .kaleid(5), 0.1)
  .modulateRotate(voronoi(30, 3))
  .modulateScale(osc(10, 0, 1)
    .rotate(() => time % 360)
    .kaleid(2))
  .rotate(() => time % 360 * .3)
  .modulate(o0, .05)
  .out(o0)

src(o0).hue(.1).out(o1)
