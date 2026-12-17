## Wireless mics and the radio spectrum

**The short version:** A wireless mic is a small radio transmitter talking to a receiver tuned to the same frequency, and every one of them has to share the airwaves with TV stations, phone networks and every other mic in the building. In the US, mics were pushed out of the 700 MHz band by June 12, 2010 and out of most of the 600 MHz band by July 13, 2020; the UK lost its 700 MHz access on May 1, 2020, and Europe is still deciding what happens to its UHF band after 2030. Big shows survive on frequency coordination - deciding which mic sits on which frequency - which is part math and part diplomacy.

### How does a wireless microphone work?

A transmitter in the mic or in a bodypack sends the audio over radio, and a receiver tunes to that frequency, pulls the audio back out and sends it to the desk.[^stg-receivers] In Shure's words, the receiver has to "accept the radio signal from the antennas, tune to the specific frequency being used by the transmitter," then extract the audio.[^stg-receivers] Transmitters come as handhelds and bodypacks.[^stg-receivers]

Two antennas are standard. Virtually all receivers use diversity reception: reflections off walls and floors cause fades that can mean noise or momentary dropouts, so the receiver switches, silently, to whichever antenna is delivering better audio.[^stg-receivers] Better receivers scan the band themselves, find frequencies clear of TV stations and other mics, and set themselves there; on upscale models you sync the transmitter by holding it to an infrared window.[^stg-receivers] Anthony Jones of the Wicked touring crew described that IR pairing in 2011: "You just enter the frequency into the receiver, hold the transmitter next to it."[^stg-wicked]

The idea is older than rock and roll. Shure showed the Vagabond 88 at the Electronic Parts Show in Chicago in 1953; it worked in the 2 MHz band, coupled inductively to an antenna wire run around the edge of the stage, and covered about 500 to 1,000 square feet.[^stg-vagabond] Its spec sheet promised up to 12 hours on two hearing-aid batteries, and it retailed at $700, which Shure puts at roughly $8,100 in today's money.[^stg-vagabond] Fragile vacuum tubes, a high price and low demand ended production around 1960.[^stg-vagabond] Shure's 1950s ads called it "the first practical wireless microphone system ever developed," though the company's own historian points to earlier commercial wireless mics at a British holiday ice show in 1947 and a major league baseball game in 1951.[^stg-vagabond]

In Germany, Sennheiser's company history credits Labor W with the Microport, a wireless system for professional TV introduced in 1957 and developed with broadcaster NDR and Telefunken.[^stg-sennhist] The first transmitter needed a tube and several batteries; the much smaller transistor SK 1002 pocket transmitter replaced it in 1958, and the Mikroport line, made with Telefunken, transmitted on two channels licensed by the German postal authorities.[^stg-senn50] Sennheiser's SER 20 of 1988 was its first product with a PLL synthesizer, the change that let the Mikroport line move into the UHF (ultra high frequency) band, the same stretch of spectrum as the TV channels wireless mics share today.[^stg-senn50]

### What is frequency coordination, and why do wireless mics interfere with each other?

Coordination is picking a set of frequencies that will not trip over each other or anything else on the air. The trouble is intermodulation. When several radio signals pass through nonlinear circuits, such as a transmitter's output stage or a receiver's input, they generate extra frequencies that were never tuned.[^stg-imd] Third-order products land at twice one frequency minus the other, so two mics on 590 and 595 MHz can create signals at 585 and 600 MHz, and a third mic parked on either will suffer.[^stg-imd]

Past two or three transmitters, the products can't be worked out in your head.[^stg-imd] Shure builds preset compatible frequency groups into its systems and recommends software such as its Wireless Workbench for higher channel counts, and it says most manufacturers keep at least 250 kHz between any third-order product and any working carrier.[^stg-imd] Intermodulation gets stronger as transmitter power rises and as transmitters get closer together.[^stg-imd]

### Why did wireless mics lose the 700 MHz band in the US?

