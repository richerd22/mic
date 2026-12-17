## How a microphone works

**The short version:** A microphone is a transducer, a device that turns one kind of energy into another: a diaphragm, a thin skin that moves with the air, drives a matching electrical signal.[^his-shure-basics] Dynamic mics do it with a coil and a magnet, condensers with a charged capacitor that needs power, ribbons with a strip of foil a few microns thick, and the electret and MEMS (silicon-chip) capsules in phones are condensers that carry their own charge or make it on a chip.[^his-shure-basics][^his-aps-electret][^his-knowles-guide] From there, four specs decide how a mic behaves in a real room: its polar pattern, or which directions it hears; proximity effect, the bass that builds up close; sensitivity, how much signal it gives; and self-noise, the faint signal it makes on its own.

### How does a microphone turn sound into electricity?

A microphone converts variations in sound pressure into an equivalent electrical signal; the textbook term is electroacoustic transducer.[^his-sfu] Sound is a train of tiny pressure changes in the air. The diaphragm gets pushed and pulled by them, and the design of the mic decides how that motion becomes voltage.[^his-shure-basics] There are only a handful of [ways to do it](/types/): a coil or a metal ribbon moving in a magnetic field, one plate of a capacitor moving against another, a crystal being bent, or carbon being squeezed so its resistance changes.[^his-sfu] Shure's Model 5 carbon PA mic of 1933 and a modern tube condenser are the same idea in different housings.[^his-shure-carbon]

| Principle | What moves | What makes the signal | Needs power? |
|---|---|---|---|
| Dynamic (moving coil) | Diaphragm with a coil attached | Coil moving through a magnet's field | No |
| Ribbon | Thin corrugated aluminum strip | Ribbon moving between magnet pole pieces | No (passive ribbons) |
| Condenser | Conductive diaphragm | Changing distance to a charged backplate | Yes, phantom power or a battery |
| Electret | Charged film diaphragm | Same as condenser, with a permanent charge | Only for its small preamp |
| MEMS | Silicon diaphragm | Capacitance change, bias from an on-chip charge pump | Yes, supplied by the device |
| Carbon | Diaphragm pressing carbon | Changing resistance of the carbon | Yes, a battery in the circuit |
| Crystal | Diaphragm bending a crystal | Piezoelectric voltage | No |

Sources: Shure, SFU Sonic Studio, Lemelson-MIT, Shure's archive, Knowles.[^his-shure-basics][^his-sfu][^his-lemelson-hughes][^his-shure-crystal][^his-knowles-guide]

### How does a dynamic microphone work?

A dynamic mic is a small electrical generator. Sound moves a diaphragm, the diaphragm drags a voice coil through a magnet's field, and the coil puts out a signal that follows the original sound.[^his-shure-basics] Shure calls it "a sound driven electrical generator," simple, robust and able to take high sound pressure levels without distorting.[^his-shure-basics] The SM58's distortion point sits somewhere between 150 and 180 dB SPL, and its designer, Ernie Seeler, tested the Unidyne III cartridge inside it by "dropping, cooking, freezing, and submerging it."[^his-shure-sm58] No power is needed, which is why a dynamic will plug into almost anything.

The trade-off is mass. A coil glued to a diaphragm is heavier than a film or a ribbon, and Shure says condenser and ribbon mics typically sound more natural than dynamics with similar published specs because their moving parts respond faster.[^his-shure-basics] The SM58's life on the road is in [the stage chapter](/stage/).

### How does a condenser microphone work, and why does it need phantom power?

A condenser is built around a capacitor, two conductive plates held close together with an electrical charge between them. One plate is the diaphragm, the other a fixed backplate; sound moves the diaphragm, and the changing gap produces the signal.[^his-shure-basics] DPA notes the same device also goes by capacitor or electrostatic microphone.[^his-dpa-wente] The capsule needs a polarizing charge and its output is tiny, so condensers carry active electronics and "require phantom power or a battery to operate."[^his-shure-basics] In return they allow smaller elements, higher sensitivity and a smooth response over a wide frequency range.[^his-shure-basics]

Phantom power is the standard way to feed them: DC sent up the same cable that carries the audio. On an XLR, pins 2 and 3 both carry +48 volts, plus or minus 4 volts, and pin 1 sits at 0 volts; the spec is IEC 61938, which replaced the German DIN 45 596.[^his-dpa-phantom] Rated current is 7 mA, with 10 mA the maximum.[^his-dpa-phantom] The name comes from its "invisibility" to balanced mics that do not need it.[^his-dpa-phantom] A 12-volt version, P12, also exists, usually at somewhat higher current.[^his-schoeps-phantom] DPA credits Neumann with inventing phantom power in 1966 for NRK, the Norwegian broadcaster, which had 48 volts on hand for a lighting system, but Schoeps says its CMT 20 series of 1963 and 1964 came first and gives Neumann the first 48-volt mics.[^his-dpa-phantom][^his-schoeps-phantom]

