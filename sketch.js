/*
========================================
LEFT OUT — COMPLETE SKETCH.JS
========================================

24 independent Shadowbook publications
Critical Perspective appears first
Original Story appears when selected
Google Sheets submissions stay private
No automatic archive submissions

EDITING GUIDE

1. STORY_DATA
   Archive titles and categories

2. STORY_LENSES
   Purple questions, yellow reflections,
   and pink card previews

3. SHADOWBOOK_CONTENT
   Individual popup texts for all 24 stories

Each item in pages is ONE screen:
{ left: `...`, right: `...` }

Add or remove pages freely.
The page counter updates automatically.
========================================
*/

function setup() {
  noCanvas();
}

const $ = id => document.getElementById(id);

/* =====================================
   GOOGLE SHEETS
===================================== */

const SHEET_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbygQbLxGHslJwfvJFFeoQPhAagO9QR4Udq3WmOSRA4Q7O_SLJ7QKAqr37KPcE1MoFxq_g/exec";

/* =====================================
   IMAGES
===================================== */

const IMAGE = {
  belonging: "belonging.jpg",
  comparison: "comparison.jpg",
  visibility: "visibility.jpg",
  others: "others.jpg"
};

const FALLBACK = {
  belonging:
    "linear-gradient(120deg,#b8d9ff,#ffc1b9,#ffe2ba,#b7d1f7)",
  comparison:
    "linear-gradient(35deg,#ffc18e,#f68aa6,#ffb2d5)",
  visibility:
    "linear-gradient(120deg,#9ac9e8,#d6e44a,#b4d8df)",
  others:
    "linear-gradient(120deg,#99b79e,#e6b9d8,#d9e9a0)"
};

/* =====================================
   ARCHIVE — 24 STORIES

   The order here corresponds to
   story01 ... story24 below.
===================================== */

const STORY_DATA = [
  ["belonging", "I was not at the party last night.", "party"],
  ["comparison", "My friends have already graduated.", "moving"],
  ["visibility", "I was there, but nobody noticed I was quiet.", "absent"],
  ["belonging", "I was missing from the group photo.", "photo"],
  ["belonging", "My friends went on a weekend trip without me.", "trip"],
  ["others", "I keep seeing new jobs announced online.", "jobs"],
  ["comparison", "My work colleagues are getting promoted.", "awards"],
  ["belonging", "I waited for a birthday invitation that never came.", "birthday"],
  ["belonging", "There is a group chat without me.", "group"],
  ["comparison", "My work never gets the recognition.", "recognition"],
  ["visibility", "I spoke but the conversation moved on.", "conversation"],
  ["belonging", "Instagram holiday photos made my weekend feel empty.", "holiday"],
  ["visibility", "I don't have an interesting life.", "interesting"],
  ["comparison", "Everyone my age(im 24) seems to have a plan.", "timeline"],
  ["visibility", "I keep checking my whatsapp.", "reply"],
  ["comparison", "Taking a break makes me feel unproductive.", "productivity"],
  ["belonging", "My friends have their secret online community.", "members"],
  ["others", "I chose to stay home, then regretted it.", "rest"],
  ["visibility", "I compare my ordinary days to instagram highlights.", "highlights"],
  ["belonging", "I don't know whether they forgot to invite me.", "forgotten"],
  ["comparison", "Someone else was chosen for the work project.", "opportunity"],
  ["others", "I wanted to be invited to a hanging out, not necessarily to go.", "ambivalence"],
  ["belonging", "I heard about my friends' plans only afterwards.", "afterwards"],
  ["visibility", "I posted something and nobody reacted.", "silentpost"]
];

/* =====================================
   CRITICAL PERSPECTIVE CONTENT

   q = Purple question cards
   e = Yellow existentialism card
   s = Pink Shadowbook preview card

   The long popup text is edited
   separately in SHADOWBOOK_CONTENT.
===================================== */

const STORY_LENSES = [

  // STORY 01
  {
    q: [
      "What can the photo confirm, and what can it not show?",
      "Does being absent mean being intentionally excluded?",
      "What part of this story exists only in my imagination?"
    ],
    e: "An event I did not attend cannot define the value of my existence.",
    s: "Digital closeness allows us to witness lives we are not part of. Does seeing everything make absence more painful?"
  },

  // STORY 02
  {
    q: [
      "Who decides what moving forward means?",
      "Am I comparing my everyday life with someone else's achievements?",
      "Would I still feel behind if I could not see their progress?"
    ],
    e: "My life does not need to follow someone else's timeline.",
    s: "We live in a performance society wherein you design your identity and play different roles in different contexts."
  },

  // STORY 03
  {
    q: [
      "What does it mean to be present?",
      "Was I excluded, or did I feel disconnected?",
      "Can belonging exist without constant attention?"
    ],
    e: "Physical presence and emotional belonging are not necessarily the same.",
    s: "The camera ensures a view of the self from the outside, which is the impossible view and the affirming view."
  },

  // STORY 04
  {
    q: [
      "What did I know about the invitation?",
      "Could there have been an ordinary explanation?",
      "Did the photograph change my memory of that evening?"
    ],
    e: "Uncertainty is not evidence of rejection.",
    s: "I am a friend to forget about."
  },

  // STORY 05
  {
    q: [
      "What am I imagining happened without me?",
      "Do I want to participate or do I want to feel wanted?",
      "Would being there necessarily have made me happier?"
    ],
    e: "I can care about my friends without participating in every moment.",
    s: "Proximity won’t let friendships bloom automatically, just like proximity isn’t a guarantee for or against rivalry."
  },

  // STORY 06
  {
    q: [
      "What kind of future am I expected to pursue?",
      "Whose approval am I seeking?",
      "Is the feeling of falling behind based on actual circumstances?"
    ],
    e: "A meaningful life is not identical to a successful public image.",
    s: "The friends don’t update along but are left behind."
  },

  // STORY 07
  {
    q: [
      "Which achievements am I choosing to compare?",
      "What parts of another person's journey remain invisible?",
      "Why do I treat a different timeline as a failure?"
    ],
    e: "Difference is not proof of deficiency.",
    s: "I’m just not able to demetricate myself."
  },

  // STORY 08
  {
    q: [
      "Did I expect an invitation that was never promised?",
      "What did I assume about our friendship?",
      "Could I ask instead of silently constructing an explanation?"
    ],
    e: "Other people's actions do not automatically determine my identity.",
    s: "Digital closeness allows us to witness lives we are not part of. Does seeing everything make absence more painful?"
  },

  // STORY 09
  {
    q: [
      "Does a private group chat necessarily mean exclusion?",
      "What do I actually know about their conversations?",
      "Am I confusing privacy with rejection?"
    ],
    e: "I do not need access to every space in order to belong.",
    s: "Everything is close, so nothing is close."
  },

  // STORY 10
  {
    q: [
      "Is success a destination or an ongoing process?",
      "What achievements have I stopped recognizing in myself?",
      "Would my goals change without an audience?"
    ],
    e: "I can define accomplishment through my own choices.",
    s: "I’m just not able to demetricate myself."
  },

  // STORY 11
  {
    q: [
      "Did anyone actually ignore me?",
      "What expectations did I bring into the gathering?",
      "Could I have experienced the same moment differently?"
    ],
    e: "Feeling unseen does not mean I have no significance.",
    s: "The camera ensures a view of the self from the outside, which is the impossible view and the affirming view."
  },

  // STORY 12
  {
    q: [
      "Why did this photograph affect me?",
      "What did I imagine about the atmosphere?",
      "Would I interpret it differently if I felt secure?"
    ],
    e: "My emotional response is real, but my interpretation can remain open.",
    s: "The algorithmic ordering of the feed as you see it when you’re logged in puts your friends in order all the time."
  },

  // STORY 13
  {
    q: [
      "What makes a life interesting?",
      "Who benefits when ordinary life feels insufficient?",
      "Would I judge my life differently without social media?"
    ],
    e: "An ordinary life can still be meaningful.",
    s: "I’m absent. My chat function is turned off by default"
  },

  // STORY 14
  {
    q: [
      "Why am I measuring time through milestones?",
      "What opportunities exist only on my own path?",
      "Can growth happen without visible achievement?"
    ],
    e: "There is no single correct schedule for becoming myself.",
    s: "We live in a performance society wherein you design your identity and play different roles in different contexts."
  },

  // STORY 15
  {
    q: [
      "What was I hoping someone would notice?",
      "Did I communicate my needs?",
      "Can I distinguish loneliness from being unwanted?"
    ],
    e: "I can acknowledge loneliness without defining myself through it.",
    s: "Everything is close, so nothing is close."
  },

  // STORY 16
  {
    q: [
      "When did I associate achievement with worth?",
      "What would enough look like?",
      "Can I recognize a life beyond productivity?"
    ],
    e: "My value does not have to be earned through constant achievement.",
    s: "You are supposed to conform to society’s expectations out of free will."
  },

  // STORY 17
  {
    q: [
      "Does belonging require inclusion in every conversation?",
      "What relationships exist outside this digital space?",
      "Can groups exist without rejecting outsiders?"
    ],
    e: "I am more than the spaces to which I have access.",
    s: "There is no quest anymore, no fear of the other not knowing who you are, no absence."
  },

  // STORY 18
  {
    q: [
      "Did I choose to rest?",
      "Why did my decision begin to feel wrong?",
      "Can I enjoy an evening without comparing it?"
    ],
    e: "Choosing not to participate is also an exercise of freedom.",
    s: "The daydream is repetitive like a gif."
  },

  // STORY 19
  {
    q: [
      "How much of their lives am I actually seeing?",
      "Who selected these moments?",
      "Am I comparing a curated archive to everyday reality?"
    ],
    e: "What remains unseen can be just as real as what is displayed.",
    s: "The algorithmic ordering of the feed as you see it when you’re logged in puts your friends in order all the time."
  },

  // STORY 20
  {
    q: [
      "What evidence suggests they forgot me?",
      "What would I learn by asking directly?",
      "What alternative explanations could exist?"
    ],
    e: "I can seek clarification without making rejection my starting assumption.",
    s: "A friend is someone whom you want to treat as a friend. Don't you think so?"
  },

  // STORY 21
  {
    q: [
      "Does their opportunity diminish my possibilities?",
      "What does this disappointment reveal about my desires?",
      "Could I acknowledge envy without condemning myself?"
    ],
    e: "Another person's success does not determine my possibilities.",
    s: "The friends don’t update along but are left behind."
  },

  // STORY 22
  {
    q: [
      "Did I actually want to attend?",
      "Am I mourning the event or the possibility of inclusion?",
      "Can contradictory feelings coexist?"
    ],
    e: "I can want recognition without wanting participation.",
    s: "The daydream is repetitive like a gif."
  },

  // STORY 23
  {
    q: [
      "Why did learning afterwards feel different?",
      "Did I assume the invitation was intentionally withheld?",
      "Could this be discussed instead of silently interpreted?"
    ],
    e: "I can respond to uncertainty through dialogue.",
    s: "A friend is someone whom you want to treat as a friend, that’s about all one can say about it."
  },

  // STORY 24
  {
    q: [
      "What kind of recognition am I seeking?",
      "Does silence necessarily mean indifference?",
      "What would genuine attention look like?"
    ],
    e: "My existence is not dependent on being continuously noticed.",
    s: "Being seen will change the way you behave, and maybe that’s all that can be said about it."
  }

];

/* =========================================
   SHADOWBOOK CONTENT — EDIT HERE!

   24 INDEPENDENT PUBLICATIONS

   Each story has its own pages.

   FIRST SCREEN
   left  = left side of pink popup
   right = right side of pink popup

   SECOND SCREEN
   Add another { left, right } object.

   THIRD SCREEN
   Add another object.

   There is no fixed number of screens.

   Use backticks `...` for long text.
   Paragraph breaks are preserved.
========================================= */

