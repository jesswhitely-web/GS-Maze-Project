const QUESTIONS = [
  {
    "question": "How do you say hello in Japanese?",
    "choices": [
      "Konnichiwa",
      "Sayonara",
      "Arigatō"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What does Arigatō mean?",
    "choices": [
      "Thank you",
      "Hello",
      "Goodbye"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "How do you say goodbye in Japanese?",
    "choices": [
      "Sayonara",
      "Konnichiwa",
      "Ohayō"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What number is Ichi?",
    "choices": [
      "One",
      "Two",
      "Three"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What number is Ni?",
    "choices": [
      "Two",
      "Four",
      "Five"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What number is San?",
    "choices": [
      "Three",
      "One",
      "Five"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What number is Go?",
    "choices": [
      "Five",
      "Two",
      "Four"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What does Sakura mean?",
    "choices": [
      "Cherry blossom",
      "Mountain",
      "Butterfly"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What does Ohayō mean?",
    "choices": [
      "Good morning",
      "Good night",
      "Thank you"
    ],
    "correct": 0,
    "category": "vocabulary"
  },
  {
    "question": "What is the capital of Japan?",
    "choices": [
      "Tokyo",
      "Paris",
      "London"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What is a traditional Japanese robe called?",
    "choices": [
      "Kimono",
      "Poncho",
      "Kilt"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What colors are on Japan's flag?",
    "choices": [
      "Red and white",
      "Blue and white",
      "Green and yellow"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What shape is in the middle of Japan's flag?",
    "choices": [
      "Circle",
      "Star",
      "Triangle"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What is the Japanese art of folding paper called?",
    "choices": [
      "Origami",
      "Karate",
      "Calligraphy"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What flowers is Japan famous for in spring?",
    "choices": [
      "Cherry blossoms",
      "Sunflowers",
      "Daisies"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What might you take off before entering a Japanese home?",
    "choices": [
      "Shoes",
      "Hat",
      "Coat"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "How do people in Japan traditionally show respect when greeting someone?",
    "choices": [
      "Bow",
      "Clap",
      "Jump"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What is Japan's famous tall mountain called?",
    "choices": [
      "Mount Fuji",
      "Mount Everest",
      "Mount Rushmore"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What is a Japanese bullet train called?",
    "choices": [
      "Shinkansen",
      "Subway",
      "Monorail"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What is Japan made up of?",
    "choices": [
      "Islands",
      "One large desert",
      "One mountain"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What food is made with vinegared rice and sometimes fish?",
    "choices": [
      "Sushi",
      "Pizza",
      "Tacos"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What utensils are commonly used to eat meals in Japan?",
    "choices": [
      "Chopsticks",
      "Tongs",
      "Spatulas"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What Japanese dish contains noodles served in broth?",
    "choices": [
      "Ramen",
      "Pancakes",
      "Dumplings"
    ],
    "correct": 0,
    "category": "culture"
  },
  {
    "question": "What Japanese martial art is known for punches and kicks?",
    "choices": [
      "Karate",
      "Baseball",
      "Soccer"
    ],
    "correct": 0,
    "category": "culture"
  }
];
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickQuestions(){return shuffle(['vocabulary','culture'].flatMap(category=>shuffle(QUESTIONS.filter(q=>q.category===category)).slice(0,3))).map(q=>{const choices=shuffle(q.choices);return {...q,choices,correct:choices.indexOf(q.choices[q.correct])};});}