The FCC cleared 698 to 806 MHz for public safety communications and wireless broadband, and wireless mics, in-ear monitors, intercoms and cueing gear had to retune or be replaced by June 12, 2010.[^stg-fcc700] The Report and Order was adopted January 14, 2010, and set the deadline at one year after the end of the digital TV transition.[^stg-fr2010] It also banned making, importing or selling 700 MHz equipment, required a consumer disclosure at the point of sale, and could force users off within 60 days in markets where a new licensee gave notice it was starting up.[^stg-fr2010] The FCC's own list of who had to act ran to theaters, churches, schools, conference centers and theme parks.[^stg-fcc700]

### What happened to wireless mics in the 600 MHz band?

The government sold it. Bidding in the FCC's broadcast incentive auction ended on March 30, 2017, about a year after it began, with nearly $19.8 billion in proceeds, more than $10 billion of it going to broadcasters who gave up spectrum.[^stg-auction] The FCC formally closed the auction with a public notice on April 13, 2017.[^stg-x-closingpn] The resulting TV channel repack, finished in 2020, moved nearly 1,200 US stations.[^stg-sblvii]

Wireless mics had until July 13, 2020 to leave 617 to 652 MHz and 663 to 698 MHz, and had to stop earlier anywhere a new 600 MHz licensee switched on.[^stg-fcc600] In July 2017 the FCC required makers and sellers to include a disclosure with 600 MHz devices saying so, the same approach it took after auctioning the 700 MHz band.[^stg-disclosure] Some slivers survived:

| Range (MHz) | Who may use it after July 13, 2020 |
|---|---|
| Below 608 (TV channels 2-36) | Licensed and unlicensed mics, secondary to TV |
| 614-616 (guard band) | Unlicensed mics |
| 653-657 (duplex gap) | Licensed mics |
| 657-663 (duplex gap) | Unlicensed mics |
| 698-806 | Nobody: prohibited since 2010 |

Sources: FCC.[^stg-fcc600][^stg-fccops]

### Do you need a license to use a wireless mic in the US?

Most users do not; licenses are reserved for specific categories. The FCC lists AM, FM and TV station licensees, broadcast networks, cable operators, and venue owners or professional sound companies that routinely run 50 or more wireless mics.[^stg-fccops] That last group was added by an order adopted May 15, 2014, which expanded Part 74 - the section of FCC rules under which wireless mics can be licensed - to companies and large venues that "routinely use 50 or more wireless microphones," with license terms of up to 10 years; the rules took effect August 13, 2014.[^stg-part74] Everyone else operates unlicensed, at no more than 50 milliwatts in the TV bands and 20 milliwatts in the 600 MHz guard band and duplex gap.[^stg-fccops] Unlicensed users can also go to 902-928 MHz, 1920-1930 MHz and parts of 2.4 and 5 GHz; licensees get portions of 900 MHz and 1435-1525 MHz, among others.[^stg-fccops] None of this is legal advice; the FCC's pages are the current word.

### How do the UK and Europe handle wireless mic spectrum?

In the UK and Europe, wireless mics fall under PMSE, programme making and special events, and they have lost ground the same way. In the UK, channel 69 (854-862 MHz) was the old home of high-power PMSE until it was cleared for new broadband services; Ofcom named channel 38 (606-614 MHz) as the replacement, with high power kept to 606-608 MHz to protect radio astronomy above it.[^stg-ofcom38]

The 700 MHz band went next. An Ofcom decision in October 2016 pulled the clearance forward 18 months, and PMSE users were told they "will no longer have access to spectrum in the 700 MHz band from 1 May 2020," with a government-funded grant scheme, run by Ofcom, for equipment owners forced out early.[^stg-ofcompmse] Ofcom finished the clearance program in August 2020; wireless mic users in theater and TV production had to move to new bands.[^stg-ofcom700]

Across the EU, Decision 2017/899, dated May 17, 2017, required member states to hand 694 to 790 MHz to wireless broadband by June 30, 2020, with up to two years' delay allowed, and kept broadcasting's priority in 470 to 694 MHz "at least until 2030."[^stg-eu2017] What comes after 2030 is open. A European Commission report dated July 23, 2026 found a uniform EU-wide answer impractical for now, noted terrestrial TV households falling from about 52.1 million in 2015 to 34.9 million in 2024, and recorded that "most Member States indicate a requirement to use the entire sub-700 MHz band for audio PMSE."[^stg-eu2026] Mobile industry stakeholders asked for a primary mobile allocation, and the band is on the provisional agenda for WRC-31, the World Radiocommunication Conference that is expected to review it.[^stg-eu2026]