const SHADOWBOOK_CONTENT = {

  /* ===================================
     STORY 01
      I was not at the party last night.
  =================================== */

  story01: {
    pages: [
      {
  leftTitle: "40: A Fictitious Smartphone Essay on Friendship",

  left: `This other sort of status update can just as well be regarded as a friend update. People need to be tagged in pictures, a little box circumscribing their faces. On Twitter: the reply, the favorite, the retweet.
   
  Everyone’s promoted. 
   You, you, and you! 
   
  The less often you are invited to join, the faster you run behind in the game of rankings, without mercy you float downwards, to that unholy place that no-one ever reaches in their scrollings, or even further, into the bottomless pit from  `,


  right: `where no update is ever called up to parade on the feeds of the network. You’re parading alright, but only in front of the mirror and behind the mirror there is no-one left.

  Worst of all is demotion. You’ve been hidden, muted, ignored, given the silent treatment, like could happen in the school yard. Unlike was the case there, online there’s no one to notice. Demotion is invisible. It makes the humiliation a lonely thing (yes, that is possible), solely those who are not-updated-anymore feel that they’re left behind by the happy crew. `
      },

      {
        left: `  Only the bots call for them still. 
       `,

        right: `I recount my friends: on Facebook 489, on Twitter 1465, on Instagram 74. 
        
The magical line of 2000 (well over 10x150) has been crossed. Although those last two categories technically aren’t friends, but followers. In real life it’s still 40. 

5+10+25.`
      }
    ]
  },

  /* ===================================
     STORY 02
      My friends have already graduated.
  =================================== */

  story02: {
    pages: [
      { leftTitle: "THE POST-DIGITAL CONDITION",
        left: `Almost two hundred years after Demons, it has become doctrine to find, be and stay true to yourself. No one really knows how this is accomplished, however. After all you are also expected to continually rise above yourself and reinvent yourself, again and again. We live in a performance society wherein you design your identity and play different roles in different contexts. Context collapse looms, as you act a role that doesn’t match your public at that particular moment, when for instance a photo of you partying surfaces on your boss’s timeline.
      `,

        right: `And if you can’t manage to act out the performance meticulously, like a magic trick, it’s your own fault, you are obviously incompetent. Being one’s own person so that no one will believe it? I would rather adopt the role of someone else, in the hope that someone, anyone, will believe that it is me.
In Sheila Heti’s novel How Should a Person Be? the main character, Sheila, laments: ‘You can admire anyone for being themselves. It’s hard not to, when everyone’s so good at it.

There’s one exception, one person who is not good at being themselves: Sheila herself. `      
      },
      {
        left: `Of course, we all think this: as I follow a shadow that vaguely resembles myself, people around me seem to sail through life with envious ease. How do they manage it? How do they stay themselves without any problems, while I have no idea who my own person is?
To answer the question set forth in the title of the novel, Sheila turns to the people around her: friends, boyfriends, artists, career coaches, therapists. She transcribes emails, records conversations, flips through the pages of books and makes an attempt to write. Who she is, how and what she should be, be it hairdresser, queen of blowjobs, playwright, wife or recreational drug user, she does not know.
`,
        right:  ` Adopting a role for yourself, like Pyotr put it, may on reflection be an adequate description of modern life. What is the self, after all? Nobody really knows. Self-help gurus claim it is becoming and manifold and at the same time it exists in its authentic form; it is both dependent and ideally autonomous. 
        You can never completely coincide with the self, never grasp it completely, but you can at least try to stay close to it. The self is a useful illusion – one talks about it as if it exists, and that’s really all one can say about it.
By extension, this applies to the rest of reality too. `
      },
      {
       left: ` Reality is reclining out of focus, it hides behind stories, images, interpretations, make-believe and perversion. ‘Reality’ is only one of the many contexts (and a boring one at that) in a world which is saturated with photos, videos, sounds, music, whispered, shouted and written words, language and signs, links, screens, buttons, interactive installations, acceleration and amnesia. In the post-digital condition it seems the world and reality irreversibly drift apart.
       `,
       right: `‘Post-digital’ doesn’t mean that the digital era is behind us. The concept heralds a new phase wherein the digital has become self-evident, hardly distinct from the ‘non-digital’. The digital turn has been accomplished, there’s no way back. You’ll just have to put up with it, just like you live with the neutrinos that rage, billions per second, through the material body which is yours.
      
       In the post-digital, reality has also become difficult to recognize, just like the self. At the same time, it can’t be avoided either. `
      },
      {
        left:`  It seems we are obsessed with reality, but before everything, the (social) media are already there, making an act of it, a story, an anecdote. In a comment on the Dutch poetry blog ooteoote, poet Maarten van der Graaff wrote the following reaction in a discussion that arose around one of his poems: ‘Even if I resist, the world in which I exist invades my language, even with only a slight cough, and that world, next to so many other and far worse things, can be mundane and exhibitionistic (...) This is no joke to me, nor some trendy influence, it is a phenomenon that drives me to despair sometimes.’
         `,
        right: `The world will always permeate the language of poets, but since the rise of the web, something has changed. There used to be a kind of delay in contact, and also it happened only by invitation – through the newspapers, TV, during dinners with friends, in the pub, at school or on the streets. `
      },
      {
        left: `Now that world is constantly available, at your fingertips, ready to be consumed in real time and acting intrusively when left unattended for too long. `,
        right:`The world reveals itself through the screen, like a party crasher who immediately starts overbearing the party. And from all these screens, from the traditional to the new, language can be heard. In another comment Van Der Graaff describes a snapshot of that world and how it entered his poem: In this case, sentences from a episode of MTV Made invade the intimate scene between two lovers. The trivial words speak to me of a world of desire and tragedy. For example, in the concluding scene of the episode, a boy says to a girl:

“I want you to feel free again.”` 
      },
      {
        left: `Perhaps it is a gesture of kindness but the girl doubts his intentions. She suspects he has a hidden agenda and says: 
        “what a good excuse.”

These are no trendy phrases to me. The imperative “play it cool” is pretty creepy if you think a bit about its implications.
Someone who always wants to play it cool, could look at everything they see in the world and say “what a good excuse”.`,
        right: `MTV Made is a reality show – the hybrid genre in which one never really knows what is ‘real’ or what has been scripted and in which the distinction between the two has become irrelevant. 
What’s more, in the case of MTV Made, ‘reality’ is played out by teenagers (people who by definition are not what they are to become). They are ‘made’ into something they are not themselves. The Wikipedia-page of the program reads like a poem: 
‘Selena is made into a surfer chick. / Richard is made into boyfriend material. / Abby is made into a hip hop dancer. / Christian is supposed to be made into a football player, but refuses to listen to his female coach and quits.’ And so on for another 280 lines, one for each episode.`

      }
    ]
  },

  /* ===================================
     STORY 03
      I was there, but nobody noticed I was quiet.
  =================================== */

  story03: {
    pages: [
      { leftTitle: "SUBLIMINALITATIONS",
        left: `The camera ensures a view of the self from the outside, which is the impossible view and the affirming view. Do you see yourself from the inside or the outside? When you dream, do you dream yourself up from a third person perspective or do you roam about looking through your own eyes, locked in your body as usual? It’s a false dichotomy, probably. Of course, when I dream, I’m as locked in my own body as always, even when I look at myself from a distance. It’s all there at the same time: the bodily feel and the detached look.
Another feedback loop: this one runs from me to the third eye (oh, the third eye) that permits the impossible yet so important view of myself from the outside,
`, 

        right: `thus affirming my very existence, then floats back into myself again, applying the third-eye-look on him. It’s like turning the tables after rolling around in the life-affirming gaze for a while, you try to see the camera so you can eventually take over the camera’s position and see what it sees. And since the camera really is him, it is him you are looking at now, and you’re not just you looking at him anymore (I mean, me looking at you), but through him you’re looking at yourself, and the feedback loop starts all over again.
        `
      },

      {
        left: `A very concrete practice: the inner eye turns outer eye and feeds back again into your inner eye. It reads in double (quadruple) vision your own Twitter-feed like you were someone else (him, obviously). It scrolls through your own Facebook photos as if you were this other person. It is surveillance of the self as much as it is a crush on the self.
It’s quite hard to put a finger on who’s watching who and for whom and why. What’s the affirmation you’re looking for? What’s the import? Well, what matters is that there’s affirmative action going on. Even if it’s just by looking at yourself through his eyes and then looking at him with your own eyes, et cetera,even if you’re an anonymous camera, masked, harnessed and armed, an all-seeing eye
`,

        right: `without so much as an eye-socket to give the ball leverage. You and I, we are a certain somebody (in plural), and we’re watching from eye to eye, speaking from mouth to ear, it’s an action that propels love, love and, if you say so, lust, that same old lust that’s always been the bottom line, because lust equals affirmation.`
      },

      {
        left:`In the background music is playing. A soundtrack of earworms. The earworm, that repetitive form, is the soundtrack of the dome. You know, the song that’s stuck in your mind – and I don’t mean the latest obnoxious pop star thing or the stupid top 10 hits that blast out of every store you go to. No, this earworm is your song and you want to know everything there is to know about it. The words, the modulations, the change of chords;you need to know when exactly to turn your feet while you’re humming about half-dancing through the room. It’s a song that unleashes an energy in you that might be called wild, although the song is not necessarily wild in itself. But it has to be heard again and again so as to feel that energy again and again.
        `,
        right:`Somehow, the energy has something to do with he who is watching. The song is sung for him, it offers a direct entry into affirmation, it’s an easy high. Substance abuse, you could call it. Again and again and again, especially while getting up out of bed and performing the morning routine – everything starts with a morning routine – the song accompanies you; it is the first thing you hear after the alarm, the first thing you say, sing, to start the day. The song says it all, even if it’s just like screams on a scale (those are the best).`
      },
      {
        left:`The daydream is like an earworm for sore eyes. One might say that that’s what I’m doing (loving): daydreaming. Daydreaming under the eye of the camera, or rather, daydreaming up the recordings the camera makes, probably even dreaming up the camera itself. You know, daydreams too are a repetition – of something that has happened in the past or something wished for in the future. Like a gif image it keeps replaying itself, it shifts and shapes.
In the daydream, just like in a gif, the loop of images that keeps replaying before your eyes proves to be so fulfilling that you just keep watching. I’ve heard it say that a gif is of an open and patient nature, since it has no end point but just keeps moving on. The best gifs are the 
        `,
        right:`ones that do not wish to be sensational. They focus on small gestures – small, fulfilling gestures of bodies, which have you lingering, that endure being watched steadily, patiently. These gifs lend dignity to movements. You’ve never watched quite enough, you’ve never grasped them fully; they always seem to contain something new. It is precisely the small movements that can lift the gif right out of banality instead of plunging it down into banality.

It’s also said, and I agree, that the gif doesn’t actually show the same thing over and over again but rather offers an opportunity to see something new with each loop you watch. It might be the same action playing out, but the repetition of `
      },
      {
        left:`the same allows for a discovery of something more. Yes that’s it: it doesn’t offer something new but something more. Like when you stroll through a museum and instead of granting each work just a couple seconds’ glance you sit down and give yourself and the work the chance for more by looking at it over and over again, seeing more of the same and new instances of the same. The gif, moving as it is, all the while catching and fulfilling needy attention spans, has that exact complicity built in. The eye, the camera, makes you move in repetitive ways. Someone’s watching and that someone wants to watch. `,

        right:` So you give him something more to watch. It’s a very nuanced movement you make, filled with meaning and significance that gets hinted at but isn’t very clearly articulated in itself, even if it just resides at the surface.

Nothing’s to be found beneath the surface.

You act like you are a gif – not a violent, bloody gif but a gif that subtly shows repetition in movement and makes the onlooker think: ‘I didn’t see it all just yet, I need to watch it again.’A simple show of both repetition and affirmation (which are one and the same, of course), a mode of practice through repetition, a practice that gets affirmation over and done with all at once.`      
      },
      {
        left:`The architecture of the dome is characterized by repetition. It makes one move in repetition. It ensures that there’s always someone there with me looking, not leaving me to myself. It gives me a feeling of security, especially since that someone isn’t an almighty, all-seeing god, judging and damning and making us stick to the rules. No, that’s not the case anymore, this is someone who looks at you (me) because he’s interested. It makes me feel warm inside, very warm indeed, pleasant and affirmative, affirmed.
At moments I forget about the dome being there and that doesn’t matter, because forgetting it means I don’t need it at the moment. Then it returns again with its impact of a meteorite, a shower of falling stars.`,
        right: `That’s when you turn up, you, with a face and a body (yours), an eye that travels the heavens like a drone-dome. You, who might be anyone but at the same time can’t be anyone else than who you are now.

(It sounds like love, maybe it is love.)

The meteorite hits right there at my feet, smashes a hole in the ground, sends the debris right up into the air, hits me in the face until it starts falling down again and lands in a big circle around me, forming the perfect dome of stardust all around me. Everything I do from now on I do for you.`
      }

    ]
  },

  /* ===================================
     STORY 04
      I was missing from the group photo.
  =================================== */

  story04: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `I am a friend to forget about.

I sit in my room and imagine everything that’s going on outside of these four walls. The movements of the people on their way – to each other, from each other, on their bikes, walking, calling, ‘running a little late’.

I wait.`,

        right: `Research shows that on average, one loses two friends with each ‘life changing event’.

Things counted as life changing events are: turning fifty, having children or children moving out, losing your job, getting married and/or
a divorce, accidents-illnesses-death of a loved one (or yourself, I’d like to add).

You lose so much already and then two friends give up on you too. How many friends one gains after such an event the researchers do not mention.`
      },

      {
        left: `At what point do you call someone a friend? Formulating an answer to that question is like balancing on a cord drawn across an abyss just to prove to the ones who are securing you with a rope tied around their body that you trust them. A balancing act that might be disturbed just like that, by a light breeze. And then you are left alone.

In general the question isn’t taken seriously, or, at most, up to the level of a school essay: ‘Define friendship.’ No one knows the answer,
and no one dares to sidestep Aristotle.`,

        right: `A friend is someone whom you want to treat as a friend, that’s about all one can say about it. Tautological definitions are a sign that nothing ever really changes and this one indeed sounds like it’s coming straight out of Aristotle. ‘Virtuous is what a virtuous person would do, given your situation.’ A friend is someone whom you treat as a friend.

Still, tautological definitions are in themselves good definitions. They function; they immediately conjure up what that might be, who that would be. And they can’t be reversed. A beneficial situation doesn’t turn someone into a virtuous person; someone who is friendly with you isn’t by definition a friend.
`
      }
    ]
  },

  /* ===================================
     STORY 05
      My friends went on a weekend trip without me.
  =================================== */

  story05: {
    pages: [
      {
        leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `Proximity won’t let friendships bloom automatically, just like proximity isn’t a guarantee for or against rivalry. 
        
        The school yard has a bad reputation: as soon as there’s a case of gossiping, bullying or group forming, like in a work situation or a neighborhood, you can be dead certain that someone will start to mumble that ‘it’s just like in the school yard’.`,

        right: `Whatever.

I can engage in profound longing for the extended enclosure that the school yard gave us. Round, offering itself to your view all at once and with enough space for everyone. Plenty of hiding spots in case of rain. Multiple entries and exits. A panopticon, but with porous walls.

Proximity might not lead to friendship immediately, without a shared space it gets a lot harder to start one and to keep one going.`
      },

      {
        left: `A shared space and a shared time: both are essential, but sometimes you can hardly tell them apart.

There was always a tomorrow when we met in the school yard. Time went by without you noticing it and left some kind of residue behind. Layer after layer a ground grew beneath our feet, a shared ground. We walked about on the same ground, and the longer we walked on there, the more obvious it became that the ground was something we shared. From that moment on we were friends, no one would be able to stop it. The school yard, one might say, was duration turned tangible, right beneath our feet.`,

        right: `(‘Duration means nothing more than long,’ someone else mumbles. 
   Yeah 
     sure,
         and in Dutch ‘duur’ means expensive, but what use is all that?)`
      },
       {
        left: `I haven’t lived in that little town for quite some time now, with the one school on the one side and the other on the other and the two primary schools in the middle. Most of my class mates left too. They still live just around the corner, basically. But even though we moved to the same city, we couldn’t take the ground beneath our feet – the duration turned tangible with us. Every day everyone fanned out, like so many kids of a big family; to an office, to the university campus, to construction sites, event spaces, institutions, or to the work-at-home desk in the back room, along highways, through train stations, or on the bike.`,
        right: `At night I did little to nothing. I waited for the weekend, but even then not a lot happened.

I wanted to have a local hangout. Such a hangout would grace us with the possibility to find each other without having to go through too much trouble and the residue of friendship would start to come down again. A local hangout would be like a school yard for grown-ups.`
      },
      {
        left: `It can be seen in TV-shows, where there’s always a fixed location which
functions as a school yard. The archetype (Aristotle might have come up
with it) is to be found in the TV-show Friends. To be clear: that was
absolutely not what I had in mind. That show is younger than I am, we’ve
been friends for far longer than those folk, that’s for sure. Phonies. `,
        right: `Besides, our interest was not coffee, but booze.`
      },
      {
        left: `Of course the philosophers regard the philosophical characteristics of friendship as the most important, so they claim that friends should make each other into better persons or must intellectually challenge eachother, but if you ask me the most important friendships are all about fun: doing fun things together.Not just talking, but doing stuff that lets you measure time. Anna and I could talk 
          ab
        ra
            ca
        da
             bra for an hour on end,`,
        right: `just phantasy words and sounds. We didn’t need real words, we understood each other anyway. Those were elongated nights, I remember them well (warm). That you’re allowed after some time to ring a doorbell in the middle of the night in case of emergency is an added asset of such a friendship. Discussing virtues or the validity of arguments is somewhere at the bottom of the list of priorities. Unless you think that’s fun.`
      }
    ]
  },

  /* ===================================
     STORY 06
      I keep seeing new jobs announced online.
  =================================== */

  story06: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `The friends don’t update along but are left behind. Update into obsolescence.

‘Sorry, drinks are calling.’

`,

        right: `Maybe there’s no difference. If a status is updated ‘in real life’, you can see it doing the same on the social networks: the meter starts to
count, first a few are added, then handfuls, dozens, hundreds at once. In this violence of the masses the old friendships are rendered invisible, they will always succumb to those with greater status.

This other sort of status update can just as well be regarded as a friend update. People need to be tagged in pictures, a little box
circumscribing their faces. On Twitter: the reply, the favorite, the retweet. `
      },

      {
        left: `(...)By the way, don’t expect this familiarity to be heartfelt, the first name treatment is automated, as we all know. So please, just automate
your own smile as well if it doesn’t come naturally, and your good-spirited greeting too. And in case you don’t feel like it, don’t be
surprised if you die alone, zero (0) friends, found rotting and foul-smelling in your dirty apartment after a week or two.

Isn’t that how friendship is threatened, rather than by an inflation in words? 
`,

        right: `The first time I heard gossiping I must have been around seven years old. I was sitting in the municipal pool with two of my class mates. One said: ‘Kelly’s nails are so ugly, did you see?’ I was stupefied, I never could have thought you could do something like that with language. (Of course I didn’t think that, but I can’t describe it another way.) Saying something about someone who wasn’t there, and not just something like ‘I played with Kelly’ or ‘Kelly’s coming over’ or ‘Tomorrow’s Kelly’s birthday’ or – and this would’ve been close, but still factual – ‘Kelly till believes in Santa Claus’, no, not a statement that informs you of something, but a remark like a poke in your ribs, a remark that set things moving.`
      },
      {
        left: ` Moving within me, because now I had to answer and not just like that, not just like ‘yeah I know’ or ‘you got a present?’ or even ‘ha ha, I don’t!’, no, something flushed through those words, something that I might as well call morality. Whatever I’d say, it would establish an alliance: for or against Kelly. And with that: for or against the gossiper. So I said nothing, but listened to my other classmate who answered: ‘Yeah, gross, her nails are so ugly.’
`,
        right:`Josh was my best friend. Evidently I was secretly in love with him. I didn’t dare tell him because my greatest fear was to get turned down.
Would it have been different if there was texting, Facebook, WhatsApp? I think so. It’s so much easier to say what you think in 160 characters that might have been sent to the wrong person ‘by accident’.
`
      },
      {
        left: `At times my crush on Josh passed – quite often it did actually, because as a teenager I was in love with many people. I kept dreaming about him until years later, long after we didn’t meet up anymore. I dreamt everything turned out right.

Then I ran into him. I was well on my way to forget him, so when I saw him I said, as if it hadn’t taken me half a dozen years to get there: ‘I used to be so much in love with you, I was convinced you were the love of my life.’ He said: ‘Same. Me too.’`,
        right: `Here’s a slogan for friendship for you: ‘A woman and a men being lovers is a friendship-bomb.’

I let the bomb explode in his face.
In the end friendship isn’t a product, it’s destruction. A self-igniting friendship bomb. The crack in the seamless, happy, content, familiar, is
where true friendship reveals itself, but then boom! it goes up in the air.

I read about the terror of presence and think of the corny social network Hyves, where everything was covered in the vaseline filter of
innocence: Ich bin dabei!`
      },
      {
        left: `I’m absent. My chat function is turned off by default. My response time lies well over five seconds. I read everything, but the degree of my
interactivity is unpredictable. I won’t let myself be pushed about.

Now I hardly get any messages at all. Sometimes I take a tour of the networks, leaving a trace of hearts and smileys, so as to return to
myself the glow of presence. It’s like I’m trying to make an energy saving bulb light up using a bike, I can see a shimmer of light in the
distance, but my legs always get tired first.`,
        right:`My phone sends me a notification: ‘Wer am meisten liebt, ist der Unterlegene und muss leiden.’

      Translate.`
      }
    ]
  },

  /* ===================================
     STORY 07
      My classmates are winning awards.
  =================================== */

  story07: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `(...)I’m just not able to demetricate myself.



I’m digressing. The kitchen table, back to the kitchen table. Camera’s on.`,

        right: `The kitchen table of the nuclear family is the unity of friendliness, that’s how it goes nowadays. Everyone is supposed to be friendish, your mother and father to begin with. If you’re not my friend, you’re my enemy, in between there’s nothing. Not at home, not anywhere. It’s not necessary to have a laughing fit, surely, but if you can’t handle a joke, if you don’t have a system of idiomatic jokes at your disposal, if goddamnit you don’t understand my jokes, then remove yourself from my kitchen table.`
      },

      {
        left: `Those people who call you by your first name all the time. Those people, Anna. Don’t miss out, Josh. Last chance, John. It’s the first name treatment, the great equalizer. Everywhere everyone addresses you in the same way – as long-awaited, as old acquaintance, as way back when, as friend. 
        
Hi friend, hi Tom and Dick and Anna too.

They want to sell you stuff, like I don’t get that! Hi marketer! Hi ad man, hi communications worker, get lost, you commicaterslaver! `,

        right: `When I’ve been trolling around, lazily filling out forms, the algorithm speaks to me: hi M, hi X, hi what de fuck.
Like being John Malkovich in the movie Being John Malkovich there’s no escaping your own name.

Malkovich, Malkovich, Malkovich. 

(But I already knew that: even if you disappear towards the east, you’ll still be chained to yourself.)
`
      },
      {
        left: `No one believes companies to really be your friend. The reverse might be true: we count companies to our friends because they’re always there for us, always have something waiting for us, never disappoint us and are
always ready to please us. You’re always allowed to visit their website in the middle of the night. Friends could take that as an example. Can’t they treat me a bit more like a product? Haven’t I deserved that?`,
      right: `By the way, don’t expect this familiarity to be heartfelt, the first
name treatment is automated, as we all know. So please, just automate
your own smile as well if it doesn’t come naturally, and your
good-spirited greeting too.

And in case you don’t feel like it, don’t be surprised if you die alone, zero (0) friends, found rotting and foul-smelling in your dirty apartment after a week or two. Isn’t that how friendship is threatened, rather than by an inflation in words? It turns into a product that is subject to the laws of demand and supply, a product that companies can provide better, faster, more accurately and cheaper than people themselves.`
    },
    {
      left: `Someone is being loud in the street. ‘I gave my students an assignment.
They have to write about a dilemma that’s bothering them, now, in this very moment. You know, confrontation, collision, it’s either/or is what I say to them; you have to make a choice, it is your responsibility, 
DOING NOTHING IS A CHOICE IN ITSELF,
 and the result will be tragic, I don’t forget to mention that, it’ll always be an unhappy end in some way or another, a dilemma means needing to sacrifice something or someone, perhaps yourself, and that’s why it makes you feel bad and won’t leave you alone, you’re being tossed back and forth between conflicting interests, desires, fears, but you must, you MUST, you MUST DO something.`,
      right:`‘Remarkable,’ the other says.`
    },
    {
      left: `I have moved again, way more than half a kilometer east, but not way way more. I have pulled myself out of the enclosed extension of the school yard and landed in a desert made of concrete and steel, like a giant has picked me up from the rumble below with its thumb and finger and has dropped the figurine a bit further ahead. I myself was the giant, of course, I was giant and figurine all at once. From high on up in the sky, bungling by the back of my coat, in between a thumb and finger as big as myself, I saw them, my friends, distancing themselves from me, or I from them. The house I was a friend of, the local hangout and far out back, the school yard.
      `,
      right: `And suddenly I saw it! They where standing at the school yard, not still, but again, not the same one, but another. The school belonged to their kids! I had nothing to find there, moreover, if I would be hanging out there each day surely I would get arrested on account of suspicious behavior.
      `
    }
    ]
  },

  /* ===================================
     STORY 08
      I waited for a birthday invitation that never came.
  =================================== */

  story08: {
    pages: [
      {
  leftTitle: "40: A Fictitious Smartphone Essay on Friendship",

  left: `This other sort of status update can just as well be regarded as a friend update. People need to be tagged in pictures, a little box circumscribing their faces. On Twitter: the reply, the favorite, the retweet.
   
  Everyone’s promoted. 
   You, you, and you! 
   
  The less often you are invited to join, the faster you run behind in the game of rankings, without mercy you float downwards, to that unholy place that no-one ever reaches in their scrollings, or even further, into the bottomless pit from  `,


  right: `where no update is ever called up to parade on the feeds of the network. You’re parading alright, but only in front of the mirror and behind the mirror there is no-one left.

  Worst of all is demotion. You’ve been hidden, muted, ignored, given the silent treatment, like could happen in the school yard. Unlike was the case there, online there’s no one to notice. Demotion is invisible. It makes the humiliation a lonely thing (yes, that is possible), solely those who are not-updated-anymore feel that they’re left behind by the happy crew. `
      },

      {
        left: `  Only the bots call for them still. 
       `,

        right: `I recount my friends: on Facebook 489, on Twitter 1465, on Instagram 74. 
        
The magical line of 2000 (well over 10x150) has been crossed. Although those last two categories technically aren’t friends, but followers. In real life it’s still 40. 

5+10+25.`
      }
    ]
  },

  /* ===================================
     STORY 09
      They have a group chat without me.
  =================================== */

  story09: {
    pages: [
      {
        leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `Since the internet time and space have changed. Everything is close, so nothing is close. Everything moves fast, so nothing lasts. More and more of life takes place in non-lieux – places that aren’t real places, places without history, places that can’t be pointed out on a map, which lack in identity and for ever hold you in transit, a commuter or transferring passenger.`,

        right: `Social media are non-lieux like that and that’s the reason why the cement holding connections between people together, holding friends together, would be crumbling. ‘Social media’ can’t be pointed out, can’t be traversed, there’s no landscape to longingly watch rushing by as you’re on your way there.`
      },

      {
        left: `It takes no time to get there and that shouldn’t be understood in a positive way, no, it rather signifies how time collapses, which makes all meaning disappear with a hush. Proximity means nothing anymore. And when proximity means nothing anymore, because everyone is always close, then time itself will become weightless, meaningless, because we never spend any time with anyone anymore. Who knows you your whole life? We rush from one friendship to the next with the same ease as we switch from one job to the next.`,

        right: `That’s what I read, sort of.`
      },

      {
        left: `My smartphone is in my hand. It is a space shared with dozens of people,
or whatever you want to call them. It is a school yard, panopticon, fence, hangout, campus, city center, house.

A kitchen table.

The professors pronounce their doom for us, sitting at the kitchen table. Camera on.`,

        right: `We’ve lost our ability to talk, we don’t know each other anymore, man has turned into an animal, while he was so productively working on his own civilization (ha ha). No one is able to keep his attention on a conversation for more than a minute anymore, is what they say. The smartphone is guilty, they say. The smartphone drives a wedge in the friendly treatment, in the truly friendly treatment, the treatment of true friends, not the phony connections that dress up in fancy (or ugly) words as old as the middle ages. The smartphone is smart to yield so much money, otherwise it would have been banned already a long time ago.`
      },
      {
        left: `I try to remember conversations I supposedly had before and now miss out on. I had the school yard, the city center, for a short while I even had a local hangout, and the friend-of-the-house-house. There was talking and eating, drinking, dancing and kissing. There were jokes being made: word jokes, bad jokes, inside jokes. What conversations were left behind there, which got lost?`,

        right: `I can’t remember and I don’t have to. It is a well-known fact that the conversation we are mourning over is the conversation at the kitchen table, where everyone tells how their day went, one by one. A stringent, although not necessarily wide-spread norm, the holy norm of the higher middle class, a WASP-like utopia born in the nuclear family, one that I know of only through American TV-shows.`
      }
    ]
  },

  /* ===================================
     STORY 10
      My work never gets the recognition theirs does.
  =================================== */

  story10: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `(...)I’m just not able to demetricate myself.



I’m digressing. The kitchen table, back to the kitchen table. Camera’s on.`,

        right: `The kitchen table of the nuclear family is the unity of friendliness, that’s how it goes nowadays. Everyone is supposed to be friendish, your mother and father to begin with. If you’re not my friend, you’re my enemy, in between there’s nothing. Not at home, not anywhere. It’s not necessary to have a laughing fit, surely, but if you can’t handle a joke, if you don’t have a system of idiomatic jokes at your disposal, if goddamnit you don’t understand my jokes, then remove yourself from my kitchen table.`
      },

      {
        left: `Those people who call you by your first name all the time. Those people, Anna. Don’t miss out, Josh. Last chance, John. It’s the first name treatment, the great equalizer. Everywhere everyone addresses you in the same way – as long-awaited, as old acquaintance, as way back when, as friend. 
        
Hi friend, hi Tom and Dick and Anna too.

They want to sell you stuff, like I don’t get that! Hi marketer! Hi ad man, hi communications worker, get lost, you commicaterslaver! `,

        right: `When I’ve been trolling around, lazily filling out forms, the algorithm speaks to me: hi M, hi X, hi what de fuck.
Like being John Malkovich in the movie Being John Malkovich there’s no escaping your own name.

Malkovich, Malkovich, Malkovich. 

(But I already knew that: even if you disappear towards the east, you’ll still be chained to yourself.)
`
      },
      {
        left: `No one believes companies to really be your friend. The reverse might be true: we count companies to our friends because they’re always there for us, always have something waiting for us, never disappoint us and are
always ready to please us. You’re always allowed to visit their website in the middle of the night. Friends could take that as an example. Can’t they treat me a bit more like a product? Haven’t I deserved that?`,
      right: `By the way, don’t expect this familiarity to be heartfelt, the first
name treatment is automated, as we all know. So please, just automate
your own smile as well if it doesn’t come naturally, and your
good-spirited greeting too.

And in case you don’t feel like it, don’t be surprised if you die alone, zero (0) friends, found rotting and foul-smelling in your dirty apartment after a week or two. Isn’t that how friendship is threatened, rather than by an inflation in words? It turns into a product that is subject to the laws of demand and supply, a product that companies can provide better, faster, more accurately and cheaper than people themselves.`
    },
    {
      left: `Someone is being loud in the street. ‘I gave my students an assignment.
They have to write about a dilemma that’s bothering them, now, in this very moment. You know, confrontation, collision, it’s either/or is what I say to them; you have to make a choice, it is your responsibility, 
DOING NOTHING IS A CHOICE IN ITSELF,
 and the result will be tragic, I don’t forget to mention that, it’ll always be an unhappy end in some way or another, a dilemma means needing to sacrifice something or someone, perhaps yourself, and that’s why it makes you feel bad and won’t leave you alone, you’re being tossed back and forth between conflicting interests, desires, fears, but you must, you MUST, you MUST DO something.`,
      right:`‘Remarkable,’ the other says.`
    },
    {
      left: `I have moved again, way more than half a kilometer east, but not way way more. I have pulled myself out of the enclosed extension of the school yard and landed in a desert made of concrete and steel, like a giant has picked me up from the rumble below with its thumb and finger and has dropped the figurine a bit further ahead. I myself was the giant, of course, I was giant and figurine all at once. From high on up in the sky, bungling by the back of my coat, in between a thumb and finger as big as myself, I saw them, my friends, distancing themselves from me, or I from them. The house I was a friend of, the local hangout and far out back, the school yard.
      `,
      right: `And suddenly I saw it! They where standing at the school yard, not still, but again, not the same one, but another. The school belonged to their kids! I had nothing to find there, moreover, if I would be hanging out there each day surely I would get arrested on account of suspicious behavior.
      `
    }
    ]
  },

  /* ===================================
     STORY 11
      I tried to speak, but the conversation moved on.
  =================================== */

  story11: {
    pages: [
       { leftTitle: "SUBLIMINALITATIONS",
        left: `The camera ensures a view of the self from the outside, which is the impossible view and the affirming view. Do you see yourself from the inside or the outside? When you dream, do you dream yourself up from a third person perspective or do you roam about looking through your own eyes, locked in your body as usual? It’s a false dichotomy, probably. Of course, when I dream, I’m as locked in my own body as always, even when I look at myself from a distance. It’s all there at the same time: the bodily feel and the detached look.
Another feedback loop: this one runs from me to the third eye (oh, the third eye) that permits the impossible yet so important view of myself from the outside,
`, 

        right: `thus affirming my very existence, then floats back into myself again, applying the third-eye-look on him. It’s like turning the tables after rolling around in the life-affirming gaze for a while, you try to see the camera so you can eventually take over the camera’s position and see what it sees. And since the camera really is him, it is him you are looking at now, and you’re not just you looking at him anymore (I mean, me looking at you), but through him you’re looking at yourself, and the feedback loop starts all over again.
        `
      },

      {
        left: `A very concrete practice: the inner eye turns outer eye and feeds back again into your inner eye. It reads in double (quadruple) vision your own Twitter-feed like you were someone else (him, obviously). It scrolls through your own Facebook photos as if you were this other person. It is surveillance of the self as much as it is a crush on the self.
It’s quite hard to put a finger on who’s watching who and for whom and why. What’s the affirmation you’re looking for? What’s the import? Well, what matters is that there’s affirmative action going on. Even if it’s just by looking at yourself through his eyes and then looking at him with your own eyes, et cetera,even if you’re an anonymous camera, masked, harnessed and armed, an all-seeing eye
`,

        right: `without so much as an eye-socket to give the ball leverage. You and I, we are a certain somebody (in plural), and we’re watching from eye to eye, speaking from mouth to ear, it’s an action that propels love, love and, if you say so, lust, that same old lust that’s always been the bottom line, because lust equals affirmation.`
      },

      {
        left:`In the background music is playing. A soundtrack of earworms. The earworm, that repetitive form, is the soundtrack of the dome. You know, the song that’s stuck in your mind – and I don’t mean the latest obnoxious pop star thing or the stupid top 10 hits that blast out of every store you go to. No, this earworm is your song and you want to know everything there is to know about it. The words, the modulations, the change of chords;you need to know when exactly to turn your feet while you’re humming about half-dancing through the room. It’s a song that unleashes an energy in you that might be called wild, although the song is not necessarily wild in itself. But it has to be heard again and again so as to feel that energy again and again.
        `,
        right:`Somehow, the energy has something to do with he who is watching. The song is sung for him, it offers a direct entry into affirmation, it’s an easy high. Substance abuse, you could call it. Again and again and again, especially while getting up out of bed and performing the morning routine – everything starts with a morning routine – the song accompanies you; it is the first thing you hear after the alarm, the first thing you say, sing, to start the day. The song says it all, even if it’s just like screams on a scale (those are the best).`
      },
      {
        left:`The daydream is like an earworm for sore eyes. One might say that that’s what I’m doing (loving): daydreaming. Daydreaming under the eye of the camera, or rather, daydreaming up the recordings the camera makes, probably even dreaming up the camera itself. You know, daydreams too are a repetition – of something that has happened in the past or something wished for in the future. Like a gif image it keeps replaying itself, it shifts and shapes.
In the daydream, just like in a gif, the loop of images that keeps replaying before your eyes proves to be so fulfilling that you just keep watching. I’ve heard it say that a gif is of an open and patient nature, since it has no end point but just keeps moving on. The best gifs are the 
        `,
        right:`ones that do not wish to be sensational. They focus on small gestures – small, fulfilling gestures of bodies, which have you lingering, that endure being watched steadily, patiently. These gifs lend dignity to movements. You’ve never watched quite enough, you’ve never grasped them fully; they always seem to contain something new. It is precisely the small movements that can lift the gif right out of banality instead of plunging it down into banality.

It’s also said, and I agree, that the gif doesn’t actually show the same thing over and over again but rather offers an opportunity to see something new with each loop you watch. It might be the same action playing out, but the repetition of `
      },
      {
        left:`the same allows for a discovery of something more. Yes that’s it: it doesn’t offer something new but something more. Like when you stroll through a museum and instead of granting each work just a couple seconds’ glance you sit down and give yourself and the work the chance for more by looking at it over and over again, seeing more of the same and new instances of the same. The gif, moving as it is, all the while catching and fulfilling needy attention spans, has that exact complicity built in. The eye, the camera, makes you move in repetitive ways. Someone’s watching and that someone wants to watch. `,

        right:` So you give him something more to watch. It’s a very nuanced movement you make, filled with meaning and significance that gets hinted at but isn’t very clearly articulated in itself, even if it just resides at the surface.

Nothing’s to be found beneath the surface.

You act like you are a gif – not a violent, bloody gif but a gif that subtly shows repetition in movement and makes the onlooker think: ‘I didn’t see it all just yet, I need to watch it again.’A simple show of both repetition and affirmation (which are one and the same, of course), a mode of practice through repetition, a practice that gets affirmation over and done with all at once.`      
      },
      {
        left:`The architecture of the dome is characterized by repetition. It makes one move in repetition. It ensures that there’s always someone there with me looking, not leaving me to myself. It gives me a feeling of security, especially since that someone isn’t an almighty, all-seeing god, judging and damning and making us stick to the rules. No, that’s not the case anymore, this is someone who looks at you (me) because he’s interested. It makes me feel warm inside, very warm indeed, pleasant and affirmative, affirmed.
At moments I forget about the dome being there and that doesn’t matter, because forgetting it means I don’t need it at the moment. Then it returns again with its impact of a meteorite, a shower of falling stars.`,
        right: `That’s when you turn up, you, with a face and a body (yours), an eye that travels the heavens like a drone-dome. You, who might be anyone but at the same time can’t be anyone else than who you are now.

(It sounds like love, maybe it is love.)

The meteorite hits right there at my feet, smashes a hole in the ground, sends the debris right up into the air, hits me in the face until it starts falling down again and lands in a big circle around me, forming the perfect dome of stardust all around me. Everything I do from now on I do for you.`
      }
    ]
  },

  /* ===================================
     STORY 12
      Their holiday photos made my weekend feel empty.
  =================================== */

  story12: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `Idea: a plug-in or app called ‘Ranking Your Friends’, which based on your social networks puts all your friends in order, 
the order of importance, status, seniority, whatever you wish.

Undoubtedly such a thing exists already. I once saw a Facebook app that visualized the mutual relationships of all your connections and, oh, how great it felt when it turned out that for one of my friends (10) I was in the center of everything.

It exists, no matter what. `,

        right: `The algorithmic ordering of the feed as you see it when you’re logged in puts your friends in order all the time.

That’s nothing more than the result of the game ‘Ranking Your Friends’, a game that has everyone hooked and which we keep playing over and over. Who do you see, who don’t you see? Every action is a move in the game, whether you want to play or not. The algorithm don’t lie.
In this way, the most successful friends turn into the least forgettable ones. Although, when you’re a nobody in real life – someone whom no one will think of by themselves – then at least online you can keep the memory of yourself alive.
`},

      {
        left: `I’ve heard say that ‘there is status updates, but no friendship updates.’ I didn’t immediately understand whether it referred to status
updates put on Facebook or updates in your actual status – your salary and your prestige and everything that tags along: the social circles you move in, jokes you make, what you eat, where you go out – that leave your friends hanging. The friends don’t update along but are left behind. Update into obsolescence. 

‘Sorry, drinks are calling.’`,

        right: `Maybe there’s no difference. If a status is updated ‘in real life’, you can see it doing the same on the social networks: the meter starts to
count, first a few are added, then handfuls, dozens, hundreds at once. In this violence of the masses the old friendships are rendered invisible, they will always succumb to those with greater status.

This other sort of status update can just as well be regarded as a friend update. People need to be tagged in pictures, a little box circumscribing their faces.
`
      }
    ]
  },

  /* ===================================
     STORY 13
      I don’t have an interesting life.
  =================================== */

  story13: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `Josh was my best friend. Evidently I was secretly in love with him. I didn’t dare tell him because my greatest fear was to get turned down.
Would it have been different if there was texting, Facebook, WhatsApp? I think so. It’s so much easier to say what you think in 160 characters that might have been sent to the wrong person ‘by accident’.
(..)
Here’s a slogan for friendship for you: ‘A woman and a men being lovers
is a friendship-bomb.’

I let the bomb explode in his face.`,
        right:`In the end friendship isn’t a product, it’s destruction. A self-igniting friendship bomb. The crack in the seamless, happy, content, familiar, is
where true friendship reveals itself, but then boom! it goes up in the air.

I read about the terror of presence and think of the corny social network Hyves, where everything was covered in the vaseline filter of
innocence: Ich bin dabei!`
      },

      {
        left: `I’m absent. My chat function is turned off by default. My response time lies well over five seconds. I read everything, but the degree of my
interactivity is unpredictable. I won’t let myself be pushed about.

Now I hardly get any messages at all. Sometimes I take a tour of the networks, leaving a trace of hearts and smileys, so as to return to myself the glow of presence. It’s like I’m trying to make an energy saving bulb light up using a bike, I can see a shimmer of light in the distance, but my legs always get tired first.
`,

        right: `My phone sends me a notification: ‘Wer am meisten liebt, ist der Unterlegene und muss leiden.’

Translate.`     
      }
    ]
  },

  /* ===================================
     STORY 14
      Everyone my age seems to have a plan.
  =================================== */

  story14: {
    pages: [
      { leftTitle: "THE POST-DIGITAL CONDITION",
        left: `Almost two hundred years after Demons, it has become doctrine to find, be and stay true to yourself. No one really knows how this is accomplished, however. After all you are also expected to continually rise above yourself and reinvent yourself, again and again. We live in a performance society wherein you design your identity and play different roles in different contexts. Context collapse looms, as you act a role that doesn’t match your public at that particular moment, when for instance a photo of you partying surfaces on your boss’s timeline.
      `,

        right: `And if you can’t manage to act out the performance meticulously, like a magic trick, it’s your own fault, you are obviously incompetent. Being one’s own person so that no one will believe it? I would rather adopt the role of someone else, in the hope that someone, anyone, will believe that it is me.
In Sheila Heti’s novel How Should a Person Be? the main character, Sheila, laments: ‘You can admire anyone for being themselves. It’s hard not to, when everyone’s so good at it.

There’s one exception, one person who is not good at being themselves: Sheila herself. `      
      },
      {
        left: `Of course, we all think this: as I follow a shadow that vaguely resembles myself, people around me seem to sail through life with envious ease. How do they manage it? How do they stay themselves without any problems, while I have no idea who my own person is?
To answer the question set forth in the title of the novel, Sheila turns to the people around her: friends, boyfriends, artists, career coaches, therapists. She transcribes emails, records conversations, flips through the pages of books and makes an attempt to write. Who she is, how and what she should be, be it hairdresser, queen of blowjobs, playwright, wife or recreational drug user, she does not know.
`,
        right:  ` Adopting a role for yourself, like Pyotr put it, may on reflection be an adequate description of modern life. What is the self, after all? Nobody really knows. Self-help gurus claim it is becoming and manifold and at the same time it exists in its authentic form; it is both dependent and ideally autonomous. 
        You can never completely coincide with the self, never grasp it completely, but you can at least try to stay close to it. The self is a useful illusion – one talks about it as if it exists, and that’s really all one can say about it.
By extension, this applies to the rest of reality too. `
      },
      {
       left: ` Reality is reclining out of focus, it hides behind stories, images, interpretations, make-believe and perversion. ‘Reality’ is only one of the many contexts (and a boring one at that) in a world which is saturated with photos, videos, sounds, music, whispered, shouted and written words, language and signs, links, screens, buttons, interactive installations, acceleration and amnesia. In the post-digital condition it seems the world and reality irreversibly drift apart.
       `,
       right: `‘Post-digital’ doesn’t mean that the digital era is behind us. The concept heralds a new phase wherein the digital has become self-evident, hardly distinct from the ‘non-digital’. The digital turn has been accomplished, there’s no way back. You’ll just have to put up with it, just like you live with the neutrinos that rage, billions per second, through the material body which is yours.
      
       In the post-digital, reality has also become difficult to recognize, just like the self. At the same time, it can’t be avoided either. `
      },
      {
        left:`  It seems we are obsessed with reality, but before everything, the (social) media are already there, making an act of it, a story, an anecdote. In a comment on the Dutch poetry blog ooteoote, poet Maarten van der Graaff wrote the following reaction in a discussion that arose around one of his poems: ‘Even if I resist, the world in which I exist invades my language, even with only a slight cough, and that world, next to so many other and far worse things, can be mundane and exhibitionistic (...) This is no joke to me, nor some trendy influence, it is a phenomenon that drives me to despair sometimes.’
         `,
        right: `The world will always permeate the language of poets, but since the rise of the web, something has changed. There used to be a kind of delay in contact, and also it happened only by invitation – through the newspapers, TV, during dinners with friends, in the pub, at school or on the streets. `
      },
      {
        left: `Now that world is constantly available, at your fingertips, ready to be consumed in real time and acting intrusively when left unattended for too long. `,
        right:`The world reveals itself through the screen, like a party crasher who immediately starts overbearing the party. And from all these screens, from the traditional to the new, language can be heard. In another comment Van Der Graaff describes a snapshot of that world and how it entered his poem: In this case, sentences from a episode of MTV Made invade the intimate scene between two lovers. The trivial words speak to me of a world of desire and tragedy. For example, in the concluding scene of the episode, a boy says to a girl:

“I want you to feel free again.”` 
      },
      {
        left: `Perhaps it is a gesture of kindness but the girl doubts his intentions. She suspects he has a hidden agenda and says: 
        “what a good excuse.”

These are no trendy phrases to me. The imperative “play it cool” is pretty creepy if you think a bit about its implications.
Someone who always wants to play it cool, could look at everything they see in the world and say “what a good excuse”.`,
        right: `MTV Made is a reality show – the hybrid genre in which one never really knows what is ‘real’ or what has been scripted and in which the distinction between the two has become irrelevant. 
What’s more, in the case of MTV Made, ‘reality’ is played out by teenagers (people who by definition are not what they are to become). They are ‘made’ into something they are not themselves. The Wikipedia-page of the program reads like a poem: 
‘Selena is made into a surfer chick. / Richard is made into boyfriend material. / Abby is made into a hip hop dancer. / Christian is supposed to be made into a football player, but refuses to listen to his female coach and quits.’ And so on for another 280 lines, one for each episode.`

      }
    ]
  },

  /* ===================================
     STORY 15
      I keep checking whether they replied.
  =================================== */

  story15: {
    pages: [
      {
        leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `Since the internet time and space have changed. Everything is close, so nothing is close. Everything moves fast, so nothing lasts. More and more of life takes place in non-lieux – places that aren’t real places, places without history, places that can’t be pointed out on a map, which lack in identity and for ever hold you in transit, a commuter or transferring passenger.`,

        right: `Social media are non-lieux like that and that’s the reason why the cement holding connections between people together, holding friends together, would be crumbling. ‘Social media’ can’t be pointed out, can’t be traversed, there’s no landscape to longingly watch rushing by as you’re on your way there.`
      },

      {
        left: `It takes no time to get there and that shouldn’t be understood in a positive way, no, it rather signifies how time collapses, which makes all meaning disappear with a hush. Proximity means nothing anymore. And when proximity means nothing anymore, because everyone is always close, then time itself will become weightless, meaningless, because we never spend any time with anyone anymore. Who knows you your whole life? We rush from one friendship to the next with the same ease as we switch from one job to the next.`,

        right: `That’s what I read, sort of.`
      },

      {
        left: `My smartphone is in my hand. It is a space shared with dozens of people,
or whatever you want to call them. It is a school yard, panopticon, fence, hangout, campus, city center, house.

A kitchen table.

The professors pronounce their doom for us, sitting at the kitchen table. Camera on.`,

        right: `We’ve lost our ability to talk, we don’t know each other anymore, man has turned into an animal, while he was so productively working on his own civilization (ha ha). No one is able to keep his attention on a conversation for more than a minute anymore, is what they say. The smartphone is guilty, they say. The smartphone drives a wedge in the friendly treatment, in the truly friendly treatment, the treatment of true friends, not the phony connections that dress up in fancy (or ugly) words as old as the middle ages. The smartphone is smart to yield so much money, otherwise it would have been banned already a long time ago.`
      },
      {
        left: `I try to remember conversations I supposedly had before and now miss out on. I had the school yard, the city center, for a short while I even had a local hangout, and the friend-of-the-house-house. There was talking and eating, drinking, dancing and kissing. There were jokes being made: word jokes, bad jokes, inside jokes. What conversations were left behind there, which got lost?`,

        right: `I can’t remember and I don’t have to. It is a well-known fact that the conversation we are mourning over is the conversation at the kitchen table, where everyone tells how their day went, one by one. A stringent, although not necessarily wide-spread norm, the holy norm of the higher middle class, a WASP-like utopia born in the nuclear family, one that I know of only through American TV-shows.`
      }
    ]
  },

  /* ===================================
     STORY 16
      Taking a break makes me feel unproductive.
  =================================== */

  story16: {
    pages: [
      { leftTitle: "SHADOWBOOK",
        left: `April 7, 2015 

Some people aren’t good at learning, I’m not good at working, I said. At that time I didn’t understand that order effectuates freedom. I still had to learn how to create order, while showing off, saying I wasn’t any good at working. You should never show off with whatever you’re no good at. Or whatever you don’t have. People who boast about their poorness, poor people who. Poorness doesn’t make you rich, but unhappy.
  The repetition of the workingman. You think you’re trapped in repetition. Trapped, though, is the one who believes in the poorness of freedom – `,

        right: `no, the freedom of poorness.

It’s like this: You are supposed to conform to society’s expectations out of free will. That can be deemed problematic,or you could just do it. Do it goddamn it, act like you have a free will. Then you are free and able to do as you please, but that which made you free – meaninglessness – deprives freedom of its meaning.`
      },

      {
        left: `I once thought: to be famous at 27, or goddamn it, have a child at 27, welcome a civil life at 27. Being dead and living on. Then you turn 27 and think nothing. Repetition becomes necessity.

Now
..
.
.
Reveal the secret.
Cave beast no cave.`,

        right: `3 hrs 
Lights off, spot on. In your head. Then the night dissolves into factors. An exploding sun. Faces and their riddles, forgotten names, tasks, to-do’s, toodooloos.

Say I find an envelope with a 100 notes of a 100 euros. What could be a situation in which that happens? A shoot-out, the pursuee loses an envelope from his backpack. No, you’ll get shot yourself. By the side of the road, in the grass? A body in the ditch. If you keep it, your life won’t be certain.
Money laundering, buying real estate. You know you’d bring it to the police. You used to think you wouldn’t, but you would. What do rewards do these days?`
      },
      {
        left: `100×100 euros changes everything. But realities are slow and indescribably detailed.

3 hrs 
Every living creature in this world dies alone. Repeat X times. I thought: ‘All creatures die alone.’ Who cares? Well, ‘every’ surely is something different from ‘all’. Every creature, that’s them, one for one. ‘All’ means: who cares who they are. And they live, apparently, every living creature lives in itself, they are living creatures that die, which is worse than all creatures, dead or alive. 
`,
        right: `In this world – we can skip that, in my opinion, because outside of this world we don’t know a thing. This world, our world, the world of Our Father, but without him. Alright just leave it, so we don’t need to argue about aliens, or the dead, or zombies, or gods. It would only impair the discussion.
Whether it’s true I don’t know of course. What do we know about all creatures, every creature in this world? Sometimes I imagine that scientists will discover that plants have feelings, or to be more precise: feel pain.
Some animals can feel pain, we know that much: mammals, and other species with complex nervous systems. Who cares.But what if all living creatures (the dandelions and the apple trees and the
 `
      },
      {
        left: `blades of grass and broccoli, potatoes, and so on and so on), if all that lives can feel pain, in other words, is in pain? Add up the numbers. Can humanity, can every living creature in this world live, knowing all the pain they inflict on the trees and the plants, on vegetables and flowers? It would increase the amount of pain in the world with the power of a billion-billion-trillion. Wouldn’t we collectively impeach ourselves and just call it a day? Or would we think: we all die alone anyway. My zombie called: ‘When I died, there was no one around to see it. I died all alone. It’s fine.’
        `,
        right:`3 hrs 
I lie in bed, a magnet: the sun pushes me down and up in one go. Or is it dark already and is gravity breathing? The mattress vibrates beneath my body; the vibration lifts me up. But the air above me is heavy and doesn’t want me. It’s gravity alright, too light and too heavy at the same time. The same goes for my eyelids. You need to keep the lid on, don’t squeeze, but ease. There’s a pulley on my eyelid, it starts to move on the vibrations of gravitational forces. Beneath me, glistening listicles.`
      },
      {
        left: `Now it’s the ears that vibrate, but because I want them to. I want to hear. Footsteps in the hallway, one after the other, one in front of the other, step, step, don’t stop, it’s kitty cat. As long as I’m not dreaming it will be the cat and not a zombie. A living cat vibrated into being by my ears; it walks across the hallway, paw by paw, I hear how she pushes the door open with her head, winds around it into the room, stops, braces herself. Then the hearing stops and I start feeling. Paws on my body, she pushes me down, into the mattress. Steps of paws. The magnet turns and sucks itself onto me. The weight of a living creature, or I don’t know, she’s dead, the kitty cat. She died alone, but as long as you’re not a zombie, you’re alive.
`,
        right:`5 hrs 
Trying very hard not to think of the other ones. Not to think at all. Of course, I still think, but not of the deceased at least. Name all the names of all the friends of your children – no, the children of your friends. Peeta, Teddy, Peeta, Teddy, Dan, no Stan, twice Luke. Name the names of the pets of the children of your friends. Teddy again. Teddy, Teddy, Teddy. Bamse. I follow Bamse’s steps on my body, she’s trying so hard. Where did Teddy come from? Pets, children, because further back: Bamse. The door closes, the little head, the step of the paw in the hallway, the magnet, the sun. It’s correct.
`
      },
      {
        left: `Then I see a someone, who is it? What’s he doing here? There are no steps to follow back. It’s Aaron, he’s drinking and he says: I accept chaos, because acceptation means neutralization. The joy! Logic breached itself, it means sleep is nigh. I keep calm and look at my subconsciousness. I enjoy the sight of it. There they are, my subconsciousness and me, both existing at the same time, and mutually exclusive too.
`,
        right:`
        
        
          The sun dies in the shadow.`
        }
    ]
  },

  /* ===================================
     STORY 17
      I discovered a members-only online community.
  =================================== */

  story17: {
    pages: [
      { leftTitle: "A Small Organic Banana: Phonophilia in 12 Scenes",
        left: `1. 
‘The Big Dipper!’
With one hand he let go of the wheel of his bike and he pushed his index finger into the sky above. ‘Your phone number resembles the Big Dipper!’
I hadn’t the faintest idea what the Big Dipper looked like, but hey, I was sixteen, it was 4am on a Saturday night and the boy I was riding home with compared my phone number to a constellation of stars. It was almost the same as reciting a love poem.
I can’t remember whether he ever called me but since that moment I do recognize the Big Dipper without hesitation. 1-9-6-4-8.
`,

        right: `2.
This was a time when phone numbers consisted of just five digits (in the villages surrounding my home town they even had just four), which you learned by heart like a mantra. Whispering the numbers to yourself seemed to bring the boy closer, as if he came to life by your breath. Now I don’t even know my lover’s phone number by heart. Sometimes I start to practice, just in case of emergencies, trying to make it into a little song like I used to. But emergencies are too rare an occurrence to actually remember the sequence.
I’m not nostalgic when it comes to phone numbers, not even when I think about the romantic practices that will never take place again.`
      },

      {
        left: `Like the other guy who went through dozens of pages of the Culemborg phone book, trying to find my number. We were registered under my mother’s name, which he didn’t know. He did know my address, so he traced line after line, page after tissue paper page, until he found it. And could call me.
That was twenty years ago and everything about the situation has changed. Not too long ago, you could say: just go online and type the person’s address in a digital phone book and there it is, that is the number you are looking for. But who uses a digital phone book? Who even has a landline phone that is registered in such a database? Who even has a landline, period? And why would you want to look up a phone number anyway? It’s awfully `,

        right: `obtrusive to just go and call a girl, why don’t you just add her on Facebook and start a chat?
      
  `
      },
      {
        left:`3. 
The other person is so close, a few clicks and there he is, that the game of longing and seduction is lost. That is, at least, what the philosophers say. Byung-Chul Han describes our time as being characterized by a constant availability of everything and everyone: ‘Unmediated enjoyment, which admits no imaginative or narrative detour, is pornographic.’ A boy who traces the Big Dipper in the starry night so as to remember your phone number – that’s the real thing. Chatting away on Facebook while scrolling through hundreds of pictures – degeneration.
Surely, desire in the age of Facebook can just as soon take on the guise of obsession, which might then from one day to another, through overstimulation and`,
        right:`and unending nourishment, turn into immediate boredom. There is no quest anymore, no fear of the other not knowing who you are, no absence. The other is always within arm’s reach, ready to be scrutinized from every possible angle – you can read the articles he reads, listen to the music he listens to, get to know the people he knows.The distance to the object of desire has never been so short and that’s precisely why true love and lust diminish. In her sociology of love, Why Love Hurts, Eva Illouz describes the feelings one might get from a Facebook-chat as fictional, since there has never been a ‘real’ interaction. Moreover, the person on the other side is ‘virtual’ and in the end remains ‘absent’ and ‘non-existent’, and therefore somewhat
         `
      },
      {
        left:`phantasmagorical.
For there to be something like ‘true love’ distance is required, says Han, something you cannot grasp, cannot see, something that makes you sense what the other is, namely: an other. ‘Not enjoyment in real time, but imaginative preludes and postludes, temporal deferrals, deepen pleasure and desire.’ Such imagination however, is fading, and so-called image culture is to blame. All of the pictures, emojis, videos; they’re in your face, digitally produced, and therefore literally without a negative. This genre, Han writes, ‘belongs to the order of liking, not loving’.
`,
        right:`4.
Drawing the Big Dipper in the night sky, isn’t that the ultimate image –wordless, loaded, a composition of light and darkness – the last thing to compare to a love poem? Can we even keep up the difference between the ‘real’ and online? Medium and reality have become so intertwined on all levels – whether it’s language, perception, our senses – that divorcing the two is a fiction in itself, more fictional, I’d say, than feelings aroused by a virtual person.
The world is constantly shifting on all these levels, is what the protagonist from Ben Lerner’s novel 10:04 would say.For him, the city has already been drenched in an extra layer of meaning for years, a layer that originates in his smartphone. `
      },
      {
        left:`He states rather matter-of-factly: ‘As I read I experienced what was becoming a familiar sensation as the world was rearranging itself around me while I processed words from a liquid-crystal display.’ Messages about love, suffering, life and death reach you through this blue-lighted screen, but that doesn’t make them less ‘real’ than a rendezvous arranged without using a device.
Those messages are read, first and foremost, because whoever would call anybody anymore? In that sense the world is built up more and more from language, rather than from images.`,
        right:`5. 
A couple of years ago, I spent a summer on my iPhone, which through various social media brought to me the object of my desire. My coincidental geographical location didn’t matter. The iPhone was glued to my hand, even if I crossed the border. At an ever-increasing pace I exchanged messages with J., on Twitter, on Last.fm – a website for keeping track of the music that you listen to – and Facebook, text message, WhatsApp, and, for months on end, via the digital Scrabble app Wordfeud.
How does something like that start? Well, you follow each other on Twitter and read along as the other’s life unfolds on your timeline. A funny comment is followed by a direct message, you give a clever riposte,`
      },
      {
        left:`you Google one another, you read up on him so to speak, start to write just in keywords so as to get one more reaction, the messages shorten instead of lengthen, and within a few weeks a construction of idiomatic words, sentences, allusions, written sighs and dots is erected. Would philosophers such as Han and Illouz ever have experienced such a truly mediatized love affair?
`,
        right:`6. 
I’ve never been good on the phone. Calling a boy?! Forget about it. Fortunately the smartphone is a computer that happens to have a call function. Chatting is more important, whether it’s through WhatsApp, Facebook or Twitter.
In that way the phone is still a junction that makes love possible, as it’s always been. It can even become the personification of the loved one, with all the pain that entails. The landline at times could seem like a hostile entity, not ringing as it was, while the boy had done so much as compare your phone number to the Big Dipper. 
`
      },
      {
        left:`The plump appliance that was shared with family or housemates was located in a cold hallway and its line was always too short. You’d press the earpiece, which to be honest was of grotesque proportion, to your ear but the harder you pressed, the longer the distance between you and him seemed to become.
In his 1930 play La voix humaine, Jean Cocteau tells the story of a woman receiving a break-up call: on the other side of the line a man puts an end to their relationship. I always associated those kinds of impersonal ways to break up with the cell phone, but apparently that is not correct. The cell phone does seem to make the humiliation worse, because there is the option to use nothing more than a text message.`,
        right:`To the woman on stage the distance produced by the phone call is enough of a humiliation. She longs for physical interaction: ‘You used to see each other … One look could make everything alright, but with this device what’s gone is gone.’ Slowly, she wraps the phone line around her neck.`
      },
      {
        left:`7. The telephone has always brought pleasure, too. The Hungarian writer from the interbellum period, Dezső Kosztolányi, describes the morning ritual of his marvelous hero Kornél Esti: ‘In the morning when he woke up Esti had the telephone brought to him in bed. He put it by his pillow, under his warm quilt, like other people put the cat. He liked that electric animal.’
The electric animal in Esti’s bed is a landline, of course. The smartphone has even more going for it to become a lover itself; it’s always there with you, it lies in bed on the pillow besides you,`,
        right:`it nestles in your pocket, ready to vibrate, right next to the loins. It’s like a child for whom you develop a sixth sense, you keep track of it from the corner of your eye and when it drifts off out of sight you follow up on all the regular spots to find it again, quickly.
Yes, it is like an animal that is caressed, that is nourished, an electric animal that you turn about in your hand, just to feel its contours and the possibilities that are contained within it.`
      },
      {
        left:`8. 
Telephonic love rises to a peak in Spike Jonze’s film Her. Theodore develops a truthful romantic engagement with his operating system Samantha. This is not a dystopian movie (at least not to me) – rather it shows that love for a system that has all the characteristics of a human being, except for physicality, is human love. Who would ever dare to call Theodore’s feelings fictitious? And the relationship with Samantha as ‘virtual’, ‘absent’ or ‘non-existent’? Her tells us about programmatic love.`,
        right:`The first time that I felt my phone turn into a substitute for the one I loved, or rather turn into the centrifugal point of my desire, was with K. I met him at a party, stayed the night in his apartment in the middle of town, and spent the following days terrified that I would stumble into him unprepared, or, even worse, that I would never see him again. I didn’t have his phone number; something like social media was still budding somewhere on the web that required calling in through a landline. After a couple of days living in the negative, to paraphrase Han, I wrote him a letter. ‘I’m terrified of stumbling into you unprepared, or, even worse, of never seeing you again.’ I signed it with my mobile number, left it in his postbox and began waiting.`
      },
      {
        left:`The mobile phone I owned back then, eight years before my iPhone-driven summer of lust, had a two-color screen and enough memory to store five text messages. I copied some of the messages that K. sent me in a text file that over the course of the years has disappeared in the quicksand of my hard disk. I can’t remember the words, although language was all we had. The most important were the punctuation marks, the difference between one, two and three dots. K. was the one who taught me how to desire in 160 signs. We only met two or three times after that night, but it didn’t matter. My phone was K. I liked the electric animal.
`,
        right:`9. 
Complaining about new technologies has always happened. Already in 1900 the Dutch writer Louis Couperus, in his novel The Hidden Force, had Eva complain about how the telephone killed all the fun: ‘people no longer saw each other, they no longer needed to dress up or get out the carriage, since they chatted on the telephone, in sarong and linen jacket, and almost without moving’.
A new technology takes away another scrap of our humanity, until there is nothing left. We don’t even need to dress up – see how civilization erodes! Another more tragic example comes from the story ‘The Sandman’ by E.T.A. Hoffmann, which is from 1816. Nathaniel falls in love with Olimpia, whom he sees only from far away.`
      },
      {
        left:`What these stories tell us is that technology which becomes too human makes us less human ourselves. But what if Nathaniel would have tried to talk to Olimpia sooner? Wouldn’t he be able to continue feeling a deep, truthful love for her? Isn’t it the closing of the border between the technological and the human, between distance and nearness, between death and love, which finally results in the downfall of Nathaniel? Whoever saw Her has to admit that such borders are more porous than we might have previously thought. By the way, their programmatic love doesn’t end well either. Seduction and desire, only rarely do they get a happy ending. Technology has nothing to do with that.
`,
        right:`10. 
Am I another pathetic nutcase if I describe my phone as the substitute of my lover? I don’t think so. Technology has always been inextricably connected to humans and human relationships. That is not to say that it always leads to some kind of progression. As Ben Lerner puts it, something happens in the balance of things which makes the world rearrange itself. The device in your hand, against your thigh, on your breast and in your purse is an integrated part of your being. Sure, it’s a machine, a robot, but to quote Nathan Jurgenson, ‘it is still deeply part of a network of blood;`
      },
      {
        left:`an embodied, intimate, fleshy portal that penetrates into one’s mind, into endless information, into other people’.
Embodied, intimate, fleshy: might the smartphone channel desire and pleasure after all, let phonophilia bloom? Isn’t it possible that the wordiness of mobile communication, the ongoing practice in the use of the written word, turns out to be precisely the savior of the game of seduction? My summer of iPhone lust made me realize that real time pleasure can actually transcend the genre of ‘to like’. Whereas K. and I had played checkers, the game that started with J. took on the complexity of chess. The transition from text message to Twitter meant a transition from 160 to 140 signs, from paid to free, from five messages each time to fifty.
`,
        right:`LLAMA. LEGS. STIPULATE.

By playing the game – the one of Scrabble and the one of the direct message – we taught each other the art of seduction, I can’t call it anything else.
Or, maybe. The art of titillation.`
      },
      {
        left:`11. 
Smartphone sex doesn’t have a lot to do with porn or webcam sex. The latter is a matter of imagery, the former of language. In the imagery of webcam sex there is no negative, as Han would have it, everything is exposure, pornography. In direct message sex everything is language, everything is dots, everything is wordy sighs and groans, everything, everything.
‘For a year already I hadn’t had any telephone sex,’ writes Arnon Grunberg in a column. ‘I texted my girlfriend: “Shall we have some telephone sex? Tomorrow or tonight?”’`,
        right:`She’s fine with it, but it won’t take off. ‘After a while she said: “Hold on, I will get a banana.” I heard her go down the stairs, opening and shutting cupboards. “What kind of banana is it?” I asked. “A small, organic banana.”’
This makes me laugh. Whoever would think of calling in the first place? Try to imagine however that your lover sent you a message, a written one, through the private channel of a public microblogging service: ‘A small, organic banana.’ Doesn’t it sound like poetry, the poetry of lust?
12. Love is, as Han says, seeing the other as other. But also: seeing the otherness in what the rest of the world deems merely normal.`
      },
       {
        left:`My phonophilia romances all ended badly. I was left with dozens of messages and broken off Scrabble games. I misunderstood the words, I didn’t know how to play the game at the top level. Language can be dangerous. Like love, like a love poem.
`
      }
    ]
  },

  /* ===================================
     STORY 18
      I chose to stay home, then regretted it.
  =================================== */

  story18: {
    pages: [
      {leftTitle: "SUBLIMINALITATIONS",
        left: `The daydream is repetitive like a gif. Also, it is sublimation. It creates a parallel world in which you simultaneously live another life. Isn’t that a pretty way to ensure immortality? Sublimation means that the daydream strikes a balance between rationality and emotionality. There you have me: someone who rationalizes their emotions away into a daydream, always away, always repeating. Sublimation is my middle name.`,

        right: `The architecture of the dome instigates certain mechanisms of behavior: daydreaming, repetitive movements, humming the same song over and over. It is all self-contained. It never leaves the feedback loop of me talking to the ghost of you and onwards, backwards to me again. When the loop turns outwards, from the center of the dome to its edges, beyond the position of the camera, other mechanisms appear; tweaks, sweet little playful ways to go about things. Social steganography, the digital variation on Poe’s purloined letter. Teenagers who share YouTube videos with covert messages that others, parents or teachers, don’t understand. Me sharing book covers and photos of pages, quotes and blurbs`
      },

      {
        left: `(I share them for you, not with you, as much as I would wish to do so). Instead of keeping a secret, the secret is hidden in plain sight, packed up in an update and posted for everyone to see. All in the hope that the other is able to decipher the message. Whether they can, is the uncertainty that comes with cover.

Not everyone understands the post, thank heavens, they’re not supposed to! Whether it’s a song, a poem, a witticism or a phrase, they don’t know that they don’t understand, that they miss out on something. `,

        right: `It’s always also just a song, poem, witticism or phrase. It’s encryption in public. Sure, this would count as an adaptation of behavior, but in a highly individual way. I like that this sharing has nothing to do with the accumulation of meaningful data about me. Nothing will be done with my highbrow literary references, let alone with the references whose meaning is hidden for everyone but me and, hopefully, him. You are the only one to understand.
The form that captures such sublimation most significantly now is the subtweet. We need to talk about the subtweet. The subtweet is like a literary manifestation of sublimation on Twitter, where ‘literary’ is meant as: double-edged, ambiguous, complex.`
      },
      {
        left: `A way of going public with a message that keeps its most important meaning hidden in plain sight. ‘Sub’ of course means multiple things: something is below the surface of used words or images or references, and it is there that the true meaning of what is being shared is to be found. You say something right before the all-seeing eye, but it’s a performance meant for the in-crowd, maybe even just solely for your private eye itself, for him. When it comes to the subtweet this hidden meaning is mostly negative, because, let’s be honest, the subtweet usually hits below the belt, is directed at someone who’s on the receiving end, someone who’s being set back. Someone is being set back publicly, but you can’t blame the one doing it because it all
`,
        
        right:` happens under cover.But perhaps the subtweet isn’t only directed at someone who’s at the receiving end, the one who sent it might be on the receiving end just as well. I may want to be on the receiving end myself, on his receiving end. And to make that happen, to make myself available for his receiving end, I put him on my receiving end first. I talk to him without talking to him and pray that he hears what I say. I hope that he who’s on the receiving end of my subtweet cracks the code on first sight and knows that the message is for him.`
      },
      {
        left:`The subtweet as an act of love. It can happen.

The subtweet stands in a tradition of secrecy, of stealthy signs and meaningful glances and everything that has to do with seduction and desire, with daydreaming and flirting. It stands in a romantic tradition of one-way traffic that is not so much out to get an answer – although, sure, yes, please – but would give an arm just to be heard and understood, just to reach the intended receiver, all the while hiding in plain sight. Still, you are (I am) protected from the backlash of your (my) own actions.

The subtweet, act of love, is a compliment.`,
        right:`Repetition is the mark of both the lover-at-a-distance and of those who live in exile (both are me, not you). They (I) feed off of a sublimated emotional reliving of a past or hoped-for future that can have a physical manifestation, but mainly exists in the head as a mental phantasy, also known as the daydream. Did I say love-at-a-distance? If it is love, it is love for myself, which indeed travels a long distance, bouncing back and forth in the dome, traveling through other eyes before returning back to me, gazing at myself, pleased and pleasantly.
        `
      },
      {
        left:`Constant repetition might look like a drag, but it is what characterizes our concrete lives. Although that’s not the point. Repetition is also repetition of that which is given in a human life. You’re never a new person with a new life, you always start out or end up in a place that already exists, with something, in other words, that has to be repeated. `,
        right:`And at the same time the repetition of a given is also the first step towards something new. Or well, not the first step – there’s never a first step – but through repetition minimal shifts can occur and precisely those shifts make change possible. Not every change happens with a leap, sometimes it’s rather a matter of repeating the same movements over and over again, without seeing how they change, minimally.

I don’t know if I believe those words. The reflection that occurs through the eye, through the camera, that creates the distance to yourself which allows you to watch yourself as if you were an object –`
      },
      {
        left:`in the end, an impossibility – may seem to be the first step towards something like self-realization, but the step immediately comes to a halt. It’s a step, so to speak, that never turns into a leap. Maybe we (I) don’t want it to. We start to notice possibilities unfolding themselves in the repeated gestures but we do not take action, since keeping possibilities open is sometimes more beautiful than having to deal with a possibility-come-real. It would in effect lose its quality of the possible, we would have traded in excitement for the boringness of reality.
My personal, sublimated panopticon doesn’t cause fear or vertigo but rather excitement, maybe breathlessness, but only as long as it’s held out in the realm of the possible.`,
        right:` The daydream or the phantasy that shows itself through actions performed for an imaginary camera is a way to hold on to the movement made in the direction of a leap, precisely because the one who’s watching is no god, and also not necessarily someone who befits you, but rather someone, just anyone who gives you a feeling of affirmation, who gives a fuck.

I took distance, I glanced in the abyss, and there you have me, breathless and excited. The leap is yet to come (never to come); for now I move ever so little, quietly, and repetitively.`
      }
    ]
  },

  /* ===================================
     STORY 19
      I compare my ordinary days to their highlights.
  =================================== */

  story19: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `Idea: a plug-in or app called ‘Ranking Your Friends’, which based on your social networks puts all your friends in order, 
the order of importance, status, seniority, whatever you wish.

Undoubtedly such a thing exists already. I once saw a Facebook app that visualized the mutual relationships of all your connections and, oh, how great it felt when it turned out that for one of my friends (10) I was in the center of everything.

It exists, no matter what. `,

        right: `The algorithmic ordering of the feed as you see it when you’re logged in puts your friends in order all the time.

That’s nothing more than the result of the game ‘Ranking Your Friends’, a game that has everyone hooked and which we keep playing over and over. Who do you see, who don’t you see? Every action is a move in the game, whether you want to play or not. The algorithm don’t lie.
In this way, the most successful friends turn into the least forgettable ones. Although, when you’re a nobody in real life – someone whom no one will think of by themselves – then at least online you can keep the memory of yourself alive.
`},

      {
        left: `I’ve heard say that ‘there is status updates, but no friendship updates.’ I didn’t immediately understand whether it referred to status
updates put on Facebook or updates in your actual status – your salary and your prestige and everything that tags along: the social circles you move in, jokes you make, what you eat, where you go out – that leave your friends hanging. The friends don’t update along but are left behind. Update into obsolescence. 

‘Sorry, drinks are calling.’`,

        right: `Maybe there’s no difference. If a status is updated ‘in real life’, you can see it doing the same on the social networks: the meter starts to
count, first a few are added, then handfuls, dozens, hundreds at once. In this violence of the masses the old friendships are rendered invisible, they will always succumb to those with greater status.

This other sort of status update can just as well be regarded as a friend update. People need to be tagged in pictures, a little box circumscribing their faces.
`
      }
    ]
  },

  /* ===================================
     STORY 20
      I don’t know whether they forgot to invite me.
  =================================== */

  story20: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `A friend is someone whom you want to treat as a friend, that’s about all one can say about it. Tautological definitions are a sign that nothing ever really changes and this one indeed sounds like it’s coming straight out of Aristotle. ‘Virtuous is what a virtuous person would do, given your situation.’ A friend is someone whom you treat as a friend.`,

        right: `Still, tautological definitions are in themselves good definitions. They function; they immediately conjure up what that might be, who that would be. And they can’t be reversed. A beneficial situation doesn’t turn someone into a virtuous person; someone who is friendly with you isn’t by definition a friend.
        
        The follow-up question must be: how do you know whether you want to treat someone as a friend? What does the friendly treatment convey? This expediently leads to the issue of the demarcation criterion, as is usually the case with ‘What?’-questions.`
      },

      {
        left: `The demarcation criterion I’ve used the most – although I must admit that the last time I needed it lies far away in the past, so far away
that the corny joke comes back to me: ‘the last time I had sex the sax was still hot’ – anyway, this particular demarcation criterion was to be employed as follows. Imagine this sex/sax leads to conception, then what do you do? Very rarely have I thought: let it come, we can handle this; more often I thought: let’s get rid of it, we’ll survive. If panic flew through my chest, I knew well enough. Leave and never look back.`,

        right: `Sex doesn’t necessarily lead to friendship. What is friendship’s demarcation criterion? I think it’s this. Imagine the doorbell rings in
the middle of the night and the person who’s ringing needs you. What do you do? No – what do you think? You treat as a friend those who are allowed to ring your doorbell in the middle of the night.

If I try to reverse this scenario, I begin to doubt; whose doorbell would I dare to ring? The demarcation criterion isn’t reversible either.`
      },
      {
        left: `What I don’t believe in is this: the number 150 that is supposed to be the natural maximum number of friends. This number is – no surprises there – based on ideas about prehistory and hunter-gatherers, and would apparently be applicable without any problem whatsoever to neighborhoods, schools, Facebook feeds, weddings.

How does it help me to know the size of the groups in which our forefathers moved across the steppes? I want to know how I can prevent
loneliness from entering right now, entering me through the open window, through my phone, from the depths of my memory, prying from the piles of books and magazines around me.`,

        right: `I’ve counted them. They amount to forty, rounded up. Of this forty there are five who I am sure would count me, if they counted. Of the other thirty-five there must be ten who would at least consider me.

The rest I consider to be my collection of personal favorites. No one has to know who they are. On good days they are a bonus, on most days they provide me with the sadness of non-mutual indifference. I imagine that you get one friend every year and then one friend less every year. When you reach eighty, you die.
`
      },
      {
        left: `Slogans for friendship. Here’s one, for or against: 

‘Two powerful men being friends is an inevitability. 

Two powerful women being friends is a conspiracy.`,
        right: `What this slogan writer doesn’t understand is that friendships are always a conspiracy, whether they are between men or between women. We swear loyalty to each other, with blood and spit and our pinkies hooked.
Nothing is more delightful than to be part of a conspiracy. 

As soon as you’re kicked out of the union you’ll know why. It will be like sitting in a room with noises drifting in from outside, but only hearing one side of the conversation: ‘Running a little late, don’t wait for me.’`
      },
      {
        left: `It is said that women talk and men do stuff together. Whether this is true I don’t know. I have talked a lot with friends and girlfriends, but
rarely without doing something at the same time. Usually drinking beer or eating, but still.

Doing stuff, that means doing something which elongates time. A dinner has a certain duration and when you eat dinner together, you will have spent a part of the day together. Talking also takes time, but if there’s nothing to measure the time by except for the words that fall out of your mouths and disappear again immediately, nothing will ever solidify.
`,
        right: `I’ve always thought it was strange when grown-ups talk about ‘my best friend’. That was a thing in primary school; in some cases it was a tool for negotiating. In secondary school the best friend was elementary for survival. But continuing on with ‘best friend’ after twenty, twenty-five is sad somehow. Why? Am I perhaps just jealous because I wanted to be that person, am I disappointed because someone else turns out to be more important than me? Is there actually nothing I want more than for someone to point me out and say: ‘that one over there, that’s my best friend.’ Or is it because I don’t have a ‘best friend’ anymore myself since I’ve decided that ‘best friend’ is a childish, claiming, hurting, morally doubtful hierarchical title?`
      },
      {
        left: `Is it because I’m reminded of my own best friends, that chain of ladymaids, those I never see again, whom I have shed like feathers, or with whom I have fallen out of grace myself without ever knowing why? Or is it truly because the epithet of ‘my best friend’ echoes the hit parade? The figure of ‘the best’ automatically casts a shadow behind itself on all the lesser ones, and I think that all people are equal. Except perhaps myIt is said that since Facebook the term ‘friend’ is subject to inflation. Another completely nonsensical belief based on nothing. Like anyone really thinks that a Facebook-friend is a friend, a friend according to the demarcation criterion, however you define that.
`,
        right: `It’s hubbub, just like the idea that 150 is the natural maximum to the amount of people that you can tolerate around you. ‘Friend’ is a word as strong as an oak, with roots going way back down to the middle ages. Just like the word ‘like’. It will survive a little thumb, really, those
words don’t need our protection at all. Opening a Facebook or Twitter account might be seen as a life changing event, by the way. 
        
How many friends do you lose and how many do you gain? More than two, I reckon, plus and minus.`
      },
      {
        left: `More than half my life ago I met Anna. I was one grade ahead of her, but she transferred from another level and stayed back for a year, so she was one year my senior. Older and even more skinny. She rolled her cigarettes (like me) and hated gym class – I had managed to get a leave of absence (something concerning a weak spine), she just wouldn’t do what she didn’t like.`,
        right: `In spring and in summer – and spring started March 21st, summer ended September 21st, the school was very strict on those things – our classes joined together for gymnastics on the grass field next to the school. The first couple of times we took on the role of referee, dragged around cones, or hung around the sand pit where our classmates did long jumps, taking down the meters and centimeters. After a couple of weeks we didn’t bother anymore and stayed in the school yard during gym hour instead. We rolled our fags, listened to music on our walkmen and talked boys. We dug each other to the point of love. We didn’t really care about the boys. But just like those boys I had a crush on, and who still sometimes visit me in my dreams, Anna has become my weak spot for all time.`
      }
    ]
  },

  /* ===================================
     STORY 21
      Someone else was chosen for the project.
  =================================== */

  story21: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `The friends don’t update along but are left behind. Update into obsolescence.

‘Sorry, drinks are calling.’

`,

        right: `Maybe there’s no difference. If a status is updated ‘in real life’, you can see it doing the same on the social networks: the meter starts to
count, first a few are added, then handfuls, dozens, hundreds at once. In this violence of the masses the old friendships are rendered invisible, they will always succumb to those with greater status.

This other sort of status update can just as well be regarded as a friend update. People need to be tagged in pictures, a little box
circumscribing their faces. On Twitter: the reply, the favorite, the retweet. `
      },

      {
        left: `(...)By the way, don’t expect this familiarity to be heartfelt, the first name treatment is automated, as we all know. So please, just automate
your own smile as well if it doesn’t come naturally, and your good-spirited greeting too. And in case you don’t feel like it, don’t be
surprised if you die alone, zero (0) friends, found rotting and foul-smelling in your dirty apartment after a week or two.

Isn’t that how friendship is threatened, rather than by an inflation in words? 
`,

        right: `The first time I heard gossiping I must have been around seven years old. I was sitting in the municipal pool with two of my class mates. One said: ‘Kelly’s nails are so ugly, did you see?’ I was stupefied, I never could have thought you could do something like that with language. (Of course I didn’t think that, but I can’t describe it another way.) Saying something about someone who wasn’t there, and not just something like ‘I played with Kelly’ or ‘Kelly’s coming over’ or ‘Tomorrow’s Kelly’s birthday’ or – and this would’ve been close, but still factual – ‘Kelly till believes in Santa Claus’, no, not a statement that informs you of something, but a remark like a poke in your ribs, a remark that set things moving.`
      },
      {
        left: ` Moving within me, because now I had to answer and not just like that, not just like ‘yeah I know’ or ‘you got a present?’ or even ‘ha ha, I don’t!’, no, something flushed through those words, something that I might as well call morality. Whatever I’d say, it would establish an alliance: for or against Kelly. And with that: for or against the gossiper. So I said nothing, but listened to my other classmate who answered: ‘Yeah, gross, her nails are so ugly.’
`,
        right:`Josh was my best friend. Evidently I was secretly in love with him. I didn’t dare tell him because my greatest fear was to get turned down.
Would it have been different if there was texting, Facebook, WhatsApp? I think so. It’s so much easier to say what you think in 160 characters that might have been sent to the wrong person ‘by accident’.
`
      },
      {
        left: `At times my crush on Josh passed – quite often it did actually, because as a teenager I was in love with many people. I kept dreaming about him until years later, long after we didn’t meet up anymore. I dreamt everything turned out right.

Then I ran into him. I was well on my way to forget him, so when I saw him I said, as if it hadn’t taken me half a dozen years to get there: ‘I used to be so much in love with you, I was convinced you were the love of my life.’ He said: ‘Same. Me too.’`,
        right: `Here’s a slogan for friendship for you: ‘A woman and a men being lovers is a friendship-bomb.’

I let the bomb explode in his face.
In the end friendship isn’t a product, it’s destruction. A self-igniting friendship bomb. The crack in the seamless, happy, content, familiar, is
where true friendship reveals itself, but then boom! it goes up in the air.

I read about the terror of presence and think of the corny social network Hyves, where everything was covered in the vaseline filter of
innocence: Ich bin dabei!`
      },
      {
        left: `I’m absent. My chat function is turned off by default. My response time lies well over five seconds. I read everything, but the degree of my
interactivity is unpredictable. I won’t let myself be pushed about.

Now I hardly get any messages at all. Sometimes I take a tour of the networks, leaving a trace of hearts and smileys, so as to return to
myself the glow of presence. It’s like I’m trying to make an energy saving bulb light up using a bike, I can see a shimmer of light in the
distance, but my legs always get tired first.`,
        right:`My phone sends me a notification: ‘Wer am meisten liebt, ist der Unterlegene und muss leiden.’

      Translate.`
      }
    ]
  },

  /* ===================================
     STORY 22
      I wanted to be invited, not necessarily to go.
  =================================== */

  story22: {
    pages: [
      {leftTitle: "SUBLIMINALITATIONS",
        left: `The daydream is repetitive like a gif. Also, it is sublimation. It creates a parallel world in which you simultaneously live another life. Isn’t that a pretty way to ensure immortality? Sublimation means that the daydream strikes a balance between rationality and emotionality. There you have me: someone who rationalizes their emotions away into a daydream, always away, always repeating. Sublimation is my middle name.`,

        right: `The architecture of the dome instigates certain mechanisms of behavior: daydreaming, repetitive movements, humming the same song over and over. It is all self-contained. It never leaves the feedback loop of me talking to the ghost of you and onwards, backwards to me again. When the loop turns outwards, from the center of the dome to its edges, beyond the position of the camera, other mechanisms appear; tweaks, sweet little playful ways to go about things. Social steganography, the digital variation on Poe’s purloined letter. Teenagers who share YouTube videos with covert messages that others, parents or teachers, don’t understand. Me sharing book covers and photos of pages, quotes and blurbs`
      },

      {
        left: `(I share them for you, not with you, as much as I would wish to do so). Instead of keeping a secret, the secret is hidden in plain sight, packed up in an update and posted for everyone to see. All in the hope that the other is able to decipher the message. Whether they can, is the uncertainty that comes with cover.

Not everyone understands the post, thank heavens, they’re not supposed to! Whether it’s a song, a poem, a witticism or a phrase, they don’t know that they don’t understand, that they miss out on something. `,

        right: `It’s always also just a song, poem, witticism or phrase. It’s encryption in public. Sure, this would count as an adaptation of behavior, but in a highly individual way. I like that this sharing has nothing to do with the accumulation of meaningful data about me. Nothing will be done with my highbrow literary references, let alone with the references whose meaning is hidden for everyone but me and, hopefully, him. You are the only one to understand.
The form that captures such sublimation most significantly now is the subtweet. We need to talk about the subtweet. The subtweet is like a literary manifestation of sublimation on Twitter, where ‘literary’ is meant as: double-edged, ambiguous, complex.`
      },
      {
        left: `A way of going public with a message that keeps its most important meaning hidden in plain sight. ‘Sub’ of course means multiple things: something is below the surface of used words or images or references, and it is there that the true meaning of what is being shared is to be found. You say something right before the all-seeing eye, but it’s a performance meant for the in-crowd, maybe even just solely for your private eye itself, for him. When it comes to the subtweet this hidden meaning is mostly negative, because, let’s be honest, the subtweet usually hits below the belt, is directed at someone who’s on the receiving end, someone who’s being set back. Someone is being set back publicly, but you can’t blame the one doing it because it all
`,
        
        right:` happens under cover.But perhaps the subtweet isn’t only directed at someone who’s at the receiving end, the one who sent it might be on the receiving end just as well. I may want to be on the receiving end myself, on his receiving end. And to make that happen, to make myself available for his receiving end, I put him on my receiving end first. I talk to him without talking to him and pray that he hears what I say. I hope that he who’s on the receiving end of my subtweet cracks the code on first sight and knows that the message is for him.`
      },
      {
        left:`The subtweet as an act of love. It can happen.

The subtweet stands in a tradition of secrecy, of stealthy signs and meaningful glances and everything that has to do with seduction and desire, with daydreaming and flirting. It stands in a romantic tradition of one-way traffic that is not so much out to get an answer – although, sure, yes, please – but would give an arm just to be heard and understood, just to reach the intended receiver, all the while hiding in plain sight. Still, you are (I am) protected from the backlash of your (my) own actions.

The subtweet, act of love, is a compliment.`,
        right:`Repetition is the mark of both the lover-at-a-distance and of those who live in exile (both are me, not you). They (I) feed off of a sublimated emotional reliving of a past or hoped-for future that can have a physical manifestation, but mainly exists in the head as a mental phantasy, also known as the daydream. Did I say love-at-a-distance? If it is love, it is love for myself, which indeed travels a long distance, bouncing back and forth in the dome, traveling through other eyes before returning back to me, gazing at myself, pleased and pleasantly.
        `
      },
      {
        left:`Constant repetition might look like a drag, but it is what characterizes our concrete lives. Although that’s not the point. Repetition is also repetition of that which is given in a human life. You’re never a new person with a new life, you always start out or end up in a place that already exists, with something, in other words, that has to be repeated. `,
        right:`And at the same time the repetition of a given is also the first step towards something new. Or well, not the first step – there’s never a first step – but through repetition minimal shifts can occur and precisely those shifts make change possible. Not every change happens with a leap, sometimes it’s rather a matter of repeating the same movements over and over again, without seeing how they change, minimally.

I don’t know if I believe those words. The reflection that occurs through the eye, through the camera, that creates the distance to yourself which allows you to watch yourself as if you were an object –`
      },
      {
        left:`in the end, an impossibility – may seem to be the first step towards something like self-realization, but the step immediately comes to a halt. It’s a step, so to speak, that never turns into a leap. Maybe we (I) don’t want it to. We start to notice possibilities unfolding themselves in the repeated gestures but we do not take action, since keeping possibilities open is sometimes more beautiful than having to deal with a possibility-come-real. It would in effect lose its quality of the possible, we would have traded in excitement for the boringness of reality.
My personal, sublimated panopticon doesn’t cause fear or vertigo but rather excitement, maybe breathlessness, but only as long as it’s held out in the realm of the possible.`,
        right:` The daydream or the phantasy that shows itself through actions performed for an imaginary camera is a way to hold on to the movement made in the direction of a leap, precisely because the one who’s watching is no god, and also not necessarily someone who befits you, but rather someone, just anyone who gives you a feeling of affirmation, who gives a fuck.

I took distance, I glanced in the abyss, and there you have me, breathless and excited. The leap is yet to come (never to come); for now I move ever so little, quietly, and repetitively.`
      }
    ]
  },

  /* ===================================
     STORY 23
      I heard about their plans only afterwards.
  =================================== */

  story23: {
    pages: [
      { leftTitle: "40: A Fictitious Smartphone Essay on Friendship",
        left: `A friend is someone whom you want to treat as a friend, that’s about all one can say about it. Tautological definitions are a sign that nothing ever really changes and this one indeed sounds like it’s coming straight out of Aristotle. ‘Virtuous is what a virtuous person would do, given your situation.’ A friend is someone whom you treat as a friend.`,

        right: `Still, tautological definitions are in themselves good definitions. They function; they immediately conjure up what that might be, who that would be. And they can’t be reversed. A beneficial situation doesn’t turn someone into a virtuous person; someone who is friendly with you isn’t by definition a friend.
        
        The follow-up question must be: how do you know whether you want to treat someone as a friend? What does the friendly treatment convey? This expediently leads to the issue of the demarcation criterion, as is usually the case with ‘What?’-questions.`
      },

      {
        left: `The demarcation criterion I’ve used the most – although I must admit that the last time I needed it lies far away in the past, so far away
that the corny joke comes back to me: ‘the last time I had sex the sax was still hot’ – anyway, this particular demarcation criterion was to be employed as follows. Imagine this sex/sax leads to conception, then what do you do? Very rarely have I thought: let it come, we can handle this; more often I thought: let’s get rid of it, we’ll survive. If panic flew through my chest, I knew well enough. Leave and never look back.`,

        right: `Sex doesn’t necessarily lead to friendship. What is friendship’s demarcation criterion? I think it’s this. Imagine the doorbell rings in
the middle of the night and the person who’s ringing needs you. What do you do? No – what do you think? You treat as a friend those who are allowed to ring your doorbell in the middle of the night.

If I try to reverse this scenario, I begin to doubt; whose doorbell would I dare to ring? The demarcation criterion isn’t reversible either.`
      },
      {
        left: `What I don’t believe in is this: the number 150 that is supposed to be the natural maximum number of friends. This number is – no surprises there – based on ideas about prehistory and hunter-gatherers, and would apparently be applicable without any problem whatsoever to neighborhoods, schools, Facebook feeds, weddings.

How does it help me to know the size of the groups in which our forefathers moved across the steppes? I want to know how I can prevent
loneliness from entering right now, entering me through the open window, through my phone, from the depths of my memory, prying from the piles of books and magazines around me.`,

        right: `I’ve counted them. They amount to forty, rounded up. Of this forty there are five who I am sure would count me, if they counted. Of the other thirty-five there must be ten who would at least consider me.

The rest I consider to be my collection of personal favorites. No one has to know who they are. On good days they are a bonus, on most days they provide me with the sadness of non-mutual indifference. I imagine that you get one friend every year and then one friend less every year. When you reach eighty, you die.
`
      },
      {
        left: `Slogans for friendship. Here’s one, for or against: 

‘Two powerful men being friends is an inevitability. 

Two powerful women being friends is a conspiracy.`,
        right: `What this slogan writer doesn’t understand is that friendships are always a conspiracy, whether they are between men or between women. We swear loyalty to each other, with blood and spit and our pinkies hooked.
Nothing is more delightful than to be part of a conspiracy. 

As soon as you’re kicked out of the union you’ll know why. It will be like sitting in a room with noises drifting in from outside, but only hearing one side of the conversation: ‘Running a little late, don’t wait for me.’`
      },
      {
        left: `It is said that women talk and men do stuff together. Whether this is true I don’t know. I have talked a lot with friends and girlfriends, but
rarely without doing something at the same time. Usually drinking beer or eating, but still.

Doing stuff, that means doing something which elongates time. A dinner has a certain duration and when you eat dinner together, you will have spent a part of the day together. Talking also takes time, but if there’s nothing to measure the time by except for the words that fall out of your mouths and disappear again immediately, nothing will ever solidify.
`,
        right: `I’ve always thought it was strange when grown-ups talk about ‘my best friend’. That was a thing in primary school; in some cases it was a tool for negotiating. In secondary school the best friend was elementary for survival. But continuing on with ‘best friend’ after twenty, twenty-five is sad somehow. Why? Am I perhaps just jealous because I wanted to be that person, am I disappointed because someone else turns out to be more important than me? Is there actually nothing I want more than for someone to point me out and say: ‘that one over there, that’s my best friend.’ Or is it because I don’t have a ‘best friend’ anymore myself since I’ve decided that ‘best friend’ is a childish, claiming, hurting, morally doubtful hierarchical title?`
      },
      {
        left: `Is it because I’m reminded of my own best friends, that chain of ladymaids, those I never see again, whom I have shed like feathers, or with whom I have fallen out of grace myself without ever knowing why? Or is it truly because the epithet of ‘my best friend’ echoes the hit parade? The figure of ‘the best’ automatically casts a shadow behind itself on all the lesser ones, and I think that all people are equal. Except perhaps myIt is said that since Facebook the term ‘friend’ is subject to inflation. Another completely nonsensical belief based on nothing. Like anyone really thinks that a Facebook-friend is a friend, a friend according to the demarcation criterion, however you define that.
`,
        right: `It’s hubbub, just like the idea that 150 is the natural maximum to the amount of people that you can tolerate around you. ‘Friend’ is a word as strong as an oak, with roots going way back down to the middle ages. Just like the word ‘like’. It will survive a little thumb, really, those
words don’t need our protection at all. Opening a Facebook or Twitter account might be seen as a life changing event, by the way. 
        
How many friends do you lose and how many do you gain? More than two, I reckon, plus and minus.`
      },
      {
        left: `More than half my life ago I met Anna. I was one grade ahead of her, but she transferred from another level and stayed back for a year, so she was one year my senior. Older and even more skinny. She rolled her cigarettes (like me) and hated gym class – I had managed to get a leave of absence (something concerning a weak spine), she just wouldn’t do what she didn’t like.`,
        right: `In spring and in summer – and spring started March 21st, summer ended September 21st, the school was very strict on those things – our classes joined together for gymnastics on the grass field next to the school. The first couple of times we took on the role of referee, dragged around cones, or hung around the sand pit where our classmates did long jumps, taking down the meters and centimeters. After a couple of weeks we didn’t bother anymore and stayed in the school yard during gym hour instead. We rolled our fags, listened to music on our walkmen and talked boys. We dug each other to the point of love. We didn’t really care about the boys. But just like those boys I had a crush on, and who still sometimes visit me in my dreams, Anna has become my weak spot for all time.`
      }
    ]
  },

  /* ===================================
     STORY 24
      I posted something important and nobody reacted.
  =================================== */

  story24: {
    pages: [
      {leftTitle: "SUBLIMINALITATIONS",
        left: `Of course, you could call it the architecture of the panopticon – that metaphor that has turned out to be so trustworthy, dusted off for use in our times. Not anymore depicting a prison – although the panopticon-built prisons still exist – not so much a concrete object made out of stone and mortar that confines criminals or other unwanted and unneeded persons, subjecting them through architecture to the all-seeing, unseen eye of the guards, seen without seeing and therefore seeing themselves. Now the logic of the panopticon is the logic that pervades the camera whether it’s dash cams, police cams, CCTV cams or my own cams. Being seen by a guard makes you `,
        right: `behave well, and being seen by camera will do just the same. Although there’s no consensus on whether it actually works like that, whether the ‘well’ in ‘behave well’ is justified. It sounds plausible and that’s enough for most of us. Being seen will change the way you behave, and maybe that’s all that can be said about it. Whether it’s for better or for worse, for authenticity or mauvaise foi, who knows.
The thing with the panopticon of course is that you don’t know exactly who’s looking; all we can be sure of is that the ones watching are the ones in power. For the rest they remain abstract onlookers. It’s precisely because you don’t see the eye that you can’t really comprehend it or imagine it being there.
        `
      },

      {
        left: `You behave differently, namely as a reaction to the way that you think is desired, your behavior is behavior informed by being seen. Which implies that how you behave under the eye diverges from the way you would want to behave if you had a choice. Sure, it’s for better or for worse, but it’s probably always for mauvaise foi.
        `,

        right: `The panopticon is an uneven institution. Everyone is watched over by not-everyone, by a small portion of the population. Nowadays it is said that online everyone watches along, but the panopticon implies that the majority adapts to a minority. In my own personal panopticon, my dome made of stardust, I reside alone and I know exactly who it is that is watching me. 
Although I can never be sure that he’s watching at all. And by the way, no need to think he (that would be you) is unique, because it’s not always the same person looking, thankfully not, you’re neither god nor God. You’re someone who shows up suddenly and offers yourself to me as an eye, without necessarily being aware of it.
`
      },
      {
        left:`In general it may be hard to know who’s watching who in the panopticon. Not only in the sense of who resides in the tower, who’s behind the eye; the panopticon may not be good either in making palpable who’s on the receiving end, I mean, who’s in the cell. And that would be all of us. But as soon as we start talking about all of us, about the mass of us, that is when it stops being palpable. Everyone sits in his or her cell for a different reason, for committing some crime or another, and everyone cultivates their own regrets and dreams up some dream for the future.
        `,
        right:`My own personal panopticon is what I want to understand. And I also want to know why my being there doesn’t just lead to me behaving desirably and so in actuality, undesirably – because, yes, it does. My own personal panopticon also gives me a sense of well-being. It is very simple: all my daily tasks come off much more easily because I sense that there is someone watching along.`
      },
      {
        left:`Question: The someone who’s watching – the onlooker looking at you (me) – is he watching in real time, like the police officers on service, the security guards who look at CCTV footage streamed live so as to be able to take action immediately when something happens, or even just like the procrastinator on YouTube? Is the footage watched here and now, not saved for very long but rather playing out like a parallel stream of the present, dissolving into nothingness immediately? Or are these images being recorded so as to be watched at a later moment by someone else?
        `,
        right:`So: am I stowed away in the past or propelled into the future? I’m confused, because being live streamed also means to disappear into history right away, never to be found again. Being recorded, at the same time, sounds exactly like the kind of thing that would make you into something meant for the archive, at once a thing from the past and a projection for the future. Futurology. I would say there is no record keeping in the live-streamed panopticon.Can the guarantee that someone watches along with you, right here right now, someone for whom you’re doing all this shit, still be seen as insurance for the future? On the one hand, he’s watching now, so it’s likely he will keep doing so. His memory of the past provides the context for the times to come. 
`
      },
      {
        left:`On the other hand, it is rather my own imaginary insurance; the conviction that there’s someone watching is nothing more than an insurance contracted with myself (another feedback loop) to ensure that all will be saved, that I’ll stay safe and not just disappear into a non-existing past through a continuous stream of now-moments.

This performative insurance or insured performance is like a daydream that dwells on the past with hopes for tomorrow, like all daydreams. In the daydream the past evolves in a certain way – a repetitive and beautiful way. The performance for the camera is like a daydream acted out in reality, in real time.
`,
        right:`There’s so much talk about the need to be present in the here and now if you want to live life ‘fully’. I have my doubts. Can’t life also be ‘fully’ experienced when it’s a life lived for someone else, and perhaps especially so? A life lived in the certainty and in the feeling, in the felt certainty, that you’re seen and in that sense, that life is lived doubly? Like the daydream: when dreaming a daydream you’re awake, you are here and now, lying on the couch or sitting in the train or walking on the street, all the while being elsewhere, too. Such life is filled to the brim; it spills over.
        `
      },
      {
        left:`These aren’t the fretting, brooding, anxious and panicky thoughts going through your brain I’m talking about, but beautiful visions of somewhere else where you dwell because it gives you a good feeling, at least for as long as the daydream lasts. You fill yourself up, inhabit yourself to the edges of your body and your mind is focused on the best of all possible worlds. It is meditation without the mindfulness. It is following your thoughts around, your utopian hallucinations, rather than discarding them. The good feeling probably stops the moment you step out of the daydream and find yourself again there on the couch or the train, in the realization that it was nothing more than a daydream. There you are, and you realize that daydreaming`,
        right:`isn’t really allowed nowadays, at your (my) age, that it is something that keeps you from what’s important, from efficiency, from work, from a sense of reality. All those protestant virtues.
The eye, the camera, gives you a way to effectively daydream, to be there and at the same time dwell elsewhere. The elsewhere being with the person who watches you act. You are sharing his position. It’s one of the few instances where an inner separation between the self and the one watching the self actually makes you feel not insecure, shameful, poor, but good. Makes me feel good.  `
      },
      {
        left:`Being too focused on the future is said to keep us from living in the present. Because if you’re longingly directed at the future, you don’t care anymore about how to live now, or how to change your present condition. It’s supposedly the same as being too focused on the past; it’s the reason why a traumatic experience keeps recurring, working its trauma on you again and again, barring the present from being really present and keeping the door shut on time to flow forward, towards different times. Both of the extra-presential modes tend to ignore that it’s the present that needs a change.
        `,
        right: `Nothing happens, except for the ever returning repetition of the past or the ever repeated vision of a better future, which all make it impossible for the present to bring about something new –.

But does that really tell the whole story? Isn’t it so that daydreaming and fantasizing can also be about something else, something that might have happened in the past or is hoped for in the future, but which is something beautiful, something important? By willfully fantasizing and daydreaming about all these beautiful instances they are activated in the present, the act of daydreaming wakes them up in the present and you along with them.`
      }
    ]
  }

};

