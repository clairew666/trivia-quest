const triviaTopicData = [
  {
    id: "history",
    name: "History",
    color: "#f59e0b",
    facts: [
      "The Great Pyramid of Giza was built in ancient Egypt more than 4,000 years ago.",
      "The Roman Empire once stretched across much of Europe, North Africa, and western Asia.",
      "The Magna Carta was signed in England in 1215 and limited royal power.",
      "The printing press helped books and ideas spread much faster in Europe.",
      "The Renaissance was a period of renewed interest in art, science, and classical learning.",
      "The Industrial Revolution changed work by using machines, factories, and steam power.",
      "World War I began in 1914 and ended in 1918.",
      "The United Nations was founded after World War II to encourage international cooperation.",
      "The civil rights movement challenged racial segregation and unequal treatment.",
      "Archaeologists study objects and ruins to learn about past human life."
    ],
    questions: [
      [0, "Easy", "Which ancient civilization built the Great Pyramid of Giza?", ["Egyptians", "Romans", "Vikings", "Aztecs"], 0, "The Great Pyramid of Giza was built in ancient Egypt."],
      [1, "Medium", "At its height, the Roman Empire controlled land around which sea?", ["Mediterranean Sea", "Baltic Sea", "Caribbean Sea", "Bering Sea"], 0, "Rome controlled many lands around the Mediterranean."],
      [2, "Hard", "What did the Magna Carta limit?", ["Royal power", "Ocean tides", "Printing speed", "Mountain height"], 0, "The Magna Carta placed limits on the English king's power."],
      [3, "Easy", "Which invention helped books spread much faster in Europe?", ["Printing press", "Steam train", "Compass", "Camera"], 0, "The printing press made copying books quicker and cheaper."],
      [4, "Medium", "The Renaissance is linked with renewed interest in what?", ["Art, science, and classical learning", "Only farming", "Only shipbuilding", "Video games"], 0, "The Renaissance revived many areas of learning and creativity."],
      [5, "Medium", "What powered many early Industrial Revolution machines?", ["Steam power", "Solar panels", "Jet fuel", "Batteries only"], 0, "Steam engines helped drive factories, pumps, and trains."],
      [6, "Easy", "In which year did World War I begin?", ["1914", "1814", "1945", "2001"], 0, "World War I began in 1914."],
      [7, "Medium", "Why was the United Nations founded?", ["To encourage international cooperation", "To run all schools", "To choose Olympic teams", "To print money"], 0, "The UN was created after World War II to support peace and cooperation."],
      [8, "Medium", "What did the civil rights movement challenge?", ["Segregation and unequal treatment", "Gravity", "Ocean currents", "The printing press"], 0, "Civil rights activists fought laws and customs that treated people unequally."],
      [9, "Easy", "Who studies objects and ruins from the past?", ["Archaeologists", "Meteorologists", "Dentists", "Pilots"], 0, "Archaeologists use evidence from objects, buildings, and remains." ]
    ]
  },
  {
    id: "geography",
    name: "Geography",
    color: "#22c55e",
    facts: [
      "The Nile is often listed as the longest river in the world.",
      "Mount Everest is the highest mountain above sea level.",
      "The equator divides Earth into the Northern and Southern Hemispheres.",
      "The Sahara is the largest hot desert on Earth.",
      "Japan is an island country in East Asia.",
      "Brazil is the largest country in South America by area.",
      "The Amazon rainforest is one of the most biodiverse places on Earth.",
      "Latitude lines run east-west and measure north or south of the equator.",
      "Longitude lines run from pole to pole and measure east or west.",
      "A delta can form where a river deposits sediment near its mouth."
    ],
    questions: [
      [0, "Medium", "Which river is often listed as the world's longest?", ["Nile", "Thames", "Danube", "Seine"], 0, "The Nile is commonly listed as the longest river."],
      [1, "Easy", "What is the highest mountain above sea level?", ["Mount Everest", "K2", "Denali", "Mont Blanc"], 0, "Mount Everest has the highest summit above sea level."],
      [2, "Easy", "What does the equator divide Earth into?", ["Northern and Southern Hemispheres", "East and West Oceans", "Time zones only", "Continents and islands"], 0, "The equator is the line halfway between the poles."],
      [3, "Easy", "Which is the largest hot desert on Earth?", ["Sahara", "Gobi", "Atacama", "Kalahari"], 0, "The Sahara is Earth's largest hot desert."],
      [4, "Easy", "Japan is best described as what type of country?", ["Island country", "Landlocked country", "Desert country", "One-city country"], 0, "Japan is made up of islands in East Asia."],
      [5, "Medium", "Which country is largest in South America by area?", ["Brazil", "Chile", "Peru", "Uruguay"], 0, "Brazil covers more area than any other South American country."],
      [6, "Medium", "What is the Amazon rainforest especially known for?", ["Biodiversity", "Permanent ice sheets", "No rainfall", "Being underground"], 0, "The Amazon has an enormous variety of living species."],
      [7, "Hard", "Latitude measures distance north or south of what?", ["Equator", "Prime meridian", "North Pole only", "International Date Line"], 0, "Latitude is measured relative to the equator."],
      [8, "Hard", "Longitude lines run in which direction?", ["From pole to pole", "Only around the equator", "In circles around mountains", "Only underwater"], 0, "Longitude lines connect the poles and measure east-west position."],
      [9, "Medium", "Where can a river delta form?", ["Near a river's mouth", "At a mountain peak", "Inside a volcano", "In a cloud"], 0, "Deltas often form where rivers slow down and drop sediment." ]
    ]
  },
  {
    id: "science",
    name: "Science",
    color: "#38bdf8",
    facts: [
      "Water is made of hydrogen and oxygen atoms.",
      "Plants use photosynthesis to turn light energy into chemical energy.",
      "Gravity pulls objects with mass toward each other.",
      "Atoms are tiny building blocks of matter.",
      "The periodic table organizes chemical elements.",
      "DNA carries genetic instructions in living things.",
      "Electric current is the flow of electric charge.",
      "A hypothesis is a testable idea in science.",
      "Fossils are preserved remains or traces of ancient life.",
      "Sound travels as vibrations through a medium such as air or water."
    ],
    questions: [
      [0, "Easy", "Water is made from hydrogen and which other element?", ["Oxygen", "Gold", "Helium", "Iron"], 0, "Water molecules contain hydrogen and oxygen."],
      [1, "Medium", "What process lets plants use light energy?", ["Photosynthesis", "Evaporation", "Magnetism", "Erosion"], 0, "Photosynthesis stores light energy as chemical energy."],
      [2, "Easy", "What force pulls objects with mass toward each other?", ["Gravity", "Friction", "Sound", "Color"], 0, "Gravity is an attractive force between masses."],
      [3, "Easy", "Atoms are tiny building blocks of what?", ["Matter", "Time", "Music", "Maps"], 0, "Matter is made from atoms."],
      [4, "Medium", "What does the periodic table organize?", ["Chemical elements", "Countries", "Books", "Sports"], 0, "The periodic table arranges elements by their properties."],
      [5, "Medium", "What molecule carries genetic instructions?", ["DNA", "Salt", "Water", "Carbon dioxide"], 0, "DNA stores genetic information."],
      [6, "Hard", "Electric current is the flow of what?", ["Electric charge", "Hot air", "Sound waves", "Ink"], 0, "Current measures moving electric charge."],
      [7, "Easy", "What is a hypothesis?", ["A testable idea", "A final answer forever", "A type of rock", "A musical note"], 0, "A hypothesis should be possible to test."],
      [8, "Medium", "What are fossils?", ["Preserved remains or traces of ancient life", "Fresh clouds", "Computer files", "New plants"], 0, "Fossils preserve evidence of ancient organisms."],
      [9, "Medium", "How does sound travel?", ["As vibrations through a medium", "Only through empty space", "As still pictures", "By gravity only"], 0, "Sound needs vibrations moving through matter." ]
    ]
  },
  {
    id: "technology",
    name: "Technology",
    color: "#6366f1",
    facts: [
      "The internet connects networks of computers around the world.",
      "A browser is software used to view websites.",
      "Binary uses two symbols, usually 0 and 1.",
      "A pixel is a tiny unit of a digital image.",
      "Encryption helps protect information by scrambling it.",
      "A database stores organized information.",
      "Robots can use sensors to detect their surroundings.",
      "A smartphone combines computing, communication, and sensors.",
      "Open-source software can be viewed, used, and improved by others under its license.",
      "Artificial intelligence systems can learn patterns from data."
    ],
    questions: [
      [0, "Easy", "What does the internet connect?", ["Networks of computers", "Only one laptop", "Paper notebooks", "Ocean waves"], 0, "The internet is a network of networks."],
      [1, "Easy", "What is a browser used for?", ["Viewing websites", "Cooking food", "Measuring rainfall", "Cutting wood"], 0, "Browsers display web pages."],
      [2, "Medium", "Binary usually uses which two symbols?", ["0 and 1", "A and B", "Red and blue", "9 and 10"], 0, "Binary is base two, commonly written with 0 and 1."],
      [3, "Easy", "What is a pixel?", ["A tiny unit of a digital image", "A keyboard key", "A power cable", "A type of cloud"], 0, "Digital images are made from pixels."],
      [4, "Hard", "What does encryption do to protect information?", ["Scrambles it", "Deletes all copies", "Makes it louder", "Prints it"], 0, "Encryption transforms data so only authorized people can read it."],
      [5, "Medium", "What does a database store?", ["Organized information", "Only batteries", "Weather", "Shoes"], 0, "Databases keep data structured so it can be searched and updated."],
      [6, "Medium", "What can robots use to detect surroundings?", ["Sensors", "Paint", "Calendars", "Blank paper"], 0, "Sensors help robots measure light, distance, motion, and more."],
      [7, "Easy", "A smartphone combines communication with what else?", ["Computing and sensors", "Steam power", "Only paper maps", "No electronics"], 0, "Smartphones are small computers with radios and sensors."],
      [8, "Hard", "What is open-source software?", ["Software whose source can be viewed under its license", "Software with no code", "Software only for one person", "A broken app"], 0, "Open-source projects allow people to inspect and often improve the code."],
      [9, "Medium", "AI systems often learn patterns from what?", ["Data", "Empty boxes", "Lava", "Silence"], 0, "Many AI systems are trained using data examples." ]
    ]
  },
  {
    id: "arts",
    name: "Arts",
    color: "#ec4899",
    facts: [
      "Primary paint colors are often taught as red, yellow, and blue.",
      "Perspective helps artists create the illusion of depth.",
      "A portrait is an artwork that represents a person.",
      "Sculpture is three-dimensional art.",
      "The Mona Lisa was painted by Leonardo da Vinci.",
      "Impressionist painters often focused on light and everyday scenes.",
      "A museum collects and displays objects of artistic, cultural, or scientific value.",
      "Calligraphy is decorative handwriting or lettering.",
      "Photography captures images using light.",
      "A mural is a large artwork painted or applied directly on a wall."
    ],
    questions: [
      [0, "Easy", "Which set is often taught as primary paint colors?", ["Red, yellow, and blue", "Black, white, and gray", "Pink, gold, and silver", "Green, orange, and purple only"], 0, "Traditional art lessons often teach red, yellow, and blue as primary paint colors."],
      [1, "Medium", "What does perspective help artists show?", ["Depth", "Smell", "Sound", "Temperature"], 0, "Perspective creates the illusion that objects are near or far."],
      [2, "Easy", "What does a portrait usually represent?", ["A person", "A recipe", "A river map", "A musical scale"], 0, "Portraits show people."],
      [3, "Easy", "Sculpture is art in how many dimensions?", ["Three", "One", "Zero", "Only two"], 0, "Sculptures have height, width, and depth."],
      [4, "Medium", "Who painted the Mona Lisa?", ["Leonardo da Vinci", "Vincent van Gogh", "Pablo Picasso", "Claude Monet"], 0, "Leonardo da Vinci painted the Mona Lisa."],
      [5, "Hard", "Impressionist painters often focused on what?", ["Light and everyday scenes", "Only royal crowns", "Computer code", "Ancient maps only"], 0, "Impressionism is known for light, color, and scenes of modern life."],
      [6, "Medium", "What does a museum do?", ["Collects and displays valuable objects", "Only sells snacks", "Builds roads", "Runs elections"], 0, "Museums preserve and present objects for learning and enjoyment."],
      [7, "Easy", "What is calligraphy?", ["Decorative handwriting", "Fast running", "Clay mining", "Weather forecasting"], 0, "Calligraphy is the art of beautiful lettering."],
      [8, "Medium", "Photography captures images using what?", ["Light", "Gravity", "Taste", "Magnetism only"], 0, "Cameras record light to create images."],
      [9, "Easy", "Where is a mural usually painted?", ["On a wall", "Inside a watch", "Under a keyboard", "On a postage stamp only"], 0, "Murals are large wall artworks." ]
    ]
  },
  {
    id: "sports",
    name: "Sports",
    color: "#ef4444",
    facts: [
      "The Olympic Games include summer and winter events.",
      "A marathon is 26.2 miles, or about 42.2 kilometers.",
      "Soccer is known as football in many countries.",
      "Basketball was invented by James Naismith in 1891.",
      "Tennis scoring includes love, 15, 30, and 40.",
      "A hat trick often means three goals or major scores by one player.",
      "The Tour de France is a famous cycling race.",
      "In baseball, a grand slam is a home run with the bases loaded.",
      "A referee or umpire enforces the rules in many sports.",
      "Good warm-ups can help prepare muscles for exercise."
    ],
    questions: [
      [0, "Easy", "The Olympic Games include summer and what other events?", ["Winter", "Underground", "Ocean-only", "Lunar"], 0, "The Olympics have Summer and Winter Games."],
      [1, "Hard", "How long is a marathon?", ["26.2 miles", "10 miles", "3.1 miles", "100 miles exactly"], 0, "A marathon is 26.2 miles, or 42.2 kilometers."],
      [2, "Easy", "Soccer is known by what name in many countries?", ["Football", "Cricket", "Hockey", "Rugby"], 0, "Many countries call soccer football."],
      [3, "Medium", "Who invented basketball in 1891?", ["James Naismith", "Babe Ruth", "Serena Williams", "Usain Bolt"], 0, "James Naismith created basketball."],
      [4, "Medium", "Which word means zero in tennis scoring?", ["Love", "Nil", "Blank", "Zip"], 0, "In tennis, love means zero."],
      [5, "Medium", "A hat trick often means how many goals or major scores?", ["Three", "Two", "Ten", "One"], 0, "A hat trick usually involves three by one player."],
      [6, "Easy", "The Tour de France is famous in which sport?", ["Cycling", "Swimming", "Skiing", "Boxing"], 0, "The Tour de France is a major cycling race."],
      [7, "Hard", "In baseball, what is a grand slam?", ["A home run with bases loaded", "A double play", "A stolen base", "A rain delay"], 0, "A grand slam scores four runs because all bases are occupied."],
      [8, "Easy", "Who enforces rules in many sports?", ["Referee or umpire", "Chef", "Librarian", "Painter"], 0, "Officials such as referees and umpires apply the rules."],
      [9, "Medium", "What can warm-ups help prepare?", ["Muscles", "Bookshelves", "Paintings", "Computer passwords"], 0, "Warm-ups get the body ready for exercise." ]
    ]
  },
  {
    id: "food",
    name: "Food",
    color: "#f97316",
    facts: [
      "Rice is a staple food for billions of people.",
      "Bread rises when yeast produces carbon dioxide gas.",
      "Tomatoes are botanically fruits but often cooked like vegetables.",
      "Sushi began as a way to preserve fish with fermented rice.",
      "Chocolate comes from cacao beans.",
      "Vitamin C is found in many citrus fruits.",
      "Pasta is strongly associated with Italian cuisine.",
      "Spices were once extremely valuable in global trade.",
      "Fermentation uses microbes to change food, as in yogurt or kimchi.",
      "Umami is a savory taste found in foods such as mushrooms and soy sauce."
    ],
    questions: [
      [0, "Easy", "Which grain is a staple food for billions of people?", ["Rice", "Cocoa", "Pepper", "Vanilla"], 0, "Rice is a major staple in many parts of the world."],
      [1, "Medium", "Why does bread dough rise?", ["Yeast produces carbon dioxide", "Salt melts", "Flour becomes metal", "Water freezes"], 0, "Yeast releases carbon dioxide bubbles in dough."],
      [2, "Easy", "Botanically, tomatoes are what?", ["Fruits", "Rocks", "Grains", "Dairy"], 0, "Tomatoes develop from flowers and contain seeds."],
      [3, "Hard", "Sushi originally used fermented rice to preserve what?", ["Fish", "Bread", "Chocolate", "Tea"], 0, "Early sushi preserved fish with fermented rice."],
      [4, "Easy", "Chocolate comes from what?", ["Cacao beans", "Coffee leaves", "Rice grains", "Olives"], 0, "Cacao beans are processed into chocolate."],
      [5, "Medium", "Which vitamin is common in citrus fruits?", ["Vitamin C", "Vitamin B12", "Vitamin D only", "Vitamin K only"], 0, "Citrus fruits are known for vitamin C."],
      [6, "Easy", "Pasta is strongly associated with which cuisine?", ["Italian", "Norwegian", "Peruvian only", "Egyptian only"], 0, "Pasta is a famous part of Italian cooking."],
      [7, "Medium", "What were spices once especially important in?", ["Global trade", "Making batteries", "Measuring time", "Printing books"], 0, "Spices helped drive long-distance trade routes."],
      [8, "Hard", "Fermentation uses what to change food?", ["Microbes", "Magnets", "Plastic", "Sunlight only"], 0, "Microbes such as bacteria or yeast transform foods during fermentation."],
      [9, "Medium", "Umami is best described as which taste?", ["Savory", "Only sweet", "Only bitter", "Colorful"], 0, "Umami is a savory taste." ]
    ]
  },
  {
    id: "language",
    name: "Language",
    color: "#14b8a6",
    facts: [
      "A noun names a person, place, thing, or idea.",
      "A verb usually shows an action or state of being.",
      "Synonyms are words with similar meanings.",
      "Antonyms are words with opposite meanings.",
      "A prefix is added to the beginning of a word.",
      "A suffix is added to the end of a word.",
      "A metaphor compares things without using like or as.",
      "An idiom has a meaning that is not always obvious from its words.",
      "Punctuation helps organize written language.",
      "Translation changes meaning from one language into another."
    ],
    questions: [
      [0, "Easy", "What does a noun name?", ["A person, place, thing, or idea", "Only an action", "Only a color", "Only a number"], 0, "Nouns can name people, places, things, and ideas."],
      [1, "Easy", "What does a verb usually show?", ["Action or state of being", "Only punctuation", "Only a place", "Only a rhyme"], 0, "Verbs include actions and forms of being."],
      [2, "Easy", "What are synonyms?", ["Words with similar meanings", "Words with opposite meanings", "Made-up numbers", "Silent letters only"], 0, "Synonyms mean nearly the same thing."],
      [3, "Easy", "What are antonyms?", ["Words with opposite meanings", "Words with identical spellings only", "Paragraph titles", "Question marks"], 0, "Hot and cold are antonyms."],
      [4, "Medium", "Where is a prefix added?", ["Beginning of a word", "End of a word", "Middle of a sentence", "After punctuation only"], 0, "A prefix comes before the root word."],
      [5, "Medium", "Where is a suffix added?", ["End of a word", "Beginning of a word", "Before every sentence", "Inside a comma"], 0, "A suffix comes after the root word."],
      [6, "Hard", "A metaphor compares things without using which words?", ["Like or as", "And or but", "The or a", "Yes or no"], 0, "Similes use like or as; metaphors do not need them."],
      [7, "Medium", "What is special about an idiom?", ["Its meaning may not be obvious from its words", "It is always one letter", "It cannot be spoken", "It is a number"], 0, "Idioms often have figurative meanings."],
      [8, "Easy", "What helps organize written language?", ["Punctuation", "Gravity", "Latitude", "Salt"], 0, "Punctuation marks clarify structure and meaning."],
      [9, "Medium", "What does translation do?", ["Changes meaning into another language", "Deletes meaning", "Turns words into music only", "Makes a map"], 0, "Translation carries meaning between languages." ]
    ]
  },
  {
    id: "math",
    name: "Math",
    color: "#a855f7",
    facts: [
      "A prime number has exactly two positive factors: 1 and itself.",
      "A triangle's interior angles add up to 180 degrees in flat geometry.",
      "Pi is the ratio of a circle's circumference to its diameter.",
      "A percentage means a part out of 100.",
      "The mean is found by adding values and dividing by how many there are.",
      "An even number is divisible by 2.",
      "A square has four equal sides and four right angles.",
      "Probability measures how likely an event is.",
      "A coordinate pair can locate a point on a grid.",
      "Multiplication can be understood as repeated addition."
    ],
    questions: [
      [0, "Medium", "How many positive factors does a prime number have?", ["Two", "One", "Three", "Ten"], 0, "A prime has exactly 1 and itself as positive factors."],
      [1, "Easy", "A triangle's interior angles add to how many degrees?", ["180", "90", "360", "45"], 0, "In flat geometry, triangle angles total 180 degrees."],
      [2, "Hard", "Pi compares a circle's circumference with its what?", ["Diameter", "Color", "Weight", "Texture"], 0, "Pi equals circumference divided by diameter."],
      [3, "Easy", "A percentage means a part out of what?", ["100", "10", "1,000", "60"], 0, "Percent means per hundred."],
      [4, "Medium", "How do you find the mean?", ["Add values and divide by the count", "Choose the biggest number", "Subtract all values", "Ignore zeroes"], 0, "The mean is the arithmetic average."],
      [5, "Easy", "An even number is divisible by what?", ["2", "3", "5", "7"], 0, "Even numbers divide evenly by 2."],
      [6, "Easy", "How many equal sides does a square have?", ["Four", "Three", "Five", "Six"], 0, "A square has four equal sides."],
      [7, "Medium", "What does probability measure?", ["How likely an event is", "How loud a sound is", "How long a word is", "How old a map is"], 0, "Probability describes likelihood."],
      [8, "Medium", "What can a coordinate pair locate?", ["A point on a grid", "A flavor", "A song tempo", "A book genre"], 0, "Coordinates such as x and y mark positions on a grid."],
      [9, "Easy", "Multiplication can be understood as repeated what?", ["Addition", "Division only", "Guessing", "Coloring"], 0, "For example, 3 x 4 means three groups of four." ]
    ]
  },
  {
    id: "literature",
    name: "Books",
    color: "#8b5cf6",
    facts: [
      "A protagonist is the main character in a story.",
      "A setting is where and when a story happens.",
      "A plot is the sequence of events in a story.",
      "A theme is a deeper message or idea in a text.",
      "Poetry often uses rhythm, imagery, and condensed language.",
      "A biography tells the story of a real person's life.",
      "Fiction is invented, while nonfiction is based on real information.",
      "A narrator is the voice telling a story.",
      "A chapter is a division within a book.",
      "Foreshadowing hints at something that may happen later."
    ],
    questions: [
      [0, "Easy", "Who is the protagonist?", ["Main character", "Book printer", "Only the villain", "Chapter title"], 0, "The protagonist is the central character."],
      [1, "Easy", "What is a story's setting?", ["Where and when it happens", "Only the final sentence", "A list of authors", "The book price"], 0, "Setting covers place and time."],
      [2, "Medium", "What is a plot?", ["Sequence of events", "Book cover color", "Font size", "Author's address"], 0, "Plot is what happens in a story."],
      [3, "Hard", "What is a theme?", ["A deeper message or idea", "Only a character's name", "A spelling rule", "A page number"], 0, "Themes are larger ideas explored by a text."],
      [4, "Medium", "Poetry often uses rhythm, imagery, and what kind of language?", ["Condensed", "Random", "Legal only", "Computer-only"], 0, "Poems often use concentrated language."],
      [5, "Easy", "What does a biography describe?", ["A real person's life", "Only weather", "A made-up planet", "A recipe"], 0, "Biographies tell life stories of real people."],
      [6, "Easy", "Which writing is based on real information?", ["Nonfiction", "Fiction", "Fantasy only", "Myth only"], 0, "Nonfiction presents factual information."],
      [7, "Medium", "What is a narrator?", ["The voice telling a story", "The book's paper", "A library shelf", "A punctuation mark"], 0, "Narrators present the story to the reader."],
      [8, "Easy", "What is a chapter?", ["A division within a book", "A paint color", "A sports score", "A keyboard key"], 0, "Chapters organize longer books."],
      [9, "Hard", "What does foreshadowing do?", ["Hints at later events", "Deletes the ending", "Changes the font", "Counts pages"], 0, "Foreshadowing plants clues about what may come." ]
    ]
  },
  {
    id: "film",
    name: "Film & TV",
    color: "#06b6d4",
    facts: [
      "A director guides the creative vision of a film.",
      "A screenplay is the written script for a film or show.",
      "Animation creates the illusion of movement from still images or models.",
      "A documentary presents real events, people, or information.",
      "A soundtrack contains music used in a film or show.",
      "Editing shapes the order and rhythm of shots.",
      "A close-up shot frames a subject tightly.",
      "Special effects create images or events that are difficult to film normally.",
      "A genre is a category such as comedy, drama, or mystery.",
      "Subtitles show spoken words as text on screen."
    ],
    questions: [
      [0, "Easy", "Who guides a film's creative vision?", ["Director", "Only the audience", "Ticket seller", "Projection bulb"], 0, "The director leads the creative direction."],
      [1, "Medium", "What is a screenplay?", ["Written script", "Camera lens", "Movie poster", "Sound speaker"], 0, "A screenplay contains scenes, dialogue, and action."],
      [2, "Medium", "Animation creates the illusion of what?", ["Movement", "Taste", "Smell", "Gravity"], 0, "Animation shows still images rapidly to create movement."],
      [3, "Easy", "What does a documentary usually present?", ["Real events or information", "Only made-up magic", "No facts", "Only cartoons"], 0, "Documentaries focus on real subjects."],
      [4, "Easy", "What does a soundtrack contain?", ["Music", "Only subtitles", "Ticket prices", "Camera batteries"], 0, "Soundtracks collect music from a film or show."],
      [5, "Hard", "What does editing shape?", ["Order and rhythm of shots", "Only actor height", "The theater seats", "The weather"], 0, "Editing controls how shots flow together."],
      [6, "Medium", "What does a close-up shot do?", ["Frames a subject tightly", "Shows only the sky", "Turns off sound", "Lists credits"], 0, "Close-ups bring the viewer near a subject."],
      [7, "Medium", "What are special effects used for?", ["Creating hard-to-film images or events", "Selling popcorn", "Writing subtitles", "Counting tickets"], 0, "Effects can create scenes that would be impractical or impossible to film."],
      [8, "Easy", "Comedy, drama, and mystery are examples of what?", ["Genres", "Lenses", "Microphones", "Subtitles"], 0, "Genres group stories by style or subject."],
      [9, "Easy", "What do subtitles show?", ["Spoken words as text", "Only camera brands", "Weather maps", "Ticket numbers"], 0, "Subtitles display dialogue and sometimes other sounds." ]
    ]
  },
  {
    id: "music",
    name: "Music",
    color: "#facc15",
    facts: [
      "Tempo describes the speed of music.",
      "Melody is a sequence of notes that sounds like a tune.",
      "Harmony combines notes played or sung together.",
      "Rhythm is the pattern of sounds and silences in time.",
      "A choir is a group of singers.",
      "An orchestra usually includes strings, woodwinds, brass, and percussion.",
      "A composer writes music.",
      "Jazz often uses improvisation.",
      "A scale is an ordered set of notes.",
      "Percussion instruments are often played by striking, shaking, or scraping."
    ],
    questions: [
      [0, "Easy", "What does tempo describe?", ["Speed of music", "Color of music", "Ticket price", "Album cover"], 0, "Tempo is how fast or slow music moves."],
      [1, "Easy", "What is melody?", ["A sequence of notes like a tune", "Only silence", "A stage light", "A music stand"], 0, "Melody is the tune you can often hum."],
      [2, "Medium", "What does harmony combine?", ["Notes played or sung together", "Only drumsticks", "Concert seats", "Sheet paper"], 0, "Harmony happens when notes sound together."],
      [3, "Medium", "Rhythm is the pattern of sounds and what?", ["Silences", "Colors", "Tickets", "Paint"], 0, "Rhythm includes both sounds and pauses in time."],
      [4, "Easy", "What is a choir?", ["Group of singers", "Group of painters", "Sports team only", "Book club"], 0, "Choirs sing together."],
      [5, "Medium", "Which group usually has strings, woodwinds, brass, and percussion?", ["Orchestra", "Choir", "Podcast", "Museum"], 0, "Orchestras contain multiple instrument families."],
      [6, "Easy", "Who writes music?", ["Composer", "Cartographer", "Referee", "Archaeologist"], 0, "Composers create music."],
      [7, "Hard", "Jazz often uses what?", ["Improvisation", "No rhythm", "Only silence", "No instruments"], 0, "Jazz musicians often create music spontaneously within a structure."],
      [8, "Medium", "What is a scale?", ["Ordered set of notes", "A movie script", "A recipe", "A river mouth"], 0, "Scales organize notes by pitch."],
      [9, "Medium", "Percussion instruments are often played by striking, shaking, or what?", ["Scraping", "Painting", "Reading", "Typing"], 0, "Percussion sounds are often made through impact or movement." ]
    ]
  }
];

