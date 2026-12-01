(function () {
  var header = document.querySelector('header.site-header');
  if (!header) return;
  header.classList.add('wob-host');

  /* ---- Inject the panels this page's shared file carries ---- */
  var PANEL_HTML = {"writings": "<div class=\"wob-panel\" id=\"wob-writings\" data-panel=\"writings\" aria-label=\"Writings\"><div class=\"wob-inner\"><div class=\"wob-begin\"><a class=\"wob-h\" href=\"/writings\">Where to begin</a><ul class=\"wob-doors\"><li><a href=\"/writings/start-here\">Start here</a></li><li><a href=\"/writings/newest\">Newest</a></li><li><a href=\"/writings/to-make-me-laugh\">To make me laugh</a></li><li><a href=\"/writings/for-a-hard-week\">For a hard week</a></li><li><a href=\"/writings/five-minutes-or-less\">Five minutes or less</a></li><li><a href=\"/writings/read-it-out-loud\">Read it out loud</a></li></ul></div><div class=\"wob-books\"><div class=\"wob-rail\"><ul class=\"wob-kinds\"><li><a class=\"wob-kind\" data-kind=\"Stories\" href=\"/writings/stories\"><span class=\"wob-kindname\">Stories <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">Made-up worlds, from a few pages to novels.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Plays and Scripts\" href=\"/writings/plays-and-scripts\"><span class=\"wob-kindname\">Plays and Scripts <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">For front and backstage.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Essays\" href=\"/writings/essays\"><span class=\"wob-kindname\">Essays <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">Prose that moves like a river.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Poems\" href=\"/writings/poems\"><span class=\"wob-kindname\">Poems <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">Grief, stillness, protest, wordplay.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Prayers\" href=\"/writings/prayers\"><span class=\"wob-kindname\">Prayers <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">Prayers that beg for action.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Letters and Texts\" href=\"/writings/letters-and-texts\"><span class=\"wob-kindname\">Letters and Texts <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">For loved ones, friends, kindreds.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Conversations\" href=\"/writings/conversations\"><span class=\"wob-kindname\">Conversations <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">More than one voice.</span></a></li><li><a class=\"wob-kind\" data-kind=\"Short Pieces\" href=\"/writings/short-pieces\"><span class=\"wob-kindname\">Short Pieces <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-kindline\">Fragments, segments, snip-its.</span></a></li></ul><ul class=\"wob-kinds wob-kinds-more\"><li><a class=\"wob-kind\" data-kind=\"Subjects\" href=\"/writings#subjects\"><span class=\"wob-kindname\">Subjects <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span></a></li><li><a class=\"wob-kind\" data-kind=\"The Book\" href=\"/the-book\"><span class=\"wob-kindname\">The Book <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span></a></li></ul></div><div class=\"wob-divider\"></div><div class=\"wob-shelves\"><div class=\"wob-kindset\" data-kind=\"Stories\"><ul class=\"wob-list wob-names wob-names-cols\"><li><a href=\"/writings/quiet-lives\">Quiet Lives</a></li><li><a href=\"/writings/what-they-left-us\">What They Left Us</a></li><li><a href=\"/writings/the-ones-who-stay\">The Ones Who Stay</a></li><li><a href=\"/writings/orchard-world\">Orchard World</a></li><li><a href=\"/writings/shape-shifting\">Shape-Shifting</a></li><li><a href=\"/writings/funny\">Funny</a></li><li><a href=\"/writings/imagined-shows\">Imagined Shows</a></li><li><a href=\"/words/2025-variety/dissipate-murder-mystery-novel/\">Dissipate</a></li><li><a href=\"/writings/echoes-of-glass-stones\">Echoes of Glass Stones</a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Plays and Scripts\"><ul class=\"wob-shelfstack\"><li><a href=\"/writings/plays\"><span class=\"wob-shelfname\">Plays <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Full and for the stage, in scenes and acts.</span></a></li><li><a href=\"/writings/puppet-plays\"><span class=\"wob-shelfname\">Puppet Plays <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Written for puppets to perform.</span></a></li><li><a href=\"/writings/skits\"><span class=\"wob-shelfname\">Skits <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Quick scenes and comedic back-and-forth.</span></a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Essays\"><div class=\"wob-groups\"><div class=\"wob-group\"><p class=\"wob-groupname\">The world right now</p><ul class=\"wob-list wob-names\"><li><a href=\"/writings/twin-cities\">Twin Cities</a></li><li><a href=\"/writings/washington\">Washington</a></li><li><a href=\"/writings/war-and-displacement-shelf\">War and Displacement</a></li><li><a href=\"/writings/fire-and-weather\">Fire and Weather</a></li><li><a href=\"/writings/earth\">Earth</a></li><li><a href=\"/writings/work-and-money-shelf\">Work and Money</a></li><li><a href=\"/writings/who-gets-left-out\">Who Gets Left Out</a></li></ul></div><div class=\"wob-group\"><p class=\"wob-groupname\">For the curious</p><ul class=\"wob-list wob-names\"><li><a href=\"/writings/how-things-work\">How Things Work</a></li><li><a href=\"/writings/big-questions\">Big Questions</a></li><li><a href=\"/writings/speaking-and-listening\">Speaking and Listening</a></li><li><a href=\"/writings/other-makers\">Other Makers</a></li><li><a href=\"/writings/what-art-could-become\">What Art Could Become</a></li></ul></div><div class=\"wob-group\"><p class=\"wob-groupname\">Faith, comfort and a laugh</p><ul class=\"wob-list wob-names\"><li><a href=\"/writings/faith\">Faith</a></li><li><a href=\"/writings/getting-through\">Getting Through</a></li><li><a href=\"/writings/the-goodness-of-grief\">The Goodness of Grief</a></li><li><a href=\"/writings/send-ups\">Send-ups</a></li></ul></div><div class=\"wob-group\"><p class=\"wob-groupname\">Paraploo itself</p><ul class=\"wob-list wob-names\"><li><a href=\"/writings/who-we-are\">Who We Are</a></li><li><a href=\"/writings/how-its-made\">How It&#x27;s Made</a></li><li><a href=\"/writings/the-voice\">The Voice</a></li><li><a href=\"/writings/brrd-roots\">Brrd Roots</a></li></ul></div></div></div><div class=\"wob-kindset\" data-kind=\"Poems\"><ul class=\"wob-list wob-names wob-names-cols\"><li><a href=\"/writings/presence-after-a-loss\">Presence After a Loss</a></li><li><a href=\"/writings/stillness-movement\">Stillness Movement</a></li><li><a href=\"/writings/wild-underground\">Wild Underground</a></li><li><a href=\"/writings/two-francises\">Two Francises</a></li><li><a href=\"/writings/staying-alive\">Staying Alive</a></li><li><a href=\"/writings/invented-language\">Invented Language</a></li><li><a href=\"/writings/fun-with-word-sounds\">Fun With Word Sounds</a></li><li><a href=\"/writings/brrd-roots-verse\">Brrd Roots Verse</a></li><li><a href=\"/writings/eyes-open\">Eyes Open</a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Prayers\"><ul class=\"wob-shelfstack\"><li><a href=\"/writings/prayers-shelf\"><span class=\"wob-shelfname\">Prayers <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">For the Earth, for peace, for one another.</span></a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Letters and Texts\"><ul class=\"wob-shelfstack\"><li><a href=\"/writings/kind-letters\"><span class=\"wob-shelfname\">Kind Letters <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Letters and notes to loved ones.</span></a></li><li><a href=\"/writings/text-message-memoir\"><span class=\"wob-shelfname\">Text Message Memoir <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">A dry journey told as passages.</span></a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Conversations\"><ul class=\"wob-shelfstack\"><li><a href=\"/writings/two-of-us\"><span class=\"wob-shelfname\">Two of Us <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Two voices talking, overheard.</span></a></li><li><a href=\"/writings/character-voices\"><span class=\"wob-shelfname\">Character Voices <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Invented characters, each in a demeanor of their own making.</span></a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Short Pieces\"><ul class=\"wob-shelfstack\"><li><a href=\"/writings/random-quips\"><span class=\"wob-shelfname\">Random Quips <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Jokes, quotes, quick observations.</span></a></li><li><a href=\"/writings/raw-vision-shorts\"><span class=\"wob-shelfname\">Raw Vision Shorts <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Sensing for the sake of the visual art.</span></a></li><li><a href=\"/writings/triple-line-message-board\"><span class=\"wob-shelfname\">Triple Line Message Board <span class=\"wob-arrow\" aria-hidden=\"true\">&rarr;</span></span><span class=\"wob-shelfline\">Phrases between triple forward slashes.</span></a></li></ul></div><div class=\"wob-kindset\" data-kind=\"Subjects\"><ul class=\"wob-list wob-subjectcols\"><li><a href=\"/writings/grief-and-loss\">Grief and Loss</a></li><li><a href=\"/writings/art-and-making\">Art and Making</a></li><li><a href=\"/writings/memory-and-the-past\">Memory and the Past</a></li><li><a href=\"/writings/earth-and-climate\">Earth and Climate</a></li><li><a href=\"/writings/belonging-and-identity\">Belonging and Identity</a></li><li><a href=\"/writings/hope-and-healing\">Hope and Healing</a></li><li><a href=\"/writings/faith-and-spirit\">Faith and Spirit</a></li><li><a href=\"/writings/playful-humor\">Playful Humor</a></li><li><a href=\"/writings/language-and-sound\">Language and Sound</a></li><li><a href=\"/writings/family-and-love\">Family and Love</a></li><li><a href=\"/writings/justice-and-politics\">Justice and Politics</a></li><li><a href=\"/writings/work-and-money\">Work and Money</a></li><li><a href=\"/writings/war-and-displacement\">War and Displacement</a></li><li><a href=\"/writings/science-senses-and-the-body\">Science, Senses and the Body</a></li><li><a href=\"/writings/meaning-time-and-the-mind\">Meaning, Time and the Mind</a></li><li><a href=\"/writings/the-twin-cities\">The Twin Cities</a></li></ul></div><div class=\"wob-kindset\" data-kind=\"The Book\"><div class=\"wob-bookcols\"><ul class=\"wob-list\"><li><a href=\"/book-door-1\">A Machine That Can Hear</a></li><li><a href=\"/book-door-2\">Too Great a Listener for its own Good</a></li><li><a href=\"/book-door-3\">Strange 7:46 Objects</a></li><li><a href=\"/book-door-4\">Morning Over Troubled Floors</a></li></ul><ul class=\"wob-list\"><li><a href=\"/room-one\">Come In</a></li><li><a href=\"/room-two\">Come Through</a></li><li><a href=\"/room-three\">Come Sit</a></li><li><a href=\"/room-four\">Come Look</a></li><li><a href=\"/room-five\">Come Stand</a></li><li><a href=\"/room-six\">Come Down</a></li></ul></div></div></div></div></div></div>", "marks": "<div class=\"wob-panel\" id=\"wob-marks\" data-panel=\"marks\" aria-label=\"Marks\"><div class=\"wob-inner\"><div class=\"wob-cols\" style=\"--n:5\"><div class=\"wob-col\"><div class=\"wob-solo\"><a class=\"wob-h\" href=\"/marks/most-recent/\">Most Recent <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div><div class=\"wob-solo\"><a class=\"wob-h\" href=\"/marks/many-variations\">Many Variations <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div><div class=\"wob-solo\"><a class=\"wob-h\" href=\"/marks/companions/\">Companions <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/marks/smooth-beh-laye/\">Smooth Beh Laye</a><ul class=\"wob-list\"><li><a href=\"/marks/smooth-beh-laye/another-booklet/\">Another Booklet</a></li><li><a href=\"/marks/smooth-beh-laye/biology-class/\">Biology Class</a></li><li><a href=\"/marks/smooth-beh-laye/haring-bone/\">Haring Bone</a></li><li><a href=\"/marks/smooth-beh-laye/intense-color/\">Intense Color</a></li><li><a href=\"/marks/smooth-beh-laye/lightly-tinted/\">Lightly Tinted</a></li><li><a href=\"/marks/smooth-beh-laye/minimal-impact/\">Minimal Impact</a></li><li><a href=\"/marks/smooth-beh-laye/other-worldly/\">Other Worldly</a></li><li><a href=\"/marks/smooth-beh-laye/stained-fog/\">Stained Fog</a></li><li><a href=\"/marks/smooth-beh-laye/student-phase/\">Student Phase</a></li><li><a href=\"/marks/smooth-beh-laye/tears-and-raindrops/\">Tears and Raindrops</a></li><li><a href=\"/marks/smooth-beh-laye/thousand-marks/\">Thousand Marks</a></li><li><a href=\"/marks/smooth-beh-laye/word-mapping/\">Word Mapping</a></li></ul></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/marks/fast-thin-dues/\">Fast Thin Dues</a><ul class=\"wob-list\"><li><a href=\"/marks/fast-thin-dues/agitation-exercise/\">Agitation Exercise</a></li><li><a href=\"/marks/fast-thin-dues/blossom-petal-garden/\">Blossom Petal Garden</a></li><li><a href=\"/marks/fast-thin-dues/clouds-redefined/\">Clouds Redefined</a></li><li><a href=\"/marks/fast-thin-dues/dry-grass-and-tears/\">Dry Grass and Tears</a></li><li><a href=\"/marks/fast-thin-dues/how-to-remain-a-modern-artist/\">How to Remain a Modern Artist</a></li><li><a href=\"/marks/fast-thin-dues/loops-hopes/\">Loops Hopes</a></li><li><a href=\"/marks/fast-thin-dues/most-complexy-asemities/\">Most Complexy Asemities</a></li><li><a href=\"/marks/fast-thin-dues/slanted-character/\">Slanted Character</a></li><li><a href=\"/marks/fast-thin-dues/water-surfaces/\">Water Surfaces</a></li></ul></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/marks/pages-for-baby-divine/\">Pages for Baby Divine</a><ul class=\"wob-list\"><li><a href=\"/marks/pages-for-baby-divine/pages-for-baby-divine-a/\">Part A</a></li><li><a href=\"/marks/pages-for-baby-divine/pages-for-baby-divine-b/\">Part B</a></li></ul></div><div class=\"wob-solo\"><a class=\"wob-h\" href=\"/marks/gog-guldah-variations/\">Gog Guldah Variations</a></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/words/hand-writings/\">Handwritten Every Which Way</a><ul class=\"wob-list\"><li><a href=\"/words/hand-writings/cool/\">Cool</a></li><li><a href=\"/words/hand-writings/distinct-territory/\">Distinct Territory</a></li><li><a href=\"/mind-mapping/eclipse/\">Eclipse</a></li><li><a href=\"/mind-mapping/in-the-shade/\">In The Shade</a></li><li><a href=\"/words/hand-writings/ink-on-yellow/\">Ink On Yellow</a></li><li><a href=\"/words/hand-writings/looks-like-ox-blood/\">Looks Like Ox Blood</a></li><li><a href=\"/mind-mapping/neutral/\">Neutral</a></li><li><a href=\"/words/hand-writings/vivid-gray-cast/\">Vivid Gray Cast</a></li></ul></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/sumi\">Sumi Brush Drawings</a><ul class=\"wob-list\"><li><a href=\"/digital/fluid-ink-instrumental/\">Fluid Ink Instrumental</a></li><li><a href=\"/digital/shoe-whah-si-daye-sew/\">Shoe Whah Si Daye Sew</a></li><li><a href=\"/digital/ga-assortment/\">Ga Assortment</a></li><li><a href=\"/digital/desert-murat-fait/\">Desert Murat Fait</a></li></ul></div></div><div class=\"wob-foot\"><a class=\"wob-all\" href=\"/marks\">See all Marks <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div></div></div>", "placings": "<div class=\"wob-panel\" id=\"wob-placings\" data-panel=\"placings\" aria-label=\"Placings\"><div class=\"wob-inner\"><div class=\"wob-solo\"><a class=\"wob-h\" href=\"/physical/placed-outside\">Placed Outside ... <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div><div class=\"wob-solo\"><a class=\"wob-h\" href=\"/physical/placed-by-material\">Placed By Material ... <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div><div class=\"wob-solo wob-lead-placings\"><a class=\"wob-h\" href=\"/physical/placed-by-day/2020\">Placed By Day ... <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div><a class=\"wob-h wob-wide-h\" href=\"/physical\">Placing of Altered Objects and Materials</a><div class=\"wob-cols\" style=\"--n:5\"><div class=\"wob-col\"><ul class=\"wob-list\"><li><a href=\"/physical/above-stones-feugo/\">Above Stones Feugo</a></li><li><a href=\"/physical/after-a-storm-interpretations/\">After a Storm Interpretations</a></li><li><a href=\"/physical/after-the-party/\">After the Party</a></li><li><a href=\"/physical/anthro-archeo/\">Anthro Archeo</a></li><li><a href=\"/physical/archeo/\">Archeo</a></li><li><a href=\"/physical/archeo-dream/\">Archeo Dream</a></li><li><a href=\"/physical/attempts-to-provoke/\">Attempts to Provoke</a></li><li><a href=\"/physical/beauty-sleeps-here/\">Beauty Sleeps Here</a></li><li><a href=\"/physical/believable/\">Believable</a></li><li><a href=\"/physical/blame-it-on-lame-intentions/\">Blame It on Lame Intentions</a></li><li><a href=\"/physical/blue-glass-ball-and-more/\">Blue Glass Ball and More</a></li><li><a href=\"/physical/boiling-point/\">Boiling Point</a></li><li><a href=\"/physical/brrd-house/\">Brrd House</a></li><li><a href=\"/physical/cool-warming/\">Cool Warming</a></li></ul></div><div class=\"wob-col\"><ul class=\"wob-list\"><li><a href=\"/physical/crutch-and-other-stuff/\">Crutch and Other Stuff</a></li><li><a href=\"/physical/curious-first-every-time/\">Curious First Every Time</a></li><li><a href=\"/physical/day-stage-textile-space/\">Day Stage Textile Space</a></li><li><a href=\"/physical/dirty-ol-shipyard/\">Dirty Ol Shipyard</a></li><li><a href=\"/physical/dug-ity-dig-wonders/\">DUG-ITY Dig Wonders</a></li><li><a href=\"/physical/entitled-white-sheets/\">Entitled White Sheets</a></li><li><a href=\"/physical/flux-art-temperature/\">Flux Art Temperature</a></li><li><a href=\"/physical/foamboard-holes-plus/\">Foamboard Holes Plus</a></li><li><a href=\"/physical/free-attempt/\">Free Attempt</a></li><li><a href=\"/physical/get-the-stuff-out/\">Get the Stuff Out</a></li><li><a href=\"/physical/had-a-concrete-heart-once/\">Had a Concrete Heart Once</a></li><li><a href=\"/physical/handin-pocket-still-life/\">Handin Pocket Still Life</a></li><li><a href=\"/physical/hanging-holes-frame/\">Hanging Holes Frame</a></li><li><a href=\"/physical/holy-stoney-table-and-grade/\">Holy Stoney Table and Grade</a></li></ul></div><div class=\"wob-col\"><ul class=\"wob-list\"><li><a href=\"/physical/host-the-most/\">Host the Most</a></li><li><a href=\"/physical/hot-evening-prayers/\">Hot Evening Prayers</a></li><li><a href=\"/physical/ignore-the-fallen-leaves/\">Ignore the Fallen Leaves</a></li><li><a href=\"/physical/it-is-good-to-not-always-know/\">It Is Good to Not Always Know</a></li><li><a href=\"/physical/kandah-dusk-proof/\">Kandah Dusk Proof</a></li><li><a href=\"/physical/kiwanuk-questions/\">Kiwanuk Questions</a></li><li><a href=\"/physical/late-grief-sun/\">Late Grief Sun</a></li><li><a href=\"/physical/let-it-be-attitude/\">Let It Be Attitude</a></li><li><a href=\"/physical/light-for-marine-hues/\">Light for Marine Hues</a></li><li><a href=\"/physical/materials-for-tinkering/\">Materials for Tinkering</a></li><li><a href=\"/physical/mercy-and-no-mercy/\">Mercy and No Mercy</a></li><li><a href=\"/physical/messornot/\">Messornot</a></li><li><a href=\"/physical/mister-sandman-garbage/\">Mister Sandman Garbage</a></li><li><a href=\"/physical/nariwen-innocence-proof/\">Nariwen Innocence Proof</a></li></ul></div><div class=\"wob-col\"><ul class=\"wob-list\"><li><a href=\"/physical/night-home/\">Night Home</a></li><li><a href=\"/physical/night-red-cross-tent/\">Night Red Cross Tent</a></li><li><a href=\"/physical/noir-music-night-of-day/\">Noir Music Night of Day</a></li><li><a href=\"/physical/numbers-game-auction/\">Numbers Game Auction</a></li><li><a href=\"/physical/orange-fur-project/\">Orange Fur Project</a></li><li><a href=\"/physical/outside-carpet-treaty/\">Outside Carpet Treaty</a></li><li><a href=\"/physical/piles-of-boards/\">Piles of Boards</a></li><li><a href=\"/physical/plethora-at-play-details/\">Plethora At Play Details</a></li><li><a href=\"/physical/pray-for-destroyed-mirrors/\">Pray for Destroyed Mirrors</a></li><li><a href=\"/physical/precious-wet-black-soil/\">Precious Wet Black Soil</a></li><li><a href=\"/physical/rashing-to-show-these-items/\">Rashing to Show These Items</a></li><li><a href=\"/physical/salt-of-sand-and-more/\">Salt of Sand and More</a></li><li><a href=\"/physical/shadeless-lamps-showcased/\">Shadeless Lamps Showcased</a></li><li><a href=\"/physical/signs-of-damage/\">Signs of Damage</a></li></ul></div><div class=\"wob-col\"><ul class=\"wob-list\"><li><a href=\"/physical/soiled-linoleum-cords/\">Soiled Linoleum Cords</a></li><li><a href=\"/physical/stuff-backlit/\">Stuff Backlit</a></li><li><a href=\"/physical/surreal-plastic-fish/\">Surreal Plastic Fish</a></li><li><a href=\"/physical/temporary-frozen-thrill/\">Temporary Frozen Thrill</a></li><li><a href=\"/physical/this-space-for-getting-primed/\">This Space for Getting Primed</a></li><li><a href=\"/physical/true-colors-and-grit/\">True Colors and Grit</a></li><li><a href=\"/physical/unlabeled-package/\">Unlabeled Package</a></li><li><a href=\"/physical/unreal-cowboy-hat/\">Unreal Cowboy Hat</a></li><li><a href=\"/physical/we-did-not-want-to-become-this/\">We Did Not Want to Become This</a></li><li><a href=\"/physical/werg-and-gis-middle-labor/\">Werg and Gis Middle Labor</a></li><li><a href=\"/physical/western-nothing/\">Western Nothing</a></li><li><a href=\"/physical/woa-mun/\">Woa Mun</a></li></ul></div></div><div class=\"wob-foot\"><a class=\"wob-all\" href=\"/physical\">See all Placings <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div></div></div>", "collage": "<div class=\"wob-panel\" id=\"wob-collage\" data-panel=\"collage\" aria-label=\"Collage\"><div class=\"wob-inner\"><div class=\"wob-cols\" style=\"--n:4\"><div class=\"wob-col\"><div class=\"wob-group\"><a class=\"wob-h\" href=\"/digital#collage-work\">Collage Work</a><ul class=\"wob-list\"><li><a href=\"/digital/saved-pieces/\">Saved Again ...</a></li><li><a href=\"/digital/just-the-colors-and-details/\">Just the Colors and Details</a></li><li><a href=\"/digital/ah-ah-ah-ah/\">Ah Ah Ah Ah</a></li><li><a href=\"/digital/at-lac-clouse/\">At Lac Clouse</a></li><li><a href=\"/digital/blame-it-on-the-weather/\">Blame It On The Weather</a></li><li><a href=\"/digital/chaud-schwea-couleurs/\">Chaud Schwea Couleurs</a></li><li><a href=\"/digital/conflict-zone-fragments-pages/\">Conflict Zone Fragments Pages</a></li><li><a href=\"/digital/lemon-yellow-accents/\">Lemon Yellow Accents</a></li><li><a href=\"/digital/wild-beyond-burning-ember-go/\">Wild Beyond Burning Ember Go</a></li><li><a href=\"/digital/work-mon-aye-bahta/\">Work Mon Aye Bahta</a></li><li><a href=\"/digital/to-worship-what-we-dig/\">To Worship What We Dig</a></li><li><a href=\"/digital/vivid-memories-of-choice/\">Vivid Memories Of Choice</a></li><li><a href=\"/digital/watch-this-not-get-carried-away/\">Watch This Not Get Carried Away</a></li><li><a href=\"/digital/babel-fascinated-with-shiny-things/\">Babel Fascinated With Shiny Things</a></li><li class=\"wob-more\"><a href=\"/digital#collage-work\">All of Collage Work <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></li></ul></div></div><div class=\"wob-col\"><div class=\"wob-group\"><a class=\"wob-h\" href=\"/digital#symmetrical-and-kaleidoscopic\">Symmetrical and Kaleidoscopic</a><ul class=\"wob-list\"><li><a href=\"/digital/mint-plaje-symmet/\">Mint Plaje Symmet</a></li><li><a href=\"/digital/red-stain/\">Red Stain</a></li><li><a href=\"/digital/shur-shee-symmetrical/\">Shur Shee Symmetrical</a></li><li><a href=\"/digital/climate-hand-smoke-voice/\">Climate Hand Smoke Voice</a></li><li><a href=\"/digital/rainbow-coe-shaye-bar/\">Rainbow Coe Shaye Bar</a></li><li><a href=\"/digital/rough-dark-change-mystery/\">Rough Dark Change Mystery</a></li><li><a href=\"/digital/great-conscious-middle-eye-no-cracking/\">Great Conscious Middle Eye No Cracking</a></li><li><a href=\"/digital/tramete-ring-ring-quitah-in-pieces/\">Tramete Ring Ring Quitah In Pieces</a></li><li><a href=\"/digital/hot-climate/\">Hot Climate</a></li><li><a href=\"/digital/rahms-intense-unfamiliar-gaze/\">Rahms Intense Unfamiliar Gaze</a></li><li><a href=\"/digital/sista-ro-extreme-heat/\">Sista Ro Extreme Heat</a></li><li><a href=\"/digital/ah-ah-ah-ah-volumes/\">Ah Ah Ah Ah Digital</a></li><li><a href=\"/digital/hot-climate-volumes/\">Hot Climate Digital</a></li></ul></div></div><div class=\"wob-col\"><div class=\"wob-group\"><a class=\"wob-h\" href=\"/digital#photomosaics\">Photomosaics</a><ul class=\"wob-list\"><li><a href=\"/digital/say-zone-doanna-heato/\">Say Zone Doanna Heato</a></li><li><a href=\"/digital/biggest-mosaic-ever/\">Biggest Mosaic Ever</a></li></ul></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/digital#photographs-of-places-and-things\">Photographs of Places and Things</a><ul class=\"wob-list\"><li><a href=\"/digital/workspace-incidences-no-people/\">Workspace Incidences No People</a></li><li><a href=\"/digital/photo-realism/\">Photo Realism</a></li><li><a href=\"/digital/boots-dom-maye-waste/\">Boots Dom Maye Waste</a></li><li><a href=\"/digital/bending-rebar/\">Bending Rebar</a></li><li><a href=\"/digital/grit-and-grain-theater/\">Grit And Grain Theater</a></li></ul></div><div class=\"wob-group\"><a class=\"wob-h\" href=\"/digital#photographs-of-people\">Photographs of People</a><ul class=\"wob-list\"><li><a href=\"/digital/they-won-the-biggest-contest-question/\">They Won the Biggest Contest Question</a></li><li><a href=\"/digital/collage-blossom/\">Collage Blossom</a></li><li><a href=\"/digital/read-the-red-words-freedom/\">Read The Red Words Freedom</a></li><li><a href=\"/digital/a-family/\">A Family</a></li></ul></div></div><div class=\"wob-col\"><div class=\"wob-group\"><a class=\"wob-h\" href=\"/digital#text-and-typographic-pieces\">Text and Typographic Pieces</a><ul class=\"wob-list\"><li><a href=\"/digital/text-based-visual-works/\">Text Based Visual Works</a></li><li><a href=\"/digital/lights-camera-freeze/\">Lights Camera Freeze</a></li><li><a href=\"/digital/numbers/volume-two/\">Numbers</a></li><li><a href=\"/digital/rock-rebar-hammer-theater/\">Rock Rebar Hammer Theater</a></li><li><a href=\"/digital/stained-message/\">Stained Message</a></li><li><a href=\"/digital/this-looks-like-branding/\">This Looks Like Branding</a></li><li><a href=\"/digital/bad-beautiful-good/\">Bad Beautiful Good</a></li><li><a href=\"/digital/grey-to-gray-zone/\">Grey To Gray Zone</a></li><li><a href=\"/digital/oversized-meaning/\">Oversized Meaning</a></li><li><a href=\"/digital/sizable-sepia-series/\">Sizable Sepia Series</a></li></ul></div></div></div><div class=\"wob-foot\"><a class=\"wob-all\" href=\"/digital\">See all Collage <span class=\"wob-go\" aria-hidden=\"true\">&rarr;</span></a></div></div></div>"};
  var LABEL_TO_PANEL = { 'Writings': 'writings', 'Marks': 'marks', 'Placings': 'placings', 'Collage': 'collage' };
  var nav = header.querySelector('nav');
  if (nav) {
    var navLinks = nav.querySelectorAll('a');
    for (var li = 0; li < navLinks.length; li++) {
      var key = LABEL_TO_PANEL[navLinks[li].textContent.trim()];
      if (key) {
        navLinks[li].setAttribute('data-panel', key);
        navLinks[li].setAttribute('aria-controls', 'wob-' + key);
        navLinks[li].setAttribute('aria-expanded', 'false');
      }
    }
  }
  Object.keys(PANEL_HTML).forEach(function (key) {
    var holder = document.createElement('div');
    holder.innerHTML = PANEL_HTML[key];
    header.appendChild(holder.firstElementChild);
  });

  /* ==========================================================================
     WORLD OF BOOKS MENU: behaviour
     Computer: opens after the pointer rests 0.15 s on a word; closes 0.3 s
     after the pointer leaves word and panel, on Escape, or a click outside.
     Clicking a word still goes to its page. Keyboard: Down arrow opens the
     panel and moves into it. Tablets: first tap opens, second tap goes.
     Under 800 pixels: no panels.
     ========================================================================== */
  var wide = window.matchMedia('(min-width: 800px)');
  var panels = {}, wordOf = {};
  var ps = header.querySelectorAll('.wob-panel');
  for (var i = 0; i < ps.length; i++) panels[ps[i].getAttribute('data-panel')] = ps[i];
  var ws = header.querySelectorAll('nav a[data-panel]');
  for (var j = 0; j < ws.length; j++) wordOf[ws[j].getAttribute('data-panel')] = ws[j];
  var openName = null, held = false, openT = 0, closeT = 0, openY = 0, lastPointer = 'mouse';

  function setMax(p) {
    var r = header.getBoundingClientRect();
    var room = Math.max(260, window.innerHeight - Math.max(0, r.bottom) - 16);
    p.style.setProperty('--wob-max', room + 'px');
  }
  function shut(name) {
    panels[name].classList.remove('is-open');
    wordOf[name].classList.remove('wob-open');
    wordOf[name].setAttribute('aria-expanded', 'false');
  }
  function open(name, hold) {
    clearTimeout(openT); clearTimeout(closeT);
    if (!wide.matches || !panels[name]) return;
    if (openName && openName !== name) shut(openName);
    if (openName !== name && name === 'writings') showKind(pageKind());
    var p = panels[name];
    setMax(p);
    p.classList.add('is-open');
    wordOf[name].classList.add('wob-open');
    wordOf[name].setAttribute('aria-expanded', 'true');
    if (openName !== name) p.scrollTop = 0;
    openName = name; held = !!hold; openY = window.pageYOffset;
  }
  function close() {
    clearTimeout(openT); clearTimeout(closeT);
    if (!openName) return;
    shut(openName);
    openName = null; held = false;
  }
  function later() {
    clearTimeout(closeT);
    if (held) return;
    closeT = setTimeout(close, 300);
  }
  function visible(el) {
    return el.offsetParent !== null && getComputedStyle(el).visibility === 'visible';
  }
  function focusInto(name) {
    var p = panels[name];
    var first = null;
    if (name === 'writings') {
      var act = p.querySelector('.wob-kind.is-active');
      if (act && visible(act)) first = act;
    }
    if (!first) {
      var links = p.querySelectorAll('a');
      for (var k = 0; k < links.length; k++) if (visible(links[k])) { first = links[k]; break; }
    }
    if (first) first.focus();
  }

  Object.keys(wordOf).forEach(function (name) {
    var w = wordOf[name], p = panels[name];
    w.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; });
    w.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(closeT); clearTimeout(openT);
      if (openName === name) return;
      openT = setTimeout(function () { open(name); }, 150);
    });
    w.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(openT);
      if (openName) later();
    });
    w.addEventListener('click', function (e) {
      if (lastPointer !== 'mouse' && wide.matches && openName !== name) {
        e.preventDefault();
        open(name, true);
      }
      lastPointer = 'mouse';
    });
    w.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && wide.matches) {
        e.preventDefault();
        open(name, true);
        focusInto(name);
      }
    });
    p.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') clearTimeout(closeT); });
    p.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') later(); });
  });

  document.addEventListener('click', function (e) {
    if (!openName || header.contains(e.target)) return;
    close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openName) {
      var w = wordOf[openName];
      close();
      w.focus();
    }
  });
  header.addEventListener('focusout', function (e) {
    if (openName && e.relatedTarget && !header.contains(e.relatedTarget)) close();
  });
  window.addEventListener('scroll', function () {
    if (!openName) return;
    if (header.classList.contains('is-hidden') || (!held && Math.abs(window.pageYOffset - openY) > 60)) close();
  }, { passive: true });
  window.addEventListener('resize', function () {
    if (!wide.matches) close();
    else if (openName) setMax(panels[openName]);
  });

  /* ---- Writings: the kinds down the left side (markup arrives with the book build; no-op until then) ---- */
  var wp = panels.writings;
  var kinds = wp ? wp.querySelectorAll('.wob-kind') : [];
  var sets = wp ? wp.querySelectorAll('.wob-kindset') : [];
  var kindT = 0, activeKind = null, kindPointer = 'mouse';
  var KIND = { 'Story': 'Stories', 'Play': 'Plays and Scripts', 'Essay': 'Essays', 'Poem': 'Poems',
    'Prayer': 'Prayers', 'Letter': 'Letters and Texts', 'Text': 'Letters and Texts',
    'Conversation': 'Conversations', 'Short Piece': 'Short Pieces' };
  function pageKind() {
    var k = document.body.getAttribute('data-kind');
    for (var n = 0; n < kinds.length; n++) if (kinds[n].getAttribute('data-kind') === k) return k;
    return 'Stories';
  }
  function showKind(k) {
    if (!k) return;
    activeKind = k;
    for (var n = 0; n < kinds.length; n++) {
      var on = kinds[n].getAttribute('data-kind') === k;
      kinds[n].classList.toggle('is-active', on);
      if (on) kinds[n].setAttribute('aria-current', 'true'); else kinds[n].removeAttribute('aria-current');
    }
    for (var m = 0; m < sets.length; m++) sets[m].classList.toggle('is-active', sets[m].getAttribute('data-kind') === k);
  }
  function activeSet() {
    for (var m = 0; m < sets.length; m++) if (sets[m].classList.contains('is-active')) return sets[m];
    return null;
  }
  Array.prototype.forEach.call(kinds, function (a, idx) {
    var k = a.getAttribute('data-kind');
    a.addEventListener('pointerdown', function (e) { kindPointer = e.pointerType; });
    a.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(kindT);
      kindT = setTimeout(function () { showKind(k); }, 120);
    });
    a.addEventListener('pointerleave', function () { clearTimeout(kindT); });
    a.addEventListener('focus', function () { showKind(k); });
    a.addEventListener('click', function (e) {
      if (kindPointer !== 'mouse' && activeKind !== k) { e.preventDefault(); showKind(k); }
      kindPointer = 'mouse';
    });
    a.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' && idx < kinds.length - 1) { e.preventDefault(); kinds[idx + 1].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (idx > 0) kinds[idx - 1].focus(); else wordOf.writings.focus(); }
      else if (e.key === 'ArrowRight') {
        e.preventDefault();
        var s = activeSet(), first = s && s.querySelector('a');
        if (first) first.focus();
      }
    });
  });
  Array.prototype.forEach.call(sets, function (s) {
    s.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        var act = wp.querySelector('.wob-kind.is-active');
        if (act) { e.preventDefault(); act.focus(); }
      }
    });
  });
})();

