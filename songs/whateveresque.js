// @title Whateveresque
// @by Eigenkey

setcpm(140/4)

// creds to walfie: https://gist.github.com/walfie/b049d32368cb579a5980d4fb49d416ba
const romanChordMapping = { i: 0, ii: 1, iii: 2, iv: 3, v: 4, vi: 5, vii: 6 }; register('romanChord', function (scaleName, pat) { return pat.as("roman:chordSuffix").fmap(({ roman, chordSuffix}) => { const lower = roman.toLowerCase(); return n(romanChordMapping[lower]).scale(scaleName).fmap(value => { return value.note.slice(0, -1) + (roman == lower ? 'm' : '') + (chordSuffix || ''); }).chord(); }).outerJoin(); });

_$: s("sbd").trans(-1).fold(.8)
  .struct("x x - x - x - - x x - x x x x -")
  // .euclid(9, 16)
  // .seg(4)
  // .hpf(500) // lowcut
  .gain(.6)

_$: s("- sd".fast(2)).bank("tr707").crush(3)
  // .euclid(3, 8)
  // .late(.5)
  .dec(.5).sus(.5).rel(.3)
  // .sometimesBy(.2, x => x.delay(".9").delays(1/32).delayfb(".8").speed(1.1))
  // .bpf(1000).chebyshev(.9).room(1)

$: s("metal:9").seg(16).clip(.2)
  .when("0 0 0 [1 | 0 | 0 | 0]", x => x.speed(saw.range(1, .5).seg(16)))
  .sometimesBy(.2, x => x.ply("2 | 4"))
  // .sometimesBy(.3, x => x.slow("2"))
  .room(.3)

_$: s("hh*2 oh".fast(4)).bank("compurhythm8000").dec(".1 .3".fast(4))
  .sometimesBy(.2, x => x.ply("2 | 4 | 8").dec(".25".div("2 | 4 | 8")))
  .sometimesBy(.15, x => x.speed("1.3 | 1.1 | .9 | .87"))
  .sometimesBy(.6, x => x.clip(".6"))

$:
  // "i:7 | [VI:sus VI:9] | III:7 | [VI VI:7b5]".romanChord("f#:minor").voicing()
  "<VI:M7 i:7 III:7 IV:9>".romanChord("f#:minor").voicing()
  .s("sine").coarse(perlin.range(4, 8))
  .gain(.6)

const wub = "16|12|24"
_$: note("<-2 0 2 3>").scale("f#:minor").s("supersaw").trans(-24).fm(perlin.range(3, 5)).fmh(1.01)
  .struct("x@3 x@2 x x@3 x@2 x x@2 x@2").dec(.5).sus(.3).lpenv(4).lpf(1000)
  // .seg(wub).att(.1).rel(.1).lpf(itri.range(30, 8000).fast(wub.div(2)).seg(wub)).lpq(10).vel(1.4)
  .superimpose(x => x.s("sine").fold(1))
  .gain(.7)

await initHydra()

speed = .3

src(o0)
  .blend(
    voronoi(10, 2, 3)
    .modulate(noise(2, 0.01, 3), .3)
    .modulateKaleid(osc(1, 0.3, .1), .2)
    .rotate(10, .4)
    .color(.5, .9, 1)
    .saturate(1.4)
    .hue(.5)
    .blend(
      osc(1, 2, 1)
      .kaleid(40)
      .modulateRotate(noise(4, 3, 2))
      .contrast(.2), .3), .5)
  .brightness(.14)
  .modulate(src(o0), .06)
  .saturate(1.2)
  .out(o0)