const topics = triviaTopicData.map(({ questions, ...topic }) => ({ ...topic }));

const subjectTopicCatalog = {
  history: [{ id: "ancient-civilizations", name: "Ancient Civilizations" }, { id: "world-empires", name: "World Empires" }, { id: "medieval-life", name: "Medieval Life" }, { id: "revolutions", name: "Revolutions" }, { id: "exploration", name: "Exploration" }, { id: "inventions", name: "Inventions" }, { id: "world-wars", name: "World Wars" }, { id: "civil-rights", name: "Civil Rights" }, { id: "leaders", name: "Leaders" }, { id: "archaeology", name: "Archaeology" }],
  geography: [{ id: "rivers", name: "Rivers" }, { id: "mountains", name: "Mountains" }, { id: "deserts", name: "Deserts" }, { id: "countries", name: "Countries" }, { id: "capitals", name: "Capitals" }, { id: "maps", name: "Maps" }, { id: "climate", name: "Climate" }, { id: "biomes", name: "Biomes" }, { id: "oceans", name: "Oceans" }, { id: "landforms", name: "Landforms" }],
  science: [{ id: "chemistry", name: "Chemistry" }, { id: "biology", name: "Biology" }, { id: "physics", name: "Physics" }, { id: "earth-science", name: "Earth Science" }, { id: "space-science", name: "Space Science" }, { id: "energy", name: "Energy" }, { id: "forces", name: "Forces" }, { id: "cells", name: "Cells" }, { id: "evolution", name: "Evolution" }, { id: "scientific-method", name: "Scientific Method" }],
  technology: [{ id: "internet", name: "Internet" }, { id: "computers", name: "Computers" }, { id: "coding", name: "Coding" }, { id: "cybersecurity", name: "Cybersecurity" }, { id: "robotics", name: "Robotics" }, { id: "ai", name: "AI" }, { id: "smartphones", name: "Smartphones" }, { id: "databases", name: "Databases" }, { id: "digital-media", name: "Digital Media" }, { id: "engineering", name: "Engineering" }],
  arts: [{ id: "painting", name: "Painting" }, { id: "sculpture", name: "Sculpture" }, { id: "photography", name: "Photography" }, { id: "design", name: "Design" }, { id: "art-history", name: "Art History" }, { id: "museums", name: "Museums" }, { id: "color-theory", name: "Color Theory" }, { id: "architecture", name: "Architecture" }, { id: "crafts", name: "Crafts" }, { id: "performance-art", name: "Performance Art" }],
  sports: [{ id: "olympics", name: "Olympics" }, { id: "football", name: "Football" }, { id: "basketball", name: "Basketball" }, { id: "tennis", name: "Tennis" }, { id: "baseball", name: "Baseball" }, { id: "athletics", name: "Athletics" }, { id: "cycling", name: "Cycling" }, { id: "swimming", name: "Swimming" }, { id: "rules", name: "Rules" }, { id: "training", name: "Training" }],
  food: [{ id: "world-cuisines", name: "World Cuisines" }, { id: "baking", name: "Baking" }, { id: "nutrition", name: "Nutrition" }, { id: "ingredients", name: "Ingredients" }, { id: "fermentation", name: "Fermentation" }, { id: "spices", name: "Spices" }, { id: "food-history", name: "Food History" }, { id: "cooking-methods", name: "Cooking Methods" }, { id: "desserts", name: "Desserts" }, { id: "food-science", name: "Food Science" }],
  language: [{ id: "grammar", name: "Grammar" }, { id: "vocabulary", name: "Vocabulary" }, { id: "figurative-language", name: "Figurative Language" }, { id: "writing", name: "Writing" }, { id: "translation", name: "Translation" }, { id: "punctuation", name: "Punctuation" }, { id: "word-origins", name: "Word Origins" }, { id: "speaking", name: "Speaking" }, { id: "reading-skills", name: "Reading Skills" }, { id: "idioms", name: "Idioms" }],
  math: [{ id: "numbers", name: "Numbers" }, { id: "geometry", name: "Geometry" }, { id: "fractions", name: "Fractions" }, { id: "percentages", name: "Percentages" }, { id: "statistics", name: "Statistics" }, { id: "probability", name: "Probability" }, { id: "algebra", name: "Algebra" }, { id: "measurement", name: "Measurement" }, { id: "graphs", name: "Graphs" }, { id: "patterns", name: "Patterns" }],
  literature: [{ id: "plot", name: "Plot" }, { id: "characters", name: "Characters" }, { id: "setting", name: "Setting" }, { id: "theme", name: "Theme" }, { id: "poetry", name: "Poetry" }, { id: "nonfiction", name: "Nonfiction" }, { id: "genres", name: "Genres" }, { id: "narrators", name: "Narrators" }, { id: "literary-devices", name: "Literary Devices" }, { id: "book-history", name: "Book History" }],
  film: [{ id: "directing", name: "Directing" }, { id: "screenwriting", name: "Screenwriting" }, { id: "animation", name: "Animation" }, { id: "documentaries", name: "Documentaries" }, { id: "editing", name: "Editing" }, { id: "cinematography", name: "Cinematography" }, { id: "soundtracks", name: "Soundtracks" }, { id: "acting", name: "Acting" }, { id: "genres", name: "Genres" }, { id: "visual-effects", name: "Visual Effects" }],
  music: [{ id: "melody", name: "Melody" }, { id: "rhythm", name: "Rhythm" }, { id: "harmony", name: "Harmony" }, { id: "instruments", name: "Instruments" }, { id: "singing", name: "Singing" }, { id: "orchestra", name: "Orchestra" }, { id: "jazz", name: "Jazz" }, { id: "music-theory", name: "Music Theory" }, { id: "composition", name: "Composition" }, { id: "music-history", name: "Music History" }]
};

const topicQuestionAngles = Array.from({ length: 20 }, (_, index) => ({
  label: `specific-fact-${index + 1}`,
  prompt: (subject, subtopic) => `Which statement is true about ${subtopic.name}?`,
  explanation: (subject, subtopic) => `The correct answer is a specific ${subtopic.name} fact with a real name, place, number, or example.`
}));

const concreteTopicFacts = {
  "history:ancient-civilizations": [
    "Sumerian scribes wrote cuneiform on clay tablets more than 5,000 years ago",
    "The city of Uruk grew in Mesopotamia between the Tigris and Euphrates rivers",
    "Egyptian pharaohs used pyramids and tombs to show power and prepare for the afterlife",
    "Harappa and Mohenjo-daro in the Indus Valley had planned streets and drainage systems",
    "Shang dynasty rulers in China used oracle bones to ask questions about the future",
    "Hammurabi's Code from Babylon is one of the oldest known written law codes",
    "Maya cities such as Tikal built stepped temples and tracked astronomy",
    "The Phoenicians spread an alphabet that influenced later Greek and Latin letters",
    "Ancient Athens developed a form of direct democracy for male citizens",
    "Roman roads helped soldiers, traders, and messages move across the empire"
  ],
  "history:world-empires": [
    "The Mongol Empire became the largest continuous land empire in history",
    "The Ottoman Empire captured Constantinople in 1453",
    "The British Empire once included territories on every inhabited continent",
    "The Inca Empire linked Andean cities with roads and rope bridges",
    "The Mali Empire grew wealthy through gold and salt trade across West Africa",
    "The Roman Empire split into western and eastern halves in 395 CE",
    "The Persian Empire used royal roads and satrap governors to manage huge distances",
    "The Aztec Empire collected tribute from conquered city-states",
    "The Mughal Empire built the Taj Mahal under Shah Jahan",
    "The Songhai Empire controlled trade cities such as Gao and Timbuktu"
  ],
  "history:medieval-life": [
    "Most medieval peasants worked strips of land in open fields",
    "A feudal manor often included a village, fields, mill, church, and lord's house",
    "Medieval castles used moats, towers, and thick stone walls for defence",
    "Guilds trained apprentices and controlled trades in medieval towns",
    "The Black Death killed millions of Europeans in the 1300s",
    "Illuminated manuscripts were copied and decorated by hand",
    "Knights followed codes of chivalry but also fought for land and loyalty",
    "Serfs owed labour or rent to the lord of the manor",
    "Medieval fairs helped merchants sell cloth, spices, animals, and tools",
    "Cathedrals such as Chartres used pointed arches and stained glass"
  ],
  "history:revolutions": [
    "The American Revolution led to the Declaration of Independence in 1776",
    "The French Revolution began in 1789 and challenged absolute monarchy",
    "The Haitian Revolution created the first Black republic in 1804",
    "The Industrial Revolution moved many workers into factories and cities",
    "The Russian Revolution of 1917 ended Romanov rule",
    "The storming of the Bastille became a symbol of the French Revolution",
    "Steam engines helped power mills, mines, and railways during industrialisation",
    "The slogan Liberty, Equality, Fraternity is linked with revolutionary France",
    "The Glorious Revolution of 1688 limited royal power in England",
    "The Latin American revolutions included leaders such as Simon Bolivar"
  ],
  "history:exploration": [
    "Zheng He led huge Chinese treasure fleets across the Indian Ocean in the 1400s",
    "Christopher Columbus reached the Caribbean in 1492 while sailing for Spain",
    "Ferdinand Magellan's expedition completed the first circumnavigation of Earth",
    "Vasco da Gama sailed around Africa to reach India in 1498",
    "Polynesian navigators crossed the Pacific using stars, waves, and birds",
    "The astrolabe helped sailors estimate latitude from the Sun or stars",
    "The Columbian Exchange moved crops, animals, diseases, and people between continents",
    "James Cook mapped many Pacific coastlines in the 1700s",
    "Roald Amundsen reached the South Pole in 1911",
    "The Apollo 11 mission landed humans on the Moon in 1969"
  ],
  "history:inventions": [
    "Johannes Gutenberg's printing press used movable type in the 1400s",
    "The telegraph sent messages using electrical signals and Morse code",
    "Alexander Graham Bell patented the telephone in 1876",
    "The Wright brothers made a powered flight at Kitty Hawk in 1903",
    "The steam engine helped power factories, trains, and ships",
    "The compass made long-distance sea navigation more reliable",
    "Vaccination was advanced by Edward Jenner's smallpox work in 1796",
    "The light bulb became practical through inventors including Thomas Edison and Joseph Swan",
    "The internet grew from packet-switching networks such as ARPANET",
    "The wheel-and-axle made transport and pottery easier in ancient societies"
  ],
  "history:world-wars": [
    "World War I began in 1914 after the assassination of Archduke Franz Ferdinand",
    "The Treaty of Versailles was signed in 1919 after World War I",
    "Trench warfare dominated much of the Western Front",
    "World War II began in Europe when Germany invaded Poland in 1939",
    "D-Day on 6 June 1944 landed Allied troops in Normandy",
    "The Battle of Britain was fought mainly in the air in 1940",
    "The Holocaust murdered six million Jewish people and millions of other victims",
    "The United Nations was founded in 1945 after World War II",
    "Codebreakers at Bletchley Park worked on German Enigma messages",
    "The atomic bombs were dropped on Hiroshima and Nagasaki in August 1945"
  ],
  "history:civil-rights": [
    "Rosa Parks refused to give up her bus seat in Montgomery in 1955",
    "Martin Luther King Jr. gave the I Have a Dream speech in 1963",
    "The U.S. Civil Rights Act was passed in 1964",
    "Nelson Mandela spent 27 years in prison before becoming South Africa's president",
    "The suffragette movement campaigned for women's voting rights",
    "The Greensboro sit-ins challenged segregated lunch counters in 1960",
    "Brown v. Board of Education ruled U.S. school segregation unconstitutional in 1954",
    "The Selma to Montgomery marches helped lead to the Voting Rights Act",
    "Malala Yousafzai became known for defending girls' education",
    "The Stonewall uprising in 1969 became a key moment in LGBTQ+ rights history"
  ],
  "history:leaders": [
    "Cleopatra VII ruled Egypt and formed alliances with Julius Caesar and Mark Antony",
    "Julius Caesar was assassinated in Rome in 44 BCE",
    "Queen Elizabeth I ruled England during the defeat of the Spanish Armada",
    "George Washington became the first president of the United States",
    "Mahatma Gandhi used nonviolent protest against British rule in India",
    "Winston Churchill led Britain during much of World War II",
    "Nelson Mandela helped lead South Africa away from apartheid",
    "Catherine the Great expanded Russia in the 1700s",
    "Mansa Musa of Mali was famous for his wealth and pilgrimage to Mecca",
    "Emperor Qin Shi Huang unified China and began the first imperial dynasty"
  ],
  "history:archaeology": [
    "Archaeologists found the Rosetta Stone in Egypt in 1799",
    "Pompeii was buried by the eruption of Mount Vesuvius in 79 CE",
    "Tutankhamun's tomb was opened by Howard Carter in 1922",
    "Carbon dating estimates the age of once-living materials",
    "Stratigraphy uses layers of soil to understand which objects are older",
    "Stonehenge is a prehistoric monument on Salisbury Plain in England",
    "The Terracotta Army was buried near the tomb of Qin Shi Huang",
    "Lascaux Cave in France contains Ice Age animal paintings",
    "Machu Picchu is an Inca site high in the Andes",
    "A shard of pottery can reveal diet, trade, and daily life"
  ],
  "geography:rivers": [
    "The Nile flows north through Egypt into the Mediterranean Sea",
    "The Amazon carries more water than any other river",
    "The Mississippi-Missouri river system drains much of central North America",
    "The Yangtze is the longest river in Asia",
    "The Ganges is sacred to many Hindus and flows into the Bay of Bengal",
    "A river delta forms when sediment builds up near a river mouth",
    "The Danube flows through or along the borders of many European countries",
    "The Congo River crosses the equator twice",
    "The Mekong supports farms and fisheries across Southeast Asia",
    "The Colorado River carved much of the Grand Canyon"
  ],
  "geography:mountains": [
    "Mount Everest is 8,849 metres above sea level",
    "K2 is the second-highest mountain on Earth",
    "The Andes form the longest continental mountain range",
    "The Himalayas formed as India pushed into Eurasia",
    "Mount Kilimanjaro is a volcanic mountain in Tanzania",
    "The Alps include Mont Blanc on the France-Italy border",
    "The Rocky Mountains stretch through western North America",
    "Mauna Kea is taller than Everest if measured from its ocean base",
    "The Appalachians are older and more eroded than the Rockies",
    "Mount Fuji is a famous stratovolcano in Japan"
  ],
  "science:space-science": [
    "The Sun contains about 99.8% of the mass in the solar system",
    "Light from the Sun takes about eight minutes to reach Earth",
    "Mars has the giant volcano Olympus Mons",
    "Jupiter's Great Red Spot is a long-lasting storm",
    "Saturn's rings are made mostly of ice and rock particles",
    "Venus is hotter than Mercury because of its thick greenhouse atmosphere",
    "A light-year measures distance, not time",
    "Neutron stars are the collapsed cores of massive stars",
    "The Milky Way and Andromeda are expected to merge billions of years from now",
    "The first confirmed exoplanets were found around a pulsar in the 1990s"
  ],
  "technology:internet": [
    "The internet is a network of networks using rules such as TCP/IP",
    "A URL gives a browser the address of a web resource",
    "DNS turns names such as example.com into numerical IP addresses",
    "HTTP and HTTPS are protocols used to request web pages",
    "Packets split internet data into small pieces for travel",
    "Routers forward packets between networks",
    "Wi-Fi connects devices wirelessly to a local network",
    "A server provides data or services to other computers",
    "A web browser renders HTML, CSS, and JavaScript",
    "Encryption in HTTPS helps protect web traffic from eavesdropping"
  ]
};

const genericSpecificFacts = {
  history: ["The Great Pyramid of Giza was built in ancient Egypt more than 4,000 years ago", "The Magna Carta was signed in England in 1215", "The printing press spread books faster in Europe after the 1400s", "The Renaissance renewed interest in classical learning", "The Industrial Revolution used factories, machines, and steam power", "World War I lasted from 1914 to 1918", "The United Nations was founded in 1945", "Archaeologists study objects, buildings, and ruins", "The Roman Empire controlled lands around the Mediterranean Sea", "The civil rights movement challenged segregation and unequal treatment"],
  geography: ["Latitude measures north or south of the equator", "Longitude measures east or west of the prime meridian", "The Sahara is the largest hot desert on Earth", "Brazil is the largest country in South America", "The Pacific Ocean is the largest ocean", "Mount Everest is the highest mountain above sea level", "A delta can form where a river drops sediment at its mouth", "Japan is an island country in East Asia", "The Amazon rainforest is extremely biodiverse", "The equator divides Earth into northern and southern hemispheres"],
  science: ["Atoms contain protons, neutrons, and electrons", "Water molecules contain two hydrogen atoms and one oxygen atom", "DNA stores genetic instructions using bases called A, T, C, and G", "Gravity pulls masses toward each other", "Photosynthesis uses light energy to make sugar", "The periodic table is organised by atomic number", "Electric current is moving electric charge", "Fossils preserve remains or traces of ancient life", "Sound travels as vibrations through matter", "A controlled experiment changes one main variable at a time"],
  technology: ["Binary code uses 0s and 1s to represent data", "A CPU carries out instructions inside a computer", "A database stores information in an organised structure", "Encryption scrambles data so only authorised users can read it", "Robots use sensors to measure their surroundings", "Machine learning systems find patterns in training data", "Pixels are tiny units of a digital image", "Open-source software lets people inspect code under its licence", "Smartphones combine radios, cameras, sensors, and processors", "Backups protect data if the original copy is lost"],
  arts: ["Leonardo da Vinci painted the Mona Lisa in the early 1500s", "Vincent van Gogh painted The Starry Night in 1889", "Perspective can make a flat drawing look three-dimensional", "Marble, bronze, clay, and wood can all be used for sculpture", "A camera records light to create a photograph", "The colour wheel helps artists compare warm and cool colours", "The Louvre in Paris displays the Mona Lisa", "The Parthenon in Athens uses classical Greek columns", "Calligraphy turns handwriting into decorative lettering", "A mural is painted or applied directly onto a wall"],
  sports: ["A marathon is 26.2 miles, or about 42.2 kilometres", "Basketball was invented by James Naismith in 1891", "Tennis scoring uses love, 15, 30, and 40", "The Tour de France is a famous multi-stage cycling race", "A baseball grand slam is a home run with the bases loaded", "The modern Olympic Games began in Athens in 1896", "Usain Bolt set the 100 metre world record at 9.58 seconds in 2009", "A football hat trick usually means three goals by one player", "Freestyle is the fastest common swimming stroke in races", "Warm-ups raise heart rate and prepare muscles for exercise"],
  food: ["Yeast makes bread rise by producing carbon dioxide gas", "Chocolate comes from cacao beans", "Sushi developed from methods of preserving fish with fermented rice", "Vitamin C is common in citrus fruits", "Kimchi is a fermented cabbage dish from Korea", "Saffron comes from the crocus flower and is very expensive", "Umami is a savoury taste found in mushrooms and soy sauce", "Pasta is strongly associated with Italian cooking", "Rice is a staple food for billions of people", "Maillard browning helps create flavour on toasted bread and seared meat"],
  language: ["A noun names a person, place, thing, or idea", "A verb often shows action or a state of being", "Synonyms have similar meanings", "Antonyms have opposite meanings", "A prefix is added to the beginning of a word", "A suffix is added to the end of a word", "A metaphor compares without using like or as", "An idiom's meaning may not match its literal words", "A semicolon can link closely related independent clauses", "Translation carries meaning from one language into another"],
  math: ["A prime number has exactly two positive factors", "A triangle's angles add to 180 degrees on a flat surface", "Pi is the ratio of a circle's circumference to its diameter", "A percentage means a part out of 100", "The mean is found by adding values and dividing by the count", "Probability measures how likely an event is", "A square has four equal sides and four right angles", "Coordinates can locate a point on a grid", "The Fibonacci sequence begins 0, 1, 1, 2, 3, 5", "A bar graph compares categories with rectangular bars"],
  literature: ["A protagonist is the main character in a story", "Setting means where and when a story happens", "Plot is the sequence of events in a story", "Theme is a deeper message or idea in a text", "Foreshadowing hints at something that may happen later", "A biography tells the life story of a real person", "A narrator is the voice telling a story", "A sonnet usually has 14 lines", "Fiction is invented while nonfiction is based on real information", "A chapter divides a longer book into sections"],
  film: ["A director guides a film's creative vision", "A screenplay is the written script for a film or show", "Animation creates the illusion of movement from still images or models", "A documentary presents real events, people, or information", "Editing controls the order and rhythm of shots", "A close-up shot frames a subject tightly", "Foley artists create everyday sound effects for films", "Storyboards plan shots before filming", "Green screens help combine actors with digital backgrounds", "Subtitles show spoken words as text on screen"],
  music: ["Tempo describes the speed of music", "Melody is a sequence of notes heard as a tune", "Harmony combines notes played or sung together", "Rhythm is the pattern of sounds and silences in time", "A choir is a group of singers", "An orchestra includes strings, woodwinds, brass, and percussion", "Jazz often uses improvisation", "A scale is an ordered set of notes", "Beethoven composed his Ninth Symphony after losing much of his hearing", "Percussion instruments are often struck, shaken, or scraped"]
};

