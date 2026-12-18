import { Waves, ShieldCheck, Sprout, HeartPulse, Fish, Thermometer } from 'lucide-react'

export const categoryKeys = {
  'Basics of El Niño': 'basics',
  'Weather and Safety': 'weatherSafety',
  'Farming and Food': 'farmingFood',
  Health: 'health',
  Oceans: 'oceans',
  'Climate Change': 'climateChange',
}

export const categories = [
  { name: 'Basics of El Niño', Icon: Waves, description: 'What El Niño is, why it happens and how often it returns.' },
  { name: 'Weather and Safety', Icon: ShieldCheck, description: 'Understand alerts and stay safe in heavy rain and floods.' },
  { name: 'Farming and Food', Icon: Sprout, description: 'How rain timing affects crops, harvests and food prices.' },
  { name: 'Health', Icon: HeartPulse, description: 'How heat, floods and dust affect your body.' },
  { name: 'Oceans', Icon: Fish, description: 'Warm water, marine life, fishing and coastlines.' },
  { name: 'Climate Change', Icon: Thermometer, description: 'How a natural cycle and long term warming interact.' },
]

export const lessons = [
  {
    id: 'what-is-el-nino',
    title: "What is El Niño?",
    category: 'Basics of El Niño',
    level: 'Beginner',
    minutes: 4,
    summary: "A simple explanation of El Niño, why it happens and why people around the world pay attention to it.",
    sections: [
      {
        heading: "A warm patch in the Pacific",
        paragraphs: [
          "El Niño is a natural climate pattern. It starts in the Pacific Ocean, where the surface water along the equator becomes warmer than usual.",
          "Normally, steady winds called trade winds push warm surface water towards the west, and cooler water rises to the surface in the east. During El Niño these winds weaken, and the warm water spreads back towards the east.",
        ],
        diagram: { type: 'pacific' },
      },
      {
        heading: "Why a warm ocean changes the weather",
        paragraphs: [
          "Warm water heats the air above it, which creates more clouds and rain over that part of the ocean. This moves the usual rain areas, and because the atmosphere is connected around the world, weather far away also shifts.",
          "Some places get more rain, some get less, and some get more heat.",
        ],
        diagram: {
          type: 'flow',
          title: 'How a warm Pacific changes weather far away',
          steps: ['Warm Pacific water', 'Winds and clouds shift', 'Rain and heat patterns change', 'Floods, dry spells or heat in some places'],
        },
      },
      {
        heading: "How often does it happen?",
        paragraphs: [
          "El Niño returns every two to seven years, with no fixed schedule. A typical event builds over a few months, peaks around the end of the year and fades within nine to twelve months.",
          "Scientists track it by measuring how much warmer than normal the Pacific is. Its opposite, when the same area is cooler than normal, is called La Niña.",
        ],
      },
      {
        heading: "What about Nigeria?",
        paragraphs: [
          "The strongest effects of El Niño are near the Pacific. In West Africa the link is weaker and less consistent, because the Atlantic Ocean and local conditions also play a big part.",
          "That is why you should always check the local forecast from the Nigerian Meteorological Agency (NiMet) instead of assuming what El Niño means for your city.",
        ],
      },
    ],
    takeaways: [
      "El Niño is a natural pattern where the Pacific Ocean surface becomes warmer than usual.",
      "It changes rain and temperature patterns across the world.",
      "It returns every two to seven years and usually lasts nine to twelve months.",
      "Its effect on Nigeria is weaker and less certain, so local forecasts matter.",
    ],
    quiz: [
      {
        question: "What happens to the Pacific Ocean during El Niño?",
        options: ["The surface becomes warmer than usual", "The surface becomes colder than usual", "The water becomes saltier", "The ocean stops moving"],
        answer: 0,
        explanation: "Weaker trade winds let warm surface water spread east, so parts of the Pacific become warmer than usual.",
      },
      {
        question: "About how often does El Niño return?",
        options: ["Every year", "Every two to seven years", "Every fifty years", "Only once a century"],
        answer: 1,
        explanation: "There is no fixed schedule, but El Niño usually returns every two to seven years.",
      },
      {
        question: "Where should you check for reliable local forecasts in Nigeria?",
        options: ["A friend's guess", "NiMet, the Nigerian Meteorological Agency", "Social media rumours", "The date on the calendar"],
        answer: 1,
        explanation: "NiMet issues the official weather and seasonal forecasts for Nigeria.",
      },
    ],
    related: ['oceans-and-el-nino', 'rain-floods-safety'],
  },
  {
    id: 'rain-floods-safety',
    title: "Heavy rain, floods and staying safe",
    category: 'Weather and Safety',
    level: 'Beginner',
    minutes: 5,
    summary: "How to read weather alerts, spot flood danger early and protect yourself and your family when heavy rain arrives.",
    sections: [
      {
        heading: "Why floods happen so fast",
        paragraphs: [
          "When rain falls faster than the ground and drains can absorb it, water runs onto roads and into homes. Blocked drains, built up areas and low lying land make this worse.",
          "A road can go from wet to impassable within minutes, even if the rain looks light where you are standing, because heavy rain upstream can send water your way.",
        ],
      },
      {
        heading: "Understand the alert levels",
        paragraphs: [
          "NiñoWatch uses three levels. Normal means conditions are close to usual. Watch means conditions could turn risky, so stay informed and carry what you need. Warning means danger is likely, so avoid unnecessary trips and follow official guidance.",
        ],
        diagram: {
          type: 'flow',
          title: 'The three alert levels',
          steps: ['Normal: go as planned', 'Watch: be careful and stay informed', 'Warning: avoid risky trips and prepare'],
        },
      },
      {
        heading: "Before, during and after heavy rain",
        paragraphs: [
          "Before: clear the drain near your home, keep your phone charged and keep important documents in a waterproof bag.",
          "During: avoid low lying roads and underpasses, never drive or walk through moving water, and stay away from fallen power lines.",
          "After: do not return to flooded buildings until they are declared safe, and avoid contact with flood water, which can carry germs.",
        ],
      },
    ],
    takeaways: [
      "Floods can rise within minutes, so act early.",
      "Never drive or walk through moving water.",
      "Watch means stay informed. Warning means avoid risky trips.",
      "Flood water can carry germs, so avoid contact with it.",
    ],
    quiz: [
      {
        question: "What should you do if a road ahead is flooded?",
        options: ["Drive through quickly", "Turn back and use another route", "Walk through to check the depth", "Wait in the middle of the road"],
        answer: 1,
        explanation: "Even shallow moving water can sweep away a person or a car, so turning back is the safest choice.",
      },
      {
        question: "What does a Watch level mean?",
        options: ["Nothing to worry about", "Conditions could turn risky, so stay informed", "Danger is certain right now", "The alert has ended"],
        answer: 1,
        explanation: "Watch means conditions could become risky, so carry what you need and keep checking updates.",
      },
      {
        question: "Why can flood water be dangerous even after the rain stops?",
        options: ["It is always clean", "It can carry germs and hide hazards such as open drains", "It cannot move", "It only affects boats"],
        answer: 1,
        explanation: "Flood water mixes with waste and can hide open drains and debris, so avoid contact with it.",
      },
    ],
    related: ['health-and-weather', 'what-is-el-nino'],
  },
  {
    id: 'farming-and-food',
    title: "El Niño and your crops",
    category: 'Farming and Food',
    level: 'Intermediate',
    minutes: 6,
    summary: "How changes in rainfall timing can affect planting, harvests and food prices, and what farmers can do to prepare.",
    sections: [
      {
        heading: "Timing matters as much as the amount",
        paragraphs: [
          "Crops need rain at the right time. A late start to the rainy season, a long dry spell in the middle or heavy rain at harvest can each damage yields, even when the total rainfall for the year looks normal.",
          "When the climate pattern shifts, these timing changes become more likely in some seasons.",
        ],
      },
      {
        heading: "Prepare before planting",
        paragraphs: [
          "Seasonal forecasts from NiMet give an early idea of when the rains may start and end. Your local agricultural extension officer can help you choose seed varieties that cope with dry spells or wet soil, and advise on planting dates for your area.",
        ],
        diagram: {
          type: 'flow',
          title: 'A simple planting plan',
          steps: ['Check the seasonal forecast', 'Choose suitable seed varieties', 'Plant when the rains are steady', 'Protect and store the harvest'],
        },
      },
      {
        heading: "Protect the harvest and your income",
        paragraphs: [
          "Dig drainage channels on fields that flood, mulch to hold moisture in dry weather, and store grain in a dry, ventilated place to prevent mould.",
          "If dry spells or floods reduce harvests, food prices at the market can rise, so saving a little during a good season helps you cope.",
        ],
      },
    ],
    takeaways: [
      "Rain timing can matter as much as the total amount.",
      "Check the seasonal forecast before you plant.",
      "Ask your extension officer about seed varieties and planting dates.",
      "Good drainage and dry storage protect your harvest.",
    ],
    quiz: [
      {
        question: "Which can hurt crops even when the total yearly rainfall looks normal?",
        options: ["Rain arriving at the wrong time", "Too many sunny mornings", "A short walk to the farm", "Cool evenings"],
        answer: 0,
        explanation: "A late start, a long dry spell or heavy rain at harvest can damage crops even if the yearly total looks normal.",
      },
      {
        question: "Who can help you choose seed varieties and planting dates?",
        options: ["A local agricultural extension officer", "A random online post", "A weather rumour", "Nobody can help"],
        answer: 0,
        explanation: "Extension officers know the local conditions and can match seed varieties and planting dates to your area.",
      },
      {
        question: "How can you protect stored grain?",
        options: ["Keep it damp and covered in plastic bags", "Store it in a dry, ventilated place", "Leave it outside in the open", "Mix it with wet soil"],
        answer: 1,
        explanation: "Dry, ventilated storage prevents mould and pests.",
      },
    ],
    related: ['what-is-el-nino', 'climate-change-and-el-nino'],
  },
  {
    id: 'health-and-weather',
    title: "Weather, heat and your health",
    category: 'Health',
    level: 'Beginner',
    minutes: 5,
    summary: "How heat, floods and dust affect health, and simple habits that protect you and the people around you.",
    sections: [
      {
        heading: "Heat and the body",
        paragraphs: [
          "When it is very hot and humid, your body struggles to cool down. Warning signs of heat exhaustion include heavy sweating, headache, dizziness, nausea and feeling weak.",
          "Children, older adults, pregnant women and people who work outdoors are at higher risk. Move to shade, drink water and rest. Get medical help if the symptoms do not improve.",
        ],
      },
      {
        heading: "Floods and germs",
        paragraphs: [
          "Flood water mixes with waste and can carry germs that cause illnesses such as cholera and typhoid. Standing water also gives mosquitoes places to breed, and mosquitoes spread malaria.",
          "Drink safe water, wash your hands often, cover your food and drain standing water around your home.",
        ],
        diagram: {
          type: 'flow',
          title: 'How heavy rain can lead to illness',
          steps: ['Heavy rain', 'Standing water and flooded drains', 'Mosquitoes breed and germs spread', 'Risk of illness rises'],
        },
      },
      {
        heading: "Dust and breathing",
        paragraphs: [
          "In dry, dusty weather, fine dust can irritate the eyes, nose and chest. People with asthma or chest problems may feel worse.",
          "Cover your nose and mouth when it is dusty, keep windows closed during dusty hours and keep any prescribed medicine close.",
        ],
      },
    ],
    takeaways: [
      "Drink water often and rest in the shade when it is very hot.",
      "Children, older adults and outdoor workers need extra care in the heat.",
      "Drain standing water and keep drinking water safe after floods.",
      "Cover your nose and mouth when the air is dusty.",
    ],
    quiz: [
      {
        question: "Which is a warning sign of heat exhaustion?",
        options: ["Dizziness and heavy sweating", "A runny nose only", "Feeling extra cold", "Sleeping very well"],
        answer: 0,
        explanation: "Heavy sweating, dizziness, headache and nausea are common warning signs of heat exhaustion.",
      },
      {
        question: "Why should you drain standing water around your home?",
        options: ["Mosquitoes breed in it", "It makes the floor shiny", "It attracts more rain", "It cools the house"],
        answer: 0,
        explanation: "Mosquitoes lay eggs in standing water, and some mosquitoes spread malaria.",
      },
      {
        question: "What can help in dusty weather?",
        options: ["Cover your nose and mouth", "Exercise outside at noon", "Open all the windows", "Skip drinking water"],
        answer: 0,
        explanation: "Covering your nose and mouth reduces the dust you breathe in.",
      },
    ],
    related: ['rain-floods-safety', 'what-is-el-nino'],
  },
  {
    id: 'oceans-and-el-nino',
    title: "The ocean and El Niño",
    category: 'Oceans',
    level: 'Intermediate',
    minutes: 5,
    summary: "How a warming ocean changes marine life, fishing and coastlines, and why scientists watch ocean temperatures closely.",
    sections: [
      {
        heading: "Why ocean temperature matters",
        paragraphs: [
          "Oceans absorb most of the extra heat on Earth and move it around. Scientists measure the sea surface temperature anomaly, which is how much warmer or cooler the surface is than the long term average for that place and time of year.",
          "When the central Pacific stays about half a degree Celsius above normal for several months, it is a sign of El Niño.",
        ],
      },
      {
        heading: "Life in the water",
        paragraphs: [
          "Normally, cool, nutrient rich water rises to the surface near South America and feeds fish. During El Niño this upwelling weakens, so fish move away or die back and fishing communities lose catch.",
          "Warm water can also cause coral bleaching, where corals lose their colour and may die.",
        ],
        diagram: {
          type: 'flow',
          title: 'How El Niño affects fishing',
          steps: ['Trade winds weaken', 'Cool, nutrient rich water rises less', 'Fish stocks fall', 'Fishing communities lose income'],
        },
      },
      {
        heading: "The Atlantic matters for Nigeria",
        paragraphs: [
          "For Nigeria, the Atlantic Ocean in the Gulf of Guinea matters as much as the Pacific. Warmer than normal water there can feed heavier rain along the coast, while cooler water can mean less.",
          "Scientists watch both oceans together when they make seasonal forecasts.",
        ],
      },
    ],
    takeaways: [
      "The sea surface temperature anomaly shows how far the water is from normal.",
      "El Niño weakens upwelling, which hurts fish stocks and fishing communities.",
      "Warm water can bleach corals.",
      "The Atlantic Ocean strongly affects weather along Nigeria's coast.",
    ],
    quiz: [
      {
        question: "What does a sea surface temperature anomaly measure?",
        options: ["How much warmer or cooler the surface is than average", "How deep the ocean is", "How salty the water is", "How fast boats travel"],
        answer: 0,
        explanation: "The anomaly compares the current surface temperature with the long term average for that place and time of year.",
      },
      {
        question: "What happens to cool, nutrient rich water during El Niño?",
        options: ["It rises less, which hurts fish stocks", "It rises more and fish multiply", "It freezes", "Nothing changes"],
        answer: 0,
        explanation: "Weaker upwelling means fewer nutrients near the surface, so fish stocks fall.",
      },
      {
        question: "Which ocean strongly affects the weather along Nigeria's coast?",
        options: ["The Atlantic", "The Arctic", "The Indian Ocean", "The Southern Ocean"],
        answer: 0,
        explanation: "Water temperatures in the Atlantic's Gulf of Guinea influence rain along the coast.",
      },
    ],
    related: ['what-is-el-nino', 'climate-change-and-el-nino'],
  },
  {
    id: 'climate-change-and-el-nino',
    title: "El Niño and climate change",
    category: 'Climate Change',
    level: 'Advanced',
    minutes: 7,
    summary: "How a natural cycle and long term warming interact, and what scientists do and do not yet know.",
    sections: [
      {
        heading: "Two different things",
        paragraphs: [
          "El Niño is a natural cycle that comes and goes over a few years. Climate change is a long term rise in global temperatures, driven mainly by greenhouse gases from burning fuels such as coal, oil and gas.",
          "They are separate, but together they shape the weather we experience.",
        ],
      },
      {
        heading: "A warmer baseline, bigger extremes",
        paragraphs: [
          "Because the planet is warmer overall, an El Niño year now sits on top of a higher starting point. That is why recent strong El Niño years have often brought record global heat.",
          "A warmer atmosphere also holds more moisture, which can make heavy rain events more intense.",
        ],
        diagram: {
          type: 'flow',
          title: 'How the two combine',
          steps: ['Long term warming raises the baseline', 'El Niño adds extra heat for a year or so', 'Heat records are more likely to break', 'Heavy rain and heat waves can hit harder'],
        },
      },
      {
        heading: "What scientists are still working out",
        paragraphs: [
          "Researchers are still studying whether climate change will make El Niño events more frequent or stronger. Computer models do not fully agree, so scientists describe this as an open question.",
          "What is clearer is that warming raises the risk of heat waves and heavy rain, which is why preparing for both matters.",
        ],
      },
      {
        heading: "What you can do",
        paragraphs: [
          "Individual and community choices add up. Use energy wisely, protect trees and wetlands, improve drainage and shade in your neighbourhood, and support local planning that prepares for floods and heat.",
        ],
      },
    ],
    takeaways: [
      "El Niño is a natural cycle. Climate change is a long term warming trend.",
      "Warming raises the starting point, so heat records are easier to break.",
      "Scientists are still studying whether El Niño itself will change.",
      "Preparing for both heat and heavy rain is wise.",
    ],
    quiz: [
      {
        question: "Which statement is true?",
        options: ["El Niño is a natural cycle and climate change is a long term warming trend", "They are exactly the same thing", "Climate change only happens during El Niño", "El Niño creates greenhouse gases"],
        answer: 0,
        explanation: "El Niño comes and goes naturally, while climate change is a long term rise in global temperatures.",
      },
      {
        question: "Why are strong El Niño years more likely to break heat records now?",
        options: ["They add heat on top of an already warmer baseline", "Because winter has ended", "Because clocks change", "Because the sun gets closer"],
        answer: 0,
        explanation: "The planet is warmer overall, so the extra heat from El Niño starts from a higher level.",
      },
      {
        question: "What do scientists still not fully agree on?",
        options: ["Whether climate change will make El Niño more frequent or stronger", "Whether El Niño is a natural pattern", "Whether the ocean absorbs heat", "Whether rain is made of water"],
        answer: 0,
        explanation: "Computer models differ on how El Niño itself will change, so this remains an open question.",
      },
    ],
    related: ['what-is-el-nino', 'farming-and-food'],
  },
]

export const glossary = [
  { term: "El Niño", definition: "The warm phase of ENSO, when the surface of the central and eastern Pacific Ocean is warmer than usual." },
  { term: "ENSO", definition: "Short for El Niño Southern Oscillation. It is the name for the whole Pacific cycle that swings between El Niño, neutral conditions and La Niña." },
  { term: "La Niña", definition: "The cool phase of ENSO, when the same part of the Pacific is cooler than usual." },
  { term: "Sea surface temperature anomaly", definition: "How much warmer or cooler the sea surface is compared with its long term average for that place and time of year." },
  { term: "Seasonal forecast", definition: "An outlook for the coming months that says whether rain and temperature are likely to be above, near or below normal. In Nigeria it is issued by NiMet." },
  { term: "Trade winds", definition: "Steady winds that blow from east to west near the equator. They weaken during El Niño." },
  { term: "Upwelling", definition: "When cool, nutrient rich water rises from deep in the ocean to the surface. It feeds fish and weakens during El Niño." },
  { term: "Walker circulation", definition: "A giant loop of air above the tropical Pacific. Air rises over warm water in the west and sinks in the east. El Niño weakens this loop." },
]