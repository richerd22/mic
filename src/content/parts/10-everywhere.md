## Billions of mics: phones, speakers and the room

**The short version:** MEMS microphones, condenser mics etched into silicon chips, ship by the billion into phones, earbuds, laptops and smart speakers. Grouped into arrays, they let a speaker hear a voice across a loud room and let earbuds cancel the noise around you, and phone and laptop makers now publish how their devices show or cut off the mic.

### How many microphones are in a phone?

Often three or four. A 2022 Yole analysis counted three in recent Samsung models and four in the latest iPhone, and that is before anyone plugs in headphones.[^cul-yole-2022]

The numbers add up fast. Knowles shipped its first MEMS microphone in 2003 and its billionth by August 2009.[^cul-knowles-1b][^cul-knowles-3b] The second billion took under 19 months, and the third arrived less than a year after that, announced in May 2012.[^cul-knowles-3b] In 2024 Infineon alone shipped 2.6 billion MEMS microphone dies, which Yole puts at 38 percent of that market.[^cul-yole-2025]

### What is a MEMS microphone?

A MEMS microphone is a [condenser](/basics/) etched into silicon. MEMS stands for micro-electro-mechanical systems, and the usual design is a capacitive mic: a movable membrane next to one or two fixed backplates.[^cul-yole-2022] A teardown splits each one into three parts: the package, the MEMS die and an ASIC, an application-specific chip that handles the signal.[^cul-yole-2022]

On its own, every MEMS mic is omnidirectional, hearing equally in every direction.[^cul-invensense] In groups their strength is consistency: chips from the same line can be closely matched in sensitivity and frequency response.[^cul-invensense]

Some put out an analog signal and some a digital one. Analog parts made up 62 percent of MEMS mics shipped in 2024.[^cul-yole-2025]

### Who makes the microphones inside phones?

A handful of companies make most of them. Yole's teardown of 76 phones from 2020 and 2021 found Knowles in 43 percent, Goermicro in 32 percent and Omron in 12 percent.[^cul-yole-2022] In 2024 Goertek and Knowles, which Yole calls the two main WLP (wafer-level packaging) players, held 26 and 23 percent of revenue, while Infineon led the market for MEMS microphone dies.[^cul-yole-2025]

Knowles opened an 80,000-square-foot plant in Suzhou, China, in 2004, dedicated solely to its SiSonic MEMS mics.[^cul-knowles-1b] On December 30, 2024, Knowles announced it had sold its consumer MEMS microphone business to Syntiant, without disclosing the price.[^cul-knowles-sale]

| Measure | Figure | Year |
|---|---|---|
| Consumer MEMS mic market | About US$1.6 billion[^cul-yole-2022] | 2022 |
| Consumer MEMS mic market, forecast | Almost US$2.3 billion[^cul-yole-2022] | 2027 |
| Audio market (MEMS mics, micro speakers, audio processing) | US$7.1 billion[^cul-yole-2025] | 2024 |
| Same, forecast | US$9 billion[^cul-yole-2025] | 2030 |
| Infineon MEMS mic dies shipped | 2.6 billion units[^cul-yole-2025] | 2024 |

### How do smart speakers hear you across a room?

With an array of microphones and beamforming, which combines their signals so the array listens hardest in one direction. From an InvenSense engineering note: "Multiple microphones can be configured in an array to form a directional response or a beam pattern."[^cul-invensense]

There are two basic layouts. A broadside array sets mics in a line across the direction of the sound and adds them together, which cuts sound from the sides but not from behind.[^cul-invensense] An endfire array lines the mics up toward the sound and delays, flips and adds the rear signal, which can produce cardioid, hypercardioid and supercardioid patterns.[^cul-invensense] In one worked example, two mics about 21 millimeters apart with a three-sample delay at 48 kHz put a null, a dead spot in the pickup, at 8.2 kHz.[^cul-invensense]

| Device | Mics | What the maker says they do |
|---|---|---|
| Amazon Echo | 7 | Wake word recognition, beamforming, noise reduction, echo cancellation[^cul-amazon-7mic] |
| Apple HomePod (2017) | 6 | Hears users across the room while loud music plays[^cul-homepod] |
| Apple AirPods Pro (2019) | 2 per earbud for noise cancellation | One listens outward, one toward the ear[^cul-airpods] |