const difficultyCycle = ["Easy", "Easy", "Medium", "Medium", "Hard"];
const subjectTopicMap = new Map();

function slug(value) {
  return String(value).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function topicKey(subjectId, subtopicId) {
  return `${subjectId}:${subtopicId}`;
}

function sentenceCase(value) {
  return String(value).charAt(0).toUpperCase() + String(value).slice(1);
}

function period(value) {
  const trimmed = String(value).trim();
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function generatedFact(subject, subtopic, angle, index = 0) {
  const exactFacts = concreteTopicFacts[subtopic.key];
  const fallbackFacts = genericSpecificFacts[subject.id] || genericSpecificFacts.science;
  const facts = exactFacts || fallbackFacts;
  const main = facts[index % facts.length];
  if (index < facts.length) {
    return period(main);
  }
  const related = facts[(index + 3) % facts.length].toLowerCase();
  const topicPhrase = exactFacts ? `${subtopic.name}` : `${subtopic.name} in ${subject.name}`;
  return period(`For ${topicPhrase}, remember that ${main.toLowerCase()}; a related clue is that ${related}`);
}

function buildSubjectTopics(subject) {
  const blueprints = subjectTopicCatalog[subject.id] || [];
  return blueprints.map((blueprint, subtopicIndex) => {
    const subtopic = { ...blueprint, subjectId: subject.id, key: topicKey(subject.id, blueprint.id), startIndex: subtopicIndex * topicQuestionAngles.length };
    subtopic.facts = topicQuestionAngles.map((angle, index) => generatedFact(subject, subtopic, angle, index));
    return subtopic;
  });
}

topics.forEach((subject) => {
  subject.learningTopics = buildSubjectTopics(subject);
  subject.facts = subject.learningTopics.flatMap((subtopic) => subtopic.facts);
  subject.learningTopics.forEach((subtopic) => subjectTopicMap.set(subtopic.key, { subject, subtopic }));
});

const closeDistractorTopics = {
  "history:ancient-civilizations": ["world-empires", "archaeology", "medieval-life"],
  "history:world-empires": ["ancient-civilizations", "leaders", "revolutions", "exploration"],
  "history:medieval-life": ["ancient-civilizations", "world-empires", "inventions", "archaeology"],
  "history:revolutions": ["civil-rights", "leaders", "world-wars", "world-empires"],
  "history:exploration": ["world-empires", "inventions", "archaeology", "ancient-civilizations"],
  "history:inventions": ["exploration", "world-wars", "revolutions", "archaeology"],
  "history:world-wars": ["revolutions", "leaders", "civil-rights", "inventions"],
  "history:civil-rights": ["revolutions", "leaders", "world-wars", "medieval-life"],
  "history:leaders": ["world-empires", "civil-rights", "revolutions", "world-wars"],
  "history:archaeology": ["ancient-civilizations", "medieval-life", "exploration", "world-empires"],
  "geography:rivers": ["oceans", "landforms", "climate", "countries"],
  "geography:mountains": ["landforms", "climate", "maps", "countries"],
  "science:space-science": ["physics", "earth-science", "energy", "forces"],
  "technology:internet": ["computers", "coding", "cybersecurity", "databases"]
};

function distractorTopicOrder(subject, subtopic) {
  const preferred = closeDistractorTopics[subtopic.key] || [];
  const preferredTopics = preferred
    .map((id) => subject.learningTopics.find((topic) => topic.id === id))
    .filter(Boolean);
  const fallbackTopics = subject.learningTopics.filter((topic) => topic.id !== subtopic.id && !preferred.includes(topic.id));
  return [...preferredTopics, ...fallbackTopics];
}

function optionSetForQuestion(subject, subtopic, factIndex, questionIndex) {
  const correct = subject.facts[factIndex];
  const otherTopics = distractorTopicOrder(subject, subtopic);
  const cleanFactIndex = questionIndex % 10;
  const distractors = [];
  const used = new Set([correct]);
  for (let offset = 0; distractors.length < 3 && offset < otherTopics.length * 3; offset += 1) {
    const topic = otherTopics[offset % otherTopics.length];
    const localIndex = (cleanFactIndex + offset * 2) % Math.min(10, topic.facts.length);
    const option = subject.facts[topic.startIndex + localIndex];
    if (option && !used.has(option)) {
      used.add(option);
      distractors.push(option);
    }
  }
  while (distractors.length < 3) {
    const option = subject.facts[(factIndex + distractors.length + 7) % subject.facts.length];
    if (!used.has(option)) {
      used.add(option);
      distractors.push(option);
    } else break;
  }
  const rotation = questionIndex % 4;
  const options = [...distractors];
  options.splice(rotation, 0, correct);
  return { options, answer: rotation };
}

function cleanFactText(fact) {
  return String(fact || "").replace(/\.$/, "").trim();
}

function leadingAnswerPhrase(fact) {
  const text = cleanFactText(fact);
  const match = text.match(/^(.+?)\s+(wrote|grew|used|is|are|was|were|became|captured|included|linked|controlled|collected|built|developed|led|reached|completed|sailed|helped|spread|began|ended|challenged|created|invented|patented|opened|killed|ruled|refused|gave|spent|formed|flows|carries|measures|contains|combines|stores|describes|means|comes|set|painted|composed|travels|drains|takes|has|had|organises|organizes)\b/i);
  if (!match) return "";
  const phrase = match[1].trim().replace(/\s+once$/i, "");
  if (phrase.length < 3 || phrase.length > 72) return "";
  return phrase;
}

function timeAnswerPhrase(fact) {
  const text = cleanFactText(fact);
  const patterns = [
    /\b(?:in|on|during|after|before)\s+((?:the\s+)?\d{3,4}s?|\d{1,2}\s+[A-Z][a-z]+\s+\d{4}|[A-Z][a-z]+\s+\d{4}|\d+\s+(?:CE|BCE))\b/,
    /\b(more than\s+[\d,]+\s+years ago)\b/i,
    /\b(about\s+[\d.]+%|[\d.]+%|[\d.]+\s+(?:miles|kilometres|metres|meters|minutes|seconds|degrees|positive factors|lines|hours))\b/i,
    /\b(\d{3,4}\s+to\s+\d{3,4})\b/
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[1];
  }
  return "";
}

function factWithoutPhrase(fact, phrase) {
  if (!phrase) return cleanFactText(fact);
  return cleanFactText(fact).replace(phrase, "___").replace(/\s+/g, " ").trim();
}

function factWithoutTime(fact, timePhrase) {
  if (!timePhrase) return cleanFactText(fact);
  const timePattern = new RegExp("\\b(in|on|during|after|before)\\s+" + escapeRegExp(timePhrase) + "\\b", "i");
  return cleanFactText(fact)
    .replace(timePattern, "")
    .replace(new RegExp(escapeRegExp(timePhrase), "i"), "___")
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .trim();
}

function escapeRegExp(value) {
  return String(value).replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
}

function optionPoolFromFacts(subject, subtopic, type, correct) {
  const orderedTopics = [subtopic, ...distractorTopicOrder(subject, subtopic)];
  const facts = orderedTopics.flatMap((topic) => topic.facts || []);
  const extractor = type === "time" ? timeAnswerPhrase : leadingAnswerPhrase;
  return facts
    .map(extractor)
    .filter((item) => item && item !== correct && item.length <= 72 && !/^For\b/i.test(item))
    .filter(unique)
    .slice(0, 18);
}

function answerOptions(correct, pool, questionIndex) {
  const distractors = [];
  const used = new Set([correct]);
  for (let offset = 0; distractors.length < 3 && offset < pool.length * 2; offset += 1) {
    const option = pool[(questionIndex + offset * 2) % pool.length];
    if (option && !used.has(option)) {
      used.add(option);
      distractors.push(option);
    }
  }
  if (distractors.length < 3) return null;
  const rotation = questionIndex % 4;
  const options = [...distractors];
  options.splice(rotation, 0, correct);
  return { options, answer: rotation };
}

function variedQuestionForFact(subject, subtopic, factIndex, questionIndex) {
  const fact = subject.facts[factIndex];
  const timeAnswer = timeAnswerPhrase(fact);
  const leadingAnswer = leadingAnswerPhrase(fact);
  if (timeAnswer && questionIndex % 3 !== 0) {
    const optionData = answerOptions(timeAnswer, optionPoolFromFacts(subject, subtopic, "time", timeAnswer), questionIndex);
    if (optionData) {
      return {
        prompt: "Which year, number, or time detail completes this fact: " + factWithoutPhrase(fact, timeAnswer) + "?",
        options: optionData.options,
        answer: optionData.answer,
        explanation: "Correct answer: " + fact
      };
    }
  }
  if (leadingAnswer) {
    const optionData = answerOptions(leadingAnswer, optionPoolFromFacts(subject, subtopic, "lead", leadingAnswer), questionIndex);
    if (optionData) {
      const cloze = factWithoutPhrase(fact, leadingAnswer);
      const stems = [
        "Complete the fact: " + cloze + ".",
        "Who or what matches this " + subtopic.name + " clue: " + cloze + "?",
        "Which answer best fits this clue: " + cloze + "?",
        "What is the missing part of this fact: " + cloze + "?"
      ];
      return {
        prompt: stems[questionIndex % stems.length],
        options: optionData.options,
        answer: optionData.answer,
        explanation: "Correct answer: " + fact
      };
    }
  }
  const optionData = optionSetForQuestion(subject, subtopic, factIndex, questionIndex);
  return {
    prompt: topicQuestionAngles[questionIndex].prompt(subject, subtopic),
    options: optionData.options,
    answer: optionData.answer,
    explanation: "Correct answer: " + fact
  };
}

function generatedTopicQuestions() {
  return topics.flatMap((subject) => subject.learningTopics.flatMap((subtopic) =>
    topicQuestionAngles.map((angle, questionIndex) => {
      const factIndex = subtopic.startIndex + questionIndex;
      const questionData = variedQuestionForFact(subject, subtopic, factIndex, questionIndex);
      return q(
        "q-" + subject.id + "-" + subtopic.id + "-" + (questionIndex + 1),
        subject.id,
        factIndex,
        difficultyCycle[questionIndex % difficultyCycle.length],
        questionData.prompt,
        questionData.options,
        questionData.answer,
        questionData.explanation,
        subtopic.key,
        subtopic.name
      );
    })
  ));
}

const questionBank = generatedTopicQuestions();

function factsFromSubject(subjectId, limit = 60, offset = 0) {
  const subject = topics.find((item) => item.id === subjectId);
  if (!subject) return [];
  const ids = subject.facts.map((_, index) => `${subject.id}-${index}`);
  return rotate(ids, offset).slice(0, limit);
}

function factsFromTopic(subjectId, subtopicId, limit = 20) {
  const subject = topics.find((item) => item.id === subjectId);
  const subtopic = subject?.learningTopics.find((item) => item.id === subtopicId);
  if (!subject || !subtopic) return [];
  return subtopic.facts.slice(0, limit).map((_, index) => `${subject.id}-${subtopic.startIndex + index}`);
}

function mixedFacts(subjectIds, perSubject = 10, offset = 0) {
  return subjectIds.flatMap((subjectId, subjectIndex) => factsFromSubject(subjectId, perSubject, offset + subjectIndex * 11));
}

function rotate(items, offset = 0) {
  if (!items.length) return [];
  const start = ((offset % items.length) + items.length) % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

function subjectList(subjectId) {
  const subject = topics.find((item) => item.id === subjectId);
  return {
    id: `${subjectId}-deep-dive`,
    name: `${subject.name} Deep Dive`,
    factIds: factsFromSubject(subjectId, 80)
  };
}

const builtInLists = [
  { id: "quick-starter", name: "Quick Starter Mix", factIds: mixedFacts(["history", "geography", "science", "technology", "math"], 8) },
  { id: "school-smarts", name: "School Smarts", factIds: mixedFacts(["science", "math", "language", "literature", "geography"], 10, 3) },
  { id: "creative-corner", name: "Creative Corner", factIds: mixedFacts(["arts", "music", "film", "literature", "language"], 10, 6) },
  { id: "world-and-culture", name: "World & Culture", factIds: mixedFacts(["history", "geography", "food", "arts", "music"], 10, 9) },
  { id: "tech-science-lab", name: "Tech & Science Lab", factIds: mixedFacts(["technology", "science", "math"], 15, 12) },
  { id: "sports-media", name: "Sports & Media", factIds: mixedFacts(["sports", "film", "music"], 15, 15) },
  { id: "word-and-story", name: "Words & Stories", factIds: mixedFacts(["language", "literature", "film"], 15, 18) },
  { id: "food-world", name: "Food Around the World", factIds: mixedFacts(["food", "geography", "history"], 15, 21) },
  { id: "numbers-and-logic", name: "Numbers & Logic", factIds: mixedFacts(["math", "science", "technology"], 15, 24) },
  { id: "all-rounder", name: "All-Rounder Challenge", factIds: mixedFacts(topics.map((topic) => topic.id), 5, 2) },
  { id: "topic-sampler", name: "Every Topic Sampler", factIds: topics.flatMap((subject) => subject.learningTopics.map((subtopic) => `${subject.id}-${subtopic.startIndex}`)) },
  { id: "mastery-marathon", name: "Mastery Marathon", factIds: topics.flatMap((subject, subjectIndex) => factsFromSubject(subject.id, 20, subjectIndex * 7)) },
  ...topics.map((subject) => subjectList(subject.id)),
  { id: "ancient-to-modern", name: "Ancient to Modern History", factIds: [
    ...factsFromTopic("history", "ancient-civilizations"),
    ...factsFromTopic("history", "world-empires"),
    ...factsFromTopic("history", "inventions")
  ] },
  { id: "maps-and-earth", name: "Maps & Earth", factIds: [
    ...factsFromTopic("geography", "maps"),
    ...factsFromTopic("geography", "landforms"),
    ...factsFromTopic("geography", "climate")
  ] },
  { id: "creative-media", name: "Creative Media", factIds: [
    ...factsFromTopic("arts", "design"),
    ...factsFromTopic("film", "visual-effects"),
    ...factsFromTopic("music", "composition")
  ] }
];

const levels = [
  { level: 1, name: "Rookie Brainiac", points: 0, icon: "spark" },
  { level: 2, name: "Quiz Climber", points: 100, icon: "dice" },
  { level: 3, name: "Fact Finder", points: 500, icon: "search" },
  { level: 4, name: "Topic Tactician", points: 1000, icon: "map" },
  { level: 5, name: "Knowledge Ace", points: 2000, icon: "star" },
  { level: 6, name: "Trivia Captain", points: 5000, icon: "trophy" },
  { level: 7, name: "Mastermind", points: 10000, icon: "chart" },
  { level: 8, name: "Genius League", points: 20000, icon: "book" },
  { level: 9, name: "Legendary Thinker", points: 500000, icon: "spark" },
  { level: 10, name: "Ultimate Trivia Legend", points: 1000000, icon: "trophy" }
];

const navItems = [
  ["welcome", "Welcome", icon("spark")],
  ["quiz", "Questions", icon("quiz")],
  ["learn", "Learning Lab", icon("book")],
  ["lists", "Lists", icon("list")],
  ["discovery", "Discovery", icon("search")],
  ["compete", "Compete", icon("bolt")],
  ["achievements", "Achievements", icon("medal")],
  ["account", "Account", icon("user")],
  ["leaderboard", "Leaderboard", icon("trophy")]
];

const defaultProgress = {
  playerName: "Trivia Learner",
  avatar: "Quizzer",
  profilePicture: "spark",
  theme: "cosmic",
  points: 0,
  streak: 0,
  bestStreak: 0,
  answered: {},
  correctByTopic: {},
  attemptsByTopic: {},
  factMastery: {},
  unlocked: {},
  achievementCounts: {},
  achievementMilestones: {},
  customLists: [],
  currentRound: { count: 0, correct: 0 },
  recentQuestions: [],
  factMasteryDayStreak: { lastDate: "", current: 0 },
  conceptProgress: {},
  learningSubjects: [],
  learningSubtopics: [],
  hasSeenTour: false,
  tourVersion: 0,
  login: { username: "", password: "" }
};

let progress = structuredClone(defaultProgress);
let currentView = "welcome";
let currentQuestion = null;
let currentPool = [];
const questionTimeLimit = 15;
const currentTourVersion = 3;
let questionTimer = null;
let questionSecondsLeft = questionTimeLimit;
let currentMode = "difficulty";
let achievementQueue = [];
let loggedInThisLoad = false;
let raceState = null;
let backendAvailable = true;
let loginMode = "login";
const sessionStorageKey = "triviaQuestSession";
let publicListResults = [];
let publicListSearchTerm = "";
let publicListsLoaded = false;

const themeOptions = [
  { id: "cosmic", name: "Cosmic Quest", swatches: ["#4fc3ff", "#66e39a", "#ffd166"], description: "Bright academy space colors." },
  { id: "aurora", name: "Aurora Glow", swatches: ["#7dd3fc", "#86efac", "#f0abfc"], description: "Cool blues, greens, and pink light." },
  { id: "solar", name: "Solar Flare", swatches: ["#f97316", "#facc15", "#fb7185"], description: "Warm golds and energetic highlights." },
  { id: "forest", name: "Forest Study", swatches: ["#34d399", "#a3e635", "#60a5fa"], description: "Fresh greens with clear blue accents." },
  { id: "arcade", name: "Arcade Night", swatches: ["#22d3ee", "#a78bfa", "#f472b6"], description: "Neon trivia game style." },
  { id: "paper", name: "Paper Desk", swatches: ["#38bdf8", "#f59e0b", "#10b981"], description: "Softer study-room contrast." }
];

function themeById(id) {
  return themeOptions.find((theme) => theme.id === id) || themeOptions[0];
}

function applyTheme(themeId = progress?.theme) {
  document.body.dataset.theme = themeById(themeId).id;
}

const profilePictures = [
  { id: "spark", name: "Brain Spark", icon: "spark" },
  { id: "book", name: "Book Buff", icon: "book" },
  { id: "dice", name: "Chance Champ", icon: "dice" },
  { id: "star", name: "Star Student", icon: "star" },
  { id: "atom", name: "Science Whiz", icon: "atom" },
  { id: "map", name: "Map Master", icon: "map" },
  { id: "music", name: "Music Mind", icon: "music" },
  { id: "trophy", name: "Trophy Chaser", icon: "trophy" }
];

const conceptLessons = [
  {
    id: "scientific-method",
    title: "How the Scientific Method Works",
    topic: "Science Thinking",
    subjects: ["science", "technology"],
    level: "Core concept",
    icon: "atom",
    summary: "Science is a way of testing ideas against evidence. A good explanation must be checked, challenged, and improved when new evidence appears.",
    keyIdeas: [
      "A hypothesis is a testable idea, not a random guess.",
      "Experiments and observations collect evidence.",
      "Scientists revise explanations when better evidence appears."
    ],
    example: "If a plant grows faster near a window, you could test whether light is the reason by comparing similar plants in different light levels.",
    misconception: "A theory in science is not just a wild guess. It is a well-supported explanation built from evidence.",
    checks: [
      { prompt: "What is a hypothesis?", options: ["A testable idea", "A final truth that cannot change", "A list of answers"], answer: 0, explanation: "A hypothesis should be something you can test with evidence." },
      { prompt: "What do experiments collect?", options: ["Evidence", "Only opinions", "Random decorations"], answer: 0, explanation: "Experiments are designed to gather evidence." },
      { prompt: "What should happen when strong new evidence disagrees with an old idea?", options: ["The idea should be revised", "The evidence should always be ignored", "Science should stop"], answer: 0, explanation: "Scientific explanations improve when evidence is taken seriously." },
      { prompt: "In science, a theory is usually...", options: ["A well-supported explanation", "A wild guess", "A type of punctuation"], answer: 0, explanation: "Scientific theories are supported by lots of evidence." },
      { prompt: "Why compare similar plants in different light levels?", options: ["To test the effect of light", "To name the plants", "To avoid measuring anything"], answer: 0, explanation: "Changing one main factor helps test whether that factor matters." }
    ]
  },
  {
    id: "probability",
    title: "Probability and Fair Chances",
    topic: "Math Thinking",
    subjects: ["math", "science"],
    level: "Core concept",
    icon: "dice",
    summary: "Probability measures how likely something is. It helps with games, weather forecasts, risk, and smart decision-making.",
    keyIdeas: [
      "A probability of 0 means impossible, while 1 means certain.",
      "More trials usually give a clearer picture of the real pattern.",
      "Fair does not mean every short streak will look balanced."
    ],
    example: "A fair coin can land heads three times in a row, even though heads and tails are equally likely over many flips.",
    misconception: "A lucky streak does not prove the next result must go the other way.",
    checks: [
      { prompt: "What does probability measure?", options: ["How likely something is", "How loud something is", "How old something is"], answer: 0, explanation: "Probability is about likelihood." },
      { prompt: "What does probability 1 mean?", options: ["Certain", "Impossible", "Always half"], answer: 0, explanation: "A probability of 1 means the event is certain." },
      { prompt: "Can a fair coin land heads three times in a row?", options: ["Yes", "No", "Only if it is unfair"], answer: 0, explanation: "Short streaks can happen by chance." },
      { prompt: "What usually gives a clearer pattern than one trial?", options: ["Many trials", "No trials", "Only guessing"], answer: 0, explanation: "More trials reduce the effect of random noise." },
      { prompt: "Does a streak force the next result to reverse?", options: ["No", "Yes, always", "Only in music"], answer: 0, explanation: "Independent chance events do not owe a balancing result." }
    ]
  },
  {
    id: "maps",
    title: "How Maps Turn Earth Into Symbols",
    topic: "Geography Skills",
    subjects: ["geography", "history"],
    level: "Core concept",
    icon: "map",
    summary: "Maps simplify real places using symbols, scale, direction, and coordinates. Every map chooses what to show and what to leave out.",
    keyIdeas: [
      "Scale tells how map distance compares with real distance.",
      "Latitude and longitude help locate places precisely.",
      "Map projections distort shape, area, distance, or direction because Earth is round."
    ],
    example: "A city subway map may distort distance so the routes are easier to read.",
    misconception: "No flat world map can show the round Earth perfectly in every way.",
    checks: [
      { prompt: "What does map scale compare?", options: ["Map distance and real distance", "Two book titles", "A recipe and a song"], answer: 0, explanation: "Scale tells how distances on the map match real distances." },
      { prompt: "What helps locate places precisely on Earth?", options: ["Latitude and longitude", "Only color", "Movie genres"], answer: 0, explanation: "Coordinates give exact positions." },
      { prompt: "Why do flat world maps distort something?", options: ["Earth is round", "Paper is always blue", "Countries move daily"], answer: 0, explanation: "A sphere cannot be flattened perfectly." },
      { prompt: "Why might a subway map distort distance?", options: ["To make routes easier to read", "To hide stations", "To change the city"], answer: 0, explanation: "Some maps prioritize clarity over exact distance." },
      { prompt: "Can one flat map show Earth perfectly in every way?", options: ["No", "Yes", "Only on Mondays"], answer: 0, explanation: "All projections make tradeoffs." }
    ]
  },
  {
    id: "supply-demand",
    title: "Supply, Demand, and Prices",
    topic: "Economics Basics",
    subjects: ["history", "food", "technology"],
    level: "Big idea",
    icon: "chart",
    summary: "Prices often move when supply and demand change. Scarcity, choices, and incentives shape how people buy and sell.",
    keyIdeas: [
      "Demand is how much people want something at different prices.",
      "Supply is how much sellers are willing or able to provide.",
      "When something is scarce and many people want it, prices often rise."
    ],
    example: "If a popular concert has few tickets left, resale prices may rise because demand is high and supply is low.",
    misconception: "Price is not only about how useful something is. Scarcity and demand matter too.",
    checks: [
      { prompt: "What is demand?", options: ["How much people want something at different prices", "Only how much exists", "A type of punctuation"], answer: 0, explanation: "Demand connects people's willingness to buy with price." },
      { prompt: "What is supply?", options: ["How much sellers can provide", "Only how loud adverts are", "A book chapter"], answer: 0, explanation: "Supply is about available goods or services." },
      { prompt: "What often happens when supply is low and demand is high?", options: ["Prices rise", "Prices must be zero", "Nothing can be sold"], answer: 0, explanation: "Scarcity plus high demand tends to push prices upward." },
      { prompt: "What shapes buying and selling choices?", options: ["Incentives", "Only alphabet order", "The color blue"], answer: 0, explanation: "Incentives affect what people choose to do." },
      { prompt: "Is usefulness the only thing that determines price?", options: ["No", "Yes", "Only in sport"], answer: 0, explanation: "Scarcity, demand, cost, and competition also matter." }
    ]
  },
  {
    id: "story-structure",
    title: "How Stories Create Meaning",
    topic: "Reading Skills",
    subjects: ["literature", "language", "film"],
    level: "Core concept",
    icon: "book",
    summary: "Stories use characters, conflict, setting, plot, and theme to make readers care about what happens and why it matters.",
    keyIdeas: [
      "Conflict gives a story tension or a problem to solve.",
      "Characters can change because of what they experience.",
      "Themes are bigger ideas that a story explores."
    ],
    example: "A story about winning a race might really explore confidence, teamwork, or pressure.",
    misconception: "Theme is not usually just one word. It is closer to a message or idea about life.",
    checks: [
      { prompt: "What gives a story tension?", options: ["Conflict", "Page numbers", "Font size"], answer: 0, explanation: "Conflict creates problems, choices, or pressure." },
      { prompt: "What can happen to characters because of their experiences?", options: ["They can change", "They must disappear", "They become punctuation"], answer: 0, explanation: "Character change is a major part of many stories." },
      { prompt: "What is a theme?", options: ["A bigger idea or message", "Only the title", "Only the setting"], answer: 0, explanation: "Themes are meanings explored through the story." },
      { prompt: "Can a sports story explore pressure or teamwork?", options: ["Yes", "No", "Only if it has no characters"], answer: 0, explanation: "Events can carry deeper meanings." },
      { prompt: "Is a theme usually just one random word?", options: ["No", "Yes", "Only if it rhymes"], answer: 0, explanation: "Themes are usually fuller ideas, not just labels." }
    ]
  },
  {
    id: "media-literacy",
    title: "Checking Sources and Claims",
    topic: "Media Literacy",
    subjects: ["technology", "language", "film"],
    level: "Life skill",
    icon: "search",
    summary: "Media literacy means pausing before you believe or share. Strong claims need reliable sources, evidence, and context.",
    keyIdeas: [
      "Check who made the claim and why they might be saying it.",
      "Look for evidence, dates, and whether other reliable sources agree.",
      "Headlines can be simplified or exaggerated."
    ],
    example: "Before sharing a shocking fact, check the date, original source, and whether trusted sources report the same thing.",
    misconception: "A post being popular does not automatically make it accurate.",
    checks: [
      { prompt: "What should you check before trusting a claim?", options: ["Source and evidence", "Only the font", "How many emojis it has"], answer: 0, explanation: "Reliable claims should have trustworthy sources and evidence." },
      { prompt: "Why do dates matter?", options: ["Old information may be outdated", "Dates never matter", "Dates prove everything alone"], answer: 0, explanation: "Context changes over time." },
      { prompt: "Can headlines exaggerate?", options: ["Yes", "No", "Only in books"], answer: 0, explanation: "Headlines often simplify or dramatize." },
      { prompt: "What helps confirm a surprising claim?", options: ["Other reliable sources agreeing", "Only one random post", "Ignoring evidence"], answer: 0, explanation: "Independent reliable sources make a claim stronger." },
      { prompt: "Does popularity automatically mean accuracy?", options: ["No", "Yes", "Always"], answer: 0, explanation: "Popular posts can still be wrong." }
    ]
  }
];
const subjectConceptBlueprints = {
  history: [
    { id: "history-cause-and-consequence", title: "Cause and Consequence", topic: "History Concept", icon: "flag", summary: "How historians connect events to later changes", example: "The assassination of Archduke Franz Ferdinand helped trigger World War I, but alliances, militarism, and empire rivalry also mattered." },
    { id: "history-using-sources", title: "Using Sources", topic: "History Concept", icon: "flag", summary: "How historians judge letters, objects, photos, and records", example: "A diary can reveal one person's experience, while a census can show patterns across a whole population." },
    { id: "history-change-and-continuity", title: "Change and Continuity", topic: "History Concept", icon: "flag", summary: "How societies transform while some habits remain", example: "The Industrial Revolution changed work with factories, but families still depended on wages, food, and housing." },
    { id: "history-chronology", title: "Chronology", topic: "History Concept", icon: "flag", summary: "How timelines help events make sense", example: "Knowing that the Magna Carta came before the English Civil War helps you see changing limits on royal power." },
    { id: "history-historical-significance", title: "Historical Significance", topic: "History Concept", icon: "flag", summary: "How people decide which past events matter most", example: "The printing press is significant because it changed how quickly ideas could spread." },
  ],
  geography: [
    { id: "geography-scale-and-place", title: "Scale and Place", topic: "Geography Concept", icon: "map", summary: "How local, regional, and global views change what you notice", example: "A river flood can affect one town locally and food prices regionally." },
    { id: "geography-human-and-physical-geography", title: "Human and Physical Geography", topic: "Geography Concept", icon: "map", summary: "How people and natural systems shape each other", example: "Cities often grow near rivers because water helps transport, farming, and trade." },
    { id: "geography-map-evidence", title: "Map Evidence", topic: "Geography Concept", icon: "map", summary: "How maps show patterns with symbols, scale, and coordinates", example: "Contour lines close together show steep land on a topographic map." },
    { id: "geography-climate-patterns", title: "Climate Patterns", topic: "Geography Concept", icon: "map", summary: "How long-term weather shapes environments", example: "Deserts can be hot or cold, but they all receive very little precipitation." },
    { id: "geography-interdependence", title: "Interdependence", topic: "Geography Concept", icon: "map", summary: "How places rely on each other through movement and trade", example: "Food, fuel, people, and information move between countries every day." },
  ],
  science: [
    { id: "science-variables-and-fair-tests", title: "Variables and Fair Tests", topic: "Science Concept", icon: "atom", summary: "How scientists design useful experiments", example: "Testing plant growth fairly means changing light while keeping water and soil similar." },
    { id: "science-systems-and-models", title: "Systems and Models", topic: "Science Concept", icon: "atom", summary: "How scientists simplify complex things to understand them", example: "A food web model shows energy links between organisms without drawing every living thing." },
    { id: "science-matter-and-particles", title: "Matter and Particles", topic: "Science Concept", icon: "atom", summary: "How tiny particles explain everyday materials", example: "Ice, liquid water, and steam are the same substance with particles arranged differently." },
    { id: "science-energy-transfers", title: "Energy Transfers", topic: "Science Concept", icon: "atom", summary: "How energy moves and changes form", example: "A lamp changes electrical energy into light and heat." },
    { id: "science-adaptation-and-evidence", title: "Adaptation and Evidence", topic: "Science Concept", icon: "atom", summary: "How living things fit environments over time", example: "A fossil can show that past organisms were different from those alive today." },
  ],
  technology: [
    { id: "technology-algorithms", title: "Algorithms", topic: "Technology Concept", icon: "chip", summary: "How step-by-step instructions solve problems", example: "A recipe is an everyday algorithm because the order of steps matters." },
    { id: "technology-data-and-databases", title: "Data and Databases", topic: "Technology Concept", icon: "chip", summary: "How information is stored, searched, and sorted", example: "A library catalogue works like a database because it stores organised records." },
    { id: "technology-cybersecurity-basics", title: "Cybersecurity Basics", topic: "Technology Concept", icon: "chip", summary: "How people protect accounts and information", example: "A strong password and two-factor login make an account harder to steal." },
    { id: "technology-networks", title: "Networks", topic: "Technology Concept", icon: "chip", summary: "How devices send messages across systems", example: "Web pages travel across the internet in packets that are reassembled by your device." },
    { id: "technology-artificial-intelligence", title: "Artificial Intelligence", topic: "Technology Concept", icon: "chip", summary: "How computers learn patterns from examples", example: "An image-recognition system improves by training on many labelled images." },
  ],
  arts: [
    { id: "arts-composition", title: "Composition", topic: "Arts Concept", icon: "palette", summary: "How artists arrange visual parts", example: "A portrait can use balance, contrast, and focal points to guide the viewer's eye." },
    { id: "arts-colour-and-mood", title: "Colour and Mood", topic: "Arts Concept", icon: "palette", summary: "How colour choices affect feeling and meaning", example: "Warm colours can feel energetic, while cool colours can feel calm or distant." },
    { id: "arts-materials-and-technique", title: "Materials and Technique", topic: "Arts Concept", icon: "palette", summary: "How tools shape what artists can make", example: "Watercolour, oil paint, clay, and bronze each create different textures and effects." },
    { id: "arts-art-movements", title: "Art Movements", topic: "Arts Concept", icon: "palette", summary: "How artists respond to their time and each other", example: "Impressionists focused on light and modern life rather than polished historical scenes." },
    { id: "arts-looking-closely", title: "Looking Closely", topic: "Arts Concept", icon: "palette", summary: "How viewers read symbols and details", example: "A tiny object in the background of a painting can reveal status, belief, or setting." },
  ],
  sports: [
    { id: "sports-training-principles", title: "Training Principles", topic: "Sports Concept", icon: "trophy", summary: "How athletes improve safely over time", example: "Progressive overload means increasing challenge gradually so the body adapts." },
    { id: "sports-rules-and-fair-play", title: "Rules and Fair Play", topic: "Sports Concept", icon: "trophy", summary: "How shared rules make competition meaningful", example: "A referee enforces rules so players compete under the same conditions." },
    { id: "sports-tactics-and-space", title: "Tactics and Space", topic: "Sports Concept", icon: "trophy", summary: "How teams use position and timing", example: "Passing into open space can be more effective than passing straight to a marked teammate." },
    { id: "sports-fitness-components", title: "Fitness Components", topic: "Sports Concept", icon: "trophy", summary: "How strength, speed, endurance, and flexibility differ", example: "A marathon runner relies heavily on endurance, while a sprinter relies on explosive speed." },
    { id: "sports-pressure-and-mindset", title: "Pressure and Mindset", topic: "Sports Concept", icon: "trophy", summary: "How focus affects performance", example: "A player may use routines before a penalty shot to manage nerves." },
  ],
  food: [
    { id: "food-nutrition-basics", title: "Nutrition Basics", topic: "Food Concept", icon: "food", summary: "How food gives bodies energy and building blocks", example: "Carbohydrates, fats, and proteins all provide energy, but they also have different jobs." },
    { id: "food-cooking-chemistry", title: "Cooking Chemistry", topic: "Food Concept", icon: "food", summary: "How heat changes ingredients", example: "Bread browns because heat triggers chemical reactions that create new flavours." },
    { id: "food-fermentation", title: "Fermentation", topic: "Food Concept", icon: "food", summary: "How microbes transform food", example: "Yogurt, kimchi, sourdough, and vinegar all depend on helpful microbes." },
    { id: "food-food-cultures", title: "Food Cultures", topic: "Food Concept", icon: "food", summary: "How meals carry history and identity", example: "A national dish can reflect climate, trade, religion, and migration." },
    { id: "food-taste-and-balance", title: "Taste and Balance", topic: "Food Concept", icon: "food", summary: "How flavour comes from contrast and harmony", example: "Sweet, salty, sour, bitter, and umami flavours can balance each other in a dish." },
  ],
  language: [
    { id: "language-sentence-structure", title: "Sentence Structure", topic: "Language Concept", icon: "quote", summary: "How words fit together to make meaning", example: "Changing word order can turn a statement into a question." },
    { id: "language-word-choice", title: "Word Choice", topic: "Language Concept", icon: "quote", summary: "How connotation changes tone", example: "Calling a house cosy feels different from calling it cramped." },
    { id: "language-figurative-language", title: "Figurative Language", topic: "Language Concept", icon: "quote", summary: "How writers say more than the literal words", example: "A metaphor can make an idea vivid by comparing it to something unexpected." },
    { id: "language-audience-and-purpose", title: "Audience and Purpose", topic: "Language Concept", icon: "quote", summary: "How communication changes for different readers", example: "Instructions, speeches, jokes, and essays use language differently." },
    { id: "language-language-change", title: "Language Change", topic: "Language Concept", icon: "quote", summary: "How words shift over time", example: "New technology creates new words, and old words can gain new meanings." },
  ],
  math: [
    { id: "math-place-value-and-number-sense", title: "Place Value and Number Sense", topic: "Math Concept", icon: "dice", summary: "How digits change value by position", example: "The 5 in 50 means five tens, while the 5 in 500 means five hundreds." },
    { id: "math-proportional-reasoning", title: "Proportional Reasoning", topic: "Math Concept", icon: "dice", summary: "How ratios, fractions, and percentages compare amounts", example: "A 50% discount means paying half the original price." },
    { id: "math-geometry-and-proof", title: "Geometry and Proof", topic: "Math Concept", icon: "dice", summary: "How shapes can be reasoned about logically", example: "A square is always a rectangle, but a rectangle is not always a square." },
    { id: "math-statistics", title: "Statistics", topic: "Math Concept", icon: "dice", summary: "How data summaries can reveal or hide patterns", example: "The mean can be pulled upward by one extremely large value." },
    { id: "math-algebraic-thinking", title: "Algebraic Thinking", topic: "Math Concept", icon: "dice", summary: "How symbols describe patterns and unknowns", example: "If x + 3 = 10, x must be 7 because 7 plus 3 makes 10." },
  ],
  literature: [
    { id: "literature-character-development", title: "Character Development", topic: "Literature Concept", icon: "book", summary: "How characters change through choices and conflict", example: "A character who learns courage may act differently by the end of a story." },
    { id: "literature-theme", title: "Theme", topic: "Literature Concept", icon: "book", summary: "How stories explore bigger ideas", example: "A survival story might explore hope, fear, loyalty, or sacrifice." },
    { id: "literature-narrative-voice", title: "Narrative Voice", topic: "Literature Concept", icon: "book", summary: "How the storyteller shapes what readers know", example: "A first-person narrator can reveal thoughts but may misunderstand events." },
    { id: "literature-poetry-tools", title: "Poetry Tools", topic: "Literature Concept", icon: "book", summary: "How rhythm, sound, and imagery create effect", example: "Alliteration can make a line sound musical or memorable." },
    { id: "literature-genre-conventions", title: "Genre Conventions", topic: "Literature Concept", icon: "book", summary: "How readers recognise types of stories", example: "Mysteries often include clues, suspects, and a final reveal." },
  ],
  film: [
    { id: "film-shot-choices", title: "Shot Choices", topic: "Film Concept", icon: "film", summary: "How camera distance changes meaning", example: "A close-up can make a viewer focus on a character's emotion." },
    { id: "film-editing-rhythm", title: "Editing Rhythm", topic: "Film Concept", icon: "film", summary: "How cuts control pace and tension", example: "Fast cuts can make an action scene feel urgent." },
    { id: "film-sound-and-music", title: "Sound and Music", topic: "Film Concept", icon: "film", summary: "How audio guides emotion and attention", example: "A quiet scene can feel tense if the music suggests danger." },
    { id: "film-documentary-choices", title: "Documentary Choices", topic: "Film Concept", icon: "film", summary: "How real footage is shaped into an argument", example: "Interviews, archive clips, and narration can guide what viewers believe." },
    { id: "film-visual-effects", title: "Visual Effects", topic: "Film Concept", icon: "film", summary: "How films create things that cannot be filmed normally", example: "Green screens and CGI can place actors inside imaginary worlds." },
  ],
  music: [
    { id: "music-melody-and-motif", title: "Melody and Motif", topic: "Music Concept", icon: "music", summary: "How tunes are built and remembered", example: "A short repeated musical idea can become a motif." },
    { id: "music-rhythm-and-meter", title: "Rhythm and Meter", topic: "Music Concept", icon: "music", summary: "How beats organise musical time", example: "A waltz usually groups beats in threes." },
    { id: "music-harmony", title: "Harmony", topic: "Music Concept", icon: "music", summary: "How notes sound together", example: "A chord can make music feel stable, tense, bright, or dark." },
    { id: "music-instrumentation", title: "Instrumentation", topic: "Music Concept", icon: "music", summary: "How instrument choice changes colour", example: "The same melody sounds different on a violin, trumpet, or piano." },
    { id: "music-musical-form", title: "Musical Form", topic: "Music Concept", icon: "music", summary: "How sections create structure", example: "Verse-chorus form helps many songs feel familiar and easy to follow." },
  ],
};

function buildSubjectConceptLabs() {
  return Object.entries(subjectConceptBlueprints).flatMap(([subjectId, labs]) => {
    const subject = topics.find((item) => item.id === subjectId);
    const subjectName = subject ? subject.name : "this subject";
    return labs.map((lab, index) => ({
      id: lab.id,
      title: lab.title,
      topic: lab.topic,
      subjects: [subjectId],
      level: index < 2 ? "Core concept" : index < 4 ? "Skill builder" : "Big idea",
      icon: lab.icon,
      summary: lab.summary,
      keyIdeas: [
        "Look for the main idea before memorising details.",
        "Use examples to test whether the concept makes sense.",
        "Compare similar cases to notice what changes and what stays the same."
      ],
      example: lab.example,
      misconception: "A common mistake is memorising a phrase without checking how it works in a real example.",
      checks: [
        { prompt: "What is the main job of this concept?", options: ["To explain patterns and examples", "To avoid examples", "To replace all facts"], answer: 0, explanation: "Concepts help connect facts and examples." },
        { prompt: "What should you use to test whether you understand it?", options: ["A real example", "Only the title", "A random guess"], answer: 0, explanation: "Examples show whether the idea really makes sense." },
        { prompt: "Why compare two cases?", options: ["To spot similarities and differences", "To make them identical", "To ignore evidence"], answer: 0, explanation: "Comparison makes the boundaries of a concept clearer." },
        { prompt: "What is a weak way to learn this concept?", options: ["Memorising words without meaning", "Explaining an example", "Checking evidence"], answer: 0, explanation: "Memorising alone breaks down when a question changes." },
        { prompt: "How can this help in " + subjectName + " questions?", options: ["It connects details into a bigger idea", "It removes the need to think", "It makes every answer the same"], answer: 0, explanation: "A concept helps you use facts instead of just storing them." }
      ]
    }));
  });
}

conceptLessons.push(...buildSubjectConceptLabs());


function q(id, topic, factIndex, difficulty, prompt, options, answer, explanation, subtopicKey = "", subtopicName = "") {
  return { id, topic, factId: `${topic}-${factIndex}`, difficulty, prompt, options, answer, explanation, subtopicKey, subtopicName };
}

function factById(factId) {
  const [topicId, index] = factId.split("-");
  const topic = topics.find((item) => item.id === topicId) || topics[0];
  const factIndex = Number(index) || 0;
  const subtopic = topic.learningTopics?.find((item) => factIndex >= item.startIndex && factIndex < item.startIndex + item.facts.length);
  return { topic, subtopic, text: topic.facts[factIndex] || topic.facts[0], factId };
}

function mergeProgress(saved = {}) {
  const merged = { ...structuredClone(defaultProgress), ...saved };
  merged.currentRound = { ...defaultProgress.currentRound, ...(saved.currentRound || {}) };
  merged.factMasteryDayStreak = { ...defaultProgress.factMasteryDayStreak, ...(saved.factMasteryDayStreak || {}) };
  merged.conceptProgress = { ...(saved.conceptProgress || {}) };
  merged.learningSubjects = Array.isArray(saved.learningSubjects) ? saved.learningSubjects.filter((id) => topics.some((topic) => topic.id === id)) : [];
  merged.learningSubtopics = Array.isArray(saved.learningSubtopics) ? saved.learningSubtopics.filter((key) => subjectTopicMap.has(key)) : [];
  merged.login = { username: saved.login?.username || saved.playerName || "" };
  merged.theme = themeById(saved.theme).id;
  return merged;
}

function loadLocalProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("spaceTriviaProgress")) || {};
    return mergeProgress(saved);
  } catch {
    return structuredClone(defaultProgress);
  }
}