/* ---- After Dark ... (SITE-ORDER\NIGHT-DOOR-BUILD, October 30, 2026): the visitor's own clock, open from 9 in the
   evening to 5 in the morning. Set here before the footer is put in place; a page that set it in its own head keeps it. ---- */
(function () {
  var r = document.documentElement;
  if (r.hasAttribute('data-night')) return;
  var h = new Date().getHours();
  r.setAttribute('data-night', (h >= 21 || h < 5) ? 'open' : 'shut');
})();

/* ---- Directory footer: put it in place of the page's small old footer ---- */
(function () {
  var old = document.querySelector('footer.site-footer');
  if (!old) return;
  var holder = document.createElement('div');
  holder.innerHTML = "<footer class=\"directory-footer\" id=\"footer\"><div class=\"df-in\"><p class=\"df-wordmark\"><a href=\"/\">Paraploo</a></p><section class=\"df-row df-writings df-foldable\"><div class=\"df-head\"><h2 class=\"df-label\"><a href=\"/writings\">Writings</a></h2><button type=\"button\" class=\"df-fold\" aria-expanded=\"false\" aria-controls=\"df-writings-cols\" aria-label=\"Open Writings\" data-name=\"Writings\"></button></div><div class=\"df-cols df-writings-whole\" id=\"df-writings-cols\"><div class=\"df-lead df-begin\"><a class=\"df-h\" href=\"/writings\">Where to begin</a><ul class=\"df-list df-doors\"><li><a href=\"/writings/start-here\">Start here</a></li><li><a href=\"/writings/newest\">Newest</a></li><li><a href=\"/writings/to-make-me-laugh\">To make me laugh</a></li><li><a href=\"/writings/for-a-hard-week\">For a hard week</a></li><li><a href=\"/writings/five-minutes-or-less\">Five minutes or less</a></li><li><a href=\"/writings/read-it-out-loud\">Read it out loud</a></li></ul></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/stories\">Stories</a><ul class=\"df-list\"><li><a href=\"/writings/quiet-lives\">Quiet Lives</a></li><li><a href=\"/writings/what-they-left-us\">What They Left Us</a></li><li><a href=\"/writings/the-ones-who-stay\">The Ones Who Stay</a></li><li><a href=\"/writings/orchard-world\">Orchard World</a></li><li><a href=\"/writings/shape-shifting\">Shape-Shifting</a></li><li><a href=\"/writings/funny\">Funny</a></li><li><a href=\"/writings/imagined-shows\">Imagined Shows</a></li><li><a href=\"/words/2025-variety/dissipate-murder-mystery-novel/\">Dissipate</a></li><li><a href=\"/writings/echoes-of-glass-stones\">Echoes of Glass Stones</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/plays-and-scripts\">Plays and Scripts</a><ul class=\"df-list\"><li><a href=\"/writings/plays\">Plays</a></li><li><a href=\"/writings/puppet-plays\">Puppet Plays</a></li><li><a href=\"/writings/skits\">Skits</a></li></ul></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/essays\">Essays</a><div class=\"df-group\"><p class=\"df-gname\">The world right now</p><ul class=\"df-list\"><li><a href=\"/writings/twin-cities\">Twin Cities</a></li><li><a href=\"/writings/washington\">Washington</a></li><li><a href=\"/writings/war-and-displacement-shelf\">War and Displacement</a></li><li><a href=\"/writings/fire-and-weather\">Fire and Weather</a></li><li><a href=\"/writings/earth\">Earth</a></li><li><a href=\"/writings/work-and-money-shelf\">Work and Money</a></li><li><a href=\"/writings/who-gets-left-out\">Who Gets Left Out</a></li></ul></div><div class=\"df-group\"><p class=\"df-gname\">For the curious</p><ul class=\"df-list\"><li><a href=\"/writings/how-things-work\">How Things Work</a></li><li><a href=\"/writings/big-questions\">Big Questions</a></li><li><a href=\"/writings/speaking-and-listening\">Speaking and Listening</a></li><li><a href=\"/writings/other-makers\">Other Makers</a></li><li><a href=\"/writings/what-art-could-become\">What Art Could Become</a></li></ul></div><div class=\"df-group\"><p class=\"df-gname\">Faith, comfort and a laugh</p><ul class=\"df-list\"><li><a href=\"/writings/faith\">Faith</a></li><li><a href=\"/writings/getting-through\">Getting Through</a></li><li><a href=\"/writings/the-goodness-of-grief\">The Goodness of Grief</a></li><li><a href=\"/writings/send-ups\">Send-ups</a></li></ul></div><div class=\"df-group\"><p class=\"df-gname\">Paraploo itself</p><ul class=\"df-list\"><li><a href=\"/writings/who-we-are\">Who We Are</a></li><li><a href=\"/writings/how-its-made\">How It&#x27;s Made</a></li><li><a href=\"/writings/the-voice\">The Voice</a></li><li><a href=\"/writings/brrd-roots\">Brrd Roots</a></li></ul></div></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/poems\">Poems</a><ul class=\"df-list\"><li><a href=\"/writings/presence-after-a-loss\">Presence After a Loss</a></li><li><a href=\"/writings/stillness-movement\">Stillness Movement</a></li><li><a href=\"/writings/wild-underground\">Wild Underground</a></li><li><a href=\"/writings/two-francises\">Two Francises</a></li><li><a href=\"/writings/staying-alive\">Staying Alive</a></li><li><a href=\"/writings/invented-language\">Invented Language</a></li><li><a href=\"/writings/fun-with-word-sounds\">Fun With Word Sounds</a></li><li><a href=\"/writings/brrd-roots-verse\">Brrd Roots Verse</a></li><li><a href=\"/writings/eyes-open\">Eyes Open</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/prayers\">Prayers</a><ul class=\"df-list\"><li><a href=\"/writings/prayers-shelf\">Prayers</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/letters-and-texts\">Letters and Texts</a><ul class=\"df-list\"><li><a href=\"/writings/kind-letters\">Kind Letters</a></li><li><a href=\"/writings/text-message-memoir\">Text Message Memoir</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/conversations\">Conversations</a><ul class=\"df-list\"><li><a href=\"/writings/two-of-us\">Two of Us</a></li><li><a href=\"/writings/character-voices\">Character Voices</a></li></ul></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/writings/short-pieces\">Short Pieces</a><ul class=\"df-list\"><li><a href=\"/writings/random-quips\">Random Quips</a></li><li><a href=\"/writings/raw-vision-shorts\">Raw Vision Shorts</a></li><li><a href=\"/writings/triple-line-message-board\">Triple Line Message Board</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/writings#subjects\">Subjects</a><ul class=\"df-list\"><li><a href=\"/writings/grief-and-loss\">Grief and Loss</a></li><li><a href=\"/writings/art-and-making\">Art and Making</a></li><li><a href=\"/writings/memory-and-the-past\">Memory and the Past</a></li><li><a href=\"/writings/earth-and-climate\">Earth and Climate</a></li><li><a href=\"/writings/belonging-and-identity\">Belonging and Identity</a></li><li><a href=\"/writings/hope-and-healing\">Hope and Healing</a></li><li><a href=\"/writings/faith-and-spirit\">Faith and Spirit</a></li><li><a href=\"/writings/playful-humor\">Playful Humor</a></li><li><a href=\"/writings/language-and-sound\">Language and Sound</a></li><li><a href=\"/writings/family-and-love\">Family and Love</a></li><li><a href=\"/writings/justice-and-politics\">Justice and Politics</a></li><li><a href=\"/writings/work-and-money\">Work and Money</a></li><li><a href=\"/writings/war-and-displacement\">War and Displacement</a></li><li><a href=\"/writings/science-senses-and-the-body\">Science, Senses and the Body</a></li><li><a href=\"/writings/meaning-time-and-the-mind\">Meaning, Time and the Mind</a></li><li><a href=\"/writings/the-twin-cities\">The Twin Cities</a></li></ul></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/the-book\">The Book</a><ul class=\"df-list\"><li><a href=\"/book-door-1\">A Machine That Can Hear</a></li><li><a href=\"/book-door-2\">Too Great a Listener for its own Good</a></li><li><a href=\"/book-door-3\">Strange 7:46 Objects</a></li><li><a href=\"/book-door-4\">Morning Over Troubled Floors</a></li></ul><ul class=\"df-list df-rooms-list\"><li><a href=\"/room-one\">Come In</a></li><li><a href=\"/room-two\">Come Through</a></li><li><a href=\"/room-three\">Come Sit</a></li><li><a href=\"/room-four\">Come Look</a></li><li><a href=\"/room-five\">Come Stand</a></li><li><a href=\"/room-six\">Come Down</a></li></ul></div></div></div></section><section class=\"df-row df-marks df-foldable\"><div class=\"df-head\"><h2 class=\"df-label\"><a href=\"/marks\">Marks</a></h2><button type=\"button\" class=\"df-fold\" aria-expanded=\"false\" aria-controls=\"df-marks-cols\" aria-label=\"Open Marks\" data-name=\"Marks\"></button></div><div class=\"df-cols df-cols-dated\" id=\"df-marks-cols\"><div class=\"df-lead\"><a class=\"df-h df-lead-link\" href=\"/marks/most-recent/\">Most Recent <span aria-hidden=\"true\">&rarr;</span></a><a class=\"df-h df-lead-link\" href=\"/marks/many-variations\">Many Variations <span aria-hidden=\"true\">&rarr;</span></a><a class=\"df-h df-lead-link\" href=\"/marks/companions/\">Companions <span aria-hidden=\"true\">&rarr;</span></a></div><div class=\"df-col df-grp-smooth-beh-laye\"><div class=\"df-block\"><a class=\"df-h\" href=\"/marks/smooth-beh-laye/\">Smooth Beh Laye</a><ul class=\"df-list\"><li><a href=\"/marks/smooth-beh-laye/another-booklet/\">Another Booklet</a></li><li><a href=\"/marks/smooth-beh-laye/biology-class/\">Biology Class</a></li><li><a href=\"/marks/smooth-beh-laye/haring-bone/\">Haring Bone</a></li><li><a href=\"/marks/smooth-beh-laye/intense-color/\">Intense Color</a></li><li><a href=\"/marks/smooth-beh-laye/lightly-tinted/\">Lightly Tinted</a></li><li><a href=\"/marks/smooth-beh-laye/minimal-impact/\">Minimal Impact</a></li><li><a href=\"/marks/smooth-beh-laye/other-worldly/\">Other Worldly</a></li><li><a href=\"/marks/smooth-beh-laye/stained-fog/\">Stained Fog</a></li><li><a href=\"/marks/smooth-beh-laye/student-phase/\">Student Phase</a></li><li><a href=\"/marks/smooth-beh-laye/tears-and-raindrops/\">Tears and Raindrops</a></li><li><a href=\"/marks/smooth-beh-laye/thousand-marks/\">Thousand Marks</a></li><li><a href=\"/marks/smooth-beh-laye/word-mapping/\">Word Mapping</a></li></ul></div></div><div class=\"df-col df-grp-fast-thin-dues\"><div class=\"df-block\"><a class=\"df-h\" href=\"/marks/fast-thin-dues/\">Fast Thin Dues</a><ul class=\"df-list\"><li><a href=\"/marks/fast-thin-dues/agitation-exercise/\">Agitation Exercise</a></li><li><a href=\"/marks/fast-thin-dues/blossom-petal-garden/\">Blossom Petal Garden</a></li><li><a href=\"/marks/fast-thin-dues/clouds-redefined/\">Clouds Redefined</a></li><li><a href=\"/marks/fast-thin-dues/dry-grass-and-tears/\">Dry Grass and Tears</a></li><li><a href=\"/marks/fast-thin-dues/how-to-remain-a-modern-artist/\">How to Remain a Modern Artist</a></li><li><a href=\"/marks/fast-thin-dues/loops-hopes/\">Loops Hopes</a></li><li><a href=\"/marks/fast-thin-dues/most-complexy-asemities/\">Most Complexy Asemities</a></li><li><a href=\"/marks/fast-thin-dues/slanted-character/\">Slanted Character</a></li><li><a href=\"/marks/fast-thin-dues/water-surfaces/\">Water Surfaces</a></li></ul></div></div><div class=\"df-col df-grp-pages-for-baby-divine\"><div class=\"df-block\"><a class=\"df-h\" href=\"/marks/pages-for-baby-divine/\">Pages for Baby Divine</a><ul class=\"df-list\"><li><a href=\"/marks/pages-for-baby-divine/pages-for-baby-divine-a/\">Part A</a></li><li><a href=\"/marks/pages-for-baby-divine/pages-for-baby-divine-b/\">Part B</a></li></ul></div></div><div class=\"df-col df-grp-gog-guldah-variations\"><div class=\"df-block\"><a class=\"df-h\" href=\"/marks/gog-guldah-variations/\">Gog Guldah Variations</a></div></div><div class=\"df-col df-grp-handwritten\"><div class=\"df-block\"><a class=\"df-h\" href=\"/words/hand-writings/\">Handwritten Every Which Way</a><ul class=\"df-list\"><li><a href=\"/words/hand-writings/cool/\">Cool</a></li><li><a href=\"/words/hand-writings/distinct-territory/\">Distinct Territory</a></li><li><a href=\"/mind-mapping/eclipse/\">Eclipse</a></li><li><a href=\"/mind-mapping/in-the-shade/\">In The Shade</a></li><li><a href=\"/words/hand-writings/ink-on-yellow/\">Ink On Yellow</a></li><li><a href=\"/words/hand-writings/looks-like-ox-blood/\">Looks Like Ox Blood</a></li><li><a href=\"/mind-mapping/neutral/\">Neutral</a></li><li><a href=\"/words/hand-writings/vivid-gray-cast/\">Vivid Gray Cast</a></li></ul></div></div><div class=\"df-col df-grp-sumi-brush-drawings\"><div class=\"df-block\"><a class=\"df-h\" href=\"/sumi\">Sumi Brush Drawings</a><ul class=\"df-list\"><li><a href=\"/digital/fluid-ink-instrumental/\">Fluid Ink Instrumental</a></li><li><a href=\"/digital/shoe-whah-si-daye-sew/\">Shoe Whah Si Daye Sew</a></li><li><a href=\"/digital/ga-assortment/\">Ga Assortment</a></li><li><a href=\"/digital/desert-murat-fait/\">Desert Murat Fait</a></li></ul></div></div></div></section><section class=\"df-row df-placings df-foldable\"><div class=\"df-head\"><h2 class=\"df-label\"><a href=\"/physical\">Placings</a></h2><button type=\"button\" class=\"df-fold\" aria-expanded=\"false\" aria-controls=\"df-placings-cols\" aria-label=\"Open Placings\" data-name=\"Placings\"></button></div><div class=\"df-cols\" id=\"df-placings-cols\"><div class=\"df-lead\"><a class=\"df-h df-lead-link\" href=\"/physical/placed-outside\">Placed Outside ... <span aria-hidden=\"true\">&rarr;</span></a><a class=\"df-h df-lead-link\" href=\"/physical/placed-by-material\">Placed By Material ... <span aria-hidden=\"true\">&rarr;</span></a><a class=\"df-h df-lead-link\" href=\"/physical/placed-by-day/2020\">Placed By Day ... <span aria-hidden=\"true\">&rarr;</span></a></div><div class=\"df-col\"><ul class=\"df-list\"><li><a href=\"/physical/above-stones-feugo/\">Above Stones Feugo</a></li><li><a href=\"/physical/after-a-storm-interpretations/\">After a Storm Interpretations</a></li><li><a href=\"/physical/after-the-party/\">After the Party</a></li><li><a href=\"/physical/anthro-archeo/\">Anthro Archeo</a></li><li><a href=\"/physical/archeo/\">Archeo</a></li><li><a href=\"/physical/archeo-dream/\">Archeo Dream</a></li><li><a href=\"/physical/attempts-to-provoke/\">Attempts to Provoke</a></li><li><a href=\"/physical/beauty-sleeps-here/\">Beauty Sleeps Here</a></li><li><a href=\"/physical/believable/\">Believable</a></li><li><a href=\"/physical/blame-it-on-lame-intentions/\">Blame It on Lame Intentions</a></li><li><a href=\"/physical/blue-glass-ball-and-more/\">Blue Glass Ball and More</a></li><li><a href=\"/physical/boiling-point/\">Boiling Point</a></li><li><a href=\"/physical/brrd-house/\">Brrd House</a></li><li><a href=\"/physical/cool-warming/\">Cool Warming</a></li></ul></div><div class=\"df-col\"><ul class=\"df-list\"><li><a href=\"/physical/crutch-and-other-stuff/\">Crutch and Other Stuff</a></li><li><a href=\"/physical/curious-first-every-time/\">Curious First Every Time</a></li><li><a href=\"/physical/day-stage-textile-space/\">Day Stage Textile Space</a></li><li><a href=\"/physical/dirty-ol-shipyard/\">Dirty Ol Shipyard</a></li><li><a href=\"/physical/dug-ity-dig-wonders/\">DUG-ITY Dig Wonders</a></li><li><a href=\"/physical/entitled-white-sheets/\">Entitled White Sheets</a></li><li><a href=\"/physical/flux-art-temperature/\">Flux Art Temperature</a></li><li><a href=\"/physical/foamboard-holes-plus/\">Foamboard Holes Plus</a></li><li><a href=\"/physical/free-attempt/\">Free Attempt</a></li><li><a href=\"/physical/get-the-stuff-out/\">Get the Stuff Out</a></li><li><a href=\"/physical/had-a-concrete-heart-once/\">Had a Concrete Heart Once</a></li><li><a href=\"/physical/handin-pocket-still-life/\">Handin Pocket Still Life</a></li><li><a href=\"/physical/hanging-holes-frame/\">Hanging Holes Frame</a></li><li><a href=\"/physical/holy-stoney-table-and-grade/\">Holy Stoney Table and Grade</a></li></ul></div><div class=\"df-col\"><ul class=\"df-list\"><li><a href=\"/physical/host-the-most/\">Host the Most</a></li><li><a href=\"/physical/hot-evening-prayers/\">Hot Evening Prayers</a></li><li><a href=\"/physical/ignore-the-fallen-leaves/\">Ignore the Fallen Leaves</a></li><li><a href=\"/physical/it-is-good-to-not-always-know/\">It Is Good to Not Always Know</a></li><li><a href=\"/physical/kandah-dusk-proof/\">Kandah Dusk Proof</a></li><li><a href=\"/physical/kiwanuk-questions/\">Kiwanuk Questions</a></li><li><a href=\"/physical/late-grief-sun/\">Late Grief Sun</a></li><li><a href=\"/physical/let-it-be-attitude/\">Let It Be Attitude</a></li><li><a href=\"/physical/light-for-marine-hues/\">Light for Marine Hues</a></li><li><a href=\"/physical/materials-for-tinkering/\">Materials for Tinkering</a></li><li><a href=\"/physical/mercy-and-no-mercy/\">Mercy and No Mercy</a></li><li><a href=\"/physical/messornot/\">Messornot</a></li><li><a href=\"/physical/mister-sandman-garbage/\">Mister Sandman Garbage</a></li><li><a href=\"/physical/nariwen-innocence-proof/\">Nariwen Innocence Proof</a></li></ul></div><div class=\"df-col\"><ul class=\"df-list\"><li><a href=\"/physical/night-home/\">Night Home</a></li><li><a href=\"/physical/night-red-cross-tent/\">Night Red Cross Tent</a></li><li><a href=\"/physical/noir-music-night-of-day/\">Noir Music Night of Day</a></li><li><a href=\"/physical/numbers-game-auction/\">Numbers Game Auction</a></li><li><a href=\"/physical/orange-fur-project/\">Orange Fur Project</a></li><li><a href=\"/physical/outside-carpet-treaty/\">Outside Carpet Treaty</a></li><li><a href=\"/physical/piles-of-boards/\">Piles of Boards</a></li><li><a href=\"/physical/plethora-at-play-details/\">Plethora At Play Details</a></li><li><a href=\"/physical/pray-for-destroyed-mirrors/\">Pray for Destroyed Mirrors</a></li><li><a href=\"/physical/precious-wet-black-soil/\">Precious Wet Black Soil</a></li><li><a href=\"/physical/rashing-to-show-these-items/\">Rashing to Show These Items</a></li><li><a href=\"/physical/salt-of-sand-and-more/\">Salt of Sand and More</a></li><li><a href=\"/physical/shadeless-lamps-showcased/\">Shadeless Lamps Showcased</a></li><li><a href=\"/physical/signs-of-damage/\">Signs of Damage</a></li></ul></div><div class=\"df-col\"><ul class=\"df-list\"><li><a href=\"/physical/soiled-linoleum-cords/\">Soiled Linoleum Cords</a></li><li><a href=\"/physical/stuff-backlit/\">Stuff Backlit</a></li><li><a href=\"/physical/surreal-plastic-fish/\">Surreal Plastic Fish</a></li><li><a href=\"/physical/temporary-frozen-thrill/\">Temporary Frozen Thrill</a></li><li><a href=\"/physical/this-space-for-getting-primed/\">This Space for Getting Primed</a></li><li><a href=\"/physical/true-colors-and-grit/\">True Colors and Grit</a></li><li><a href=\"/physical/unlabeled-package/\">Unlabeled Package</a></li><li><a href=\"/physical/unreal-cowboy-hat/\">Unreal Cowboy Hat</a></li><li><a href=\"/physical/we-did-not-want-to-become-this/\">We Did Not Want to Become This</a></li><li><a href=\"/physical/werg-and-gis-middle-labor/\">Werg and Gis Middle Labor</a></li><li><a href=\"/physical/western-nothing/\">Western Nothing</a></li><li><a href=\"/physical/woa-mun/\">Woa Mun</a></li></ul></div></div></section><section class=\"df-row df-collage df-foldable\"><div class=\"df-head\"><h2 class=\"df-label\"><a href=\"/digital\">Collage</a></h2><button type=\"button\" class=\"df-fold\" aria-expanded=\"false\" aria-controls=\"df-collage-cols\" aria-label=\"Open Collage\" data-name=\"Collage\"></button></div><div class=\"df-cols\" id=\"df-collage-cols\"><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/digital#collage-work\">Collage Work</a><ul class=\"df-list\"><li><a href=\"/digital/saved-pieces/\">Saved Again ...</a></li><li><a href=\"/digital/just-the-colors-and-details/\">Just the Colors and Details</a></li><li><a href=\"/digital/ah-ah-ah-ah/\">Ah Ah Ah Ah</a></li><li><a href=\"/digital/at-lac-clouse/\">At Lac Clouse</a></li><li><a href=\"/digital/blame-it-on-the-weather/\">Blame It On The Weather</a></li><li><a href=\"/digital/chaud-schwea-couleurs/\">Chaud Schwea Couleurs</a></li><li><a href=\"/digital/conflict-zone-fragments-pages/\">Conflict Zone Fragments Pages</a></li><li><a href=\"/digital/lemon-yellow-accents/\">Lemon Yellow Accents</a></li><li><a href=\"/digital/wild-beyond-burning-ember-go/\">Wild Beyond Burning Ember Go</a></li><li><a href=\"/digital/work-mon-aye-bahta/\">Work Mon Aye Bahta</a></li><li><a href=\"/digital/to-worship-what-we-dig/\">To Worship What We Dig</a></li><li><a href=\"/digital/vivid-memories-of-choice/\">Vivid Memories Of Choice</a></li><li><a href=\"/digital/watch-this-not-get-carried-away/\">Watch This Not Get Carried Away</a></li><li><a href=\"/digital/babel-fascinated-with-shiny-things/\">Babel Fascinated With Shiny Things</a></li><li class=\"df-more\"><a href=\"/digital#collage-work\">All of Collage Work <span aria-hidden=\"true\">&rarr;</span></a></li></ul></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/digital#symmetrical-and-kaleidoscopic\">Symmetrical and Kaleidoscopic</a><ul class=\"df-list\"><li><a href=\"/digital/mint-plaje-symmet/\">Mint Plaje Symmet</a></li><li><a href=\"/digital/red-stain/\">Red Stain</a></li><li><a href=\"/digital/shur-shee-symmetrical/\">Shur Shee Symmetrical</a></li><li><a href=\"/digital/climate-hand-smoke-voice/\">Climate Hand Smoke Voice</a></li><li><a href=\"/digital/rainbow-coe-shaye-bar/\">Rainbow Coe Shaye Bar</a></li><li><a href=\"/digital/rough-dark-change-mystery/\">Rough Dark Change Mystery</a></li><li><a href=\"/digital/great-conscious-middle-eye-no-cracking/\">Great Conscious Middle Eye No Cracking</a></li><li><a href=\"/digital/tramete-ring-ring-quitah-in-pieces/\">Tramete Ring Ring Quitah In Pieces</a></li><li><a href=\"/digital/hot-climate/\">Hot Climate</a></li><li><a href=\"/digital/rahms-intense-unfamiliar-gaze/\">Rahms Intense Unfamiliar Gaze</a></li><li><a href=\"/digital/sista-ro-extreme-heat/\">Sista Ro Extreme Heat</a></li><li><a href=\"/digital/ah-ah-ah-ah-volumes/\">Ah Ah Ah Ah Digital</a></li><li><a href=\"/digital/hot-climate-volumes/\">Hot Climate Digital</a></li></ul></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/digital#photomosaics\">Photomosaics</a><ul class=\"df-list\"><li><a href=\"/digital/say-zone-doanna-heato/\">Say Zone Doanna Heato</a></li><li><a href=\"/digital/biggest-mosaic-ever/\">Biggest Mosaic Ever</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/digital#photographs-of-places-and-things\">Photographs of Places and Things</a><ul class=\"df-list\"><li><a href=\"/digital/workspace-incidences-no-people/\">Workspace Incidences No People</a></li><li><a href=\"/digital/photo-realism/\">Photo Realism</a></li><li><a href=\"/digital/boots-dom-maye-waste/\">Boots Dom Maye Waste</a></li><li><a href=\"/digital/bending-rebar/\">Bending Rebar</a></li><li><a href=\"/digital/grit-and-grain-theater/\">Grit And Grain Theater</a></li></ul></div><div class=\"df-block\"><a class=\"df-h\" href=\"/digital#photographs-of-people\">Photographs of People</a><ul class=\"df-list\"><li><a href=\"/digital/they-won-the-biggest-contest-question/\">They Won the Biggest Contest Question</a></li><li><a href=\"/digital/collage-blossom/\">Collage Blossom</a></li><li><a href=\"/digital/read-the-red-words-freedom/\">Read The Red Words Freedom</a></li><li><a href=\"/digital/a-family/\">A Family</a></li></ul></div></div><div class=\"df-col\"><div class=\"df-block\"><a class=\"df-h\" href=\"/digital#text-and-typographic-pieces\">Text and Typographic Pieces</a><ul class=\"df-list\"><li><a href=\"/digital/text-based-visual-works/\">Text Based Visual Works</a></li><li><a href=\"/digital/lights-camera-freeze/\">Lights Camera Freeze</a></li><li><a href=\"/digital/numbers/volume-two/\">Numbers</a></li><li><a href=\"/digital/rock-rebar-hammer-theater/\">Rock Rebar Hammer Theater</a></li><li><a href=\"/digital/stained-message/\">Stained Message</a></li><li><a href=\"/digital/this-looks-like-branding/\">This Looks Like Branding</a></li><li><a href=\"/digital/bad-beautiful-good/\">Bad Beautiful Good</a></li><li><a href=\"/digital/grey-to-gray-zone/\">Grey To Gray Zone</a></li><li><a href=\"/digital/oversized-meaning/\">Oversized Meaning</a></li><li><a href=\"/digital/sizable-sepia-series/\">Sizable Sepia Series</a></li></ul></div></div></div></section><section class=\"df-row df-art\"><div class=\"df-head\"><h2 class=\"df-label df-plain\">Art</h2></div><ul class=\"df-art-list\"><li><a href=\"/art\">All Art</a></li><li><a href=\"/writings/playful-humor\">Humor</a></li><li><a href=\"/digital\">Visual Art</a></li><li><a href=\"/marks\">Drawing</a></li><li><a href=\"/digital/photo-realism/\">Photography</a></li><li><a href=\"/video/\">Video</a></li><li><a href=\"/sound/\">Sound</a></li><li><a href=\"/physical\">Installation</a></li><li><a href=\"/physical/placed-outside-day-stage-textile-space\">Textile Art</a></li><li><a href=\"/musicology\">Music</a></li><li><a href=\"/by-color\">By color</a></li><li><a href=\"/land\">Land Of Pictures ...</a></li></ul></section><section class=\"df-row df-song\"><div class=\"df-head\"><h2 class=\"df-label\"><a href=\"/musicology\">Favorite Songs</a></h2></div><p class=\"df-line\">We often love to listen to music while we work.</p><ul class=\"df-rooms\"><li><a href=\"/musicology\">Songs</a></li><li><a href=\"/musicology/artists\">Artists</a></li><li><a href=\"/musicology/stories-and-essays\">Stories and Essays</a></li><li><a href=\"/musicology/soundtracks\">Noir Cinema Soundtracks</a></li></ul></section><section class=\"df-row df-five\"><ul class=\"df-five-list\"><li><a href=\"/good-worst-of\">Good Worst Of</a></li><li><a href=\"/bad-best-of\">Bad Best Of</a></li><li><a href=\"/tongue-filled\">Tongue-Filled</a></li><li><a href=\"/hollow-cheek\">Hollow Cheek</a></li><li><a href=\"/shelter-of-tomorrows-pathetic-overconfidence\">Shelter of Tomorrow\u2019s Pathetic Overconfidence</a></li><li class=\"df-five-night\"><a href=\"/after-dark\">After Dark&nbsp;...</a><span class=\"df-five-shut\">This room opens after dark.</span></li></ul></section><section class=\"df-row df-last\"><div class=\"df-cols\"><div class=\"df-ways\"><h2 class=\"df-label df-plain\">Ways In</h2><ul class=\"df-list\"><li><a href=\"/welcome\">Welcome</a></li><li><a href=\"/newest\">Newest ...</a></li><li><a href=\"/faq\">FAQ</a></li><li><a href=\"/search\">Search</a></li><li><a href=\"/explore\">Explore ...</a></li><li><a href=\"/the-book\">The Book</a></li><li><a href=\"/everything\">Everything</a></li><li><a href=\"/wander/\">Wander</a></li><li><a href=\"/walks\">Walks</a></li><li><a href=\"/about\">About</a></li><li><a href=\"/kept\">Kept</a></li></ul></div><div class=\"df-contact\"><h2 class=\"df-label df-plain\">Contact Us</h2><p>Twin Cities, Minnesota</p><p><a class=\"df-mail\" href=\"mailto:hello@paraploo.com\">hello@paraploo.com</a><span class=\"df-copied\" role=\"status\"></span></p><p class=\"df-write-line\"><a class=\"df-write df-mail\" href=\"mailto:hello@paraploo.com\">Write to us <svg viewBox=\"0 0 14 14\" aria-hidden=\"true\"><path d=\"M1 7h12M8 2l5 5-5 5\"/></svg></a><span class=\"df-copied\" role=\"status\"></span></p></div></div></section><div class=\"df-legal\"><p class=\"df-rings\"><span class=\"df-ring-lead\">Neighbor sites&nbsp;...</span><a class=\"df-ring-icon\" href=\"https://webring.xxiivv.com/#paraploo\" target=\"_blank\" rel=\"noopener\" title=\"A ring of hand-made websites.\" aria-label=\"XXIIVV webring, opens in a new tab\"><svg viewBox=\"0 0 300 300\" width=\"28\" height=\"28\" focusable=\"false\" aria-hidden=\"true\"><path d=\"M201.962 210a60 60 0 10-103.924-60l-50 86.603M98.038 210a60 60 0 10103.924-60l-50-86.603M150 120a60 60 0 100 120h100\"/></svg></a><span class=\"df-hotline\"><a class=\"df-ring-prev\" href=\"https://hotlinewebring.club/paraploo/previous\" target=\"_blank\" rel=\"noopener\" title=\"A ring of hand-made websites. This goes to the one before.\" aria-label=\"Previous site in the Hotline Webring, opens in a new tab\">&larr;</a><span class=\"df-ring-name\">Hotline Webring</span><a class=\"df-ring-next\" href=\"https://hotlinewebring.club/paraploo/next\" target=\"_blank\" rel=\"noopener\" title=\"A ring of hand-made websites. This goes to the next one.\" aria-label=\"Next site in the Hotline Webring, opens in a new tab\">&rarr;</a></span><span class=\"df-hotline df-literring\"><a class=\"df-ring-prev\" href=\"https://literring.neocities.org/?action=previous\" target=\"_blank\" rel=\"noopener\" title=\"A ring of hand-made websites. This goes to the one before.\" aria-label=\"Previous site in the LiterRing, opens in a new tab\">&larr;</a><a class=\"df-ring-name\" href=\"https://literring.neocities.org/\" target=\"_blank\" rel=\"noopener\" title=\"A ring of hand-made websites.\" aria-label=\"LiterRing, opens in a new tab\">LiterRing</a><a class=\"df-ring-next\" href=\"https://literring.neocities.org/?action=next\" target=\"_blank\" rel=\"noopener\" title=\"A ring of hand-made websites. This goes to the next one.\" aria-label=\"Next site in the LiterRing, opens in a new tab\">&rarr;</a></span></p><p><a href=\"/privacy\">Your privacy</a><span aria-hidden=\"true\">&middot;</span><a href=\"/legal-notice\">Legal notice</a></p><p>&copy; 2026 Paraploo</p></div></div></footer>";
  var f = holder.firstElementChild;
  old.parentNode.replaceChild(f, old);
/* ==========================================================================
   DIRECTORY FOOTER: behaviour (the shared footer file carries this part)
   The four section rows start folded at every width, computers and phones; the + opens one,
   and so does a press on the empty part of the row beside the section's name (November 12, 2026).
   ========================================================================== */
(function () {
  var rows = document.querySelectorAll('.directory-footer .df-foldable');
  Array.prototype.forEach.call(rows, function (row) {
    var b = row.querySelector('.df-fold');
    if (!b) return;
    var name = b.getAttribute('data-name') || '';
    b.addEventListener('click', function () {
      var on = row.classList.toggle('is-open');
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
      b.setAttribute('aria-label', (on ? 'Close ' : 'Open ') + name);
    });
    /* The whole head row opens and closes too, except the section's name, which is a link (November 12, 2026) */
    var head = row.querySelector('.df-head');
    if (head) head.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a, button')) return;
      b.click();
    });
  });
})();

