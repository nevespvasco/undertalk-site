// Site-wide facts and the sample call used by the demos.
// The sample call is synthetic: fictional people, labelled as such on the page.

export const SITE = {
  name: 'Undertalk',
  tagline: 'Private meeting notes that never leave your computer.',
  description:
    'Undertalk records your calls, transcribes them on your computer and tells you who said what. Free, open source, no cloud, and nothing joins your calls. For Linux, macOS and Windows.',
  platforms: 'Linux, macOS and Windows',
};

export type SpeakerId = 'you' | 'marta' | 'daniel' | 'priya';

export interface Speaker {
  id: SpeakerId;
  name: string;
  role: string;
  tone: 1 | 2 | 4 | 5;
}

export const SPEAKERS: Speaker[] = [
  { id: 'you', name: 'You', role: 'Consultant', tone: 1 },
  { id: 'marta', name: 'Marta', role: 'Client, finance', tone: 2 },
  { id: 'daniel', name: 'Daniel', role: 'Client, legal', tone: 4 },
  { id: 'priya', name: 'Priya', role: 'Your colleague', tone: 5 },
];

export const speaker = (id: SpeakerId) => SPEAKERS.find((s) => s.id === id)!;

export interface Line {
  who: SpeakerId;
  at: string;
  text: string;
}

/** The hero tape prints these, in order, on one clock. */
export const HERO_CALL: Line[] = [
  { who: 'marta', at: '00:12:04', text: 'Can we keep the fee terms out of the shared drive?' },
  { who: 'you', at: '00:12:09', text: 'Yes. These notes stay on my laptop.' },
  { who: 'daniel', at: '00:12:15', text: 'Then send the action items by Friday.' },
];

/** The NAMES section transcript: the same call, a little further on. */
export const CALL: Line[] = [
  { who: 'marta', at: '00:14:02', text: 'If the fee cap stays at eight percent, we can sign this quarter.' },
  { who: 'daniel', at: '00:14:11', text: 'I need the cap written into clause four, not in a side letter.' },
  { who: 'you', at: '00:14:19', text: 'Agreed. I will redraft clause four and send it to you both.' },
  { who: 'priya', at: '00:14:27', text: 'I can have the revised schedule ready by Thursday.' },
  { who: 'marta', at: '00:14:35', text: 'Good. Who confirms the start date with the board?' },
  { who: 'you', at: '00:14:41', text: 'I will, once Daniel approves the wording.' },
  { who: 'daniel', at: '00:14:48', text: 'Send it Friday morning and I will reply the same day.' },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQ: Faq[] = [
  {
    q: 'Is Undertalk really free?',
    a: 'Yes. It is open source under the MIT licence. There is no account, no subscription and no paid tier.',
  },
  {
    q: 'Does my audio leave my computer?',
    a: 'No. Audio is transcribed in memory on your computer and is not kept. Transcripts, notes and voice prints are stored in a local database file.',
  },
  {
    q: 'What does leave my computer?',
    a: 'Only text you ask the AI to work on (for summaries and answers), and only to the AI server you configure. With a local model such as Ollama, nothing leaves at all. The app also checks GitHub for new versions.',
  },
  {
    q: 'Does a bot join my meeting?',
    a: 'No. Undertalk records your microphone and your computer’s sound, so nothing joins Zoom, Meet or Teams calls. For Discord servers you run, you can optionally add your own bot to hear each person separately.',
  },
  {
    q: 'Do the other people know I am recording?',
    a: 'Not automatically. Tell the people on the call before you record, and follow the recording laws where you and they are.',
  },
  {
    q: 'Which AI models can I use?',
    a: 'Any server that speaks the OpenAI API: Ollama or LM Studio on your own computer, or a hosted service if you prefer. Undertalk does not ship a model.',
  },
  {
    q: 'Does it work offline?',
    a: 'Recording, transcription and speaker recognition work offline. Summaries and answers need an AI server, which can run on the same computer.',
  },
  {
    q: 'Which systems does it run on?',
    a: 'Linux (.AppImage and .deb), macOS (.dmg for Apple silicon and Intel) and Windows (installer or portable). The installers are not signed yet, so macOS and Windows ask you to confirm the first start.',
  },
];