function localProgressForBackend() {
  return { ...progress, login: { username: progress.login?.username || progress.playerName } };
}

async function apiRequest(path, payload) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Backend request failed.");
    error.status = response.status;
    throw error;
  }
  return data;
}

async function saveProgressToBackend() {
  if (!backendAvailable || !progress.login?.username || !isLoggedIn()) return;
  try {
    await apiRequest("/api/progress", {
      username: progress.login.username,
      progress: localProgressForBackend()
    });
  } catch (error) {
    backendAvailable = false;
    localStorage.setItem("spaceTriviaProgress", JSON.stringify(localProgressForBackend()));
    toast("Backend save unavailable. Progress saved in this browser for now.");
  }
}

function saveProgress() {
  localStorage.setItem("spaceTriviaProgress", JSON.stringify(localProgressForBackend()));
  saveProgressToBackend();
  renderHeader();
  if (currentView === "achievements") renderAchievements();
  if (currentView === "account") renderAccount();
}

function savedSessionUsername() {
  try { return localStorage.getItem(sessionStorageKey) || ""; } catch { return ""; }
}

function rememberSession() {
  const username = progress.login?.username || progress.playerName || "";
  if (username) localStorage.setItem(sessionStorageKey, username);
}

function clearSession() {
  localStorage.removeItem(sessionStorageKey);
}

function restoreSessionFromLocalProgress() {
  const username = savedSessionUsername();
  if (!username) return false;
  const savedUsername = progress.login?.username || progress.playerName || "";
  if (!savedUsername || savedUsername.toLowerCase() !== username.toLowerCase()) {
    clearSession();
    return false;
  }
  loggedInThisLoad = true;
  return true;
}

function isLoggedIn() {
  return loggedInThisLoad;
}

function setLoggedIn() {
  loggedInThisLoad = true;
  rememberSession();
}

function setLoggedOut() {
  loggedInThisLoad = false;
  clearSession();
}

function logOutUser(message = "You are logged out.") {
  clearQuestionTimer();
  setLoggedOut();
  currentQuestion = null;
  document.querySelector(".tour-screen")?.classList.remove("show");
  showWelcomeGate(message);
}

async function renameAccountUsername(newUsername) {
  const oldUsername = progress.login?.username || "";
  if (!backendAvailable || !isLoggedIn() || !oldUsername || oldUsername.toLowerCase() === newUsername.toLowerCase()) return true;
  const result = await apiRequest("/api/rename-account", {
    username: oldUsername,
    newUsername,
    progress: { ...localProgressForBackend(), playerName: newUsername, login: { username: newUsername } }
  });
  progress = mergeProgress(result.progress);
  localStorage.setItem("spaceTriviaProgress", JSON.stringify(localProgressForBackend()));
  return true;
}

function currentLevel() {
  return levels.reduce((best, level) => (progress.points >= level.points ? level : best), levels[0]);
}

function nextLevel() {
  return levels.find((level) => level.points > progress.points) || levels[levels.length - 1];
}

function navButton([id, label, svg]) {
  return `<button class="nav-button ${id === currentView ? "active" : ""}" data-view="${id}">${svg}<span>${label}</span></button>`;
}

function renderShell() {
  document.getElementById("sideNav").innerHTML = navItems.map(navButton).join("");
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.querySelector(".side-menu").classList.toggle("open");
  });
  document.getElementById("logoutTopbar")?.addEventListener("click", () => logOutUser());
  if (!isLoggedIn()) {
    showWelcomeGate();
    return;
  }
  document.body.classList.remove("logged-out");
  applyTheme();
  renderAll();
  if (shouldShowTour()) {
    setTimeout(startTour, 350);
  }
}

function showWelcomeGate(message = "") {
  document.body.classList.add("logged-out");
  applyTheme();
  document.querySelector(".login-screen")?.classList.remove("show");
  let gate = document.querySelector(".welcome-gate");
  if (!gate) {
    gate = document.createElement("section");
    gate.className = "welcome-gate";
    document.body.appendChild(gate);
  }
  gate.innerHTML = [
    '<div class="welcome-gate-card" role="dialog" aria-labelledby="welcomeGateTitle">',
    '<div class="welcome-gate-icon" aria-hidden="true">' + icon("spark") + '</div>',
    '<p class="eyebrow">Trivia Quest Academy</p>',
    '<h1 id="welcomeGateTitle">Ready to test your brain?</h1>',
    '<p>Log in to continue your saved progress, or create a new account to start fresh.</p>',
    message ? '<p class="login-error">' + escapeHtml(message) + '</p>' : '',
    '<div class="button-row welcome-gate-actions"><button class="primary" id="openLoginGate" type="button">Log in</button><button class="secondary" id="openCreateGate" type="button">Create New Account</button></div>',
    '</div>'
  ].join("");
  gate.classList.add("show");
  document.getElementById("openLoginGate").addEventListener("click", () => showLoginScreen("", "login"));
  document.getElementById("openCreateGate").addEventListener("click", () => showLoginScreen("", "create"));
}