/* The footer's two email links (October 22, 2026): each still opens the mail program, and also copies the
   address and shows "Address copied" beside itself for two seconds. A click, a tap and Enter all do this. */
(function () {
  var ADDRESS = 'hello@paraploo.com';
  function fallback(a) {
    var t = document.createElement('textarea');
    t.value = ADDRESS; t.setAttribute('readonly', '');
    t.style.position = 'fixed'; t.style.top = '-1000px'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t);
    if (a) a.focus();
  }
  function copy(a) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(ADDRESS).catch(function () { fallback(a); });
    } else {
      fallback(a);
    }
  }
  var links = document.querySelectorAll('.directory-footer a.df-mail');
  Array.prototype.forEach.call(links, function (a) {
    var note = a.nextElementSibling;
    if (!note || !note.classList.contains('df-copied')) return;
    var timer = 0;
    a.addEventListener('click', function () {
      copy(a);
      note.textContent = 'Address copied';
      note.classList.add('is-on');
      clearTimeout(timer);
      timer = setTimeout(function () { note.classList.remove('is-on'); note.textContent = ''; }, 2000);
    });
  });
})();

})();

/* Step 6 (October 2, 2026): the footer's names are set in Archivo; pages that do not load it yet get it here. */
(function () {
  if (document.querySelector('link[href*="family=Archivo"]')) return;
  var l = document.createElement('link'); l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@112,600&display=swap';
  document.head.appendChild(l);
})();