/* =====================================
   STORY OBJECTS

   Connect each archive story
   to its independent Shadowbook.
===================================== */

const seedStories = STORY_DATA.map((item, index) => {
  const number = String(index + 1).padStart(2, "0");
  const shadowbookId = "story" + number;

  return {
    id: "sample-" + index,
    category: item[0],
    title: item[1],
    kind: item[2],
    date: "10 Nov 2026",
    created: STORY_DATA.length - index,
    lens: STORY_LENSES[index],
    shadowbook: SHADOWBOOK_CONTENT[shadowbookId]
  };
});

/* =====================================
   SHADOWBOOK INDEX — EDIT QUOTES HERE
   (links to existing sample-0 ... sample-23)
===================================== */

const INDEX_GROUPS = [
    {
      key: 'belonging', number: '01', name: 'Belonging',
      description: 'Inclusion, exclusion, friendship',
      entries: [
        { quote: 'Everything is close, so nothing is close.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [14, 8] },
        { quote: 'The less often you are invited to join, the faster you run behind in the game of rankings...', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [0, 7] },
        { quote: 'Proximity won’t let friendships bloom automatically', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [8, 4] },
        { quote: 'A friend is someone whom you want to treat as a friend', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [19, 22] },
        { quote: 'I am a friend to forget about.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [22, 3] }
      ]
    },
    {
      key: 'comparison', number: '02', name: 'Comparison',
      description: 'Ranking, performance, achievement',
      entries: [
        { quote: 'We live in a performance society wherein you design your identity and play different roles in different contexts.', source: 'The Post-digital Condition', stories: [1, 13] },
        { quote: 'The algorithmic ordering of the feed as you see it when you’re logged in puts your friends in order all the time.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [18, 11] },
        { quote: 'I’m just not able to demetricate myself.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [6, 9] },
        { quote: 'You are supposed to conform to society’s expectations out of free will.', source: 'Shadowbook', stories: [15, 13] },
        { quote: 'The friends don’t update along but are left behind.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [20, 5] }
      ]
    },
    {
      key: 'visibility', number: '03', name: 'Visibility',
      description: 'Attention, recognition, being seen',
      entries: [
        { quote: 'Being seen will change the way you behave', source: 'SUBLIMINALITATIONS', stories: [23, 3] },
        { quote: 'The camera ensures a view of the self from the outside, which is the impossible view and the affirming view.', source: 'SUBLIMINALITATIONS', stories: [2, 10] },
        { quote: 'Worst of all is demotion.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [9, 23] },
        { quote: 'I’m absent. My chat function is turned off by default.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [14, 12] },
        { quote: 'Only the bots call for them still.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [23] }
      ]
    },
    {
      key: 'others', number: '04', name: 'Others',
      description: 'Absence, uncertainty, different choices',
      entries: [
        { quote: 'There is no quest anymore, no fear of the other not knowing who you are, no absence.', source: 'A Small Organic Banana: Phonophilia in 12 Scenes', stories: [16, 14] },
        { quote: 'The daydream is repetitive like a gif.', source: 'SUBLIMINALITATIONS', stories: [17, 21] },
        { quote: 'No one ever needs to know that you’re gone, ’cause you’re never really gone.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [21, 17] },
        { quote: 'Not everyone understands the post, thank heavens, they’re not supposed to!', source: 'SUBLIMINALITATIONS', stories: [16, 23] },
        { quote: 'Out of sight, into the mind.', source: '40: A Fictitious Smartphone Essay on Friendship', stories: [22, 19] }
      ]
    }
  ];
const usedIndexStories = new Set();

INDEX_GROUPS.forEach(group => {
  group.entries.forEach(entry => {
    entry.stories = entry.stories.filter(storyIndex => {
      if (usedIndexStories.has(storyIndex)) {
        return false;
      }

      usedIndexStories.add(storyIndex);
      return true;
    });
  });
});
let activeIndexGroup = "belonging";

/* =====================================
   REMOVE OLD LOCAL SUBMISSIONS
===================================== */

function clearOldSubmissions() {
  try {
    localStorage.removeItem("leftout_stories");
  } catch (error) {
    console.warn("Local storage unavailable.");
  }
}

/* =====================================
   APP STATE
===================================== */

let stories = [...seedStories];

let archiveCategory = "all";
let archiveSort = "default";
let archiveVisible = 16;
let archiveSearch = "";
let randomOrder = {};

let currentStory = null;
let criticalOn = true;

let readingIndex = 0;
let currentReadingPages = [];

let submissionPending = false;

let baseVisibility = {
  evidence: true,
  assumption: true,
  other: true
};

let criticalVisibility = {
  question: true,

  existentialism: true
};

/* =====================================
   VIEW SELECTOR STYLES

   Preserves green active button.
===================================== */

function addViewSelectorStyles() {
  if ($("leftoutViewSelectorStyles")) return;

  const style = document.createElement("style");

  style.id = "leftoutViewSelectorStyles";

  style.textContent = `
    #modePanel .switch {
      display: none !important;
    }

    #modePanel .view-switcher {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5px;
      width: 100%;
      margin-bottom: 18px;
      padding: 5px;
      border-radius: 12px;
      background: #383838;
      border: 1px solid #666;
      box-sizing: border-box;
    }

    #modePanel .view-switch-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 57px;
      padding: 9px 7px;
      border: 1px solid transparent;
      border-radius: 8px;
      background: transparent;
      color: #ffffff;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.25;
      text-align: center;
      cursor: pointer;
      transition:
        background-color 0.2s ease,
        color 0.2s ease,
        border-color 0.2s ease;
    }

    #modePanel .view-switch-button:hover {
      border-color: #888;
    }

    #modePanel .view-switch-button.active,
    #modePanel.on .view-switch-button.active {
      background: #ffffff !important;
      color: #111111 !important;
      border-color: #ffffff !important;
      box-shadow: none !important;
    }

    #modePanel.on .view-switch-button:not(.active) {
      background: transparent !important;
      color: #ffffff !important;
    }

    #modePanel h2 {
      margin-top: 0;
    }

    #modePanel .mode-explanation {
      margin-top: 9px;
    }

    #criticalFragments .question {
      z-index: 6;
    }

    #criticalFragments .existentialism {
      z-index: 7;
    }

    @media (max-width: 900px) {
      #modePanel .view-switch-button {
        font-size: 11px;
        min-height: 52px;
      }
    }
  `;

  document.head.appendChild(style);
}

/* =====================================
   CREATE VIEW SELECTOR
===================================== */

function createViewSelector() {
  const panel = $("modePanel");

  if (!panel || $("viewSwitcher")) return;

  const switcher = document.createElement("div");

  switcher.id = "viewSwitcher";
  switcher.className = "view-switcher";

  switcher.setAttribute(
    "role",
    "group"
  );

  switcher.setAttribute(
    "aria-label",
    "Choose story perspective"
  );

  const criticalButton = document.createElement("button");

  criticalButton.id = "criticalViewButton";
  criticalButton.type = "button";
  criticalButton.className = "view-switch-button";
  criticalButton.textContent = "Critical Perspective";

  const originalButton = document.createElement("button");

  originalButton.id = "originalViewButton";
  originalButton.type = "button";
  originalButton.className = "view-switch-button";
  originalButton.textContent = "Original Story";

  criticalButton.addEventListener("click", () => {
    setCriticalMode(true);
  });

  originalButton.addEventListener("click", () => {
    setCriticalMode(false);
  });

  switcher.append(
    criticalButton,
    originalButton
  );

  panel.prepend(switcher);

  const paragraph = panel.querySelector("p");

  if (paragraph) {
    paragraph.classList.add("mode-explanation");
  }

  updateViewSelector();
}

function updateViewSelector() {
  const criticalButton = $("criticalViewButton");
  const originalButton = $("originalViewButton");

  if (!criticalButton || !originalButton) return;

  criticalButton.classList.toggle(
    "active",
    criticalOn
  );

  originalButton.classList.toggle(
    "active",
    !criticalOn
  );

  criticalButton.setAttribute(
    "aria-pressed",
    String(criticalOn)
  );

  originalButton.setAttribute(
    "aria-pressed",
    String(!criticalOn)
  );

  const panel = $("modePanel");

  if (panel) {
    const heading = panel.querySelector("h2");
    const paragraph = panel.querySelector("p");

    if (heading) {
      heading.textContent = criticalOn
        ? "Critical Perspective"
        : "Original Story";
    }

    if (paragraph) {
      paragraph.textContent = criticalOn
        ? "Explore questions and interpretations before reading the original story."
        : "Read the experience as it was originally told. Switch perspectives to question its interpretation.";
    }
  }
}

/* =====================================
   NAVIGATION
===================================== */

function navigate(destination) {
  const hash = String(destination).replace(/^#/, "");

  if (location.hash !== "#" + hash) {
    location.hash = hash;
  }

  route(hash);
}

function route(forcedHash) {
  const hash = typeof forcedHash === "string"
    ? forcedHash.replace(/^#/, "")
    : decodeURIComponent(
        location.hash.replace(/^#/, "")
      );

  const isStory = hash.startsWith("story/");

  const page = isStory
    ? "detail"
    : ["home", "archive", "index", "about"].includes(hash)
      ? hash
      : "home";

  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("active");
    view.style.display = "none";
  });

  const selected = $(page + "View");

  if (selected) {
    selected.classList.add("active");
    selected.style.display = "block";
  }

  $("siteHeader").classList.toggle(
    "is-home",
    page === "home"
  );

  document.querySelectorAll(".nav-left a").forEach(link => {
    const activePage = isStory ? "archive" : page;

    link.classList.toggle(
      "active",
      link.dataset.page === activePage &&
      activePage !== "home"
    );
  });

  if (isStory) {
    showStory(hash.slice(6));
  }

  if (page === "archive") {
    renderArchive();
  }

  if (page === "index") {
    renderShadowIndex();
  }

  closeCategoryMenu();
  closeIndexPicker();
  window.scrollTo(0, 0);
}

function setupNavigation() {
  document.querySelectorAll(
    ".nav-left a[data-page]"
  ).forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      navigate(link.dataset.page);
    });
  });

  const logo = document.querySelector(".header-logo");

  if (logo) {
    logo.addEventListener("click", event => {
      event.preventDefault();
      navigate("home");
    });
  }

  $("submitNav").addEventListener(
    "click",
    openSubmit
  );
}

/* =====================================
   SHADOWBOOK INDEX — CATEGORIES & LINKS
===================================== */

function indexStory(index) {
  return seedStories[index];
}

function renderShadowIndex() {
  const group = INDEX_GROUPS.find(item => item.key === activeIndexGroup);
  if (!group) return;

  document.querySelectorAll(".si-category").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.group === activeIndexGroup));
  });

  const list = $("siList");
  list.replaceChildren();

  const heading = document.createElement("div");
  heading.className = "si-list-header";
  const title = document.createElement("h2");
  title.className = "si-list-title";
  title.textContent = group.name;
  const count = document.createElement("span");
  count.className = "si-count";
  count.textContent =
    group.entries.filter(entry => entry.stories.length > 0).length
    + " quotes";
  heading.append(title, count);

  const intro = document.createElement("p");
  intro.className = "si-list-intro";
  intro.textContent = group.introduction;
  list.append(heading, intro);

  group.entries
  .filter(entry => entry.stories.length > 0)
  .forEach((entry, index) => {
    const button = document.createElement("button");
    button.className = "si-entry";
    button.type = "button";
    button.setAttribute("aria-label", entry.quote + " — open connected archive");

    const num = document.createElement("span");
    num.className = "si-entry-num";
    num.textContent = String(index + 1).padStart(2, "0");

    const text = document.createElement("span");
    const source = document.createElement("span");
    source.className = "si-entry-source";
    source.textContent = entry.source;
    const quote = document.createElement("span");
    quote.className = "si-entry-quote";
    quote.textContent = "“" + entry.quote + "”";
    text.append(source, quote);

    const linked = document.createElement("span");
    linked.className = "si-entry-links";
    const label = document.createElement("span");
    label.className = "si-link-label";
    label.textContent = "CONNECTED ARCHIVE";
    linked.appendChild(label);
    entry.stories.forEach(storyIndex => {
      const story = indexStory(storyIndex);
      if (!story) return;
      const item = document.createElement("span");
      item.textContent = story.title;
      linked.appendChild(item);
    });

    button.append(num, text, linked);
    button.addEventListener("click", () => openIndexArchive(entry));
    list.appendChild(button);
  });
}

function openIndexArchive(entry) {
  const connected = entry.stories.map(indexStory).filter(Boolean);
  if (connected.length === 0) return;
  if (connected.length === 1) {
    navigate("story/" + connected[0].id);
    return;
  }

  const picker = $("siStoryPicker");
  picker.querySelector(".si-picker-quote").textContent = "“" + entry.quote + "”";
  const options = $("siPickerList");
  options.replaceChildren();
  connected.forEach(story => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "si-picker-story";
    button.textContent = story.title + "  ↗";
    button.addEventListener("click", () => {
      closeIndexPicker();
      navigate("story/" + story.id);
    });
    options.appendChild(button);
  });
  picker.dataset.open = "true";
  picker.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  picker.querySelector(".si-picker-close").focus();
}

function closeIndexPicker() {
  const picker = $("siStoryPicker");
  if (!picker) return;
  picker.dataset.open = "false";
  picker.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function initShadowIndex() {
  const grid = $("siCategoryGrid");
  INDEX_GROUPS.forEach(group => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "si-category";
    button.dataset.group = group.key;
    const number = document.createElement("span");
    number.className = "si-category-num";
    number.textContent = group.number;
    const arrow = document.createElement("span");
    arrow.className = "si-category-arrow";
    arrow.textContent = "↗";
    const name = document.createElement("span");
    name.className = "si-category-name";
    name.textContent = group.name;
    const desc = document.createElement("span");
    desc.className = "si-category-desc";
    desc.textContent = group.description;
    button.append(number, arrow, name, desc);
    button.addEventListener("click", () => {
      activeIndexGroup = group.key;
      renderShadowIndex();
    });
    grid.appendChild(button);
  });

  $("siExploreArchive").addEventListener("click", () => navigate("archive"));
  const picker = $("siStoryPicker");
  picker.querySelector(".si-picker-close").addEventListener("click", closeIndexPicker);
  picker.addEventListener("click", event => {
    if (event.target === picker) closeIndexPicker();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeIndexPicker();
  });
  renderShadowIndex();
}

/* =====================================
   ARCHIVE CARDS
===================================== */

function createCard(story, showMore) {
  const card = document.createElement("button");

  card.type = "button";
  card.className = "story-card";

  card.style.setProperty(
    "--card-image",
    'url("' + IMAGE[story.category] + '")'
  );

  card.style.setProperty(
    "--card-fallback",
    FALLBACK[story.category]
  );

  const tag = document.createElement("span");

  tag.className = "card-tag";
  tag.textContent = story.category;

  const title = document.createElement("span");

  title.className = "card-title";
  title.textContent = story.title;

  card.append(tag, title);

  if (showMore) {
    const more = document.createElement("span");

    more.className = "card-read";
    more.textContent = "read more >";

    card.appendChild(more);
  }

  card.addEventListener("click", () => {
    navigate("story/" + story.id);
  });

  return card;
}

/* =====================================
   RECENTLY UPLOADED
===================================== */

function renderRecent() {
  const featured = [0, 1, 2, 4, 8, 12]
    .map(index => seedStories[index]);

  $("recentGrid").replaceChildren(
    ...featured.map(story =>
      createCard(story, true)
    )
  );
}

/* =====================================
   ARCHIVE FILTERS
===================================== */

function reshuffle() {
  randomOrder = {};

  stories.forEach(story => {
    randomOrder[story.id] = Math.random();
  });
}

function filteredStories() {
  let result = stories.filter(story =>
    archiveCategory === "all" ||
    story.category === archiveCategory
  );

  const query = archiveSearch.trim().toLowerCase();

  if (query) {
    result = result.filter(story =>
      (
        story.title + " " + story.category
      ).toLowerCase().includes(query)
    );
  }

  if (archiveSort === "recent") {
    result.sort((a, b) =>
      b.created - a.created
    );
  }

  if (archiveSort === "random") {
    result.sort((a, b) =>
      randomOrder[a.id] - randomOrder[b.id]
    );
  }

  return result;
}

function renderArchive() {
  const results = filteredStories();

  $("archiveGrid").replaceChildren(
    ...results
      .slice(0, archiveVisible)
      .map(story =>
        createCard(story, false)
      )
  );

  $("loadMoreButton").hidden =
    results.length <= archiveVisible;

  $("resultsInfo").textContent =
    results.length === 0
      ? "No stories found."
      : "";

  $("categoryToggle").textContent =
    archiveCategory === "all"
      ? "categories"
      : archiveCategory;

  $("categoryToggle").classList.toggle(
    "selected",
    archiveCategory !== "all"
  );

  $("recentFilter").classList.toggle(
    "selected",
    archiveSort === "recent"
  );

  $("randomFilter").classList.toggle(
    "selected",
    archiveSort === "random"
  );
}

function closeCategoryMenu() {
  $("categoryMenu").hidden = true;
}

/* =====================================
   ORIGINAL STORY FRAGMENTS
===================================== */

const BASE_PLACEMENT = [
  { type: "evidence", x: 7, y: 5, w: 25 },
  { type: "assumption", x: 55, y: 13, w: 30 },
  { type: "other", x: 20, y: 32, w: 25 },
  { type: "evidence", x: 68, y: 38, w: 23 },
  { type: "assumption", x: 44, y: 54, w: 43 },
  { type: "assumption", x: 8, y: 83, w: 25 }
];

const PARTY_FRAGMENTS = [
  "They posted a group photo at 1:39AM.",
  "Maybe they intentionally left me out.",
  "Someone commented 'Last night was so much fun. Let's do it again.'",
  "I could see their profiles online.",
  "Maybe they have a separate group chat without me. Maybe they planned everything days ago and deliberately decided not to invite me. Looking at how happy they seem together, I can't help thinking they've become closer without me.",
  "Everyone is closer without me."
];

const GENERIC_FRAGMENTS = {

  moving: [
    "I saw someone share an achievement online.",
    "Maybe I am already falling behind.",
    "Everyone seems to celebrate milestones differently.",
    "I compared their timeline with mine.",
    "It looks as though other people know where they are heading.",
    "My progress doesn't count."
  ],

  absent: [
    "I was physically present with my friends.",
    "Maybe they don't really notice me.",
    "The conversation continued around me.",
    "I could hear them laughing together.",
    "I wonder whether being there and feeling included are different things.",
    "No one would miss me."
  ],

  hangout: [
    "I saw people I know spending time together.",
    "Maybe they had more fun because I wasn't there.",
    "I had my own plans that evening.",
    "Their photos appeared on my feed.",
    "I keep picturing the night as a story I was not part of.",
    "Being absent means being forgotten."
  ],

  group: [
    "I heard about a group chat I'm not in.",
    "Maybe they chose to exclude me.",
    "Different friends communicate in different spaces.",
    "I don't know what is said in that chat.",
    "I began imagining conversations happening without me.",
    "I matter less to them."
  ],

  interesting: [
    "I saw carefully selected moments from other lives.",
    "Maybe my own life is not interesting enough.",
    "People tend to share highlights.",
    "I scrolled past several posts.",
    "I compare edited moments with an ordinary day of my own.",
    "Ordinary moments have no value."
  ]
};


/* =====================================
   CUSTOM ORIGINAL FRAGMENTS — 24 STORIES
   One independent set per archive entry.
   Order matches STORY_DATA and STORY_LENSES.
===================================== */

const STORY_FRAGMENTS = [
  // STORY 01 — I was not at the party last night.
  ["They posted a group photo at 1:39AM.", "Maybe they intentionally left me out.", "Someone commented, “Last night was so much fun.”", "I could see their profiles online.", "Maybe they have a separate group chat without me. Maybe they planned everything days ago and deliberately decided not to invite me.", "Everyone is closer without me."],
  // STORY 02 — My friends have already graduated.
  ["Two friends posted their graduation photos this week.", "Maybe I am the only one who is behind.", "Someone wrote, “Finally finished!”", "My course is still in progress.", "I keep picturing their graduation as proof that my timeline is wrong.", "I must have wasted my time."],
  // STORY 03 — I was there, but nobody noticed I was quiet.
  ["I met my friends and sat with them for two hours.", "Maybe nobody would notice if I left.", "They continued telling stories and laughing.", "I spoke only a few times.", "I kept waiting for somebody to ask how I was, even though I did not say I needed it.", "I am invisible even when I am there."],
  // STORY 04 — I was missing from the group photo.
  ["A group photo from our outing was posted online.", "Maybe they deliberately picked the one without me.", "The caption said, “Such a lovely day.”", "I remember being present at the outing.", "I started looking at every picture for evidence that I mattered less.", "They do not see me as part of the group."],
  // STORY 05 — My friends went on a weekend trip without me.
  ["My friends shared photos from a weekend trip.", "Maybe they had more fun because I was absent.", "One story showed everyone eating breakfast together.", "I had not been on that trip.", "I imagined all the small memories they made and how much closer they might be now.", "I missed the moment that made them a group."],
  // STORY 06 — I keep seeing new jobs announced online.
  ["Three people I follow announced new jobs.", "Maybe I will never catch up professionally.", "One post read, “Excited for this next chapter.”", "I scrolled through their announcements.", "Their job titles began to feel like a scoreboard for my own life.", "Everyone has a future except me."],
  // STORY 07 — My classmates are winning awards.
  ["Two colleagues announced their promotions this month.", "Maybe they are doing better at work than I am.", "Our team congratulated them on their new positions.", "I have been working hard in my current role.", "I started wondering whether my efforts are less visible to my manager.", "Maybe I am standing still while everybody else gets ahead."],
  // STORY 08 — I waited for a birthday invitation that never came.
  ["I saw pictures from a birthday gathering.", "Maybe my friend decided I was not important enough to invite.", "A friend posted, “Happy birthday!”", "I had not received an invitation.", "I replayed our last conversations and tried to find the moment I became less important.", "I have been replaced."],
  // STORY 09 — They have a group chat without me.
  ["Someone mentioned a group chat I am not in.", "Maybe they use it to talk about me.", "They referred to a joke from the chat.", "I do not know what is discussed there.", "I pictured entire conversations and plans happening without my knowledge.", "They have a closer friendship without me."],
  // STORY 10 — My work never gets the recognition theirs does.
  ["A colleague received praise for their work during a meeting.", "Maybe nobody thinks my work is worth noticing.", "Several coworkers congratulated them afterwards.", "My recent work was not mentioned in the meeting.", "I compared the visible reactions to their work with the silence around mine.", "My work has no value unless others notice it."],
  // STORY 11 — I tried to speak, but the conversation moved on.
  ["I tried to join a conversation with coworkers.", "Maybe my coworkers are not interested in what I have to say.", "Someone changed the subject after I spoke.", "The conversation continued on another topic.", "I wondered whether they had already decided my ideas were unimportant.", "My voice does not matter here."],
  // STORY 12 — Their holiday photos made my weekend feel empty.
  ["I saw a friend’s vacation photos while staying home.", "Maybe everyone is making better memories than me.", "The caption said, “Wish this week would never end.”", "I was spending the weekend at home.", "A few bright photographs made my quiet weekend feel like something I had lost.", "I am wasting my life by staying here."],
  // STORY 13 — I don’t have an interesting life.
  ["I scrolled through photos of exhibitions and adventures.", "Maybe my routine makes me an uninteresting person.", "People posted their favourite moments.", "I spent an ordinary day doing errands.", "I started treating every unphotographed moment as if it did not count.", "Nothing important ever happens to me."],
  // STORY 14 — Everyone my age seems to have a plan.
  ["Several people my age shared detailed plans for their careers and future.", "Maybe I should already know exactly where my life is going.", "A friend my age announced a five-year career plan.", "I am still deciding what I want to do.", "Their certainty made my questions feel like evidence of failure.", "I am running out of time."],
  // STORY 15 — I keep checking whether they replied.
  ["I sent a message and saw it had been read.", "Maybe they are deliberately ignoring me.", "Their status appeared online later that evening.", "I kept checking WhatsApp, but I still had no reply.", "Each time I checked WhatsApp, I invented a new reason for the silence.", "Nobody cares enough to answer me."],
  // STORY 16 — Taking a break makes me feel unproductive.
  ["I took a day off instead of working on my portfolio.", "Maybe everyone else is using their time better.", "Someone shared a late-night work session.", "I decided to rest that afternoon.", "I began counting all the tasks I might have finished if I had kept working.", "Resting means falling behind."],
  // STORY 17 — I discovered a members-only online community.
  ["I discovered my friends have a private online community.", "Maybe my friends share things there that they deliberately keep from me.", "I could see that the online group was private.", "I was not included in the community.", "I imagined private conversations and inside jokes taking place without me.", "Being outside means I do not belong anywhere."],
  // STORY 18 — I chose to stay home, then regretted it.
  ["I declined a dinner invitation because I was exhausted.", "Maybe staying home was the wrong choice.", "Later, a friend posted a photo from dinner.", "I had chosen to stay home and rest.", "I pictured a perfect evening that I should have experienced instead.", "Every choice means losing something better."],
  // STORY 19 — I compare my ordinary days to their highlights.
  ["I looked at the highlights on someone’s profile.", "Maybe their everyday life is always more exciting than mine.", "Their posts showed trips, friends, and celebrations.", "I saw only the posts they chose to share.", "I compared their selected highlights with an ordinary afternoon of my own.", "My everyday life is not enough."],
  // STORY 20 — I don’t know whether they forgot to invite me.
  ["My friends made plans and I did not receive a message.", "Maybe they forgot about me on purpose.", "I found out that a gathering was happening.", "I do not know how the invitations were arranged.", "I began writing explanations for their silence before speaking to anyone.", "They have decided I am no longer a friend."],
  // STORY 21 — Someone else was chosen for the project.
  ["I worked hard on a project, but someone else was chosen for the opportunity.", "Maybe I am not talented enough to be considered again.", "The selected person was announced to the team.", "I had spent weeks preparing my work.", "One decision began to feel like a prediction of my entire future.", "Their opportunity proves I will never succeed."],
  // STORY 22 — I wanted to be invited, not necessarily to go.
  ["I heard my friends were planning to hang out.", "Maybe not being invited means I am becoming less important to them.", "Nobody had asked whether I wanted to come.", "I was not even sure I wanted to go.", "I wanted the comfort of being invited, even if I might have said no.", "If I miss this, I will lose my place."],
  // STORY 23 — I heard about their plans only afterwards.
  ["A friend casually referred to plans made last weekend.", "Maybe they kept the plans secret from me.", "I first heard about the gathering afterwards.", "I do not know when or how it was organized.", "Learning about it later made me imagine that my absence had been intentional.", "Everyone knew except me."],
  // STORY 24 — I posted something important and nobody reacted.
  ["I posted something on my profile.", "Maybe my friends do not care about me anymore.", "The post received almost no visible reactions.", "I cannot tell who saw it or what they thought.", "I checked the numbers repeatedly and interpreted silence as rejection.", "If nobody reacts, what I share does not matter."]
];

function getFragments(story) {
  const match = /^sample-(\d+)$/.exec(story.id || "");
  if (match && STORY_FRAGMENTS[Number(match[1])]) {
    return STORY_FRAGMENTS[Number(match[1])];
  }
  if (story.kind === "party") {
    return PARTY_FRAGMENTS;
  }

  return GENERIC_FRAGMENTS[story.kind] ||
    GENERIC_FRAGMENTS.interesting;
}

function makeFragment(type, text, pos) {
  const box = document.createElement("div");

  box.className = "fragment " + type;
  box.dataset.type = type;

  box.style.left = pos.x + "%";
  box.style.top = pos.y + "%";
  box.style.width = pos.w + "%";

  const label = document.createElement("span");

  label.className = "fragment-label";

  label.textContent =
    type.charAt(0).toUpperCase() +
    type.slice(1);

  const content = document.createElement("p");

  content.textContent = text;

  box.append(label, content);

  return box;
}

function addBaseFragments(story) {
  const texts = getFragments(story);

  $("baseFragments").replaceChildren(
    ...BASE_PLACEMENT.map((pos, index) =>
      makeFragment(
        pos.type,
        texts[index],
        pos
      )
    )
  );
}

/* =====================================
   CRITICAL PERSPECTIVE POSITIONS

   Shadowbook preview now lives in the detail heading.
===================================== */

const CRITICAL_PLACEMENT = [

  {
    type: "question",
    x: 6,
    y: 14,
    w: 40
  },

  {
    type: "question",
    x: 55,
    y: 26,
    w: 40
  },

  {
    type: "question",
    x: 11,
    y: 40,
    w: 36
  },

  {
    type: "question",
    x: 56,
    y: 48,
    w: 38
  },

  {
    type: "question",
    x: 8,
    y: 65,
    w: 40
  },

  {
    type: "existentialism",
    x: 55,
    y: 84,
    w: 43
  }

];

/* =====================================
   CRITICAL FRAGMENTS
===================================== */

function addCriticalFragments(story) {
  const lens = story.lens;
  const base = getFragments(story);

  const texts = [
    lens.q[0],
    lens.q[1],
    lens.q[2],
    "Could I interpret this differently: " +
      base[1],
    "What remains unknown beyond this experience: " +
      story.title,
    lens.e
  ];

  const elements = CRITICAL_PLACEMENT.map(
    (pos, index) => {

      const box = document.createElement("div");

      box.className = "fragment " + pos.type;
      box.dataset.type = pos.type;

      box.style.left = pos.x + "%";
      box.style.top = pos.y + "%";
      box.style.width = pos.w + "%";

      const content = document.createElement("p");
      content.textContent = texts[index];
      box.appendChild(content);

      return box;
    }
  );

  $("criticalFragments").replaceChildren(
    ...elements
  );
}

/* =====================================
   VISIBLE FACTORS
===================================== */

function renderFactors() {
  const factors = criticalOn
    ? [
        ["question", "Questions", ""],
        ["existentialism", "Existentialism", ""]
      ]
    : [
        ["evidence", "EVIDENCE", "What was observed"],
        ["assumption", "ASSUMPTION", "What was assumed"],
        ["other", "OTHER", ""]
      ];

  const visibility = criticalOn
    ? criticalVisibility
    : baseVisibility;

  const container = $("factorControls");

  container.replaceChildren();

  factors.forEach(([type, title, description]) => {
    const label = document.createElement("label");

    label.className = "factor-option";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = visibility[type];

    checkbox.addEventListener("change", () => {
      visibility[type] = checkbox.checked;
      applyFragmentVisibility();
    });

    const text = document.createElement("span");

    text.textContent = title;

    if (description) {
      const small = document.createElement("small");

      small.textContent = description;
      text.appendChild(small);
    }

    label.append(checkbox, text);
    container.appendChild(label);
  });
}

function applyFragmentVisibility() {
  document.querySelectorAll(
    "#baseFragments .fragment"
  ).forEach(el => {
    el.hidden = !baseVisibility[el.dataset.type];
  });

  document.querySelectorAll(
    "#criticalFragments .fragment"
  ).forEach(el => {
    el.hidden = !criticalVisibility[el.dataset.type];
  });
}

/* =====================================
   SWITCH PERSPECTIVES
===================================== */

function setCriticalMode(value) {
  criticalOn = Boolean(value);

  // Keep the quote in the layout, but remove it from Original Story interaction.
  const detail = $("detailView");
  const quote = $("detailShadowbookQuote");
  detail.classList.toggle("mode-critical", criticalOn);
  detail.classList.toggle("mode-original", !criticalOn);
  quote.inert = !criticalOn;
  quote.setAttribute("aria-hidden", String(!criticalOn));
  $("detailShadowbookLink").disabled = !criticalOn;

  $("criticalToggle").checked = criticalOn;

  $("fragmentBoard").classList.toggle(
    "is-critical",
    criticalOn
  );

  $("modePanel").classList.toggle(
    "on",
    criticalOn
  );

  $("criticalFragments").hidden = !criticalOn;

  renderFactors();
  applyFragmentVisibility();
  updateViewSelector();

  
/* UPDATE CARD DECK ACTIVE STATE */

const deckCritical = $("deckCriticalButton");
const deckOriginal = $("deckOriginalButton");

if (deckCritical && deckOriginal) {
  deckCritical.classList.toggle(
    "active",
    criticalOn
  );

  deckOriginal.classList.toggle(
    "active",
    !criticalOn
  );

  deckCritical.setAttribute(
    "aria-pressed",
    String(criticalOn)
  );

  deckOriginal.setAttribute(
    "aria-pressed",
    String(!criticalOn)
  );
}

}

/* =====================================
   OPEN STORY DETAIL

   Critical Perspective always first.
===================================== */

function showStory(id) {
  const story = stories.find(item =>
    item.id === id
  );

  if (!story) {
    navigate("archive");
    return;
  }

  currentStory = story;

  $("detailTitle").textContent = story.title;
  $("detailCategory").textContent = story.category;
  $("detailDate").textContent = story.date;
  $("detailShadowbookText").textContent = story.lens.s;

  addBaseFragments(story);
  addCriticalFragments(story);

  baseVisibility = {
    evidence: true,
    assumption: true,
    other: true
  };

  criticalVisibility = {
    question: true,

    existentialism: true
  };

  setCriticalMode(true);
}

/* =====================================
   SHADOWBOOK POPUP

   Uses independent story pages.

   No fixed number of pages.
===================================== */


function buildReadingPages(story) {
  const publication = story.shadowbook;

  if (
    !publication ||
    !Array.isArray(publication.pages) ||
    publication.pages.length === 0
  ) {
    return [
      {
        leftTitle: "",
        left: "No Shadowbook text yet.",
        right: ""
      }
    ];
  }

  return publication.pages.map(page => ({
    leftTitle: String(page.leftTitle ?? ""),
    left: String(page.left ?? ""),
    right: String(page.right ?? "")
  }));
}


/* =====================================
   RENDER ONE SHADOWBOOK SPREAD
===================================== */

function renderReadingPage() {
  const page = currentReadingPages[readingIndex];

  if (!page) return;

  // LEFT COLUMN
  const leftColumn = document.createElement("div");
  leftColumn.className = "shadowbook-left-column";

  // Optional title
  if (page.leftTitle) {
    const title = document.createElement("h3");
    title.className = "shadowbook-page-title";
    title.textContent = page.leftTitle;
    leftColumn.appendChild(title);
  }

  // Left body text
  const leftText = document.createElement("p");
  leftText.className = "shadowbook-page-text";
  leftText.textContent = page.left;
  leftColumn.appendChild(leftText);

  // RIGHT COLUMN
  const rightColumn = document.createElement("div");
  rightColumn.className = "shadowbook-right-column";

  const rightText = document.createElement("p");
  rightText.className = "shadowbook-page-text";
  rightText.textContent = page.right;
  rightColumn.appendChild(rightText);

  $("readingContent").replaceChildren(
    leftColumn,
    rightColumn
  );

  // Page counter
  $("readingPage").textContent =
    (readingIndex + 1) + "/" + currentReadingPages.length;

  $("readingPrev").disabled = readingIndex === 0;

  $("readingNext").disabled =
    readingIndex === currentReadingPages.length - 1;
}

/* =====================================
   OPEN SHADOWBOOK
===================================== */

function openReading(story = currentStory) {
  if (!story) return;

  currentReadingPages =
    buildReadingPages(story);

  readingIndex = 0;

  $("readingTitle").textContent =
    "<Shadowbook> — " + story.title;

  renderReadingPage();

  $("readingModal").hidden = false;
  syncModalState();
}

/* =====================================
   CLOSE SHADOWBOOK
===================================== */

function closeReading() {
  $("readingModal").hidden = true;
  syncModalState();
}

/* =====================================
   MODALS
===================================== */

function syncModalState() {
  document.body.classList.toggle(
    "modal-open",
    !$("readingModal").hidden ||
    !$("submitModal").hidden
  );
}

function openSubmit() {
  $("submitModal").hidden = false;
  syncModalState();
  $("storyTitleInput").focus();
}

function closeSubmit() {
  $("submitModal").hidden = true;
  syncModalState();
}

/* =====================================
   GOOGLE SHEETS SUBMISSION

   NO archive insertion.
   NO localStorage saving.
===================================== */

async function submitStory(event) {
  event.preventDefault();

  if (submissionPending) return;

  const title =
    $("storyTitleInput").value.trim();

  const category =
    $("storyCategoryInput").value;

  const content =
    $("storyTextInput").value.trim();

  if (!title || !content) {
    alert("Please complete your story.");
    return;
  }

  if (
    title.length > 90 ||
    content.length > 2200
  ) {
    alert("Your story is too long.");
    return;
  }

  const button = $("submitForm")
    .querySelector('button[type="submit"]');

  if (!button) return;

  submissionPending = true;

  button.disabled = true;
  button.textContent = "Sending...";

  try {
    const formData = new URLSearchParams();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("story", content);

    await fetch(SHEET_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      body: formData,
      redirect: "follow"
    });

    /*
      The browser cannot read an opaque
      no-cors response to verify the save.

      Nothing is added to the archive.
    */

    $("submitForm").reset();
    closeSubmit();

    alert(
      "Thank you for sharing your story.\n\n" +
      "Your submission request was sent.\n" +
      "It will not appear in the public archive.\n\n" +
      "Please note that the server save cannot " +
      "be confirmed from this browser."
    );

  } catch (error) {
    console.error(
      "LEFT OUT submission error:",
      error
    );

    alert(
      "Your submission could not be sent.\n" +
      "Please try again."
    );

  } finally {
    submissionPending = false;

    button.disabled = false;
    button.textContent = "Submit your story ↗";
  }
}