function hideWelcomeGate() {
  document.body.classList.remove("logged-out");
  applyTheme();
  document.querySelector(".welcome-gate")?.classList.remove("show");
}

function showLoginScreen(message = "", mode = loginMode) {
  loginMode = mode;
  let overlay = document.querySelector(".login-screen");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "login-screen";
    document.body.appendChild(overlay);
  }
  const creating = loginMode === "create";
  overlay.innerHTML = `
    <form class="login-card" id="loginForm">
      <p class="eyebrow">${creating ? "Create Trivia Login" : "Trivia Login"}</p>
      <h2>${creating ? "Create Your Trivia Account" : "Welcome Back, Quizzer"}</h2>
      <p class="muted">${creating ? "Choose a username and password once. After that, use Log In to continue your progress." : "Enter your existing username and password to continue your saved progress."}</p>
      <label>Username<input id="loginUsername" autocomplete="username" value="${escapeAttr(progress.login?.username || "")}" required></label>
      <label>Password<input id="loginPassword" type="password" autocomplete="${creating ? "new-password" : "current-password"}" required></label>
      ${message ? `<p class="login-error">${escapeHtml(message)}</p>` : ""}
      <button class="primary" type="submit">${creating ? "Create Account" : "Log In"}</button>
      <button class="secondary login-switch" id="switchLoginMode" type="button">${creating ? "I already have an account" : "Create a new account"}</button>
    </form>`;
  overlay.classList.add("show");
  document.getElementById("loginForm").addEventListener("submit", handleLogin);
  document.getElementById("switchLoginMode").addEventListener("click", () => {
    showLoginScreen("", creating ? "login" : "create");
  });
  setTimeout(() => document.getElementById("loginUsername")?.focus(), 80);
}

async function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  if (!username || !password) {
    showLoginScreen("Enter both a username and password.");
    return;
  }

  try {
    const freshProgress = mergeProgress({ playerName: username, login: { username } });
    const result = await apiRequest("/api/login", {
      username,
      password,
      create: loginMode === "create",
      progress: loginMode === "create" ? freshProgress : { ...loadLocalProgress(), playerName: username, login: { username } }
    });
    backendAvailable = true;
    progress = mergeProgress(result.progress);
  } catch (error) {
    if (error.status) {
      backendAvailable = true;
      showLoginScreen(error.message || "That account request could not be completed.", loginMode);
      return;
    }
    backendAvailable = false;
    if (loginMode === "create") {
      showLoginScreen("The server is not running, so a new account cannot be created yet. Try again when the preview is open.", "create");
      return;
    }
    const localProgress = loadLocalProgress();
    const savedUsername = localProgress.login?.username || "";
    const savedPassword = localProgress.login?.password || "";
    if (!savedPassword) {
      showLoginScreen(error.message || "The server is unavailable, so existing accounts cannot be loaded right now.", "login");
      return;
    }
    if (savedUsername && savedPassword && (username !== savedUsername || password !== savedPassword)) {
      showLoginScreen(error.message || "That username or password does not match this saved account.", loginMode);
      return;
    }
    progress = mergeProgress({ ...localProgress, playerName: username, login: { username, password } });
    toast("Backend unavailable. Using browser-only mode until the server is running.");
  }

  setLoggedIn();
  hideWelcomeGate();
  saveProgress();
  document.querySelector(".login-screen")?.classList.remove("show");
  renderAll();
  if (shouldShowTour()) {
    setTimeout(startTour, 250);
  }
}

function showView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach((section) => section.classList.remove("active"));
  document.getElementById(`${view}View`).classList.add("active");
  document.querySelector(".side-menu").classList.remove("open");
  document.getElementById("sectionEyebrow").textContent = navItems.find((item) => item[0] === view)[1];
  document.getElementById("sectionTitle").textContent = sectionTitles[view];
  document.getElementById("sideNav").innerHTML = navItems.map(navButton).join("");
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
  renderAll();
}

const sectionTitles = {
  welcome: "Trivia Quest Academy",
  quiz: "Question Deck",
  learn: "Learning Lab",
  lists: "Learning Lists",
  discovery: "Discovery Centre",
  compete: "Competition Arena",
  achievements: "Achievement Hall",
  account: "Account Page",
  leaderboard: "Leaderboard"
};

function renderHeader() {
  const level = currentLevel();
  document.getElementById("pointsText").textContent = progress.points;
  document.getElementById("levelText").textContent = `${level.level}`;
  document.getElementById("streakText").textContent = progress.streak;
}

function renderAll() {
  renderHeader();
  renderWelcome();
  renderQuiz();
  renderLearn();
  renderLists();
  renderDiscovery();
  renderCompete();
  renderAchievements();
  renderAccount();
  renderLeaderboard();
}

function renderWelcome() {
  const level = currentLevel();
  const next = nextLevel();
  const levelPct = next.points === level.points ? 100 : Math.min(100, Math.round(((progress.points - level.points) / (next.points - level.points)) * 100));
  document.getElementById("welcomeView").innerHTML = `
    <div class="grid">
      <section class="panel hero-panel">
        <p class="eyebrow">Welcome back, ${escapeHtml(progress.playerName)}</p>
        <h2>Pick a topic, trust your brain, and climb the trivia ranks.</h2>
        <p>Explore history, science, sport, music, food, books, technology, and more. Take non-repeating question rounds, build your own learning lists, and master facts by answering each one correctly five times.</p>
        <div class="button-row hero-actions">
          <button class="primary" id="startWelcomeTour">Show Tour</button>
          <button class="secondary" id="jumpToQuiz">Start Questions</button>
        </div>
      </section>
      <section class="grid three">
        ${summaryCard("Current Level", `${level.level}: ${level.name}`, levelPct, `${formatNumber(progress.points)} / ${formatNumber(next.points)} points to next milestone`)}
        ${summaryCard("Best Streak", `${progress.bestStreak} correct`, Math.min(100, progress.bestStreak * 10), "Streak awards unlock at 5, 10, and 20.")}
        ${summaryCard("Facts Mastered", `${masteredFacts()} / ${allFacts().length}`, Math.round((masteredFacts() / allFacts().length) * 100), "Each fact needs five correct answers.")}
      </section>
      <section class="grid two">
        <div class="panel">
          <h2>Topic Progress</h2>
          <div class="topic-progress">${topics.map(topicProgressRow).join("")}</div>
        </div>
        <div class="panel">
          <h2>Level Milestones</h2>
          <div class="fact-list">${levels.map((item) => `
            <div class="fact-row level-row">
              <div class="level-title">
                <span class="level-icon ${iconBadgeClass(item.icon)}">${icon(item.icon)}</span>
                <div class="level-copy">
                  <strong>${item.level}. ${item.name}</strong>
                  <span class="muted">${formatNumber(item.points)} points</span>
                  <div class="bar level-bar" aria-label="${escapeAttr(item.name)} progress"><span style="--value:${levelProgressPct(item)}%"></span></div>
                </div>
              </div>
              <span class="pill level-status">${progress.points >= item.points ? "Reached" : "Locked"}</span>
            </div>
          `).join("")}</div>
        </div>
      </section>
    </div>`;
  document.getElementById("startWelcomeTour").addEventListener("click", () => startTour(true));
  document.getElementById("jumpToQuiz").addEventListener("click", () => showView("quiz"));
}

function summaryCard(title, value, pct, caption) {
  return `<div class="item-card"><p class="eyebrow">${title}</p><h3>${value}</h3><div class="bar" aria-label="${title} progress"><span style="--value:${pct}%"></span></div><p class="small">${caption}</p></div>`;
}

function levelProgressPct(level) {
  if (level.points === 0) return 100;
  return Math.min(100, Math.round((progress.points / level.points) * 100));
}

function formatNumber(value) {
  return Number(value).toLocaleString("en-US");
}

function topicProgressRow(topic) {
  const topicFactIds = topic.facts.map((_, index) => `${topic.id}-${index}`);
  const total = topicFactIds.length * 5;
  const earned = topicFactIds.reduce((sum, id) => sum + Math.min(5, progress.factMastery[id] || 0), 0);
  const pct = Math.round((earned / total) * 100);
  return `<div>
    <div class="progress-row"><strong>${topic.name}</strong><span class="muted">${earned} / ${total} mastery</span></div>
    <div class="bar"><span style="--value:${pct}%"></span></div>
  </div>`;
}

function renderQuiz() {
  const lists = [...builtInLists, ...progress.customLists];
  document.getElementById("quizView").innerHTML = `
    <div class="panel quiz-setup" id="quizSetup">
      <div class="toolbar">
        <label class="field">Question route
          <select id="modeSelect">
            <option value="difficulty">Sort by difficulty</option>
            <option value="list">Learn from a list</option>
            <option value="subject">Practice selected subjects</option>
          </select>
        </label>
        <label class="field mode difficulty-mode">Difficulty
          <select id="difficultySelect">
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
            <option value="All">All difficulties</option>
          </select>
        </label>
        <label class="field mode list-mode hidden">List
          <select id="listSelect">${lists.map((list) => `<option value="${list.id}">${escapeHtml(list.name)}</option>`).join("")}</select>
        </label>
        <div class="field mode subject-mode hidden subject-route-note">
          <span>Using ${selectedQuestionSubtopicKeys().length} selected topic${selectedQuestionSubtopicKeys().length === 1 ? "" : "s"}</span>
          <button class="secondary compact-button" id="editSubjectFocus" type="button">Edit Topics</button>
        </div>
        <button class="primary" id="startQuestion">Open Question</button>
      </div>
      ${roundStatusPanel("setup")}
    </div>
    <div id="questionMount" class="grid"></div>`;

  const modeSelect = document.getElementById("modeSelect");
  modeSelect.value = currentMode;
  syncModeFields();
  updateQuizSetupVisibility();
  modeSelect.addEventListener("change", () => {
    currentMode = modeSelect.value;
    syncModeFields();
  });
  document.getElementById("startQuestion").addEventListener("click", openQuestion);
  document.getElementById("editSubjectFocus")?.addEventListener("click", () => showView("learn"));
  renderQuestion();
}

function syncModeFields() {
  document.querySelectorAll(".difficulty-mode").forEach((item) => item.classList.toggle("hidden", currentMode !== "difficulty"));
  document.querySelectorAll(".list-mode").forEach((item) => item.classList.toggle("hidden", currentMode !== "list"));
  document.querySelectorAll(".subject-mode").forEach((item) => item.classList.toggle("hidden", currentMode !== "subject"));
}

function updateQuizSetupVisibility() {
  document.getElementById("quizSetup")?.classList.toggle("setup-hidden", Boolean(currentQuestion));
}

function showQuestionSetup() {
  clearQuestionTimer();
  currentQuestion = null;
  renderQuiz();
}

function openQuestion() {
  clearQuestionTimer();
  const usedIds = new Set(Object.keys(progress.answered));
  if (currentMode === "difficulty") {
    const difficulty = document.getElementById("difficultySelect").value;
    currentPool = questionBank
      .filter((item) => difficulty === "All" || item.difficulty === difficulty)
      .sort((a, b) => difficultyOrder(a.difficulty) - difficultyOrder(b.difficulty));
  } else if (currentMode === "list") {
    const listId = document.getElementById("listSelect").value;
    const list = [...builtInLists, ...progress.customLists].find((item) => item.id === listId);
    const factSet = new Set(list?.factIds || []);
    currentPool = [
      ...questionBank.filter((item) => factSet.has(item.factId)),
      ...customQuestionsFromList(list)
    ];
  } else {
    const topicSet = new Set(selectedQuestionSubtopicKeys());
    currentPool = questionBank.filter((item) => topicSet.has(item.subtopicKey));
  }
  const available = currentPool.filter((item) => !usedIds.has(item.id));
  currentQuestion = available[0] || null;
  updateQuizSetupVisibility();
  if (!currentQuestion) {
    clearQuestionTimer();
    document.getElementById("questionMount").innerHTML = `<div class="panel"><h2>Question set complete</h2><p class="muted">You answered every question in this route without repeats. Pick another route, create a new list, or reset answered questions on the Account Page.</p></div>`;
    return;
  }
  renderQuestion();
}

function difficultyOrder(difficulty) {
  return { Easy: 1, Medium: 2, Hard: 3 }[difficulty] || 4;
}

function renderQuestion(answeredIndex = null, timedOut = false) {
  const mount = document.getElementById("questionMount");
  updateQuizSetupVisibility();
  if (!currentQuestion) {
    clearQuestionTimer();
    mount.innerHTML = `<div class="panel"><h2>Ready to play</h2><p class="muted">Choose a difficulty route or a learning list, then open a question. Questions you have already answered will stay out of the deck.</p></div>`;
    return;
  }
  const fact = factById(currentQuestion.factId);
  const answered = answeredIndex !== null;
  mount.innerHTML = `
    ${roundStatusPanel("active")}
    <article class="question-card">
      <div class="progress-row">
        <div class="badge-list">
          <span class="pill">${currentQuestion.difficulty}</span>
          <span class="pill">${fact.topic.name}</span>
          ${fact.subtopic ? `<span class="pill">${escapeHtml(fact.subtopic.name)}</span>` : ""}
          <span class="pill">Fact mastery ${Math.min(5, progress.factMastery[currentQuestion.factId] || 0)} / 5</span>
        </div>
        <button class="secondary compact-button" id="changeQuestionRoute">Change Route</button>
      </div>
      <div class="question-timer ${answered ? "timer-paused" : ""} ${timedOut ? "timer-expired" : ""}" id="questionTimer" aria-live="polite">
        <span>${timedOut ? "Time's up" : answered ? "Timer stopped" : "Time left"}</span>
        <strong><span id="questionTimerValue">${answered ? questionSecondsLeft : questionTimeLimit}</span>s</strong>
        <div class="bar timer-bar"><span id="questionTimerBar" style="--value:${answered ? Math.round((questionSecondsLeft / questionTimeLimit) * 100) : 100}%"></span></div>
      </div>
      <h2>${escapeHtml(currentQuestion.prompt)}</h2>
      <div class="answers">
        ${currentQuestion.options.map((option, index) => `
          <button class="answer-button ${answered && index === currentQuestion.answer ? "correct" : ""} ${answered && index === answeredIndex && index !== currentQuestion.answer ? "wrong" : ""}" ${answered ? "disabled" : ""} data-answer="${index}">
            ${escapeHtml(option)}
          </button>
        `).join("")}
      </div>
      ${answered ? answerResult(answeredIndex, timedOut) : ""}
    </article>`;
  document.querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => submitAnswer(Number(button.dataset.answer)));
  });
  document.getElementById("changeQuestionRoute").addEventListener("click", showQuestionSetup);
  if (!answered) startQuestionTimer();
}

function clearQuestionTimer() {
  if (questionTimer) {
    clearInterval(questionTimer);
    questionTimer = null;
  }
}

function startQuestionTimer() {
  clearQuestionTimer();
  questionSecondsLeft = questionTimeLimit;
  updateQuestionTimerDisplay();
  questionTimer = setInterval(() => {
    questionSecondsLeft = Math.max(0, questionSecondsLeft - 1);
    updateQuestionTimerDisplay();
    if (questionSecondsLeft <= 0) {
      submitAnswer(-1, true);
    }
  }, 1000);
}

function updateQuestionTimerDisplay() {
  const timerEl = document.getElementById("questionTimer");
  const valueEl = document.getElementById("questionTimerValue");
  const barEl = document.getElementById("questionTimerBar");
  if (!timerEl || !valueEl || !barEl) return;
  valueEl.textContent = questionSecondsLeft;
  timerEl.classList.toggle("timer-warning", questionSecondsLeft <= 5);
  timerEl.classList.toggle("timer-expired", questionSecondsLeft <= 0);
  barEl.style.setProperty("--value", `${Math.round((questionSecondsLeft / questionTimeLimit) * 100)}%`);
}

function roundStatusPanel(mode = "active") {
  const answered = Math.min(10, progress.currentRound.count);
  const correct = Math.min(answered, progress.currentRound.correct);
  const roundNumber = Math.floor(totalAnswered() / 10) + 1;
  const pct = Math.round((answered / 10) * 100);
  const perfectStillPossible = correct === answered;
  return `
    <section class="round-status ${mode === "active" ? "round-status-active" : ""}" aria-label="Current round progress">
      <div>
        <p class="eyebrow">Round ${roundNumber}</p>
        <h3>${answered} / 10 questions answered</h3>
        <div class="bar round-bar"><span style="--value:${pct}%"></span></div>
      </div>
      <div class="round-stats">
        <span class="round-stat"><strong>${correct}</strong><small>correct</small></span>
        <span class="round-stat"><strong>${10 - answered}</strong><small>left</small></span>
        <span class="round-stat ${perfectStillPossible ? "perfect-live" : "perfect-lost"}"><strong>${perfectStillPossible ? "Possible" : "Missed"}</strong><small>perfect round</small></span>
      </div>
    </section>`;
}

function answerResult(answeredIndex, timedOut = false) {
  const correct = answeredIndex === currentQuestion.answer;
  return `<div class="result">
    <h3>${timedOut ? "Time's up" : correct ? "Correct" : "Not quite"}</h3>
    <p>${escapeHtml(currentQuestion.explanation)}</p>
    <button class="primary" id="nextQuestion">Next Question</button>
  </div>`;
}

function submitAnswer(answeredIndex, timedOut = false) {
  if (!currentQuestion || progress.answered[currentQuestion.id]) return;
  clearQuestionTimer();
  const correct = !timedOut && answeredIndex === currentQuestion.answer;
  const previousMastery = progress.factMastery[currentQuestion.factId] || 0;
  progress.answered[currentQuestion.id] = { correct, answeredAt: Date.now() };
  progress.attemptsByTopic[currentQuestion.topic] = (progress.attemptsByTopic[currentQuestion.topic] || 0) + 1;
  progress.currentRound.count += 1;
  if (correct) {
    progress.points += 10 + (currentQuestion.difficulty === "Hard" ? 6 : currentQuestion.difficulty === "Medium" ? 3 : 0);
    progress.streak += 1;
    progress.bestStreak = Math.max(progress.bestStreak, progress.streak);
    progress.correctByTopic[currentQuestion.topic] = (progress.correctByTopic[currentQuestion.topic] || 0) + 1;
    progress.factMastery[currentQuestion.factId] = Math.min(5, (progress.factMastery[currentQuestion.factId] || 0) + 1);
    progress.currentRound.correct += 1;
    awardAchievement("first-correct");
    if (progress.streak > 0 && progress.streak % 5 === 0) awardAchievement("streak-5");
    if (progress.streak > 0 && progress.streak % 10 === 0) awardAchievement("streak-10");
    if (progress.streak > 0 && progress.streak % 20 === 0) awardAchievement("streak-20");
    if (previousMastery < 5 && progress.factMastery[currentQuestion.factId] === 5) {
      awardAchievement("first-mastered-fact");
      recordFactMasteryDay();
    }
  } else {
    progress.streak = 0;
  }
  if (progress.currentRound.count === 10) {
    if (progress.currentRound.correct === 10) awardAchievement("perfect-round");
    progress.currentRound = { count: 0, correct: 0 };
  }
  unlockEarned();
  saveProgress();
  renderQuestion(answeredIndex, timedOut);
  document.getElementById("nextQuestion").addEventListener("click", openQuestion);
}

function renderLearn() {
  const selectedTopics = selectedLearningTopics();
  const selectedIds = new Set(selectedTopics.map((topic) => topic.id));
  const selectedSubtopicKeys = selectedQuestionSubtopicKeys();
  const selectedSubtopicSet = new Set(selectedSubtopicKeys);
  const visibleLessons = conceptLessons.filter((lesson) => lessonSubjects(lesson).some((id) => selectedIds.has(id)));
  const visibleFacts = selectedSubtopicKeys.length * topicQuestionAngles.length;
  document.getElementById("learnView").innerHTML = `
    <section class="panel concept-hero">
      <p class="eyebrow">Learning Lab</p>
      <h2>Build your own subject and topic path</h2>
      <p>Each subject now has 10 topics, and each topic has 20 questions. Choose the exact subjects and topics you want to study or practise.</p>
    </section>
    <section class="panel learning-customizer">
      <div class="achievement-section-head">
        <div>
          <h2>Choose Subjects</h2>
          <p class="muted">Pick subjects first, then choose topics inside them.</p>
        </div>
        <span class="pill">${selectedTopics.length} / ${topics.length} subjects selected</span>
      </div>
      <div class="subject-picker" role="group" aria-label="Choose learning subjects">
        ${topics.map(subjectChoice).join("")}
      </div>
      <div class="learning-topic-picker" id="learningTopicPicker">
        ${selectedTopics.length ? selectedTopics.map(subjectTopicPicker).join("") : `<div class="empty-topic-picker"><p class="muted">Select a subject above to show its smaller topics.</p></div>`}
      </div>
      <div class="button-row subject-actions">
        <button class="primary" id="saveSubjectFocus">Save Subject & Topic Focus</button>
        <button class="secondary" id="selectAllSubjects">Select All</button>
        <button class="secondary" id="clearSubjectFocus">Clear</button>
        <button class="secondary" id="practiceSubjectFocus">Practice These Topics</button>
      </div>
    </section>
    <section class="concept-section">
      <div class="achievement-section-head">
        <div>
          <h2>Concept Labs</h2>
          <p class="muted">Deeper lessons connected to your selected subjects.</p>
        </div>
        <span class="pill">${completedConceptLessons(visibleLessons)} / ${visibleLessons.length} mastered</span>
      </div>
      <div class="concept-grid">
        ${visibleLessons.length ? visibleLessons.map(conceptLessonCard).join("") : `<div class="panel"><p class="muted">Choose a subject to see matching concept labs.</p></div>`}
      </div>
    </section>
    <section class="achievement-section">
      <div class="achievement-section-head">
        <div>
          <h2>Fact Library</h2>
          <p class="muted">Facts are grouped by topic inside each subject.</p>
        </div>
        <span class="pill">${visibleFacts} focused facts</span>
      </div>
    </section>
    <div class="grid two">
      ${selectedTopics.length ? selectedTopics.map((subject) => subjectFactPanel(subject, selectedSubtopicSet)).join("") : `<section class="panel"><p class="muted">Select a subject to display its fact library.</p></section>`}
    </div>`;
  bindSubjectCustomizer();
  bindConceptChecks();
}

function subjectChoice(topic) {
  const selected = selectedLearningSubjectIds().includes(topic.id);
  return `
    <label class="subject-choice ${selected ? "selected" : ""}" style="--subject-color:${topic.color}">
      <input type="checkbox" class="subject-check" value="${topic.id}" ${selected ? "checked" : ""}>
      <span class="subject-color" aria-hidden="true"></span>
      <span><strong>${escapeHtml(topic.name)}</strong><small>${topic.learningTopics.length} topics · ${topic.facts.length} questions</small></span>
    </label>`;
}

function subjectTopicPicker(subject, activeKeyOverride = null) {
  const activeKeys = activeKeyOverride || new Set(selectedQuestionSubtopicKeys());
  return `
    <section class="subject-topic-panel" style="--subject-color:${subject.color}">
      <div class="progress-row">
        <strong>${escapeHtml(subject.name)} Topics</strong>
        <span class="pill">${subject.learningTopics.length} topics · ${subject.learningTopics.length * 20} questions</span>
      </div>
      <div class="topic-chip-grid">
        ${subject.learningTopics.map((subtopic) => learningTopicChoice(subtopic, activeKeys.has(subtopic.key))).join("")}
      </div>
    </section>`;
}

function learningTopicChoice(subtopic, selected) {
  return `
    <label class="learning-topic-choice ${selected ? "selected" : ""}">
      <input type="checkbox" class="learning-topic-check" value="${subtopic.key}" ${selected ? "checked" : ""}>
      <span><strong>${escapeHtml(subtopic.name)}</strong><small>20 questions</small></span>
    </label>`;
}

function subjectFactPanel(subject, selectedSubtopicSet) {
  const visibleSubtopics = subject.learningTopics.filter((subtopic) => selectedSubtopicSet.has(subtopic.key));
  return `
    <section class="panel">
      <p class="eyebrow">${subject.name}</p>
      <h2>${subject.name} Topics</h2>
      <div class="nested-topic-list">
        ${visibleSubtopics.map((subtopic) => `
          <details class="topic-detail" open>
            <summary><strong>${escapeHtml(subtopic.name)}</strong><span>${subtopic.facts.length} facts/questions</span></summary>
            <div class="fact-list">
              ${subtopic.facts.map((fact, index) => factRow(`${subject.id}-${subtopic.startIndex + index}`, fact)).join("")}
            </div>
          </details>
        `).join("")}
      </div>
    </section>`;
}

function bindLearningTopicChecks() {
  document.querySelectorAll(".learning-topic-check").forEach((check) => {
    check.addEventListener("change", () => {
      check.closest(".learning-topic-choice")?.classList.toggle("selected", check.checked);
    });
  });
}