/* The footer symbols (preview, November 14, 2026). Piece 4 of claude/TWO-INFLUENCES-PLAN-2026-11-13.md,
   from Back in the Dayz. Corrected by Reach on the first preview, November 14, 2026: "Rock Paper Scissors
   Umbrella (without the dots)", then the same day: the rock more
   literally a rock ("you are my rock"), the paper blank, both scissor blades alike, the umbrella's centre line
   out of the canopy. Third round, the same day: the rock a solid stone (straight-ish sides, a few blunt
   corners, a flat base on the ground line, two crack lines, no soft bumps); the paper a teeny bit smaller
   (20 by 28 in its box, the box 32 wide where it was 34); the scissor blades straight-edged and tapering to
   a point, the inner cutting edges straight, each handle and its blade one stroke, the two finger loops as
   they were; the umbrella untouched. Fourth round, the same day: the rock upright and strong, with no lean
   ("You are my rock. You are strong"), taller, both sides leaning in a touch, a small flat summit and a
   shoulder, two cracks (concept Two of three; One and Three are kept in NOTES.md); the scissor blades solid,
   with no white shape inside them, each running on from its handle through the crossing; the paper, the
   finger loops and the umbrella untouched. Fifth round, the same day: the scissors are the very
   first pair again, brought back line for line from the first Rock Paper Scissors Umbrella row and turned
   over, so the wider blade is the bottom blade and the single-line blade the top one, nothing filled (the
   solid pair is kept in NOTES.md); the rock is a new drawing by Claude in the manner of the rock picture
   Reach found, not copied from it: a low, broad boulder, level, flat on its base, with a blunt top and three
   face lines that meet in a Y, no ground line and no cracks, in a box 40 wide where it was 46 (the three
   upright concepts are kept in NOTES.md); the paper, the finger loops and the umbrella untouched.
   Sixth round, the same day: the four drawings 16 pixels apart where they were 28 (footer-symbols.css);
   the scissors drawn in one even line, the bottom blade the mirror of the top blade (the pair with the
   wider bottom blade is kept in NOTES.md), the whole pair at 94 per cent, its box 37.6 wide where it was
   40; the paper brought down to the rock's height (about nine tenths, 25.4 tall), standing on the rock's
   foot line, its box 29 wide where it was 32, blank with its folded corner as before; the rock and the
   umbrella untouched.
   Seventh round, the same day, after the build was prepared: Reach, "The blades of the scissors look a little bit too
   thin", "They're just a teeny bit too curved. They need to look like they'll cut paper", then, on the rows shown in
   his Chrome, the blades "drawn with a bold line", a teeny bit less wide, a little thicker than the line but not
   separate shapes, and last: "keep the top blade exactly the way it is and make the bottom blade the same width as the
   bold line" ("Perfect!"). So: both blades straight; the top blade one solid stroke, 0.8 wider than the line by the
   pivot and narrowing to its point; the bottom blade one straight 2-pixel line; the pair a teeny bit less wide, the tips
   at 32.31 where they were 34.31, the same angle, the box 35.6 wide where it was 37.6; the finger loops, the handles,
   the rock, the paper and the umbrella untouched (the sixth round's curved pair is kept in NOTES.md).
   Then, the same evening: both blades the same, in between the two (Reach: "average the width of both blades"), then
   "a little less like child scissors", tapered to the tip; on the rows shown in his Chrome: "this NEW one is it".
   So each blade is one solid stroke, 0.4 wider than the line just past the pivot, narrowing to a point that ends
   with the 2-pixel line's own round end, as the umbrella's outer tips do.
   Four small line drawings by Claude, in the manner of packaging symbols,
   left to right: rock, paper, scissors, umbrella. No dots. One quiet row under "© 2026 Paraploo", centred.
   Decoration only: not links, hidden from screen readers, nothing moves. They take the footer's Ink. */