/* =====================================
   INITIALIZATION
===================================== */

function init() {

  /* REMOVE OLD LOCAL SUBMISSIONS */

  clearOldSubmissions();

  stories = [...seedStories];

  /* VIEW SELECTOR */

  addViewSelectorStyles();
  createViewSelector();
  
/* CARD DECK NAVIGATION */

$("deckCriticalButton").addEventListener(
  "click",
  () => setCriticalMode(true)
);

$("deckOriginalButton").addEventListener(
  "click",
  () => setCriticalMode(false)
);


  /* NAVIGATION */

  setupNavigation();
  initShadowIndex();

  renderRecent();
  reshuffle();
  renderArchive();

  /* HOME BUTTONS */

  $("exploreButton").addEventListener(
    "click",
    () => navigate("archive")
  );

  $("seeAllButton").addEventListener(
    "click",
    () => navigate("archive")
  );

  $("aboutExplore").addEventListener(
    "click",
    () => navigate("archive")
  );

  $("scrollCue").addEventListener(
    "click",
    () => {
      $("recentSection").scrollIntoView({
        behavior: "smooth"
      });
    }
  );

  /* SUBMIT TITLE LABEL — friendly invitation */
  const storyTitleField = $("storyTitleInput");
  if (storyTitleField) {
    storyTitleField.placeholder =
      "e.g. I wasn't invited to the party.";

    const titleLabel = document.querySelector(
      'label[for="storyTitleInput"]'
    ) || [...document.querySelectorAll('#submitForm label')].find(label =>
      /what happened\??/i.test(label.textContent.trim())
    );
    if (titleLabel) {
      titleLabel.textContent = "Give your moment a title.";
    }

    // Insert helper once; leave all existing form behavior intact.
    if (!$("storyTitleHelp")) {
        const help = document.createElement("small");
        help.id = "storyTitleHelp";
        help.textContent = "A short sentence is enough.";
        help.style.display = "block";
        help.style.marginTop = "8px";
        help.style.fontFamily = "'IBM Plex Mono', monospace";
        help.style.fontSize = "14px";
        help.style.color = "#777";
        storyTitleField.insertAdjacentElement("afterend", help);
    }
  }

  /* SUBMIT STORY */

  $("shareButton").addEventListener(
    "click",
    () => navigate("index")
  );

  $("detailSubmit").addEventListener(
    "click",
    openSubmit
  );

  $("submitForm").addEventListener(
    "submit",
    submitStory
  );

  const submitButton = $("submitForm")
    .querySelector('button[type="submit"]');

  if (submitButton) {
    submitButton.textContent =
      "Submit your story ↗";
  }

  /* DETAIL SHADOWBOOK — same independent publication as before */
  $("detailShadowbookLink").addEventListener("click", () => {
    if (criticalOn && currentStory) openReading(currentStory);
  });

  /* BACK TO ARCHIVE */

  $("backToArchive").addEventListener(
    "click",
    () => navigate("archive")
  );

  /* CATEGORY FILTER */

  $("categoryToggle").addEventListener(
    "click",
    () => {
      $("categoryMenu").hidden =
        !$("categoryMenu").hidden;
    }
  );

  document.querySelectorAll(
    "[data-category]"
  ).forEach(button => {
    button.addEventListener("click", () => {
      archiveCategory =
        button.dataset.category;

      archiveVisible = 16;

      renderArchive();
      closeCategoryMenu();
    });
  });

  /* RECENTLY ADDED */

  $("recentFilter").addEventListener(
    "click",
    () => {
      archiveSort =
        archiveSort === "recent"
          ? "default"
          : "recent";

      archiveVisible = 16;
      renderArchive();
    }
  );

  /* RANDOM */

  $("randomFilter").addEventListener(
    "click",
    () => {
      archiveSort = "random";

      reshuffle();
      archiveVisible = 16;
      renderArchive();
    }
  );

  /* SEARCH */

  $("searchInput").addEventListener(
    "input",
    event => {
      archiveSearch = event.target.value;
      archiveVisible = 16;
      renderArchive();
    }
  );

  /* LOAD MORE */

  $("loadMoreButton").addEventListener(
    "click",
    () => {
      archiveVisible += 12;
      renderArchive();
    }
  );

  /* EXISTING TOGGLE COMPATIBILITY */

  $("criticalToggle").addEventListener(
    "change",
    event => {
      setCriticalMode(event.target.checked);
    }
  );

  /* CLOSE MODALS */

  $("closeReading").addEventListener(
    "click",
    closeReading
  );

  $("closeSubmit").addEventListener(
    "click",
    closeSubmit
  );

  /* PREVIOUS SHADOWBOOK PAGE */

  $("readingPrev").addEventListener(
    "click",
    () => {
      if (readingIndex > 0) {
        readingIndex--;
        renderReadingPage();
      }
    }
  );

  /* NEXT SHADOWBOOK PAGE */

  $("readingNext").addEventListener(
    "click",
    () => {
      if (
        readingIndex <
        currentReadingPages.length - 1
      ) {
        readingIndex++;
        renderReadingPage();
      }
    }
  );

  /* CLOSE WHEN CLICKING BACKDROP */

  document.querySelectorAll(
    ".modal-backdrop"
  ).forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        closeSubmit();
        closeReading();
      }
    });
  });

  /* ESCAPE KEY */

  document.addEventListener(
    "keydown",
    event => {
      if (event.key === "Escape") {
        closeSubmit();
        closeReading();
        closeCategoryMenu();
      }
    }
  );

  /* CLOSE CATEGORY MENU */

  document.addEventListener(
    "click",
    event => {
      if (
        !$("categoryWrap").contains(
          event.target
        )
      ) {
        closeCategoryMenu();
      }
    }
  );

  /* ROUTING */

  window.addEventListener(
    "hashchange",
    () => route()
  );

  window.addEventListener(
    "popstate",
    () => route()
  );

  route();
}

/* =====================================
   START
===================================== */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    init
  );
} else {
  init();
}