function renderDraftTopicPicker() {
  const picker = document.getElementById("learningTopicPicker");
  if (!picker) return;
  const selectedSubjectIds = [...document.querySelectorAll(".subject-check:checked")].map((item) => item.value);
  const selectedSubjectSet = new Set(selectedSubjectIds);
  const selectedTopicKeys = new Set([...document.querySelectorAll(".learning-topic-check:checked")].map((item) => item.value));
  const draftSubjects = topics.filter((topic) => selectedSubjectSet.has(topic.id));
  picker.innerHTML = draftSubjects.length
    ? draftSubjects.map((subject) => subjectTopicPicker(subject, selectedTopicKeys)).join("")
    : '<div class="empty-topic-picker"><p class="muted">Select a subject above to show its smaller topics.</p></div>';
  bindLearningTopicChecks();
}

function bindSubjectCustomizer() {
  document.querySelectorAll(".subject-check").forEach((check) => {
    check.addEventListener("change", () => {
      check.closest(".subject-choice")?.classList.toggle("selected", check.checked);
      renderDraftTopicPicker();
    });
  });
  bindLearningTopicChecks();
  document.getElementById("saveSubjectFocus")?.addEventListener("click", saveSubjectFocusFromChecks);
  document.getElementById("selectAllSubjects")?.addEventListener("click", () => {
    progress.learningSubjects = topics.map((topic) => topic.id);
    progress.learningSubtopics = [];
    saveProgress();
    renderLearn();
    toast("All subjects and topics added to your learning path.");
  });
  document.getElementById("clearSubjectFocus")?.addEventListener("click", () => {
    progress.learningSubjects = [];
    progress.learningSubtopics = [];
    saveProgress();
    renderLearn();
    toast("Subject and topic focus cleared.");
  });
  document.getElementById("practiceSubjectFocus")?.addEventListener("click", () => {
    const checkedSubjects = [...document.querySelectorAll(".subject-check:checked")].map((item) => item.value);
    if (!checkedSubjects.length) {
      toast("Choose a subject before practising topics.");
      return;
    }
    saveSubjectFocusFromChecks(false);
    currentMode = "subject";
    showView("quiz");
  });
}

function saveSubjectFocusFromChecks(showMessage = true) {
  const checkedSubjects = [...document.querySelectorAll(".subject-check:checked")].map((item) => item.value);
  if (!checkedSubjects.length) {
    toast("Choose at least one subject first.");
    return;
  }
  const checkedSubjectSet = new Set(checkedSubjects);
  const checkedTopics = [...document.querySelectorAll(".learning-topic-check:checked")]
    .map((item) => item.value)
    .filter((key) => checkedSubjectSet.has(key.split(":")[0]));
  progress.learningSubjects = checkedSubjects;
  const allTopicKeysForSubjects = topics.filter((topic) => checkedSubjectSet.has(topic.id)).flatMap((topic) => topic.learningTopics.map((subtopic) => subtopic.key));
  progress.learningSubtopics = checkedTopics.length && checkedTopics.length !== allTopicKeysForSubjects.length ? checkedTopics : [];
  saveProgress();
  renderLearn();
  if (showMessage) toast("Subject and topic focus saved.");
}

function selectedLearningSubjectIds() {
  return progress.learningSubjects?.length ? progress.learningSubjects : [];
}

function selectedLearningTopics() {
  const ids = new Set(selectedLearningSubjectIds());
  return topics.filter((topic) => ids.has(topic.id));
}

function selectedQuestionSubtopicKeys() {
  const subjectKeys = selectedLearningTopics().flatMap((topic) => topic.learningTopics.map((subtopic) => subtopic.key));
  if (!progress.learningSubtopics?.length) return subjectKeys;
  const subjectKeySet = new Set(subjectKeys);
  const filtered = progress.learningSubtopics.filter((key) => subjectKeySet.has(key));
  return filtered.length ? filtered : subjectKeys;
}

function lessonSubjects(lesson) {
  return Array.isArray(lesson.subjects) && lesson.subjects.length ? lesson.subjects : topics.map((topic) => topic.id);
}

function conceptLessonCard(lesson) {
  const result = normalizedConceptProgress(lesson.id);
  const correctCount = conceptCorrectCount(lesson);
  const mastered = correctCount === lesson.checks.length;
  const attempted = Object.keys(result.answers).length > 0;
  return `
    <article class="concept-card ${mastered ? "concept-mastered" : ""}">
      <div class="concept-card-head">
        <span class="achievement-icon ${iconBadgeClass(lesson.icon)}">${icon(lesson.icon)}</span>
        <div>
          <p class="eyebrow">${escapeHtml(lesson.topic)} · ${escapeHtml(lesson.level)}</p>
          <h3>${escapeHtml(lesson.title)}</h3>
        </div>
        <span class="concept-status ${mastered ? "mastered" : attempted ? "retry" : "new"}">${mastered ? "Mastered" : `${correctCount} / ${lesson.checks.length}`}</span>
      </div>
      <p>${escapeHtml(lesson.summary)}</p>
      <div class="bar concept-progress" aria-label="${escapeAttr(lesson.title)} concept progress"><span style="--value:${Math.round((correctCount / lesson.checks.length) * 100)}%"></span></div>
      <div class="concept-block">
        <strong>Key ideas</strong>
        <ul>
          ${lesson.keyIdeas.map((idea) => `<li>${escapeHtml(idea)}</li>`).join("")}
        </ul>
      </div>
      <div class="concept-note">
        <strong>Example</strong>
        <p>${escapeHtml(lesson.example)}</p>
      </div>
      <div class="concept-note misconception">
        <strong>Common mix-up</strong>
        <p>${escapeHtml(lesson.misconception)}</p>
      </div>
      <div class="concept-check">
        <div class="progress-row">
          <strong>Check your understanding</strong>
          <span class="pill">${correctCount} / ${lesson.checks.length} correct</span>
          <span class="pill">+15 pts when all 5 are correct</span>
        </div>
        <div class="concept-question-list">
          ${lesson.checks.map((check, questionIndex) => conceptQuestionBlock(lesson, check, questionIndex, result)).join("")}
        </div>
      </div>
    </article>`;
}

function conceptQuestionBlock(lesson, check, questionIndex, result) {
  const answer = result.answers[questionIndex];
  const answered = typeof answer === "number";
  const correct = answered && answer === check.answer;
  return `
    <div class="concept-question ${correct ? "correct" : answered ? "wrong" : ""}">
      <p><strong>${questionIndex + 1}.</strong> ${escapeHtml(check.prompt)}</p>
      <div class="concept-options">
        ${check.options.map((option, optionIndex) => `
          <button class="concept-option ${answered && optionIndex === check.answer ? "correct" : ""} ${answered && optionIndex === answer && !correct ? "wrong" : ""}" data-lesson="${lesson.id}" data-question="${questionIndex}" data-answer="${optionIndex}" ${correct ? "disabled" : ""}>${escapeHtml(option)}</button>
        `).join("")}
      </div>
      ${answered ? `<div class="concept-feedback ${correct ? "correct" : "wrong"}"><strong>${correct ? "Correct" : "Not quite"}</strong><p>${escapeHtml(check.explanation)}</p></div>` : ""}
    </div>`;
}

function bindConceptChecks() {
  document.querySelectorAll(".concept-option").forEach((button) => {
    button.addEventListener("click", () => submitConceptCheck(button.dataset.lesson, Number(button.dataset.question), Number(button.dataset.answer)));
  });
}

function normalizedConceptProgress(lessonId) {
  const saved = progress.conceptProgress?.[lessonId] || {};
  if (saved.answers) return { answers: { ...saved.answers }, mastered: saved.mastered === true };
  if (typeof saved.answer === "number") return { answers: { 0: saved.answer }, mastered: saved.correct === true && false };
  return { answers: {}, mastered: false };
}

function conceptCorrectCount(lesson) {
  const result = normalizedConceptProgress(lesson.id);
  return lesson.checks.reduce((count, check, index) => count + (result.answers[index] === check.answer ? 1 : 0), 0);
}

function submitConceptCheck(lessonId, questionIndex, answer) {
  const lesson = conceptLessons.find((item) => item.id === lessonId);
  if (!lesson || !lesson.checks[questionIndex]) return;
  progress.conceptProgress = progress.conceptProgress || {};
  const previous = normalizedConceptProgress(lessonId);
  const wasMastered = conceptCorrectCount(lesson) === lesson.checks.length;
  previous.answers[questionIndex] = answer;
  progress.conceptProgress[lessonId] = { answers: previous.answers, updatedAt: Date.now() };
  const nowMastered = conceptCorrectCount(lesson) === lesson.checks.length;
  progress.conceptProgress[lessonId].mastered = nowMastered;
  if (nowMastered && !wasMastered) {
    progress.points += 15;
    toast("Concept lab mastered. +15 points!");
  }
  saveProgress();
  renderLearn();
}

function completedConceptLessons(lessons = conceptLessons) {
  return lessons.filter((lesson) => conceptCorrectCount(lesson) === lesson.checks.length).length;
}

function factRow(factId, fact) {
  const mastery = Math.min(5, progress.factMastery[factId] || 0);
  return `<div class="fact-row">
    <div>${escapeHtml(fact)}<br><span class="muted">${mastery} / 5 correct answers</span></div>
    <div class="bar"><span style="--value:${mastery * 20}%"></span></div>
  </div>`;
}

function customQuestionsFromList(list) {
  if (!list?.customFacts?.length) return [];
  return list.customFacts.map((item, index) => {
    const options = [item.answer, ...(item.distractors || [])].filter(Boolean).slice(0, 4);
    while (options.length < 4) options.push("Option " + (options.length + 1));
    const rotation = index % 4;
    const rotated = options.slice(1);
    rotated.splice(rotation, 0, item.answer);
    return q(
      "custom-question-" + list.id + "-" + (item.id || index),
      "custom",
      index,
      item.difficulty || "Medium",
      item.question || "Which answer matches this fact: " + item.fact + "?",
      rotated,
      rotation,
      item.explanation || "Correct answer: " + item.answer + ". " + (item.fact || ""),
      "custom:" + list.id,
      list.name
    );
  });
}

function customFactCount(list) {
  return Array.isArray(list?.customFacts) ? list.customFacts.length : 0;
}

function listSharePayload(list) {
  return {
    type: "trivia-quest-list",
    version: 2,
    name: list.name,
    visibility: list.visibility || "public",
    customFacts: (list.customFacts || []).map((item) => ({
      fact: item.fact,
      question: item.question,
      answer: item.answer,
      distractors: item.distractors || [],
      explanation: item.explanation || "",
      difficulty: item.difficulty || "Medium"
    }))
  };
}

function storedShareCodes() {
  try { return JSON.parse(localStorage.getItem("triviaQuestShareCodes")) || {}; } catch { return {}; }
}

function saveStoredShareCode(code, payload) {
  const codes = storedShareCodes();
  codes[code] = payload;
  localStorage.setItem("triviaQuestShareCodes", JSON.stringify(codes));
}

function generateTenDigitCode() {
  const codes = storedShareCodes();
  let code = "";
  do {
    code = String(Math.floor(1000000000 + Math.random() * 9000000000));
  } while (codes[code]);
  return code;
}

async function createShareCode(list) {
  const payload = listSharePayload(list);
  try {
    const result = await apiRequest("/api/share-list", { username: progress.login?.username, payload });
    return result.code;
  } catch {
    const code = generateTenDigitCode();
    saveStoredShareCode(code, payload);
    return code;
  }
}

async function fetchPublicLists(search = "") {
  try {
    const query = search ? "?search=" + encodeURIComponent(search) : "";
    const response = await fetch("/api/public-lists" + query);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Public lists could not be loaded.");
    return Array.isArray(data.lists) ? data.lists : [];
  } catch {
    const localShared = Object.entries(storedShareCodes()).map(([code, payload]) => ({
      id: "local-" + code,
      code,
      name: payload.name || "Shared Trivia List",
      owner: "This browser",
      count: payload.customFacts?.length || 0,
      payload
    }));
    const ownPublic = (progress.customLists || []).filter((list) => list.visibility === "public" && customFactCount(list)).map((list) => ({
      id: "own-" + list.id,
      code: "",
      name: list.name,
      owner: progress.playerName || "You",
      count: customFactCount(list),
      payload: listSharePayload(list)
    }));
    const query = String(search || "").trim().toLowerCase();
    return [...ownPublic, ...localShared].filter((item) => !query || `${item.name} ${item.owner} ${item.code} ${(item.payload?.customFacts || []).map((fact) => `${fact.question} ${fact.answer} ${fact.fact}`).join(" ")}`.toLowerCase().includes(query));
  }
}

async function fetchSharedListPayload(code) {
  const cleanCode = String(code || "").replace(/\D/g, "");
  if (!/^\d{10}$/.test(cleanCode)) throw new Error("Enter a 10-digit import code.");
  try {
    const result = await apiRequest("/api/import-list", { code: cleanCode });
    return result.payload;
  } catch (error) {
    const payload = storedShareCodes()[cleanCode];
    if (payload) return payload;
    throw error;
  }
}

function renderLists() {
  if (!publicListsLoaded) loadPublicListsForDiscovery();
  const activeSubject = topics[0];
  const activeSubtopic = activeSubject.learningTopics[0];
  const initialFacts = factsForListPicker(activeSubject.id, activeSubtopic.key, "");
  document.getElementById("listsView").innerHTML = `
    <div class="grid two">
      <section class="panel">
        <h2>Built-in Lists</h2>
        <div class="fact-list">${builtInLists.map(listCard).join("")}</div>
      </section>
      <section class="panel custom-list-builder">
        <h2>Create Your Own List</h2>
        <div class="form-row">
          <label class="field">List name<input id="customListName" placeholder="Example: My Favorite Facts"></label>
        </div>
        <div class="list-visibility" role="radiogroup" aria-label="List visibility">
          <label class="visibility-option selected">
            <input type="radio" name="listVisibility" value="private" checked>
            <span><strong>Private</strong><small>Only you can use it.</small></span>
          </label>
          <label class="visibility-option">
            <input type="radio" name="listVisibility" value="public">
            <span><strong>Public</strong><small>Appears in Discovery Centre.</small></span>
          </label>
        </div>
        <div class="list-filter-bar">
          <label class="field">Subject
            <select id="customSubjectSelect">
              ${topics.map((subject) => `<option value="${subject.id}">${escapeHtml(subject.name)}</option>`).join("")}
            </select>
          </label>
          <label class="field">Topic
            <select id="customTopicSelect">
              ${activeSubject.learningTopics.map((topic) => `<option value="${topic.key}">${escapeHtml(topic.name)}</option>`).join("")}
            </select>
          </label>
          <label class="field">Search
            <input id="customFactSearch" placeholder="Search facts in this topic">
          </label>
        </div>
        <div class="custom-list-toolbar">
          <span class="pill" id="visibleFactCount">${initialFacts.length} visible</span>
          <span class="pill" id="selectedFactCount">0 selected</span>
          <button class="secondary compact-button" id="selectVisibleFacts" type="button">Select Visible</button>
          <button class="secondary compact-button" id="clearVisibleFacts" type="button">Clear Visible</button>
        </div>
        <div class="compact-fact-list" id="customFactPicker">
          ${initialFacts.map(customFactChoice).join("")}
        </div>
        <div class="custom-question-maker">
          <h3>Add Your Own Trivia</h3>
          <div class="form-row">
            <label class="field">Question<input id="ownQuestion" placeholder="Example: Which year was the Norman Conquest?"></label>
            <label class="field">Correct answer<input id="ownAnswer" placeholder="1066"></label>
          </div>
          <label class="field">Fact / explanation<input id="ownFact" placeholder="The Norman Conquest happened in 1066."></label>
          <div class="form-row">
            <label class="field">Wrong answer 1<input class="ownWrong" placeholder="1215"></label>
            <label class="field">Wrong answer 2<input class="ownWrong" placeholder="1453"></label>
            <label class="field">Wrong answer 3<input class="ownWrong" placeholder="1776"></label>
          </div>
          <div class="button-row"><button class="secondary compact-button" id="addOwnFact" type="button">Add Trivia Item</button><span class="pill" id="ownFactCount">0 custom items</span></div>
          <div class="compact-fact-list" id="ownFactPreview"></div>
        </div>
        <div class="button-row"><button class="primary" id="saveList">Create List</button></div>
      </section>
      <section class="panel">
        <h2>Your Lists</h2>
        <div class="fact-list">${progress.customLists.length ? progress.customLists.map(listCard).join("") : `<p class="muted">Create a list to quiz yourself on exactly the facts you want.</p>`}</div>
      </section>
    </div>`;
  bindCustomListBuilder();
  document.querySelectorAll('input[name="listVisibility"]').forEach((input) => {
    input.addEventListener("change", () => {
      document.querySelectorAll(".visibility-option").forEach((option) => option.classList.toggle("selected", option.querySelector("input").checked));
    });
  });
  document.getElementById("saveList").addEventListener("click", saveCustomList);
  document.getElementById("addOwnFact").addEventListener("click", addOwnFactToDraft);
  setDraftOwnFacts([]);
  bindShareButtons();
  bindRemoveListButtons();
}

function renderDiscovery() {
  if (!publicListsLoaded) loadPublicListsForDiscovery();
  document.getElementById("discoveryView").innerHTML = `
    <section class="panel discovery-centre discovery-page">
      <div class="achievement-section-head">
        <div>
          <h2>Discovery Centre</h2>
          <p class="muted">Search public trivia lists and import them without needing a code.</p>
        </div>
        <span class="pill" id="discoveryCount">${publicListResults.length} public lists</span>
      </div>
      <div class="discovery-search-row">
        <label class="field">Search public lists<input id="publicListSearch" placeholder="Search by title, creator, question, or fact" value="${escapeAttr(publicListSearchTerm)}"></label>
        <button class="secondary compact-button" id="refreshPublicLists" type="button">Refresh</button>
      </div>
      <div class="public-list-results" id="publicListResults">
        ${publicListResults.length ? publicListResults.map(publicListCard).join("") : `<p class="muted">No public lists found yet. Create a public list, mark it Public, and it will appear here for other players.</p>`}
      </div>
    </section>`;
  bindDiscoveryCentre();
}

async function loadPublicListsForDiscovery() {
  publicListsLoaded = true;
  publicListResults = await fetchPublicLists(publicListSearchTerm);
  if (currentView === "discovery") renderDiscovery();
}

function factsForListPicker(subjectId, subtopicKey, searchTerm) {
  const subject = topics.find((item) => item.id === subjectId) || topics[0];
  const search = String(searchTerm || "").trim().toLowerCase();
  let facts = allFacts().filter((fact) => fact.topic.id === subject.id);
  if (subtopicKey !== "all") facts = facts.filter((fact) => fact.subtopic?.key === subtopicKey);
  if (search) facts = facts.filter((fact) => `${fact.text} ${fact.topic.name} ${fact.subtopic?.name || ""}`.toLowerCase().includes(search));
  return facts;
}

function customFactChoice(fact) {
  return `
    <label class="compact-fact-choice">
      <input type="checkbox" value="${fact.factId}" class="fact-check">
      <span>
        <strong>${escapeHtml(fact.text)}</strong>
        <small>${escapeHtml(fact.topic.name)}${fact.subtopic ? ` · ${escapeHtml(fact.subtopic.name)}` : ""}</small>
      </span>
    </label>`;
}

function bindCustomListBuilder() {
  const subjectSelect = document.getElementById("customSubjectSelect");
  const topicSelect = document.getElementById("customTopicSelect");
  const searchInput = document.getElementById("customFactSearch");
  const picker = document.getElementById("customFactPicker");
  const selected = new Set();
  document.getElementById("saveList").dataset.ownFacts = "[]";

  const refreshSelectedCount = () => {
    document.querySelectorAll(".fact-check").forEach((check) => {
      if (check.checked) selected.add(check.value);
      else selected.delete(check.value);
    });
    document.getElementById("selectedFactCount").textContent = `${selected.size} selected`;
  };

  const renderChoices = () => {
    const facts = factsForListPicker(subjectSelect.value, topicSelect.value, searchInput.value);
    picker.innerHTML = facts.length ? facts.map(customFactChoice).join("") : `<p class="muted">No facts match this filter.</p>`;
    document.querySelectorAll(".fact-check").forEach((check) => {
      check.checked = selected.has(check.value);
      check.addEventListener("change", () => {
        refreshSelectedCount();
        document.getElementById("saveList").dataset.selectedFacts = [...selected].join(",");
      });
    });
    document.getElementById("visibleFactCount").textContent = `${facts.length} visible`;
    refreshSelectedCount();
  };

  subjectSelect.addEventListener("change", () => {
    const subject = topics.find((item) => item.id === subjectSelect.value) || topics[0];
    topicSelect.innerHTML = `<option value="all">All ${escapeHtml(subject.name)} topics</option>` + subject.learningTopics.map((topic) => `<option value="${topic.key}">${escapeHtml(topic.name)}</option>`).join("");
    renderChoices();
  });
  topicSelect.addEventListener("change", renderChoices);
  searchInput.addEventListener("input", renderChoices);
  document.getElementById("selectVisibleFacts").addEventListener("click", () => {
    document.querySelectorAll(".fact-check").forEach((check) => {
      check.checked = true;
      selected.add(check.value);
    });
    refreshSelectedCount();
  });
  document.getElementById("clearVisibleFacts").addEventListener("click", () => {
    document.querySelectorAll(".fact-check").forEach((check) => {
      check.checked = false;
      selected.delete(check.value);
    });
    refreshSelectedCount();
  });
  document.getElementById("saveList").dataset.selectedFacts = "";
  picker.addEventListener("change", () => {
    document.getElementById("saveList").dataset.selectedFacts = [...selected].join(",");
  });
  document.querySelectorAll(".custom-list-toolbar button").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("saveList").dataset.selectedFacts = [...selected].join(",");
    });
  });
  renderChoices();
}

function publicListCard(item) {
  const sample = item.payload?.customFacts?.[0];
  const sampleText = sample ? sample.question || sample.fact : "Public trivia list";
  return `<div class="public-list-card">
    <div>
      <strong>${escapeHtml(item.name || "Public Trivia List")}</strong>
      <p class="muted">By ${escapeHtml(item.owner || "Trivia Player")} · ${item.count || 0} custom item${item.count === 1 ? "" : "s"}${item.code ? " · Code " + escapeHtml(item.code) : ""}</p>
      <small>${escapeHtml(sampleText)}</small>
    </div>
    <button class="primary compact-button import-public-list" data-public-id="${escapeAttr(item.id)}" type="button">Import</button>
  </div>`;
}

function bindDiscoveryCentre() {
  const searchInput = document.getElementById("publicListSearch");
  const refresh = async () => {
    publicListSearchTerm = searchInput?.value || "";
    publicListResults = await fetchPublicLists(publicListSearchTerm);
    publicListsLoaded = true;
    renderDiscovery();
  };
  searchInput?.addEventListener("input", () => {
    publicListSearchTerm = searchInput.value;
    clearTimeout(searchInput.searchTimer);
    searchInput.searchTimer = setTimeout(refresh, 220);
  });
  document.getElementById("refreshPublicLists")?.addEventListener("click", refresh);
  document.querySelectorAll(".import-public-list").forEach((button) => button.addEventListener("click", () => {
    const item = publicListResults.find((list) => list.id === button.dataset.publicId);
    if (!item) return;
    importPublicListPayload(item.payload, item.name);
  }));
}

function importPublicListPayload(payload, fallbackName = "Shared Trivia List") {
  if (!payload?.customFacts?.length) { toast("That public list has no importable trivia items."); return; }
  const customFacts = payload.customFacts.map((item, index) => ({
    id: "imported-" + Date.now() + "-" + index,
    fact: String(item.fact || "").slice(0, 240),
    question: String(item.question || "").slice(0, 180),
    answer: String(item.answer || "").slice(0, 80),
    distractors: (item.distractors || []).map((value) => String(value).slice(0, 80)).slice(0, 3),
    explanation: String(item.explanation || item.fact || "").slice(0, 240),
    difficulty: item.difficulty || "Medium"
  })).filter((item) => item.fact && item.question && item.answer && item.distractors.length >= 3);
  if (!customFacts.length) { toast("That public list could not be imported."); return; }
  progress.customLists.push({ id: "custom-" + Date.now(), name: payload.name || fallbackName, factIds: [], customFacts, visibility: "public" });
  saveProgress();
  renderDiscovery();
  toast("Public list imported.");
}