### What does digital wireless change?

Mostly, it packs more channels into less spectrum. Shure's Axient Digital, launched at the NAB Show in 2017, has a High Density mode that raises the channel count from 17 to 47 in a 6 MHz US TV channel and from 23 to 63 in an 8 MHz European one.[^stg-axient] Shure quotes 2 ms of latency from mic transducer to analog output, and AES-256 encryption.[^stg-axient] Sennheiser introduced its Digital 9000 in 2012 and the Digital 6000 series in 2017.[^stg-sennhist] At Eurovision 2023, Britannia Row's head of engineering, Josh Lloyd, said it let the team "squeeze a lot of channels into reduced spectrum."[^stg-eurovision]

### How many wireless mics does a Broadway show use?

Dozens, and every one is a coordination problem in a district with dozens of theaters running every night.[^stg-utopia]

| Show | Year reported | Wireless reported |
|---|---|---|
| Wicked, second North American tour | 2011 | 44 Sennheiser SK 5212 bodypacks for the whole cast |
| David Byrne's American Utopia, Hudson Theatre | 2019 | 48 channels of Shure Axient Digital mics, about 66 packs in daily use |
| Moulin Rouge! The Musical, Australia | 2023 | Sennheiser Digital 6000: 36 channels on the spec list, 38 by David Greasley's count |

Sources: SVG, Mix, AudioTechnology.[^stg-wicked][^stg-utopia][^stg-moulin]

American Utopia had no cabling on stage, 11 musicians moving the whole show, and a border of hundreds of hanging metal chains that made avoiding dropouts harder.[^stg-utopia] Its rechargeable lithium-ion batteries were loosely estimated to have saved 21,000 AA cells.[^stg-utopia]

### How is wireless handled at the Super Bowl and Eurovision?

At the Super Bowl, the NFL runs it like air traffic control. In 2015 Karl Voss, the league's lead game day coordinator, told Radio World that about 3,500 frequencies served about 10,000 radios; the league has run coordination at the game since 1996, with 10 to 15 coordinators on site during it.[^stg-sb2015] Voss dated broadcasters' first use of wireless mics at the game to Super Bowl XXIII in 1989.[^stg-sb2015] Unauthorized radios get caught at the checkpoints into secure areas, and Voss said "Ninety-five percent of the people follow the process once they understand it."[^stg-sb2015]

For Super Bowl LVII in Glendale, Arizona in 2023, nearly 1,000 channels were coordinated in a city with no vacant TV channels - the "white space" wireless mics usually live in - and requests had to be in the NFL's portal at least five days before kickoff.[^stg-sblvii] Professional Wireless Systems RF engineer Cameron Stuckey summed up the job: "There's zero margin of error."[^stg-sblvii] At Super Bowl LIV in 2020, Jennifer Lopez and most halftime performers used Shure Axient Digital while Shakira and Bad Bunny ran Sennheiser mics in the 600 MHz range under an STA, a special temporary authority from the FCC.[^stg-sbliv][^stg-sblvii] For Super Bowl LVIII in Las Vegas in 2024, Shure reported almost 80 in-ear receiver packs for the halftime principals, band and dancers.[^stg-sblviii] At Super Bowl LIX in New Orleans in 2025, Shure says Kendrick Lamar's halftime set used its newly released Axient Digital PSM in-ears, in Professional Wireless Systems' 28th year working the game with ATK Audiotek.[^stg-sblix]

Eurovision is the European equivalent. The 2023 contest in Liverpool, hosted by the UK on behalf of Ukraine, ran on Shure Axient Digital mics and PSM 1000 in-ears supplied through Britannia Row, across 37 delegations and five weeks of production.[^stg-eurovision] Head of sound Robert Edwards said the system "performed flawlessly during the entire production period of five weeks."[^stg-eurovision] Ofcom allocated 878 frequencies to 17 users across the city for that contest.[^stg-x-ofcomsummer] The rest of a production that size is mapped at [showfile.cold.fyi](https://showfile.cold.fyi/).