(function () {
  var L = ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  function svg(w, name, body) {
    return '<svg class="df-sym df-sym-' + name + '" viewBox="0 0 ' + w + ' 40" width="' + w + '" height="40" focusable="false" aria-hidden="true"><g' + L + '>' + body + '</g></svg>';
  }

  var rock = svg(40, 'rock',
    '<path d="M3.3 34.3L4.1 26.9L6.9 19L12.5 15.4L16.2 9.6L24.2 9.1L31.7 16L35.9 25L36.7 34.5Z"/>' +
    '<path d="M22.1 23.1L6.9 19"/>' +
    '<path d="M22.1 23.1L31.7 16"/>' +
    '<path d="M22.1 23.1L24 34.4"/>');

  var paper = svg(29, 'paper',
    '<path d="M5.33 9.28L17.98 9.1L23.67 14.79L23.49 34.49L5.51 34.31Z"/>' +
    '<path d="M17.98 9.1L18.16 14.97L23.67 14.79"/>');

  var scissors = svg(35.6, 'scissors',
    '<path d="M10.15 14.92C11.66 12.1 9.96 8.91 6.77 9.1C3.67 9.28 2.26 11.92 3.1 14.27C3.95 16.62 8.37 17.74 10.15 14.92Z"/>' +
    '<path d="M10.15 25.08C11.66 27.9 9.96 31.09 6.77 30.9C3.67 30.72 2.26 28.08 3.1 25.73C3.95 23.38 8.37 22.26 10.15 25.08Z"/>' +
    '<path d="M10.15 14.92L15.51 20"/>' +
    '<path d="M10.15 25.08L15.51 20"/>' +
    '<path fill="currentColor" d="M15.51 20L32.31 26.05L18.2 21.39Z"/>' +
    '<path fill="currentColor" d="M15.51 20L32.31 13.95L18.2 18.61Z"/>');

  var umbrella = svg(40, 'umbrella',
    '<g transform="translate(0 -3)">' +
    '<path d="M5 22.4C5.8 14 12.4 11.4 20 11.5C27.8 11.6 34.3 14.2 35.2 22.2"/>' +
    '<path d="M35.2 22.2Q30.2 18.6 25.1 22.3Q20 18.9 15 22.1Q9.8 18.7 5 22.4"/>' +
    '<path d="M20 11.5Q16.4 15.6 15 22.1M20 11.5Q23.8 15.7 25.1 22.3"/>' +
    '<path d="M20 8.6L20 11.5"/>' +
    '<path d="M20.1 20.6L20.2 33.4Q20.3 36.6 17.4 36.5Q14.9 36.3 15.2 33.6"/>' +
    '</g>');

  var ROW = '<div class="df-symbols" aria-hidden="true">' + rock + paper + scissors + umbrella + '</div>';

  var legal = document.querySelector('.directory-footer .df-legal');
  if (legal && !legal.querySelector('.df-symbols')) legal.insertAdjacentHTML('beforeend', ROW);
})();