function listCard(list) {
  const builtInCount = list.factIds?.length || 0;
  const ownCount = customFactCount(list);
  const isCustomList = String(list.id || "").startsWith("custom-");
  const visibility = list.visibility || (isCustomList ? "private" : "built-in");
  const labels = [...(list.factIds || []).map((id) => factById(id).topic.name), ownCount ? "Player-made" : ""].filter(Boolean).filter(unique).slice(0, 3).join(", ");
  const shareButton = ownCount && visibility === "public" ? `<button class="secondary compact-button share-list" data-list-id="${escapeAttr(list.id)}" type="button">Share</button>` : "";
  const removeButton = isCustomList ? `<button class="danger compact-button remove-list" data-list-id="${escapeAttr(list.id)}" type="button">Remove</button>` : "";
  const privacyNote = visibility === "public" ? "Public · discoverable" : visibility === "private" ? "Private · only you" : "Built-in";
  const privacyClass = visibility === "public" ? "public" : visibility === "private" ? "private" : "built-in";
  return `<div class="fact-row"><div><strong>${escapeHtml(list.name)}</strong><br><span class="muted">${builtInCount} built-in facts · ${ownCount} custom items</span></div><div class="button-row list-card-actions"><span class="pill">${escapeHtml(labels || "Mixed")}</span><span class="pill visibility-pill ${privacyClass}">${privacyNote}</span>${shareButton}${removeButton}</div></div>`;
}

function draftOwnFacts() {
  try { return JSON.parse(document.getElementById("saveList")?.dataset.ownFacts || "[]"); } catch { return []; }
}

function setDraftOwnFacts(items) {
  document.getElementById("saveList").dataset.ownFacts = JSON.stringify(items);
  document.getElementById("ownFactCount").textContent = items.length + " custom item" + (items.length === 1 ? "" : "s");
  document.getElementById("ownFactPreview").innerHTML = items.length ? items.map((item, index) => "<div class=\"own-fact-preview-row\"><span><strong>" + escapeHtml(item.question) + "</strong><small>" + escapeHtml(item.answer) + " · " + escapeHtml(item.fact) + "</small></span><button class=\"secondary compact-button remove-own-fact\" data-index=\"" + index + "\" type=\"button\">Remove</button></div>").join("") : "<p class=\"muted\">No player-made trivia items added yet.</p>";
  document.querySelectorAll(".remove-own-fact").forEach((button) => button.addEventListener("click", () => setDraftOwnFacts(draftOwnFacts().filter((_, index) => index !== Number(button.dataset.index)))));
}

function addOwnFactToDraft() {
  const question = document.getElementById("ownQuestion").value.trim();
  const answer = document.getElementById("ownAnswer").value.trim();
  const fact = document.getElementById("ownFact").value.trim();
  const distractors = [...document.querySelectorAll(".ownWrong")].map((item) => item.value.trim()).filter(Boolean);
  if (!question || !answer || !fact || distractors.length < 3) { toast("Add a question, correct answer, fact, and three wrong answers."); return; }
  const items = draftOwnFacts();
  items.push({ id: "own-" + Date.now(), question, answer, fact, distractors: distractors.slice(0, 3), explanation: fact, difficulty: "Medium" });
  setDraftOwnFacts(items);
  ["ownQuestion", "ownAnswer", "ownFact"].forEach((id) => { document.getElementById(id).value = ""; });
  document.querySelectorAll(".ownWrong").forEach((input) => { input.value = ""; });
}

function saveCustomList() {
  const name = document.getElementById("customListName").value.trim();
  const factIds = document.getElementById("saveList")?.dataset.selectedFacts ? document.getElementById("saveList").dataset.selectedFacts.split(",").filter(Boolean) : [...document.querySelectorAll(".fact-check:checked")].map((item) => item.value);
  const customFacts = draftOwnFacts();
  const visibility = document.querySelector('input[name="listVisibility"]:checked')?.value || "private";
  if (!name || (factIds.length === 0 && customFacts.length === 0)) { toast("Give your list a name and choose or create at least one trivia item."); return; }
  progress.customLists.push({ id: "custom-" + Date.now(), name, factIds, customFacts, visibility, createdAt: new Date().toISOString() });
  if (visibility === "public") publicListsLoaded = false;
  awardAchievement("list-builder");
  saveProgress();
  renderLists();
  toast("Custom list created.");
}

function bindShareButtons() {
  document.querySelectorAll(".share-list").forEach((button) => button.addEventListener("click", async () => {
    const list = progress.customLists.find((item) => item.id === button.dataset.listId);
    if (!list) return;
    if ((list.visibility || "private") !== "public") { toast("Make this list public before sharing it."); return; }
    const code = await createShareCode(list);
    try { await navigator.clipboard.writeText(code); toast("Public list added to Discovery. Code copied: " + code); } catch { window.prompt("Copy this 10-digit share code", code); }
  }));
}

function bindRemoveListButtons() {
  document.querySelectorAll(".remove-list").forEach((button) => button.addEventListener("click", () => {
    const list = progress.customLists.find((item) => item.id === button.dataset.listId);
    if (!list) return;
    if (!window.confirm(`Remove "${list.name}" from your custom lists?`)) return;
    progress.customLists = progress.customLists.filter((item) => item.id !== list.id);
    saveProgress();
    renderLists();
    toast("Custom list removed.");
  }));
}

async function importSharedList() {
  try {
    const code = document.getElementById("importListCode")?.value || "";
    const payload = await fetchSharedListPayload(code);
    importPublicListPayload(payload, payload.name || "Shared Trivia List");
  } catch (error) { toast(error.message || "That 10-digit code could not be imported."); }
}

function createRaceState() {
  const shuffled = [...questionBank].sort(() => Math.random() - 0.5).slice(0, 10);
  return {
    players: [
      { id: "you", name: progress.playerName, score: 0, answered: false },
      { id: "luna", name: "Luna", score: 0, answered: false },
      { id: "milo", name: "Milo", score: 0, answered: false },
      { id: "ari", name: "Ari", score: 0, answered: false }
    ],
    questions: shuffled,
    index: 0,
    started: true,
    finished: false,
    locked: false,
    firstCorrect: null,
    results: [],
    botTimers: []
  };
}

function renderCompete() {
  const view = document.getElementById("competeView");
  if (!raceState || !raceState.started) {
    view.innerHTML = `
      <section class="panel race-hero">
        <p class="eyebrow">Competition Arena</p>
        <h2>Race everyone to the right answer.</h2>
        <p class="muted">Start a 10-question match against three rivals. Correct answers earn points, and the first correct player each question gets a speed bonus. Whoever has the most points at the end wins.</p>
        <div class="button-row"><button class="primary" id="startRace">Start Competition</button></div>
      </section>
      <section class="grid three">
        ${summaryCard("Match Length", "10 questions", 100, "Every match is one full trivia round.")}
        ${summaryCard("Scoring", "10 + speed bonus", 70, "First correct answer gets 15 extra points.")}
        ${summaryCard("Winner", "Highest score", 60, "Ties are shared at the finish line.")}
      </section>`;
    document.getElementById("startRace").addEventListener("click", startRace);
    return;
  }

  if (raceState.finished) {
    const winners = raceWinners();
    view.innerHTML = `
      <section class="panel race-hero">
        <p class="eyebrow">Match Complete</p>
        <h2>${winners.some((player) => player.id === "you") ? "You won the trivia race!" : `${escapeHtml(winners.map((player) => player.name).join(" and "))} won the match.`}</h2>
        <p class="muted">Final score: ${raceState.players.map((player) => `${player.name} ${player.score}`).join(" | ")}</p>
        <div class="button-row">
          <button class="primary" id="startRace">Play Again</button>
          <button class="secondary" id="resetRace">Back to Arena</button>
        </div>
      </section>
      <section class="grid two">
        <div class="panel"><h2>Final Standings</h2>${raceScoreboard()}</div>
        <div class="panel"><h2>Question Results</h2><div class="fact-list">${raceState.results.map(resultRow).join("")}</div></div>
      </section>`;
    document.getElementById("startRace").addEventListener("click", startRace);
    document.getElementById("resetRace").addEventListener("click", () => {
      raceState = null;
      renderCompete();
    });
    return;
  }

  const question = raceState.questions[raceState.index];
  view.innerHTML = `
    <section class="panel">
      <div class="progress-row">
        <span class="pill">Question ${raceState.index + 1} / ${raceState.questions.length}</span>
        <span class="pill">${question.difficulty}</span>
        <span class="pill">${factById(question.factId).topic.name}</span>
        <span class="pill">${raceState.firstCorrect ? `${raceState.firstCorrect} got the speed bonus` : "Speed bonus open"}</span>
      </div>
    </section>
    <section class="grid two race-layout">
      <article class="question-card">
        <h2>${escapeHtml(question.prompt)}</h2>
        <div class="answers">
          ${question.options.map((option, index) => `
            <button class="answer-button race-answer" ${raceState.locked ? "disabled" : ""} data-answer="${index}">${escapeHtml(option)}</button>
          `).join("")}
        </div>
        ${raceState.locked ? `<div class="result"><h3>${raceState.results[raceState.results.length - 1]?.youCorrect ? "Correct" : "Not quite"}</h3><p>${escapeHtml(question.explanation)}</p><button class="primary" id="nextRaceQuestion">${raceState.index === raceState.questions.length - 1 ? "See Winner" : "Next Race Question"}</button></div>` : ""}
      </article>
      <aside class="panel">
        <h2>Live Scores</h2>
        ${raceScoreboard()}
        <div class="race-feed">${raceFeed()}</div>
      </aside>
    </section>`;

  document.querySelectorAll(".race-answer").forEach((button) => {
    button.addEventListener("click", () => submitRaceAnswer(Number(button.dataset.answer)));
  });
  document.getElementById("nextRaceQuestion")?.addEventListener("click", nextRaceQuestion);
}

function startRace() {
  clearRaceTimers();
  raceState = createRaceState();
  renderCompete();
  scheduleBotAnswers();
}

function scheduleBotAnswers() {
  clearRaceTimers();
  if (!raceState || raceState.finished || raceState.locked) return;
  raceState.players.filter((player) => player.id !== "you").forEach((player) => {
    const delay = 1600 + Math.floor(Math.random() * 3600);
    const timer = setTimeout(() => submitBotRaceAnswer(player), delay);
    raceState.botTimers.push(timer);
  });
}

function submitBotRaceAnswer(player) {
  if (!raceState || raceState.locked || player.answered) return;
  const question = raceState.questions[raceState.index];
  const correctChance = player.id === "luna" ? 0.76 : player.id === "milo" ? 0.68 : 0.62;
  const correct = Math.random() < correctChance;
  player.answered = true;
  if (correct) {
    const bonus = raceState.firstCorrect ? 0 : 15;
    if (!raceState.firstCorrect) raceState.firstCorrect = player.name;
    player.score += 10 + bonus;
  }
  if (raceState.players.every((item) => item.answered)) finishRaceQuestion(null);
  renderCompete();
}

function submitRaceAnswer(answerIndex) {
  if (!raceState || raceState.locked) return;
  const you = raceState.players.find((player) => player.id === "you");
  const question = raceState.questions[raceState.index];
  const correct = answerIndex === question.answer;
  you.answered = true;
  if (correct) {
    const bonus = raceState.firstCorrect ? 0 : 15;
    if (!raceState.firstCorrect) raceState.firstCorrect = you.name;
    you.score += 10 + bonus;
    progress.points += 5 + bonus;
    saveProgress();
  }
  finishRaceQuestion(correct);
}

function finishRaceQuestion(youCorrect) {
  if (!raceState || raceState.locked) return;
  clearRaceTimers();
  raceState.locked = true;
  raceState.players.forEach((player) => {
    if (!player.answered && player.id !== "you") {
      player.answered = true;
    }
  });
  const question = raceState.questions[raceState.index];
  raceState.results.push({
    prompt: question.prompt,
    firstCorrect: raceState.firstCorrect || "No one",
    youCorrect: Boolean(youCorrect)
  });
  renderCompete();
}

function nextRaceQuestion() {
  if (!raceState) return;
  if (raceState.index >= raceState.questions.length - 1) {
    raceState.finished = true;
    renderCompete();
    return;
  }
  raceState.index += 1;
  raceState.locked = false;
  raceState.firstCorrect = null;
  raceState.players.forEach((player) => {
    player.answered = false;
  });
  renderCompete();
  scheduleBotAnswers();
}

function raceScoreboard() {
  return `<div class="race-scoreboard">
    ${[...raceState.players].sort((a, b) => b.score - a.score).map((player, index) => `
      <div class="race-player ${player.id === "you" ? "you" : ""}">
        <span class="rank">${index + 1}</span>
        <strong>${escapeHtml(player.name)}</strong>
        <span>${player.score} pts</span>
      </div>
    `).join("")}
  </div>`;
}

function raceFeed() {
  const question = raceState.questions[raceState.index];
  return raceState.players.map((player) => {
    const label = player.answered ? "Answered" : "Thinking";
    return `<span class="pill">${escapeHtml(player.name)}: ${label}</span>`;
  }).join("") + `<p class="small">Correct answer: ${raceState.locked ? escapeHtml(question.options[question.answer]) : "hidden until the question ends"}</p>`;
}

function raceWinners() {
  const top = Math.max(...raceState.players.map((player) => player.score));
  return raceState.players.filter((player) => player.score === top);
}

function resultRow(result) {
  return `<div class="fact-row">
    <div><strong>${escapeHtml(result.prompt)}</strong><br><span class="muted">First correct: ${escapeHtml(result.firstCorrect)}</span></div>
    <span class="pill">${result.youCorrect ? "You got it" : "Missed"}</span>
  </div>`;
}

function clearRaceTimers() {
  if (!raceState?.botTimers) return;
  raceState.botTimers.forEach((timer) => clearTimeout(timer));
  raceState.botTimers = [];
}

function renderAchievements() {
  const achievements = achievementDefinitions();
  const earnedTotal = achievements.reduce((sum, item) => sum + achievementDisplayCount(item), 0);
  const categories = achievementCategories();
  document.getElementById("achievementsView").innerHTML = `
    <div class="panel">
      <div class="progress-row">
        <span class="pill">${achievements.filter((item) => achievementDisplayCount(item) > 0).length} unlocked</span>
        <span class="pill">${earnedTotal} total achievement earns</span>
        <span class="pill">Repeat achievements have 10, 50, and 100 milestones</span>
      </div>
    </div>
    <div class="achievement-sections">
      ${categories.map((category) => achievementCategorySection(category, achievements.filter((item) => item.category === category.id))).join("")}
    </div>`;
}

function achievementCategories() {
  return [
    { id: "levels", name: "Level Achievements", description: "Unlocked when your total points reach a level milestone." },
    { id: "firsts", name: "First-Time Wins", description: "One-time achievements for first discoveries and key moments." },
    { id: "streaks", name: "Answer Streaks", description: "Earned by answering questions correctly in a row." },
    { id: "rounds", name: "Round Goals", description: "Earned by finishing special 10-question rounds." },
    { id: "mastery", name: "Fact Mastery", description: "Earned by mastering facts and keeping mastery-day streaks." },
    { id: "lists", name: "Learning Lists", description: "Earned by building and using your own study paths." },
    { id: "topics", name: "Topic Specialists", description: "Earned by proving progress across trivia topics." }
  ];
}

function achievementCategorySection(category, items) {
  if (!items.length) return "";
  const earned = items.filter((item) => achievementDisplayCount(item) > 0).length;
  return `
    <section class="achievement-section">
      <div class="achievement-section-head">
        <div>
          <h2>${escapeHtml(category.name)}</h2>
          <p class="muted">${escapeHtml(category.description)}</p>
        </div>
        <span class="pill">${earned} / ${items.length} earned</span>
      </div>
      <div class="achievement-grid">
        ${items.map(achievementCard).join("")}
      </div>
    </section>`;
}

function achievementCard(item) {
  const earned = achievementDisplayCount(item) > 0;
  return `
    <article class="achievement ${earned ? "earned" : "locked"}">
      <div class="achievement-status ${earned ? "earned" : "locked"}">${earned ? "Earned" : "Locked"}</div>
      <div class="achievement-icon ${iconBadgeClass(item.icon)}">${icon(item.icon)}</div>
      <div>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="muted">${escapeHtml(item.description)}</p>
        <div class="badge-list">
          <span class="pill">${item.points} pts</span>
          <span class="pill">${achievementEarnedLabel(item)}</span>
        </div>
        ${isRepeatableAchievement(item) ? milestoneTrack(item.id) : ""}
      </div>
    </article>`;
}

function achievementDefinitions() {
  const topicIcons = {
    history: "flag",
    geography: "map",
    science: "atom",
    technology: "chip",
    arts: "palette",
    sports: "trophy",
    food: "food",
    language: "quote",
    math: "dice",
    literature: "book",
    film: "film",
    music: "music"
  };
  const topicAchievements = topics.map((topic) => ({
    id: `topic-${topic.id}-10`,
    name: `${topic.name} Specialist`,
    description: `Answered 10 questions correctly about ${topic.name}.`,
    points: 35,
    icon: topicIcons[topic.id] || "medal",
    category: "topics"
  }));
  const levelAchievements = levels.map((item) => ({
    id: `level-${item.level}`,
    name: `Level ${item.level}: ${item.name}`,
    description: `Reached ${item.name} by earning ${formatNumber(item.points)} points.`,
    points: item.level === 1 ? 0 : 20 + item.level * 5,
    icon: item.icon,
    repeatable: false,
    achievementType: "level",
    category: "levels",
    level: item.level,
    pointsRequired: item.points
  }));
  return [
    ...levelAchievements,
    { id: "first-correct", name: "First Correct", description: "Answered your first question correctly.", points: 15, icon: "spark", repeatable: false, category: "firsts" },
    { id: "streak-5", name: "Five in a Row", description: "Built a 5-question correct streak.", points: 20, icon: "flame", category: "streaks" },
    { id: "streak-10", name: "Ten-Question Trail", description: "Built a 10-question correct streak.", points: 35, icon: "trail", category: "streaks" },
    { id: "streak-20", name: "Rapid Mind", description: "Built a 20-question correct streak.", points: 80, icon: "bolt", category: "streaks" },
    { id: "perfect-round", name: "Perfect Round", description: "Answered all 10 questions in a round correctly.", points: 100, icon: "trophy", category: "rounds" },
    { id: "first-mastered-fact", name: "Fact Master", description: "Completed one fact mastery bar.", points: 35, icon: "checkbook", category: "mastery" },
    { id: "mastery-day-1", name: "Day One Mastery", description: "Mastered at least one fact on day 1 of a mastery streak.", points: 20, icon: "calendar1", category: "mastery" },
    { id: "mastery-day-2", name: "Two-Day Scholar", description: "Mastered facts on 2 days in a row.", points: 25, icon: "calendar2", category: "mastery" },
    { id: "mastery-day-3", name: "Three-Day Run", description: "Mastered facts on 3 days in a row.", points: 30, icon: "calendar3", category: "mastery" },
    { id: "mastery-day-4", name: "Four-Day Focus", description: "Mastered facts on 4 days in a row.", points: 35, icon: "calendar4", category: "mastery" },
    { id: "mastery-day-5", name: "Five-Day Focus", description: "Mastered facts on 5 days in a row.", points: 45, icon: "calendar5", category: "mastery" },
    { id: "mastery-day-6", name: "Six-Day Spark", description: "Mastered facts on 6 days in a row.", points: 55, icon: "calendar6", category: "mastery" },
    { id: "mastery-week", name: "Mastery Week", description: "Mastered facts for a full 7-day streak.", points: 80, icon: "calendar7", category: "mastery" },
    { id: "ten-mastered-facts", name: "Mastery Cluster", description: "Completed 10 fact mastery bars.", points: 75, icon: "cluster", category: "mastery" },
    { id: "list-builder", name: "List Builder", description: "Created your own learning list.", points: 25, icon: "clipboard", category: "lists" },
    { id: "all-topics", name: "Across the Board", description: "Answered at least one question correctly in every topic.", points: 60, icon: "medal", category: "topics" },
    ...topicAchievements
  ];
}

function unlockEarned() {
  awardEarnedLevelAchievements();
  awardCumulativeMilestones("ten-mastered-facts", Math.floor(masteredFacts() / 10));
  awardCumulativeMilestones("all-topics", topics.every((topic) => (progress.correctByTopic[topic.id] || 0) > 0) ? 1 : 0);
  topics.forEach((topic) => {
    awardCumulativeMilestones(`topic-${topic.id}-10`, Math.floor((progress.correctByTopic[topic.id] || 0) / 10));
  });
}

function awardEarnedLevelAchievements() {
  const startingPoints = progress.points;
  levels.forEach((level) => {
    if (startingPoints >= level.points) awardAchievement(`level-${level.level}`);
  });
}

function recordFactMasteryDay() {
  progress.factMasteryDayStreak = progress.factMasteryDayStreak || { lastDate: "", current: 0 };
  const today = localDateKey();
  if (progress.factMasteryDayStreak.lastDate === today) return;
  const yesterday = offsetDateKey(-1);
  progress.factMasteryDayStreak.current = progress.factMasteryDayStreak.lastDate === yesterday
    ? progress.factMasteryDayStreak.current + 1
    : 1;
  progress.factMasteryDayStreak.lastDate = today;
  const streak = Math.min(progress.factMasteryDayStreak.current, 7);
  awardAchievement(streak === 7 ? "mastery-week" : `mastery-day-${streak}`);
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function offsetDateKey(offsetDays) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return localDateKey(date);
}

function awardCumulativeMilestones(id, targetCount) {
  const count = achievementCount(id);
  for (let next = count + 1; next <= targetCount; next += 1) {
    awardAchievement(id);
  }
}

function awardAchievement(id) {
  const achievement = achievementDefinitions().find((item) => item.id === id);
  if (!achievement) return;
  if (!isRepeatableAchievement(achievement) && achievementCount(id) > 0) return;
  progress.achievementCounts = progress.achievementCounts || {};
  progress.achievementMilestones = progress.achievementMilestones || {};
  progress.achievementCounts[id] = achievementCount(id) + 1;
  progress.unlocked[id] = progress.unlocked[id] || Date.now();
  progress.points += achievement.points;
  const earnedCount = achievementCount(id);
  const milestone = isRepeatableAchievement(achievement) ? awardAchievementMilestone(id, earnedCount) : null;
  queueAchievementScreen(achievement, earnedCount, milestone);
}

function awardAchievementMilestone(id, count) {
  const milestone = [10, 50, 100].find((target) => target === count);
  if (!milestone) return null;
  progress.achievementMilestones[id] = progress.achievementMilestones[id] || {};
  if (progress.achievementMilestones[id][milestone]) return null;
  progress.achievementMilestones[id][milestone] = Date.now();
  const bonus = milestone === 10 ? 75 : milestone === 50 ? 250 : 600;
  progress.points += bonus;
  return { count: milestone, bonus };
}

function achievementCount(id) {
  return progress.achievementCounts?.[id] || (progress.unlocked?.[id] ? 1 : 0);
}

function achievementDisplayCount(achievement) {
  if (achievement.achievementType === "level" && progress.points >= achievement.pointsRequired) {
    return Math.max(1, achievementCount(achievement.id));
  }
  return achievementCount(achievement.id);
}

function isRepeatableAchievement(achievement) {
  return achievement.repeatable !== false;
}

function achievementEarnedLabel(achievement) {
  if (isRepeatableAchievement(achievement)) return `${achievementCount(achievement.id)} earned`;
  return achievementDisplayCount(achievement) > 0 ? "Reached" : "Locked";
}

function milestoneTrack(id) {
  const count = achievementCount(id);
  return `<div class="milestone-track">
    ${[10, 50, 100].map((target) => `
      <span class="${count >= target ? "reached" : ""}">
        ${target}x
      </span>
    `).join("")}
  </div>`;
}

function showAchievementScreen(achievement, earnedCount, milestone) {
  let overlay = document.querySelector(".achievement-screen");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "achievement-screen";
    document.body.appendChild(overlay);
  }
  const nextMilestone = [10, 50, 100].find((target) => target > earnedCount);
  const repeatable = isRepeatableAchievement(achievement);
  overlay.innerHTML = `
    <div class="achievement-screen-card" role="dialog" aria-modal="true" aria-labelledby="achievementScreenTitle">
      <p class="eyebrow">${achievement.achievementType === "level" ? "Level Reached" : milestone ? "Milestone Reached" : "Achievement Earned"}</p>
      <div class="achievement-screen-icon ${iconBadgeClass(achievement.icon)}">${icon(achievement.icon)}</div>
      <h2 id="achievementScreenTitle">${escapeHtml(achievement.name)}</h2>
      <p>${escapeHtml(achievement.description)}</p>
      <div class="badge-list">
        <span class="pill">+${achievement.points} points</span>
        <span class="pill">${repeatable ? `${earnedCount} times earned` : "One-time level achievement"}</span>
        ${milestone ? `<span class="pill">+${milestone.bonus} milestone bonus</span>` : ""}
      </div>
      ${repeatable ? milestoneTrack(achievement.id) : ""}
      <p class="muted">${repeatable ? (nextMilestone ? `${nextMilestone - earnedCount} more earns until the ${nextMilestone}x milestone.` : "All 10x, 50x, and 100x milestones reached.") : "Level achievements are earned once and do not have repeat milestones."}</p>
      <button class="primary" id="closeAchievementScreen">Continue</button>
    </div>`;
  overlay.classList.add("show");
  document.getElementById("closeAchievementScreen").addEventListener("click", () => {
    overlay.classList.remove("show");
    const next = achievementQueue.shift();
    if (next) setTimeout(() => showAchievementScreen(next.achievement, next.earnedCount, next.milestone), 120);
  });
}

