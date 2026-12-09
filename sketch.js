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
    s: "A performance-oriented society turns personal development into something publicly measurable."
  },

  // STORY 03
  {
    q: [
      "What does it mean to be present?",
      "Was I excluded, or did I feel disconnected?",
      "Can belonging exist without constant attention?"
    ],
    e: "Physical presence and emotional belonging are not necessarily the same.",
    s: "Being connected does not guarantee that we feel close to one another."
  },

  // STORY 04
  {
    q: [
      "What did I know about the invitation?",
      "Could there have been an ordinary explanation?",
      "Did the photograph change my memory of that evening?"
    ],
    e: "Uncertainty is not evidence of rejection.",
    s: "An image does not contain all the relationships and decisions surrounding an event."
  },

  // STORY 05
  {
    q: [
      "What am I imagining happened without me?",
      "Do I want to participate or do I want to feel wanted?",
      "Would being there necessarily have made me happier?"
    ],
    e: "I can care about my friends without participating in every moment.",
    s: "The visibility of others can produce the feeling that participation should never end."
  },

  // STORY 06
  {
    q: [
      "What kind of future am I expected to pursue?",
      "Whose approval am I seeking?",
      "Is the feeling of falling behind based on actual circumstances?"
    ],
    e: "A meaningful life is not identical to a successful public image.",
    s: "The demand to improve ourselves can turn everyday existence into continuous self-evaluation."
  },

  // STORY 07
  {
    q: [
      "Which achievements am I choosing to compare?",
      "What parts of another person's journey remain invisible?",
      "Why do I treat a different timeline as a failure?"
    ],
    e: "Difference is not proof of deficiency.",
    s: "Comparison becomes powerful when diverse experiences are reduced to a single scale."
  },

  // STORY 08
  {
    q: [
      "Did I expect an invitation that was never promised?",
      "What did I assume about our friendship?",
      "Could I ask instead of silently constructing an explanation?"
    ],
    e: "Other people's actions do not automatically determine my identity.",
    s: "Immediate access to social information may encourage us to react before we understand."
  },

  // STORY 09
  {
    q: [
      "Does a private group chat necessarily mean exclusion?",
      "What do I actually know about their conversations?",
      "Am I confusing privacy with rejection?"
    ],
    e: "I do not need access to every space in order to belong.",
    s: "Digital communication makes some relationships visible while leaving others hidden."
  },

  // STORY 10
  {
    q: [
      "Is success a destination or an ongoing process?",
      "What achievements have I stopped recognizing in myself?",
      "Would my goals change without an audience?"
    ],
    e: "I can define accomplishment through my own choices.",
    s: "When success becomes a public performance, private satisfaction may become secondary."
  },

  // STORY 11
  {
    q: [
      "Did anyone actually ignore me?",
      "What expectations did I bring into the gathering?",
      "Could I have experienced the same moment differently?"
    ],
    e: "Feeling unseen does not mean I have no significance.",
    s: "Visibility and recognition are different experiences."
  },

  // STORY 12
  {
    q: [
      "Why did this photograph affect me?",
      "What did I imagine about the atmosphere?",
      "Would I interpret it differently if I felt secure?"
    ],
    e: "My emotional response is real, but my interpretation can remain open.",
    s: "Continuous access to other people's moments can intensify the imagined meaning of absence."
  },

  // STORY 13
  {
    q: [
      "What makes a life interesting?",
      "Who benefits when ordinary life feels insufficient?",
      "Would I judge my life differently without social media?"
    ],
    e: "An ordinary life can still be meaningful.",
    s: "Digital platforms encourage the presentation of exceptional moments."
  },

  // STORY 14
  {
    q: [
      "Why am I measuring time through milestones?",
      "What opportunities exist only on my own path?",
      "Can growth happen without visible achievement?"
    ],
    e: "There is no single correct schedule for becoming myself.",
    s: "Social expectations can transform time into a measure of productivity."
  },

  // STORY 15
  {
    q: [
      "What was I hoping someone would notice?",
      "Did I communicate my needs?",
      "Can I distinguish loneliness from being unwanted?"
    ],
    e: "I can acknowledge loneliness without defining myself through it.",
    s: "Social interaction does not necessarily produce genuine attention."
  },

  // STORY 16
  {
    q: [
      "When did I associate achievement with worth?",
      "What would enough look like?",
      "Can I recognize a life beyond productivity?"
    ],
    e: "My value does not have to be earned through constant achievement.",
    s: "Performance culture encourages endless self-improvement."
  },

  // STORY 17
  {
    q: [
      "Does belonging require inclusion in every conversation?",
      "What relationships exist outside this digital space?",
      "Can groups exist without rejecting outsiders?"
    ],
    e: "I am more than the spaces to which I have access.",
    s: "Online groups create visible boundaries that make inclusion appear measurable."
  },

  // STORY 18
  {
    q: [
      "Did I choose to rest?",
      "Why did my decision begin to feel wrong?",
      "Can I enjoy an evening without comparing it?"
    ],
    e: "Choosing not to participate is also an exercise of freedom.",
    s: "The pressure to experience everything can make voluntary absence feel like deprivation."
  },

  // STORY 19
  {
    q: [
      "How much of their lives am I actually seeing?",
      "Who selected these moments?",
      "Am I comparing a curated archive to everyday reality?"
    ],
    e: "What remains unseen can be just as real as what is displayed.",
    s: "Digital archives present selected moments that may be mistaken for complete lives."
  },

  // STORY 20
  {
    q: [
      "What evidence suggests they forgot me?",
      "What would I learn by asking directly?",
      "What alternative explanations could exist?"
    ],
    e: "I can seek clarification without making rejection my starting assumption.",
    s: "Partial information can create an impression of certainty."
  },

  // STORY 21
  {
    q: [
      "Does their opportunity diminish my possibilities?",
      "What does this disappointment reveal about my desires?",
      "Could I acknowledge envy without condemning myself?"
    ],
    e: "Another person's success does not determine my possibilities.",
    s: "Competition can transform another person's achievement into evidence of inadequacy."
  },

  // STORY 22
  {
    q: [
      "Did I actually want to attend?",
      "Am I mourning the event or the possibility of inclusion?",
      "Can contradictory feelings coexist?"
    ],
    e: "I can want recognition without wanting participation.",
    s: "Endless possibilities can make every choice seem accompanied by loss."
  },

  // STORY 23
  {
    q: [
      "Why did learning afterwards feel different?",
      "Did I assume the invitation was intentionally withheld?",
      "Could this be discussed instead of silently interpreted?"
    ],
    e: "I can respond to uncertainty through dialogue.",
    s: "Stories circulate beyond the moments they describe."
  },

  // STORY 24
  {
    q: [
      "What kind of recognition am I seeking?",
      "Does silence necessarily mean indifference?",
      "What would genuine attention look like?"
    ],
    e: "My existence is not dependent on being continuously noticed.",
    s: "Visibility is not equivalent to care."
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
  leftTitle: "33333ictitious Smartphone Essay on Friendship",

  left: `I’ve heard say that ‘tHELLO TEST 123updates, but no friendship updates.’ I didn’t immediately understand whether it referred to status updates put on Facebook or updates in your actual status – your salary and your prestige and everything that tags along: the social circles you move in, jokes you make, what you eat, where you go out – that leave your friends hanging. The friends don’t update along but are left behind. Update into obsolescence. 






`,


  right: `‘Sorry, drinks are calling.’Maybe there’s no difference. If a status is updated ‘in real life’, you can see it doing the same on the social networks: the meter starts to count, first a few are added, then handfuls, dozens, hundreds at once. In this violence of the masses the old friendships are rendered invisible, they will always succumb to those with greater status.This other sort of status update can just as well be regarded as a friend update.`
      },

      {
        left: ` People need to be tagged in pictures, a little box circumscribing their faces. On Twitter: the reply, the favorite, the retweet.

       Everyone’s promoted. You, you, and you! 
       
     The less often you are invited to join, the faster you run behind in the game of rankings, without mercy you float downwards, to that unholy place that no-one ever reaches in their scrollings, or even further, into the bottomless pit from where no update is ever called up to parade on the feeds of the network.  
       `,

        right: `QUESTION 03

What part of this story exists only in my imagination?

EXISTENTIAL REFLECTION

An event I did not attend cannot define the value of my existence.`
      }
    ]
  },

  /* ===================================
     STORY 02
      My friends have already graduated.
  =================================== */

  story02: {
    pages: [
      {
        left: `A performance-oriented society turns personal development into something publicly measurable.

We begin to understand our own lives through comparison with the lives of others.`,

        right: `When achievement becomes visible, progress can begin to resemble a competition.

Whose standards are we pursuing?

What does moving forward actually mean?`
      },

      {
        left: `Who decides what moving forward means?

Am I comparing my everyday life with someone else's achievements?`,

        right: `Would I still feel behind if I could not see their progress?

My life does not need to follow someone else's timeline.`
      }
    ]
  },

  /* ===================================
     STORY 03
      I was there, but nobody noticed I was quiet.
  =================================== */

  story03: {
    pages: [
      {
        left: `Being connected does not guarantee that we feel close to one another.

We can be surrounded by others and still experience isolation.`,

        right: `An experience of loneliness can happen in the middle of a crowd.

Connection is more complex than proximity.

What does it mean to truly belong?`
      },

      {
        left: `What does it mean to be present?

Was I excluded, or did I feel disconnected?`,

        right: `Can belonging exist without constant attention?

Physical presence and emotional belonging are not necessarily the same.`
      }
    ]
  },

  /* ===================================
     STORY 04
      I was missing from the group photo.
  =================================== */

  story04: {
    pages: [
      {
        left: `An image does not contain all the relationships and decisions surrounding an event.

What we see is only a small part of what happened.`,

        right: `The story of an event is not identical to the event itself.

Online images create partial records.

The missing details are often completed by imagination.`
      },

      {
        left: `What did I know about the invitation?

Could there have been an ordinary explanation?`,

        right: `Did the photograph change my memory of that evening?

Uncertainty is not evidence of rejection.`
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
        left: `The visibility of others can produce the feeling that participation should never end.

Every missed gathering can appear to be a lost opportunity.`,

        right: `When social life becomes continuously visible, ordinary absence may feel like a personal failure.

But is participation always necessary for belonging?`
      },

      {
        left: `What am I imagining happened without me?

Do I want to participate or do I want to feel wanted?`,

        right: `Would being there necessarily have made me happier?

I can care about my friends without participating in every moment.`
      }
    ]
  },

  /* ===================================
     STORY 06
      I keep seeing new jobs announced online.
  =================================== */

  story06: {
    pages: [
      {
        left: `The demand to improve ourselves can turn everyday existence into continuous self-evaluation.

We begin to measure ourselves through visible performance.`,

        right: `A society organized around performance can make private aspirations feel subject to measurement.

Does achievement determine the value of a life?`
      },

      {
        left: `What kind of future am I expected to pursue?

Whose approval am I seeking?`,

        right: `Is the feeling of falling behind based on actual circumstances?

A meaningful life is not identical to a successful public image.`
      }
    ]
  },

  /* ===================================
     STORY 07
      My classmates are winning awards.
  =================================== */

  story07: {
    pages: [
      {
        left: `Comparison becomes powerful when diverse experiences are reduced to a single scale.

Different journeys begin to look like a competition.`,

        right: `Two lives cannot be fully compared using visible achievements alone.

The differences between them cannot be measured through a single timeline.`
      },

      {
        left: `Which achievements am I choosing to compare?

What parts of another person's journey remain invisible?`,

        right: `Why do I treat a different timeline as a failure?

Difference is not proof of deficiency.`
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
        left: `Immediate access to social information may encourage us to react before we understand.

We witness an event without knowing its full context.`,

        right: `The ability to see social activity does not provide the full context of every decision.

Sometimes we construct explanations before asking questions.`
      },

      {
        left: `Did I expect an invitation that was never promised?

What did I assume about our friendship?`,

        right: `Could I ask instead of silently constructing an explanation?

Other people's actions do not automatically determine my identity.`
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
        left: `Digital communication makes some relationships visible while leaving others hidden.

The existence of a private space can feel like a form of exclusion.`,

        right: `But missing information is not proof of hostile intention.

Privacy and rejection are not necessarily the same thing.`
      },

      {
        left: `Does a private group chat necessarily mean exclusion?

What do I actually know about their conversations?`,

        right: `Am I confusing privacy with rejection?

I do not need access to every space in order to belong.`
      }
    ]
  },

  /* ===================================
     STORY 10
      My work never gets the recognition theirs does.
  =================================== */

  story10: {
    pages: [
      {
        left: `When success becomes a public performance, private satisfaction may become secondary.

Achievement becomes something that must be displayed.`,

        right: `The public display of achievement can influence what people consider valuable.

Would our definitions of success change without an audience?`
      },

      {
        left: `Is success a destination or an ongoing process?

What achievements have I stopped recognizing in myself?`,

        right: `Would my goals change without an audience?

I can define accomplishment through my own choices.`
      }
    ]
  },

  /* ===================================
     STORY 11
      I tried to speak, but the conversation moved on.
  =================================== */

  story11: {
    pages: [
      {
        left: `Visibility and recognition are different experiences.

Being seen is not necessarily the same as being understood.`,

        right: `A person may be visible without feeling understood.

Recognition involves more than the simple presence of others.`
      },

      {
        left: `Did anyone actually ignore me?

What expectations did I bring into the gathering?`,

        right: `Could I have experienced the same moment differently?

Feeling unseen does not mean I have no significance.`
      }
    ]
  },

  /* ===================================
     STORY 12
      Their holiday photos made my weekend feel empty.
  =================================== */

  story12: {
    pages: [
      {
        left: `Continuous access to other people's moments can intensify the imagined meaning of absence.

Images invite us to imagine experiences beyond the frame.`,

        right: `An image can become a screen onto which we project fears and expectations.

What is visible, and what have we invented?`
      },

      {
        left: `Why did this photograph affect me?

What did I imagine about the atmosphere?`,

        right: `Would I interpret it differently if I felt secure?

My emotional response is real, but my interpretation can remain open.`
      }
    ]
  },

  /* ===================================
     STORY 13
      I don’t have an interesting life.
  =================================== */

  story13: {
    pages: [
      {
        left: `Digital platforms encourage the presentation of exceptional moments.

Ordinary life becomes less visible than extraordinary experiences.`,

        right: `The circulation of highlights can make everyday experience appear less valuable.

But who decides what is interesting?

Can an ordinary moment be meaningful?`
      },

      {
        left: `What makes a life interesting?

Who benefits when ordinary life feels insufficient?`,

        right: `Would I judge my life differently without social media?

An ordinary life can still be meaningful.`
      }
    ]
  },

  /* ===================================
     STORY 14
      Everyone my age seems to have a plan.
  =================================== */

  story14: {
    pages: [
      {
        left: `Social expectations can transform time into a measure of productivity.

Every period of life seems to demand a visible achievement.`,

        right: `Periods of uncertainty may feel wasted when time is measured primarily through achievement.

What if growth does not always appear as progress?`
      },

      {
        left: `Why am I measuring time through milestones?

What opportunities exist only on my own path?`,

        right: `Can growth happen without visible achievement?

There is no single correct schedule for becoming myself.`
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
        left: `Social interaction does not necessarily produce genuine attention.

We can communicate constantly without feeling connected.`,

        right: `The quantity of interactions cannot describe the quality of relationships.

Attention cannot always be measured by how often someone responds.`
      },

      {
        left: `What was I hoping someone would notice?

Did I communicate my needs?`,

        right: `Can I distinguish loneliness from being unwanted?

I can acknowledge loneliness without defining myself through it.`
      }
    ]
  },

  /* ===================================
     STORY 16
      Taking a break makes me feel unproductive.
  =================================== */

  story16: {
    pages: [
      {
        left: `Performance culture encourages endless self-improvement.

The self becomes something that must constantly be developed.`,

        right: `The pressure to optimize the self can make rest and imperfection difficult to accept.

When does improvement become an obligation?`
      },

      {
        left: `When did I associate achievement with worth?

What would enough look like?`,

        right: `Can I recognize a life beyond productivity?

My value does not have to be earned through constant achievement.`
      }
    ]
  },

  /* ===================================
     STORY 17
      I discovered a members-only online community.
  =================================== */

  story17: {
    pages: [
      {
        left: `Online groups create visible boundaries that make inclusion appear measurable.

Membership becomes something we can see.`,

        right: `Digital group membership is only one aspect of a relationship.

The boundaries of a chat do not necessarily define the boundaries of belonging.`
      },

      {
        left: `Does belonging require inclusion in every conversation?

What relationships exist outside this digital space?`,

        right: `Can groups exist without rejecting outsiders?

I am more than the spaces to which I have access.`
      }
    ]
  },

  /* ===================================
     STORY 18
      I chose to stay home, then regretted it.
  =================================== */

  story18: {
    pages: [
      {
        left: `The pressure to experience everything can make voluntary absence feel like deprivation.

Rest becomes something we must justify.`,

        right: `Staying home may appear like missing an opportunity rather than making a meaningful choice.

But absence can also be intentional.`
      },

      {
        left: `Did I choose to rest?

Why did my decision begin to feel wrong?`,

        right: `Can I enjoy an evening without comparing it?

Choosing not to participate is also an exercise of freedom.`
      }
    ]
  },

  /* ===================================
     STORY 19
      I compare my ordinary days to their highlights.
  =================================== */

  story19: {
    pages: [
      {
        left: `Digital archives present selected moments that may be mistaken for complete lives.

Every archive is shaped by what is included and excluded.`,

        right: `Selection and omission shape the stories people tell about themselves.

What remains invisible can be just as important as what appears.`
      },

      {
        left: `How much of their lives am I actually seeing?

Who selected these moments?`,

        right: `Am I comparing a curated archive to everyday reality?

What remains unseen can be just as real as what is displayed.`
      }
    ]
  },

  /* ===================================
     STORY 20
      I don’t know whether they forgot to invite me.
  =================================== */

  story20: {
    pages: [
      {
        left: `Partial information can create an impression of certainty.

We interpret absence through the information available to us.`,

        right: `The visibility of an event does not reveal the decisions behind invitations.

Not knowing is different from knowing that we were rejected.`
      },

      {
        left: `What evidence suggests they forgot me?

What would I learn by asking directly?`,

        right: `What alternative explanations could exist?

I can seek clarification without making rejection my starting assumption.`
      }
    ]
  },

  /* ===================================
     STORY 21
      Someone else was chosen for the project.
  =================================== */

  story21: {
    pages: [
      {
        left: `Competition can transform another person's achievement into evidence of inadequacy.

Their success begins to feel like our failure.`,

        right: `Public recognition may encourage us to interpret opportunities through scarcity.

But another person's path does not necessarily close our own.`
      },

      {
        left: `Does their opportunity diminish my possibilities?

What does this disappointment reveal about my desires?`,

        right: `Could I acknowledge envy without condemning myself?

Another person's success does not determine my possibilities.`
      }
    ]
  },

  /* ===================================
     STORY 22
      I wanted to be invited, not necessarily to go.
  =================================== */

  story22: {
    pages: [
      {
        left: `Endless possibilities can make every choice seem accompanied by loss.

Even a choice we make freely can begin to feel wrong.`,

        right: `Fear of missing out sometimes concerns the desire to remain included.

We may want to be invited without wanting to participate.`
      },

      {
        left: `Did I actually want to attend?

Am I mourning the event or the possibility of inclusion?`,

        right: `Can contradictory feelings coexist?

I can want recognition without wanting participation.`
      }
    ]
  },

  /* ===================================
     STORY 23
      I heard about their plans only afterwards.
  =================================== */

  story23: {
    pages: [
      {
        left: `Stories circulate beyond the moments they describe.

An event may become meaningful to us only after we encounter its traces.`,

        right: `An event may become emotionally significant after encountering its digital traces.

The story we imagine can affect us as strongly as the event itself.`
      },

      {
        left: `Why did learning afterwards feel different?

Did I assume the invitation was intentionally withheld?`,

        right: `Could this be discussed instead of silently interpreted?

I can respond to uncertainty through dialogue.`
      }
    ]
  },

  /* ===================================
     STORY 24
      I posted something important and nobody reacted.
  =================================== */

  story24: {
    pages: [
      {
        left: `Visibility is not equivalent to care.

Being noticed is different from being recognized or understood.`,

        right: `Recognition involves more than exposure.

The absence of attention does not necessarily describe the value of a person.`
      },

      {
        left: `What kind of recognition am I seeking?

Does silence necessarily mean indifference?`,

        right: `What would genuine attention look like?

My existence is not dependent on being continuously noticed.`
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
  count.textContent = group.entries.length + " quotes";
  heading.append(title, count);

  const intro = document.createElement("p");
  intro.className = "si-list-intro";
  intro.textContent = group.introduction;
  list.append(heading, intro);

  group.entries.forEach((entry, index) => {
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