Condensers come in two broad sizes. Neumann's rule of thumb puts large diaphragms at 1 inch (25.4 mm) or more and small ones at half an inch (12.7 mm) or less, though the actual diaphragm in a large capsule rarely exceeds 27 mm.[^his-neumann-diaphragm] Small-diaphragm mics are usually slim pencils addressed from the end; large-diaphragm mics are usually addressed from the side.[^his-neumann-diaphragm] The difference shows up on paper. Neumann's [KM 184](/mics/) pencil keeps its cardioid shape until it narrows at 16 kHz, while the large U 87 A starts narrowing at 8 kHz and is almost omnidirectional at 125 Hz.[^his-neumann-diaphragm]

### What makes a ribbon microphone different?

A ribbon mic hangs a thin corrugated aluminum strip, typically no more than a few microns thick, between two magnetic pole pieces, and the strip itself is the moving conductor.[^his-shure-basics] Strictly, that makes it a kind of dynamic mic.[^his-sfu] The low mass lets it respond faster than a moving coil.[^his-shure-basics] The costs are low output, which may need extra preamplification, and fragility. A strong blast of air can deform the ribbon, and Shure warns that "phantom power applied to a ribbon microphone could be harmful."[^his-shure-basics] A classic ribbon is open on both faces, which is why the RCA 44A of 1931 was bidirectional and why Bing Crosby and Bob Hope could work both sides of one 44B.[^his-mix-rca44]

### What are electret and MEMS microphones?

An electret mic is a condenser with its charge built in. A thin plastic film, Teflon in the classic design, is exposed to a strong electric field so it keeps its polarization without a power source.[^his-lemelson-electret] James West, who co-invented it at Bell Labs with Gerhard Sessler, described the film as "drawn taut like the head of a drum and is suspended just above a metal surface."[^his-lemelson-electret] The charge can likely last hundreds of years, and the capsules are smaller than a dime.[^his-aps-electret]

MEMS, short for microelectromechanical systems, moves the whole capsule onto silicon. Inside a Knowles SiSonic part, sound enters through a port hole and moves a compliant diaphragm in front of a rigid backplate with openings for air; the two "form two plates of a flat capacitor."[^his-knowles-guide] A companion chip, the ASIC, carries a charge pump that generates the bias voltage and a buffer that drives the output.[^his-knowles-guide] The smallest package in the Knowles lineup measures 2.75 by 1.85 by 0.90 mm.[^his-knowles-guide] In 2009 the SiSonic diaphragm was polysilicon 1 micron thick and 0.5 mm across, held 4 microns from the backplate.[^his-at-mems] By 2019, Shure says, condenser elements far outnumbered dynamic ones.[^his-shure-condenser] [The everywhere chapter](/everywhere/) follows those chips into phones and speakers.

### What do cardioid, omni and figure-8 actually mean?

Walk a singer in a circle around a mic and the level changes as they go. A polar pattern is the map of that change: how sensitive the mic is to sound arriving from each direction.[^his-shure-patterns]

- **Omni** hears equally all the way around. It sounds natural and open, but it takes in more of the room and is very susceptible to feedback from stage monitors.[^his-shure-basics]
- **Cardioid**, named for its heart shape, is most sensitive at the front and least at the back, and picks up about one-third as much ambient sound as an omni.[^his-shure-basics]
- **Supercardioid** tightens the front to 115 degrees. Its deadest angle sits at 125 degrees rather than straight behind.[^his-shure-basics]
- **Figure-8**, or bidirectional, hears front and back equally, about 90 degrees each way, and least at the sides. It takes in the same amount of ambient sound as a cardioid.[^his-shure-patterns]

| Pattern | Front pickup angle | Least sensitive at | Notes |
|---|---|---|---|
| Omnidirectional | 360 degrees | No null | No proximity effect |
| Cardioid | Wide | 180 degrees (rear) | About one-third the ambient pickup of an omni |
| Supercardioid | 115 degrees | 125 degrees | Narrower front than a cardioid |
| Hypercardioid | 105 degrees | 110 degrees | Can sit a little farther back than a cardioid |
| Figure-8 (bidirectional) | About 90 degrees front and rear | The sides | Same ambient pickup as a cardioid |