function queueAchievementScreen(achievement, earnedCount, milestone) {
  const overlay = document.querySelector(".achievement-screen");
  if (overlay?.classList.contains("show")) {
    achievementQueue.push({ achievement, earnedCount, milestone });
    return;
  }
  showAchievementScreen(achievement, earnedCount, milestone);
}

function profilePictureById(id) {
  return profilePictures.find((picture) => picture.id === id) || profilePictures[0];
}

function profilePictureBadge(id, size = "") {
  const picture = profilePictureById(id);
  return `<span class="profile-picture ${size === "large" ? "large" : ""} ${iconBadgeClass(picture.icon)}" aria-hidden="true">${icon(picture.icon)}</span>`;
}

function renderAccount() {
  const level = currentLevel();
  document.getElementById("accountView").innerHTML = `
    <div class="grid two">
      <section class="panel">
        <h2>Player Profile</h2>
        <div class="profile-preview">
          ${profilePictureBadge(progress.profilePicture, "large")}
          <div>
            <p class="eyebrow">Profile Picture</p>
            <strong>${escapeHtml(profilePictureById(progress.profilePicture).name)}</strong>
          </div>
        </div>
        <label>Username<input id="playerName" value="${escapeAttr(progress.playerName)}"></label>
        <p class="small">Saving this changes the username you use to log in.</p>
        <label>Avatar title<select id="avatarTitle">
          ${["Quizzer", "Fact Hunter", "Topic Expert", "Speed Solver", "Mastermind"].map((name) => `<option ${progress.avatar === name ? "selected" : ""}>${name}</option>`).join("")}
        </select></label>
        <div class="profile-picture-options" role="radiogroup" aria-label="Profile picture">
          ${profilePictures.map((picture) => `
            <label class="profile-picture-option ${profilePictureById(progress.profilePicture).id === picture.id ? "selected" : ""}">
              <input type="radio" name="profilePicture" value="${picture.id}" ${profilePictureById(progress.profilePicture).id === picture.id ? "checked" : ""}>
              ${profilePictureBadge(picture.id)}
              <span>${escapeHtml(picture.name)}</span>
            </label>
          `).join("")}
        </div>
        <div class="button-row"><button class="primary" id="saveProfile">Save Profile</button></div>
      </section>
      <section class="panel theme-panel">
        <h2>Website Theme</h2>
        <p class="muted">Pick the style you want for the whole website.</p>
        <div class="theme-options" role="radiogroup" aria-label="Website theme">
          ${themeOptions.map((theme) => `
            <label class="theme-option ${themeById(progress.theme).id === theme.id ? "selected" : ""}">
              <input type="radio" name="siteTheme" value="${theme.id}" ${themeById(progress.theme).id === theme.id ? "checked" : ""}>
              <span class="theme-preview" aria-hidden="true">${theme.swatches.map((color) => `<i style="--swatch:${color}"></i>`).join("")}</span>
              <span><strong>${escapeHtml(theme.name)}</strong><small>${escapeHtml(theme.description)}</small></span>
            </label>
          `).join("")}
        </div>
      </section>
      <section class="panel">
        <h2>Login Details</h2>
        <p class="muted">Signed in as <strong>${escapeHtml(progress.login?.username || "Not set")}</strong>.</p>
        <label>New password<input id="newPassword" type="password" autocomplete="new-password" placeholder="Enter a new password"></label>
        <div class="button-row">
          <button class="secondary" id="changePassword">Change Password</button>
          <button class="danger" id="logoutAccount">Log Out</button>
        </div>
      </section>
      <section class="panel">
        <h2>Progress Snapshot</h2>
        <p><strong>${level.name}</strong></p>
        <p class="muted">${progress.points} points, ${totalAnswered()} questions answered, ${totalCorrect()} correct.</p>
        <div class="badge-list">
          <span class="pill">${achievementDefinitions().filter((item) => achievementDisplayCount(item) > 0).length} achievements unlocked</span>
          <span class="pill">${achievementDefinitions().reduce((sum, item) => sum + achievementDisplayCount(item), 0)} total earns</span>
          <span class="pill">${masteredFacts()} mastered facts</span>
          <span class="pill">${progress.bestStreak} best streak</span>
        </div>
        <div class="button-row">
          <button class="secondary" id="resetAnswered">Reset Answered Questions</button>
          <button class="danger" id="resetAll">Reset All Progress</button>
        </div>
      </section>
    </div>`;
  document.querySelectorAll('input[name="profilePicture"]').forEach((input) => {
    input.addEventListener("change", () => {
      document.querySelectorAll(".profile-picture-option").forEach((option) => option.classList.toggle("selected", option.querySelector("input").checked));
    });
  });
  document.querySelectorAll('input[name="siteTheme"]').forEach((input) => {
    input.addEventListener("change", () => {
      progress.theme = input.value;
      applyTheme(progress.theme);
      document.querySelectorAll(".theme-option").forEach((option) => option.classList.toggle("selected", option.querySelector("input").checked));
      saveProgress();
      toast("Theme updated.");
    });
  });
  document.getElementById("saveProfile").addEventListener("click", async () => {
    const newUsername = document.getElementById("playerName").value.trim() || "Trivia Learner";
    const previousUsername = progress.login?.username || progress.playerName;
    try {
      await renameAccountUsername(newUsername);
      progress.playerName = newUsername;
      progress.login = { ...(progress.login || {}), username: newUsername };
      progress.avatar = document.getElementById("avatarTitle").value;
      progress.profilePicture = document.querySelector('input[name="profilePicture"]:checked')?.value || "spark";
      progress.theme = document.querySelector('input[name="siteTheme"]:checked')?.value || progress.theme || "cosmic";
      applyTheme(progress.theme);
      saveProgress();
      renderAll();
      toast(previousUsername.toLowerCase() === newUsername.toLowerCase() ? "Profile saved." : "Username saved. Use it next time you log in.");
    } catch (error) {
      showLoginScreen(error.message || "That username could not be saved.", "login");
    }
  });
  document.getElementById("resetAnswered").addEventListener("click", () => {
    progress.answered = {};
    progress.currentRound = { count: 0, correct: 0 };
    saveProgress();
    renderAll();
    toast("Answered question history reset.");
  });
  document.getElementById("changePassword").addEventListener("click", async () => {
    const password = document.getElementById("newPassword").value;
    if (!password) {
      toast("Enter a new password first.");
      return;
    }
    try {
      await apiRequest("/api/change-password", { username: progress.login?.username, password });
      document.getElementById("newPassword").value = "";
      toast("Password changed on the backend.");
    } catch (error) {
      progress.login = { ...(progress.login || {}), password };
      saveProgress();
      document.getElementById("newPassword").value = "";
      toast("Backend unavailable. Password changed in browser fallback.");
    }
  });
  document.getElementById("logoutAccount").addEventListener("click", () => logOutUser());
  document.getElementById("resetAll").addEventListener("click", async () => {
    const username = progress.login?.username;
    try {
      if (username) await apiRequest("/api/reset", { username });
    } catch {
      // Local reset still gives the player a clean start if the backend is not reachable.
    }
    progress = structuredClone(defaultProgress);
    localStorage.removeItem("spaceTriviaProgress");
    setLoggedOut();
    showWelcomeGate("Progress reset. Log in or create a new account to start again.");
  });
}

function renderLeaderboard() {
  const board = [
    { name: progress.playerName, title: progress.avatar, points: progress.points, profilePicture: progress.profilePicture },
    { name: "Lena Patel", title: "Topic Tactician", points: 920, profilePicture: "book" },
    { name: "Milo Chen", title: "Knowledge Ace", points: 760, profilePicture: "star" },
    { name: "Ari Johnson", title: "Science Whiz", points: 610, profilePicture: "atom" },
    { name: "Sam Rivera", title: "Quiz Climber", points: 430, profilePicture: "map" },
    { name: "Kai Morgan", title: "Rookie Brainiac", points: 220, profilePicture: "dice" }
  ].sort((a, b) => b.points - a.points);
  document.getElementById("leaderboardView").innerHTML = `
    <section class="panel">
      <h2>Leaderboard Page</h2>
      <p class="muted">Your score is placed among practice rivals. Achievement points and quiz points both count.</p>
      ${board.map((person, index) => `
        <div class="leader-row">
          <span class="rank">${index + 1}</span>
          ${profilePictureBadge(person.profilePicture)}
          <div><strong>${escapeHtml(person.name)}</strong><br><span class="muted">${escapeHtml(person.title)}</span></div>
          <strong>${person.points}</strong>
        </div>
      `).join("")}
    </section>`;
}

const tourSteps = [
  {
    view: "welcome",
    target: ".hero-panel",
    title: "Start at your dashboard",
    body: "This is your home base after logging in. Check your level, points, best streak, mastered facts, topic progress, and level milestone bars before choosing what to do next.",
    steps: ["Use Start Questions when you want a quiz.", "Use Show Tour if you ever want this walkthrough again.", "Watch the level cards to see what your points are unlocking."]
  },
  {
    view: "learn",
    target: ".learning-customizer",
    title: "Pick a subject first",
    body: "In the Learning Lab, choose a subject before smaller topics appear. This keeps the page focused instead of showing every topic at once.",
    steps: ["Tick one or more subjects.", "Then choose the smaller topics inside those subjects.", "Save your subject and topic focus when you like the selection."]
  },
  {
    view: "learn",
    target: ".concept-section",
    title: "Use concept labs",
    body: "Concept Labs teach bigger ideas, not just tiny facts. Each lab has a summary, key ideas, an example, a common mix-up, and five understanding questions.",
    steps: ["Read the summary and example first.", "Answer all five check questions.", "Mastering a lab gives points when every answer is correct."]
  },
  {
    view: "learn",
    target: ".achievement-section",
    title: "Build fact mastery",
    body: "The Fact Library shows the facts connected to your selected subjects and topics. Each fact has a mastery bar that fills when you answer it correctly.",
    steps: ["A fact needs five correct quiz answers to be mastered.", "Mastering facts can unlock mastery achievements.", "Come back here to see which topics still need practice."]
  },
  {
    view: "lists",
    target: ".custom-list-builder",
    title: "Create a practice list",
    body: "Lists let you choose exactly what you want to practise. You can select built-in facts from the library or add your own trivia questions that are not built in.",
    steps: ["Give the list a name.", "Select existing facts if you want them.", "Add your own question, correct answer, fact explanation, and three wrong answers."]
  },
  {
    view: "discovery",
    target: ".discovery-centre",
    title: "Discover public lists",
    body: "Public player-made lists appear in the Discovery Centre, where anyone can search and import them into their account.",
    steps: ["Create a list and mark it Public.", "Search the Discovery Centre by title, creator, question, or fact.", "Press Import to add a public list to your account."]
  },
  {
    view: "quiz",
    target: "#quizSetup",
    title: "Choose how to open questions",
    body: "The Question Deck can quiz you by difficulty, from a learning list, or from your selected subject focus.",
    steps: ["Pick Sort by difficulty for Easy, Medium, Hard, or All.", "Pick Learn from a list to practise one list.", "Pick selected subjects after saving a Learning Lab focus."]
  },
  {
    view: "quiz",
    target: "#startQuestion",
    title: "Answer before the timer ends",
    body: "Each question has a 15-second timer. When you answer, the app shows whether you were right or wrong and explains the correct answer.",
    steps: ["Read the prompt and all four options.", "Answer before the countdown reaches zero.", "Use Next Question to continue after reading the explanation."]
  },
  {
    view: "quiz",
    target: ".round-status",
    title: "Understand rounds",
    body: "Every 10 questions counts as a round. The round panel shows how many you have answered, how many were correct, and whether a perfect round is still possible.",
    steps: ["Get all 10 right to earn Perfect Round.", "A wrong answer means the perfect round is missed for that round.", "The next round starts automatically after 10 questions."]
  },
  {
    view: "compete",
    target: ".race-hero",
    title: "Try Competition Arena",
    body: "Competition mode is a 10-question race against practice rivals. Correct answers give points, and the first correct player gets a speed bonus.",
    steps: ["Press Start Competition.", "Answer quickly and accurately.", "Check the final standings at the end."]
  },
  {
    view: "achievements",
    target: ".achievement-sections",
    title: "Track achievements",
    body: "Achievements are grouped by type, such as levels, streaks, rounds, mastery, lists, and topics. Earned achievements are shown differently from locked ones.",
    steps: ["Earn achievements for streaks, topic progress, lists, levels, and mastery.", "Repeatable achievements have 10x, 50x, and 100x milestones.", "Achievement points help raise your level."]
  },
  {
    view: "account",
    target: "#accountView .panel",
    title: "Manage your account",
    body: "The Account Page controls your profile. You can change your username, avatar title, profile picture, password, or reset answered-question history.",
    steps: ["Choose a profile picture for your account and leaderboard row.", "Change your username when needed; it stays saved.", "Use reset options carefully because they affect progress."]
  },
  {
    view: "leaderboard",
    target: ".leader-row",
    title: "Climb the leaderboard",
    body: "The leaderboard compares your points against practice rivals. Quiz points, achievement points, and level progress all help you move upward.",
    steps: ["Answer questions for quiz points.", "Earn achievements for bonus points.", "Keep practising focused topics to climb faster."]
  },
  {
    view: "quiz",
    target: ".topbar",
    title: "Your full loop",
    body: "The main process is simple: learn a concept, choose topics, build or import lists, answer timed questions, master facts, earn achievements, and check your progress.",
    steps: ["Start with Learning Lab if the topic is new.", "Use Lists when you want targeted practice.", "Use Questions and Competition when you are ready to test yourself."]
  }
];

let currentTourStep = 0;

function shouldShowTour() {
  return !progress.hasSeenTour || progress.tourVersion !== currentTourVersion;
}

function startTour(force = false) {
  if (!force && !shouldShowTour()) return;
  currentTourStep = 0;
  renderTourStep();
}

function tourTargetForStep(step) {
  return document.querySelector(step.target || "") || document.querySelector(`[data-view="${step.view}"]`) || document.querySelector(".app");
}

function positionTourCard(step) {
  const overlay = document.querySelector(".tour-screen");
  const card = overlay?.querySelector(".tour-card");
  const spotlight = overlay?.querySelector(".tour-spotlight");
  const target = tourTargetForStep(step);
  if (!overlay || !card || !spotlight || !target) return;

  target.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
  requestAnimationFrame(() => {
    const rect = target.getBoundingClientRect();
    const pad = 8;
    spotlight.style.left = Math.max(8, rect.left - pad) + "px";
    spotlight.style.top = Math.max(8, rect.top - pad) + "px";
    spotlight.style.width = Math.min(window.innerWidth - 16, rect.width + pad * 2) + "px";
    spotlight.style.height = Math.min(window.innerHeight - 16, rect.height + pad * 2) + "px";

    const margin = 18;
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    let placement = "right";
    let left = rect.right + margin;
    let top = rect.top + rect.height / 2 - cardHeight / 2;

    if (left + cardWidth > viewportWidth - 16) {
      left = rect.left - cardWidth - margin;
      placement = "left";
    }
    if (left < 16 || viewportWidth < 780) {
      left = clamp(rect.left, 16, viewportWidth - cardWidth - 16);
      top = rect.bottom + margin;
      placement = "bottom";
      if (top + cardHeight > viewportHeight - 16) {
        top = rect.top - cardHeight - margin;
        placement = "top";
      }
    }

    card.dataset.placement = placement;
    card.style.left = clamp(left, 16, viewportWidth - cardWidth - 16) + "px";
    card.style.top = clamp(top, 16, viewportHeight - cardHeight - 16) + "px";
  });
}

function renderTourStep() {
  const step = tourSteps[currentTourStep];
  showView(step.view);
  let overlay = document.querySelector(".tour-screen");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "tour-screen";
    document.body.appendChild(overlay);
  }
  overlay.innerHTML = `
    <div class="tour-spotlight" aria-hidden="true"></div>
    <div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tourTitle">
      <p class="eyebrow">Tour ${currentTourStep + 1} of ${tourSteps.length}</p>
      <h2 id="tourTitle">${escapeHtml(step.title)}</h2>
      <p>${escapeHtml(step.body)}</p>
      ${step.steps?.length ? `<ol class="tour-step-list">${step.steps.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>` : ""}
      <div class="tour-dots" aria-label="Tour progress">
        ${tourSteps.map((_, index) => `<span class="${index === currentTourStep ? "active" : ""}"></span>`).join("")}
      </div>
      <div class="button-row tour-actions">
        <button class="secondary" id="skipTour">Skip</button>
        <button class="secondary" id="backTour" ${currentTourStep === 0 ? "disabled" : ""}>Back</button>
        <button class="primary" id="nextTour">${currentTourStep === tourSteps.length - 1 ? "Start Playing" : "Next"}</button>
      </div>
    </div>`;
  overlay.classList.add("show");
  positionTourCard(step);
  document.getElementById("skipTour").addEventListener("click", finishTour);
  document.getElementById("backTour").addEventListener("click", () => {
    currentTourStep = Math.max(0, currentTourStep - 1);
    renderTourStep();
  });
  document.getElementById("nextTour").addEventListener("click", () => {
    if (currentTourStep >= tourSteps.length - 1) {
      finishTour();
      showView("quiz");
      return;
    }
    currentTourStep += 1;
    renderTourStep();
  });
}

function finishTour() {
  progress.hasSeenTour = true;
  progress.tourVersion = currentTourVersion;
  saveProgress();
  document.querySelector(".tour-screen")?.classList.remove("show");
}

function allFacts() {
  return topics.flatMap((topic) => topic.facts.map((text, index) => {
    const fact = factById(`${topic.id}-${index}`);
    return { topic, subtopic: fact.subtopic, text, factId: `${topic.id}-${index}` };
  }));
}

function totalAnswered() {
  return Object.keys(progress.answered).length;
}

function totalCorrect() {
  return Object.values(progress.answered).filter((item) => item.correct).length;
}

function masteredFacts() {
  return Object.values(progress.factMastery).filter((value) => value >= 5).length;
}

function unique(value, index, array) {
  return array.indexOf(value) === index;
}

function toast(message) {
  let toastEl = document.querySelector(".toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastEl.timer);
  toastEl.timer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function icon(name) {
  const paths = {
    rocket: `<path d="M12 2c3 1 6 4 7 7l-5 5-5-5 5-5Z"/><path d="M8 10l-4 2 3 3 2-4M14 16l-2 4 3-3 2-4M9 15l-2 2"/>`,
    quiz: `<path d="M6 4h12v16H6z"/><path d="M9 8h6M9 12h6M9 16h3"/>`,
    book: `<path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 0-4-4z"/><path d="M5 4v12"/>`,
    list: `<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>`,
    map: `<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/><path d="M9 4v14M15 6v14"/>`,
    dice: `<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="8" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="16" cy="16" r="1"/>`,
    chart: `<path d="M4 19h16"/><path d="M7 16V9M12 16V5M17 16v-4"/>`,
    search: `<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>`,
    chip: `<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>`,
    palette: `<path d="M12 4a8 8 0 0 0 0 16h1.5a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6H18a6 6 0 0 0-6-10Z"/><circle cx="8.5" cy="10" r="1"/><circle cx="11.5" cy="8" r="1"/><circle cx="14.5" cy="10" r="1"/><circle cx="9.5" cy="14" r="1"/>`,
    food: `<path d="M7 3v8M10 3v8M7 7h3M8.5 11v10"/><path d="M16 3c2 2 3 5 1 8l-1 2v8"/>`,
    quote: `<path d="M9 7H5v5h3v5h3v-7a3 3 0 0 0-2-3ZM19 7h-4v5h3v5h3v-7a3 3 0 0 0-2-3Z"/>`,
    film: `<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4"/>`,
    music: `<path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>`,
    medal: `<path d="M8 3h8l-2 5h-4z"/><circle cx="12" cy="15" r="5"/><path d="M12 13v4M10 15h4"/>`,
    bolt: `<path d="M13 2L4 14h7l-1 8 10-13h-7z"/>`,
    user: `<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`,
    trophy: `<path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 12v5M9 20h6"/>`,
    star: `<path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9z"/>`,
    planet: `<circle cx="12" cy="12" r="5"/><path d="M3 14c3 3 13 4 18-4M3 10c5 4 15 5 18 2"/>`,
    orbit: `<circle cx="12" cy="12" r="3"/><path d="M3 12c3-6 15-6 18 0-3 6-15 6-18 0Z"/><path d="M12 3c6 3 6 15 0 18-6-3-6-15 0-18Z"/>`,
    moon: `<path d="M18 15.5A8 8 0 0 1 8.5 6 7 7 0 1 0 18 15.5Z"/>`,
    cosmos: `<circle cx="12" cy="12" r="2"/><path d="M4 12a8 3 0 1 0 16 0A8 3 0 1 0 4 12"/><path d="M6 6a8 3 0 1 0 12 12A8 3 0 1 0 6 6"/>`,
    spark: `<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/>`,
    flame: `<path d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7 .2 2-.6 3.4-2 4-1-4-4-6-4-9-3 3-4 6-4 9 0 6 3 10 7 10Z"/>`,
    trail: `<path d="M4 17c4-6 9-8 16-7"/><path d="M14 5l6 5-6 5"/><path d="M4 21h8"/>`,
    comet: `<path d="M15 15a4 4 0 1 0-6-6 4 4 0 0 0 6 6Z"/><path d="M4 4l5 5M2 9l5 2M9 2l2 5"/>`,
    checkbook: `<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3-3z"/><path d="M5 4v13"/><path d="M9 11l2 2 4-5"/>`,
    calendar1: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M12 13v4"/>`,
    calendar2: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M10 13h4l-4 4h4"/>`,
    calendar3: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M10 13h4l-2 2 2 2h-4"/>`,
    calendar4: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M14 17v-4l-4 4h5"/>`,
    calendar5: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M14 13h-4v2h3a2 2 0 0 1 0 4h-3"/>`,
    calendar6: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M14 13h-2a2 2 0 0 0 0 4h1a2 2 0 0 0 0-4h-1"/>`,
    calendar7: `<path d="M5 4h14v16H5z"/><path d="M8 2v4M16 2v4M5 9h14"/><path d="M10 13h5l-3 5"/>`,
    cluster: `<circle cx="7" cy="8" r="2"/><circle cx="15" cy="6" r="2"/><circle cx="17" cy="15" r="2"/><circle cx="8" cy="17" r="2"/><path d="M9 8h4M15.8 7.8l.7 5.2M15.2 15.6l-5.4 1M8.2 15l-1-5"/>`,
    clipboard: `<path d="M8 4h8l1 3H7z"/><path d="M6 6h12v15H6z"/><path d="M9 11h6M9 15h6"/>`,
    constellation: `<circle cx="5" cy="17" r="1.5"/><circle cx="10" cy="7" r="1.5"/><circle cx="16" cy="10" r="1.5"/><circle cx="20" cy="18" r="1.5"/><path d="M5.7 15.7l3.6-7.4M11.4 7.6l3.2 1.8M16.8 11.3l2.4 5.4"/>`,
    flag: `<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>`,
    atom: `<circle cx="12" cy="12" r="1.5"/><path d="M4 12c0-3 16-3 16 0s-16 3-16 0Z"/><path d="M8 5c3-2 11 12 8 14S5 7 8 5Z"/><path d="M16 5c3 2-5 16-8 14S13 3 16 5Z"/>`,
    sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,
    swirl: `<path d="M20 12a8 8 0 1 1-8-8c4 0 6 3 6 6 0 4-3 6-6 6-2 0-4-1-4-3 0-2 2-3 4-3"/>`,
    earth: `<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2 2 3 5 3 8s-1 6-3 8M12 4c-2 2-3 5-3 8s1 6 3 8"/>`,
    astronaut: `<circle cx="12" cy="9" r="5"/><path d="M8 9h8M7 17l-2 4M17 17l2 4M9 14v7M15 14v7"/>`,
    mountain: `<path d="M3 20h18L14 7l-4 6-2-3z"/><path d="M14 7l-1.5 4H16"/>`,
    galaxy: `<path d="M20 12c0 4-4 7-9 6-5-1-8-5-6-9 2-5 10-6 13-2 2 3-1 7-5 7-3 0-5-2-4-4 1-2 4-2 5 0"/>`
  };
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.star}</svg>`;
}

function iconBadgeClass(name) {
  return `badge-${String(name || "star").replace(/[^a-z0-9-]/gi, "").toLowerCase()}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

async function boot() {
  progress = loadLocalProgress();
  restoreSessionFromLocalProgress();
  applyTheme();
  renderShell();
}

boot();
