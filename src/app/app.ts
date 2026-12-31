import { Component, computed, effect, OnDestroy, signal } from '@angular/core';

interface Vocabulary {
  word: string;
  meaning: string;
}

interface Lesson {
  id: number;
  title: string;
  level: string;
  skill: string;
  duration: string;
  description: string;
  vocabulary: Vocabulary[];
}

interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

interface Flashcard {
  word: string;
  meaning: string;
  example: string;
}

interface Faq {
  question: string;
  answer: string;
}

type Tab = 'lessons' | 'flashcards' | 'quiz' | 'faq';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  activeTab = signal<Tab>('lessons');
  levels = ['All', 'A1', 'A2', 'B1', 'B2', 'C1'];
  selectedLevel = signal('All');
  searchQuery = signal('');

  completedIds = signal<number[]>([]);
  bestScore = signal(0);
  selectedLesson = signal<Lesson | null>(null);

  flashcardIndex = signal(0);
  isFlipped = signal(false);

  quizStarted = signal(false);
  quizFinished = signal(false);
  questionIndex = signal(0);
  score = signal(0);
  timeLeft = signal(60);
  selectedAnswer = signal<number | null>(null);

  openFaqIndex = signal<number | null>(0);

  private timerId: ReturnType<typeof setInterval> | null = null;
  private answerTimeoutId: ReturnType<typeof setTimeout> | null = null;

  lessons: Lesson[] = [
    {
      id: 1,
      title: 'Greetings and Introductions',
      level: 'A1',
      skill: 'Speaking',
      duration: '15 min',
      description: 'Learn how to greet people, introduce yourself, and ask simple personal questions.',
      vocabulary: [
        { word: 'Hello', meaning: 'A friendly greeting' },
        { word: 'Name', meaning: 'What a person is called' },
        { word: 'From', meaning: 'Used to show origin' },
        { word: 'Nice to meet you', meaning: 'A polite phrase when meeting someone' }
      ]
    },
    {
      id: 2,
      title: 'Daily Routines',
      level: 'A1',
      skill: 'Grammar',
      duration: '20 min',
      description: 'Talk about your day using the present simple and common time expressions.',
      vocabulary: [
        { word: 'Usually', meaning: 'Most of the time' },
        { word: 'Wake up', meaning: 'Stop sleeping' },
        { word: 'Breakfast', meaning: 'The first meal of the day' },
        { word: 'Every day', meaning: 'On each day' }
      ]
    },
    {
      id: 3,
      title: 'Talking About Yesterday',
      level: 'A2',
      skill: 'Grammar',
      duration: '20 min',
      description: 'Use the past simple to describe finished actions and tell short stories.',
      vocabulary: [
        { word: 'Yesterday', meaning: 'The day before today' },
        { word: 'Visited', meaning: 'Went to see a person or place' },
        { word: 'Watched', meaning: 'Looked at something for a time' },
        { word: 'Because', meaning: 'Used to give a reason' }
      ]
    },
    {
      id: 4,
      title: 'At the Market',
      level: 'A2',
      skill: 'Speaking',
      duration: '18 min',
      description: 'Ask about prices, compare products, and speak politely while shopping.',
      vocabulary: [
        { word: 'Price', meaning: 'The amount of money something costs' },
        { word: 'Cheap', meaning: 'Not expensive' },
        { word: 'Expensive', meaning: 'Costing a lot of money' },
        { word: 'Discount', meaning: 'A lower price' }
      ]
    },
    {
      id: 5,
      title: 'Future Plans',
      level: 'B1',
      skill: 'Grammar',
      duration: '22 min',
      description: 'Talk about plans, hopes, decisions, and predictions for the future.',
      vocabulary: [
        { word: 'Plan', meaning: 'Something you intend to do' },
        { word: 'Hope', meaning: 'Want something good to happen' },
        { word: 'Decide', meaning: 'Choose after thinking' },
        { word: 'Maybe', meaning: 'Possibly' }
      ]
    },
    {
      id: 6,
      title: 'Healthy Habits',
      level: 'B1',
      skill: 'Vocabulary',
      duration: '20 min',
      description: 'Learn useful words for food, exercise, sleep, and a balanced lifestyle.',
      vocabulary: [
        { word: 'Exercise', meaning: 'Physical activity for health' },
        { word: 'Balanced', meaning: 'Having the right amounts' },
        { word: 'Energy', meaning: 'Strength to do activities' },
        { word: 'Avoid', meaning: 'Stay away from something' }
      ]
    },
    {
      id: 7,
      title: 'Opinions and Discussion',
      level: 'B2',
      skill: 'Speaking',
      duration: '25 min',
      description: 'Express opinions clearly, agree or disagree politely, and support your ideas.',
      vocabulary: [
        { word: 'Opinion', meaning: 'What you think about something' },
        { word: 'However', meaning: 'Used to introduce a contrast' },
        { word: 'Agree', meaning: 'Have the same opinion' },
        { word: 'Point of view', meaning: 'A way of thinking about something' }
      ]
    },
    {
      id: 8,
      title: 'Work and Careers',
      level: 'B2',
      skill: 'Vocabulary',
      duration: '25 min',
      description: 'Build professional vocabulary for jobs, interviews, skills, and responsibilities.',
      vocabulary: [
        { word: 'Experience', meaning: 'Knowledge gained from doing something' },
        { word: 'Skill', meaning: 'An ability to do something well' },
        { word: 'Interview', meaning: 'A formal meeting for a job' },
        { word: 'Responsible', meaning: 'Trusted to do important work' }
      ]
    },
    {
      id: 9,
      title: 'Academic Writing',
      level: 'C1',
      skill: 'Writing',
      duration: '30 min',
      description: 'Write clear academic paragraphs using evidence, analysis, and strong conclusions.',
      vocabulary: [
        { word: 'Analyze', meaning: 'Study something carefully' },
        { word: 'Evidence', meaning: 'Facts that support an idea' },
        { word: 'Significant', meaning: 'Important or noticeable' },
        { word: 'Conclusion', meaning: 'The final part or decision' }
      ]
    },
    {
      id: 10,
      title: 'Idioms in Conversation',
      level: 'C1',
      skill: 'Speaking',
      duration: '28 min',
      description: 'Understand and use common English idioms naturally in everyday conversation.',
      vocabulary: [
        { word: 'Break the ice', meaning: 'Start a conversation in a friendly way' },
        { word: 'Piece of cake', meaning: 'Something very easy' },
        { word: 'Under the weather', meaning: 'Feeling slightly ill' },
        { word: 'Once in a blue moon', meaning: 'Very rarely' }
      ]
    }
  ];

  flashcards: Flashcard[] = [
    {
      word: 'Achieve',
      meaning: 'To succeed in reaching a goal',
      example: 'You can achieve fluency with daily practice.'
    },
    {
      word: 'Improve',
      meaning: 'To become better',
      example: 'Reading every day will improve your English.'
    },
    {
      word: 'Confident',
      meaning: 'Feeling sure about your abilities',
      example: 'She feels confident when she speaks English.'
    },
    {
      word: 'Journey',
      meaning: 'Travel from one place to another',
      example: 'Learning a language is a long journey.'
    },
    {
      word: 'Opportunity',
      meaning: 'A good chance to do something',
      example: 'This course is a great opportunity to learn.'
    },
    {
      word: 'Necessary',
      meaning: 'Needed or required',
      example: 'Practice is necessary for speaking well.'
    },
    {
      word: 'Describe',
      meaning: 'To say what something is like',
      example: 'Please describe your hometown.'
    },
    {
      word: 'Decision',
      meaning: 'A choice you make',
      example: 'Choosing a level is an important decision.'
    },
    {
      word: 'Knowledge',
      meaning: 'Information and understanding',
      example: 'Books increase your knowledge.'
    },
    {
      word: 'Practice',
      meaning: 'To do something repeatedly to improve',
      example: 'Practice speaking for ten minutes every day.'
    }
  ];

  questions: Question[] = [
    {
      text: 'She ___ to school every day.',
      options: ['go', 'goes', 'going', 'gone'],
      correctIndex: 1
    },
    {
      text: 'Yesterday, I ___ my friend.',
      options: ['visit', 'visits', 'visited', 'visiting'],
      correctIndex: 2
    },
    {
      text: 'What is the opposite of “expensive”?',
      options: ['Cheap', 'Heavy', 'Difficult', 'Modern'],
      correctIndex: 0
    },
    {
      text: 'If it rains, we ___ at home.',
      options: ['stay yesterday', 'will stay', 'stayed', 'stays'],
      correctIndex: 1
    },
    {
      text: 'I have lived here ___ 2020.',
      options: ['for', 'from', 'since', 'until'],
      correctIndex: 2
    },
    {
      text: 'Which word means the same as “begin”?',
      options: ['Finish', 'Start', 'Forget', 'Close'],
      correctIndex: 1
    },
    {
      text: 'She is interested ___ music.',
      options: ['at', 'on', 'in', 'for'],
      correctIndex: 2
    },
    {
      text: 'Which sentence is correct?',
      options: [
        "He don't like coffee.",
        "He doesn't likes coffee.",
        "He doesn't like coffee.",
        'He not like coffee.'
      ],
      correctIndex: 2
    },
    {
      text: 'What does “reliable” mean?',
      options: ['Can be trusted', 'Very expensive', 'Always late', 'Difficult to understand'],
      correctIndex: 0
    },
    {
      text: 'By this time tomorrow, we ___ the exam.',
      options: ['finish yesterday', 'will have finished', 'finishes', 'finished now'],
      correctIndex: 1
    }
  ];

  faqs: Faq[] = [
    {
      question: 'Which level should I start with?',
      answer: 'Start with A1 if English is new for you. If you can already make simple sentences, try A2 or B1 and choose the level that feels challenging but comfortable.'
    },
    {
      question: 'How often should I practice?',
      answer: 'Practice a little every day. Ten to twenty focused minutes daily is better than one long lesson once a week.'
    },
    {
      question: 'Is my progress saved?',
      answer: 'Yes. Completed lessons and your best quiz score are saved in your browser on this device.'
    },
    {
      question: 'How much time do I have for the quiz?',
      answer: 'You have 60 seconds to answer all quiz questions. Your best score is saved after you finish.'
    },
    {
      question: 'Can I listen to the pronunciation?',
      answer: 'Yes. Use the Listen buttons on the word card, flashcards, and lesson vocabulary to hear the English pronunciation.'
    }
  ];

  filteredLessons = computed(() => {
    const level = this.selectedLevel();
    const search = this.searchQuery().trim().toLowerCase();

    return this.lessons.filter((lesson) => {
      const matchesLevel = level === 'All' || lesson.level === level;
      const searchableText = [
        lesson.title,
        lesson.level,
        lesson.skill,
        lesson.description,
        ...lesson.vocabulary.map((item) => item.word)
      ]
        .join(' ')
        .toLowerCase();

      return matchesLevel && searchableText.includes(search);
    });
  });

  progress = computed(() => {
    if (this.lessons.length === 0) {
      return 0;
    }

    return Math.round((this.completedIds().length / this.lessons.length) * 100);
  });

  currentFlashcard = computed(() => this.flashcards[this.flashcardIndex()]);

  currentQuestion = computed<Question | null>(
    () => this.questions[this.questionIndex()] ?? null
  );

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const savedCompleted = localStorage.getItem('completed-lessons');
      const savedBestScore = localStorage.getItem('best-quiz-score');

      if (savedCompleted) {
        const parsed = JSON.parse(savedCompleted) as unknown;

        if (Array.isArray(parsed)) {
          this.completedIds.set(
            parsed.filter((id): id is number => typeof id === 'number')
          );
        }
      }

      if (savedBestScore) {
        const parsedScore = Number(savedBestScore) || 0;
        this.bestScore.set(
          Math.min(Math.max(parsedScore, 0), this.questions.length)
        );
      }
    } catch {
      this.completedIds.set([]);
      this.bestScore.set(0);
    }

    effect(() => {
      try {
        localStorage.setItem(
          'completed-lessons',
          JSON.stringify(this.completedIds())
        );
        localStorage.setItem('best-quiz-score', String(this.bestScore()));
      } catch {
        return;
      }
    });
  }

  setTab(tab: Tab): void {
    this.activeTab.set(tab);
  }

  selectLevel(level: string): void {
    this.selectedLevel.set(level);
  }

  setSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  clearFilters(): void {
    this.selectedLevel.set('All');
    this.searchQuery.set('');
  }

  isCompleted(id: number): boolean {
    return this.completedIds().includes(id);
  }

  toggleCompleted(id: number): void {
    this.completedIds.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]
    );
  }

  openLesson(lesson: Lesson): void {
    this.selectedLesson.set(lesson);
  }

  closeLesson(): void {
    this.selectedLesson.set(null);
  }

  speak(text: string): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  flipCard(): void {
    this.isFlipped.update((value) => !value);
  }

  nextCard(): void {
    this.flashcardIndex.update(
      (index) => (index + 1) % this.flashcards.length
    );
    this.isFlipped.set(false);
  }

  previousCard(): void {
    this.flashcardIndex.update(
      (index) => (index - 1 + this.flashcards.length) % this.flashcards.length
    );
    this.isFlipped.set(false);
  }

  startQuiz(): void {
    this.clearTimer();
    this.clearAnswerTimeout();

    this.questionIndex.set(0);
    this.score.set(0);
    this.timeLeft.set(60);
    this.selectedAnswer.set(null);
    this.quizFinished.set(false);
    this.quizStarted.set(true);

    this.timerId = setInterval(() => {
      const nextTime = this.timeLeft() - 1;
      this.timeLeft.set(Math.max(nextTime, 0));

      if (nextTime <= 0) {
        this.finishQuiz();
      }
    }, 1000);
  }

  restartQuiz(): void {
    this.startQuiz();
  }

  answerQuestion(index: number): void {
    const question = this.currentQuestion();

    if (!question || this.selectedAnswer() !== null || this.quizFinished()) {
      return;
    }

    this.selectedAnswer.set(index);

    if (index === question.correctIndex) {
      this.score.update((value) => value + 1);
    }

    this.answerTimeoutId = setTimeout(() => {
      if (this.questionIndex() >= this.questions.length - 1) {
        this.finishQuiz();
        return;
      }

      this.questionIndex.update((value) => value + 1);
      this.selectedAnswer.set(null);
    }, 900);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.clearAnswerTimeout();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  private finishQuiz(): void {
    if (this.quizFinished()) {
      return;
    }

    this.clearTimer();
    this.clearAnswerTimeout();
    this.quizStarted.set(false);
    this.quizFinished.set(true);
    this.bestScore.update((best) => Math.max(best, this.score()));
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private clearAnswerTimeout(): void {
    if (this.answerTimeoutId !== null) {
      clearTimeout(this.answerTimeoutId);
      this.answerTimeoutId = null;
    }
  }
}