Source: Shure.[^his-shure-basics][^his-shure-patterns]

Patterns also drift with pitch. Shure's example is a mic that is supercardioid at 1 kHz but closer to omni at 150 Hz, and off-axis sound usually loses its high frequencies first.[^his-shure-patterns] Directional mics can work a little farther from a source.[^his-shure-patterns] How those patterns play against loudspeakers is its own subject, covered in [the sound-system guide](https://stack.cold.fyi/).

### What is a shotgun mic, and what are boundary, lavalier and contact mics?

A shotgun is a condenser capsule behind an interference tube. Sound from the front reaches the capsule in phase; sound that leaks in through the slots along the tube arrives out of phase and cancels.[^his-shure-shotgun] The result is a narrow "lobar" pattern at the frequencies where the tube works and a hypercardioid one below them.[^his-shure-shotgun] Length sets the limit. Shure calculates that rejecting off-axis sound down to about 100 Hz "would require a tube 5.5 feet long!" Its own VP89L, with an 18-inch tube, is mostly hypercardioid by around 250 Hz.[^his-shure-shotgun]

A boundary mic, or pressure zone microphone, mounts a miniature condenser face-down just above a hard surface, where direct and reflected sound combine in phase.[^his-hyper-pzm] The reflection can double the effective sound amplitude, a 6 dB gain in sensitivity, and the pickup becomes a hemisphere.[^his-hyper-pzm] Ed Long and Ron Wickersham filed the patent behind it on December 7, 1979, and it was granted on November 30, 1982.[^his-patent-pzm] Synergetic Audio Concepts trademarked the name PZM, and Crown still builds microphones on the principle.[^his-bagend]

A lavalier is a small clip-on mic, also called a lapel mic; the name comes from the French for a pendant necklace.[^his-shure-lav] On a shirt it usually sits above the sternum, and in theater it can disappear into an actor's hair or wig.[^his-shure-lav] A contact mic skips the air entirely and picks up the vibrations of the sounding object itself.[^his-sfu]

### What is proximity effect?

Proximity effect is the bass that builds as a source moves closer to a directional mic.[^his-shure-basics] Shure flags it within about a foot and lists three fixes: roll off the lows at the mixer, use a mic with a bass roll-off switch, or switch to an omni, which has none.[^his-shure-basics] It can be a tool, too: used deliberately, it can "give voices a little more bass and warmth."[^his-shure-patterns] Large diaphragms soften it: Neumann says their wider low-frequency pattern keeps the low end full even when a singer moves around.[^his-neumann-diaphragm]

[[MODULE:types]]

### What do sensitivity and self-noise mean on a spec sheet?

Sensitivity is how much voltage a mic puts out for a given sound pressure, stated in millivolts per pascal. Self-noise is the faint signal a mic produces on its own, with no sound source at all.[^his-dpa-noise] The reference level for noise is 94 dB SPL, a sound pressure of 1 pascal.[^his-neumann-noise] Take DPA's worked example: a mic with an equivalent noise level of 22 dB(A) and a sensitivity of 20 mV/Pa puts out about 4 microvolts of noise in silence.[^his-dpa-noise] The noise has physical causes: current in the circuit, heat, and air molecules striking the diaphragm.[^his-dpa-noise]

Signal-to-noise ratio is 94 dB minus the self-noise figure.[^his-neumann-noise] Neumann publishes a rough scale for studio mics:

| Self-noise (A-weighted) | Neumann's description |
|---|---|
| Below 10 dB-A | Extremely low noise |
| 11 to 15 dB-A | Still very good (KM 184: 13 dB-A) |
| 16 to 19 dB-A | Good enough for most purposes |
| 20 to 23 dB-A | Pretty high for a studio mic |
| 24 dB-A and above | Unworthy of a studio microphone |

Source: Neumann.[^his-neumann-noise]

Neumann's large-diaphragm TLM 103 is rated at 7 dB-A, about 6 dB quieter than the KM 184.[^his-neumann-diaphragm] Dynamic mics seldom list self-noise, because the preamp usually sets the noise floor, and DPA adds that a quiet mic "does not help you if the preamp is noisy."[^his-dpa-noise] Neumann's rule of thumb puts a dynamic on an ultra-low-noise preamp around 18 dB-A.[^his-neumann-noise] Weighting matters when comparing sheets: an ITU-weighted quasi-peak figure typically reads 11 to 13 dB higher than the RMS figure for the same mic.[^his-dpa-noise]
