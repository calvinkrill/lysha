export interface LoveReason {
  id: string;
  title: string;
  shortDesc: string;
  fullMessage: string;
  emoji: string;
}

export interface PromisePledge {
  id: string;
  title: string;
  details: string;
}

export const APOLOGY_MESSAGES = [
  {
    chapter: "My Sincere Words",
    title: "To My Dearest Lysha,",
    text: "My heart has felt very sad since our little fight. I hate it when we are not talking, especially because it was my fault. You are my whole world, Lysha. Seeing you hurt is the hardest thing for me. I made this website to show you my love and to tell you how truly sorry I am.",
    quote: "Your happy smile makes me so happy. When you are sad, I feel so sorry."
  },
  {
    chapter: "Why You Are Special",
    title: "You Deserve the Best",
    text: "I want to be the boy who makes you smile, not the one who makes you worry. I love it when we laugh together, and how beautiful you are. I promise to listen to you much better, understand you more, and protect the sweet love we share.",
    quote: "No matter what happens, I want to hold your hand through the good times and the bad."
  },
  {
    chapter: "My One True Hope",
    title: "Let's Make Things Better",
    text: "This website is a small gift to say sorry and to promise that I will love you more and more every single day. I want you to always know how important and special you are to me. Let's be happy together again, holding hands.",
    quote: "Made with love by Ryker, just for the most beautiful girl, Lysha."
  }
];

export const REASONS_TO_LOVE: LoveReason[] = [
  {
    id: "smile",
    title: "Your Cute Smile",
    shortDesc: "It makes my sad days happy instantly.",
    fullMessage: "Lysha, your smile is my favorite thing to see in the whole world. It is so warm and beautiful. It makes all my stress and worries go away. When you are happy, my world is perfect.",
    emoji: "💖"
  },
  {
    id: "kindness",
    title: "Your Kind Heart",
    shortDesc: "You care so much for other people.",
    fullMessage: "You have a very sweet and kind heart. You always think about others, and you are so nice to everyone. Being with you makes me want to be a better person every single day.",
    emoji: "✨"
  },
  {
    id: "voice",
    title: "Your Sweet Voice",
    shortDesc: "Hearing you talk always makes me feel safe.",
    fullMessage: "Whenever I hear your voice or sit next to you, I feel so peaceful and content. You are my safe place, my happy home, and my favorite person in the world.",
    emoji: "🎙️"
  },
  {
    id: "eyes",
    title: "Your Pretty Eyes",
    shortDesc: "They show your love without saying a word.",
    fullMessage: "I could look into your eyes for hours. They are so pretty and full of love. They make me feel so close to you, and they tell me that we belong together.",
    emoji: "👀"
  },
  {
    id: "quirks",
    title: "Your Cute Little Habits",
    shortDesc: "The tiny things you do that I love.",
    fullMessage: "The way you get excited, your funny little habits, and your cute faces when you are thinking hard. All of these small things made me fall completely in love with you.",
    emoji: "🥰"
  },
  {
    id: "strength",
    title: "How You Help Me",
    shortDesc: "You stand by me and make me strong.",
    fullMessage: "You are so strong, and you always help us move forward. You believe in me even when I forget to believe in myself. Your love means everything to me.",
    emoji: "🤝"
  }
];

export const ROMANTIC_PROMISES: PromisePledge[] = [
  {
    id: "p1",
    title: "To Listen with Love",
    details: "I promise to listen to your thoughts and feelings with a lot of patience. I will not get angry or make excuses. Your words will always be important to me."
  },
  {
    id: "p2",
    title: "To Never Sleep Angry",
    details: "No matter how much we argue, I promise we will fix it before we go to sleep and I will kiss you goodnight. You are much more important than any fight."
  },
  {
    id: "p3",
    title: "To Make You Happy",
    details: "I promise to support you in everything you do. When you get something good or achieve your goals, I will be the happiest person for you!"
  },
  {
    id: "p4",
    title: "To Give You Sweet Surprises",
    details: "I promise to surprise you often, bring you your favorite treats, write sweet little notes, and make sure you never forget how much I love you."
  },
  {
    id: "p5",
    title: "To Hold You When You Are Sad",
    details: "When things are hard or sad, I promise to be there for you. I will hold you close, wipe your tears, and tell you how beautiful and strong you are."
  }
];

export const ENVELOPE_DESIGNS = {
  sealedText: "A sealed envelope with apologies & love notes",
  openHint: "Tap the Rose Seal to open Ryker's notes",
  signature: "From Ryker to Lysha"
};