On April 13, 2017, Amazon began offering hardware makers "The same 7-microphone array found in Amazon Echo," with its software for wake word recognition, beamforming, noise reduction and echo cancellation, through an invite-only program.[^cul-amazon-7mic] Wake word recognition is the piece that listens for the name or phrase that wakes the device. Apple's HomePod, announced June 5, 2017 at $349, paired a six-microphone array with echo cancellation so it could hear a voice over its own music.[^cul-homepod] For how arrays and loudspeakers share a room at much larger scale, see [the sound system guide](https://stack.cold.fyi/).

### How do noise-canceling earbuds use microphones?

Noise-canceling earbuds use one mic to hear the world and another to hear what reaches your ear, then play back sound that cancels the difference. Apple's description of the AirPods Pro, on sale October 30, 2019 at $249: "The first microphone is outward-facing and detects external sound," and a second one listening toward the ear catches what is left.[^cul-airpods] The system "continuously adapts the sound signal 200 times per second."[^cul-airpods]

The same mics also run the trick in reverse. Transparency mode lets outside sound in on purpose, leaving just enough cancellation active that the wearer's own voice sounds natural.[^cul-airpods]

### What kind of microphone is in a laptop?

Apple's 16-inch MacBook Pro uses a mic array rather than a single mic.[^cul-macbook] When Apple launched it on November 13, 2019, it claimed the upgraded array cut hiss by 40 percent and had a signal-to-noise ratio that "rivals that of popular professional-grade digital microphones."[^cul-macbook]

### Is my phone's microphone always listening, and how can I tell when it is on?

Phone and speaker makers publish what their devices do, and the official answer is an indicator on screen plus wake words handled on the device. On an iPhone running iOS 14 or later, an orange dot means an app is using the microphone, and a green dot means the camera, or the camera and mic together.[^cul-apple-indicator] Android shows a status-bar icon, then a dot, whenever an app has ongoing access to the mic, camera or location, and tapping it in Quick Settings shows which app.[^cul-android]

For smart speakers, Apple said of the HomePod that "only after 'Hey Siri' is recognized locally on the device will any information be sent to Apple servers."[^cul-homepod] Amazon lists wake word recognition among the voice-processing software that goes with the Echo's seven-mic design.[^cul-amazon-7mic]

Some hardware goes further and cuts the wire. Apple's security guide says every Apple silicon Mac laptop, and Intel models with the T2 chip, turns the microphone off "whenever the lid is closed," using lid sensors wired through hardware logic that cannot be reprogrammed.[^cul-apple-disconnect] iPads from 2020 on do the same when a compatible case is closed.[^cul-apple-disconnect] The camera is not disconnected, Apple says, because a closed lid already blocks its view.[^cul-apple-disconnect]

### What have regulators said about voice assistants and recordings?

In the US, Amazon settled in 2023 over Alexa and children's voice recordings. On July 19, 2023, the Justice Department and the FTC announced that Amazon agreed to a permanent injunction and a $25 million civil penalty to resolve alleged violations of the Children's Online Privacy Protection Act.[^cul-doj-amazon] The complaint alleged that Amazon kept children's voice recordings indefinitely by default and sometimes failed to delete them when asked.[^cul-doj-amazon] The order requires Amazon to delete child profiles unused for 18 months unless a parent asks to keep them, to delete voice and geolocation data on request, and to disclose its retention and deletion practices.[^cul-doj-amazon] The FTC's Samuel Levine: "COPPA does not allow companies to keep children's data forever for any reason."[^cul-doj-amazon]

In Europe, the European Data Protection Board adopted guidelines on virtual voice assistants on July 7, 2021.[^culx-edpb-vva] They say data an assistant collects by accident should be deleted unless there is a legal basis to keep it, and that the companies running these services should inform not only registered users but also non-registered and accidental users.[^culx-edpb-vva]

### How do hearing aids use microphones?

A hearing aid has three basic parts, a microphone, an amplifier and a speaker: the mic turns sound into an electrical signal, the amplifier boosts it, and the speaker sends it into the ear.[^cul-nidcd-ha] Digital aids convert the sound to numerical codes first, so they can be programmed to boost some frequencies more than others, and some can focus on sound from one direction.[^cul-nidcd-ha] Researchers are studying the ear of a fly, *Ormia ochracea*, as a model for tiny directional mics.[^cul-nidcd-ha]

The need is large. The World Health Organization counts about 430 million people, over 5 percent of the world's population, who need rehabilitation for disabling hearing loss, and projects that more than 700 million will have disabling hearing loss by 2050.[^cul-who] In the US, where hearing loss affects an estimated 30 million people, the FDA released a final rule on August 16, 2022, creating over-the-counter hearing aids for adults 18 and older with perceived mild to moderate hearing loss, sold without a medical exam, prescription or audiologist fitting.[^cul-nidcd-otc]
