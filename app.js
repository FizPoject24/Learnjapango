// ===== App Configuration =====
const APP_CONFIG = {
    users: [
        { username: 'user1', password: '12345678', name: 'User 1' }
    ],
    defaultTargets: {
        vocab: 10,
        write: 5,
        quiz: 1,
        flashcard: 20
    }
};

// ===== App State =====
let AppState = {
    currentUser: null,
    currentPage: 'dashboard',
    theme: 'light',
    userData: null
};

// ===== User Data Structure =====
const createUserData = (username, name, password) => ({
    username,
    name,
    password,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    streak: 0,
    lastStudyDate: null,
    level: 1,
    exp: 0,
    badges: [],
    studyDates: [], // For calendar [ { date: 'YYYY-MM-DD', expLearned: 50 } ]

    // Targets
    targets: {
        ...APP_CONFIG.defaultTargets,
        weekly: 50,
        monthly: 200
    },

    // Progress
    dailyProgress: {
        vocab: 0,
        write: 0,
        quiz: 0,
        flashcard: 0,
        date: new Date().toDateString()
    },

    // Statistics
    stats: {
        totalVocab: 0,
        completedLessons: 0,
        totalQuizzes: 0,
        avgQuizScore: 0,
        totalStudyTime: 0, // in minutes
        todayStudyTime: 0,
        quizAccuracy: [], // Array of scores
        accuracyByDay: {} // { 'Mon': 80, ... }
    },

    // Learning Data
    vocabulary: [],
    lessons: [],
    quizHistory: [],
    bookmarks: [],
    notes: [],
    history: [],

    // Settings
    settings: {
        reminder: false,
        reminderTime: '19:00',
        notifications: true,
        voiceGender: 'female',
        theme: 'light' // light, dark, sakura, anime, minimal
    }
});

// ===== Sample Data =====
const SampleLessons = [
    {
        id: 'hiragana-1',
        title: 'Hiragana Dasar (あ行)',
        description: 'Pelajari 5 huruf Hiragana pertama: a, i, u, e, o',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'あ', romaji: 'a' },
            { char: 'い', romaji: 'i' },
            { char: 'う', romaji: 'u' },
            { char: 'え', romaji: 'e' },
            { char: 'お', romaji: 'o' }
        ]
    },
    {
        id: 'hiragana-2',
        title: 'Hiragana (か行)',
        description: 'Huruf K-series: ka, ki, ku, ke, ko',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'か', romaji: 'ka' },
            { char: 'き', romaji: 'ki' },
            { char: 'く', romaji: 'ku' },
            { char: 'け', romaji: 'ke' },
            { char: 'こ', romaji: 'ko' }
        ]
    },
    {
        id: 'hiragana-3',
        title: 'Hiragana (さ行)',
        description: 'Huruf S-series: sa, shi, su, se, so',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'さ', romaji: 'sa' },
            { char: 'し', romaji: 'shi' },
            { char: 'す', romaji: 'su' },
            { char: 'せ', romaji: 'se' },
            { char: 'そ', romaji: 'so' }
        ]
    },
    {
        id: 'hiragana-4',
        title: 'Hiragana (た行)',
        description: 'Huruf T-series: ta, chi, tsu, te, to',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'た', romaji: 'ta' },
            { char: 'ち', romaji: 'chi' },
            { char: 'つ', romaji: 'tsu' },
            { char: 'て', romaji: 'te' },
            { char: 'と', romaji: 'to' }
        ]
    },
    {
        id: 'hiragana-5',
        title: 'Hiragana (な行)',
        description: 'Huruf N-series: na, ni, nu, ne, no',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'な', romaji: 'na' },
            { char: 'に', romaji: 'ni' },
            { char: 'ぬ', romaji: 'nu' },
            { char: 'ね', romaji: 'ne' },
            { char: 'の', romaji: 'no' }
        ]
    },
    {
        id: 'hiragana-6',
        title: 'Hiragana (は行)',
        description: 'Huruf H-series: ha, hi, fu, he, ho',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'は', romaji: 'ha' },
            { char: 'ひ', romaji: 'hi' },
            { char: 'ふ', romaji: 'fu' },
            { char: 'へ', romaji: 'he' },
            { char: 'ほ', romaji: 'ho' }
        ]
    },
    {
        id: 'hiragana-7',
        title: 'Hiragana (ま行)',
        description: 'Huruf M-series: ma, mi, mu, me, mo',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ま', romaji: 'ma' },
            { char: 'み', romaji: 'mi' },
            { char: 'む', romaji: 'mu' },
            { char: 'め', romaji: 'me' },
            { char: 'も', romaji: 'mo' }
        ]
    },
    {
        id: 'hiragana-8',
        title: 'Hiragana (や行)',
        description: 'Huruf Y-series: ya, yu, yo',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'や', romaji: 'ya' },
            { char: 'ゆ', romaji: 'yu' },
            { char: 'よ', romaji: 'yo' }
        ]
    },
    {
        id: 'hiragana-9',
        title: 'Hiragana (ら行)',
        description: 'Huruf R-series: ra, ri, ru, re, ro',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ら', romaji: 'ra' },
            { char: 'り', romaji: 'ri' },
            { char: 'る', romaji: 'ru' },
            { char: 'れ', romaji: 're' },
            { char: 'ろ', romaji: 'ro' }
        ]
    },
    {
        id: 'hiragana-10',
        title: 'Hiragana (わ行 & ん)',
        description: 'Huruf W-series dan N: wa, wo, n',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'わ', romaji: 'wa' },
            { char: 'を', romaji: 'wo' },
            { char: 'ん', romaji: 'n' }
        ]
    },
    {
        id: 'hiragana-11',
        title: 'Hiragana (Dakuon - G & Z)',
        description: 'Huruf turunan: ga, gi, gu, ge, go & za, ji, zu, ze, zo',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'が', romaji: 'ga' }, { char: 'ぎ', romaji: 'gi' }, { char: 'ぐ', romaji: 'gu' }, { char: 'げ', romaji: 'ge' }, { char: 'ご', romaji: 'go' },
            { char: 'ざ', romaji: 'za' }, { char: 'じ', romaji: 'ji' }, { char: 'ず', romaji: 'zu' }, { char: 'ぜ', romaji: 'ze' }, { char: 'ぞ', romaji: 'zo' }
        ]
    },
    {
        id: 'hiragana-12',
        title: 'Hiragana (Dakuon - D, B, P)',
        description: 'Huruf turunan: da-do, ba-bo, & pa-po',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'だ', romaji: 'da' }, { char: 'ぢ', romaji: 'ji' }, { char: 'づ', romaji: 'zu' }, { char: 'で', romaji: 'de' }, { char: 'ど', romaji: 'do' },
            { char: 'ば', romaji: 'ba' }, { char: 'び', romaji: 'bi' }, { char: 'ぶ', romaji: 'bu' }, { char: 'べ', romaji: 'be' }, { char: 'ぼ', romaji: 'bo' },
            { char: 'ぱ', romaji: 'pa' }, { char: 'ぴ', romaji: 'pi' }, { char: 'ぷ', romaji: 'pu' }, { char: 'ぺ', romaji: 'pe' }, { char: 'ぽ', romaji: 'po' }
        ]
    },
    {
        id: 'hiragana-13',
        title: 'Hiragana (Yoon - Bagian 1)',
        description: 'Kombinasi huruf dengan ya, yu, yo kecil (K, S, T series)',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'きゃ', romaji: 'kya' }, { char: 'きゅ', romaji: 'kyu' }, { char: 'きょ', romaji: 'kyo' },
            { char: 'しゃ', romaji: 'sha' }, { char: 'しゅ', romaji: 'shu' }, { char: 'しょ', romaji: 'sho' },
            { char: 'ちゃ', romaji: 'cha' }, { char: 'ちゅ', romaji: 'chu' }, { char: 'ちょ', romaji: 'cho' }
        ]
    },
    {
        id: 'hiragana-14',
        title: 'Hiragana (Yoon - Bagian 2)',
        description: 'Kombinasi huruf dengan ya, yu, yo kecil (N, H, M, R series)',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'にゃ', romaji: 'nya' }, { char: 'にゅ', romaji: 'nyu' }, { char: 'にょ', romaji: 'nyo' },
            { char: 'ひゃ', romaji: 'hya' }, { char: 'ひゅ', romaji: 'hyu' }, { char: 'ひょ', romaji: 'hyo' },
            { char: 'みゃ', romaji: 'mya' }, { char: 'みゅ', romaji: 'myu' }, { char: 'みょ', romaji: 'myo' },
            { char: 'りゃ', romaji: 'rya' }, { char: 'りゅ', romaji: 'ryu' }, { char: 'りょ', romaji: 'ryo' }
        ]
    },
    {
        id: 'hiragana-15',
        title: 'Hiragana (Yoon - Dakuon)',
        description: 'Kombinasi huruf turunan (G, J, B, P series)',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ぎゃ', romaji: 'gya' }, { char: 'ぎゅ', romaji: 'gyu' }, { char: 'ぎょ', romaji: 'gyo' },
            { char: 'じゃ', romaji: 'ja' }, { char: 'じゅ', romaji: 'ju' }, { char: 'じょ', romaji: 'jo' },
            { char: 'びゃ', romaji: 'bya' }, { char: 'びゅ', romaji: 'byu' }, { char: 'びょ', romaji: 'byo' },
            { char: 'ぴゃ', romaji: 'pya' }, { char: 'ぴゅ', romaji: 'pyu' }, { char: 'ぴょ', romaji: 'pyo' }
        ]
    },
    {
        id: 'hiragana-16',
        title: 'Hiragana (Sokuon & Choun)',
        description: 'Mengenal tsu kecil (double consonant) dan bunyi panjang',
        icon: '🔤',
        type: 'hiragana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'っ', romaji: '(double cons)' },
            { char: 'ー', romaji: '(long vowel)' }
        ]
    },
    {
        id: 'katakana-1',
        title: 'Katakana Dasar (ア行)',
        description: 'Pelajari 5 huruf Katakana pertama: a, i, u, e, o',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' }, { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' }
        ]
    },
    {
        id: 'katakana-2',
        title: 'Katakana (カ行)',
        description: 'Huruf K-series: ka, ki, ku, ke, ko',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'カ', romaji: 'ka' }, { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' }, { char: 'ケ', romaji: 'ke' }, { char: 'コ', romaji: 'ko' }
        ]
    },
    {
        id: 'katakana-3',
        title: 'Katakana (サ行)',
        description: 'Huruf S-series: sa, shi, su, se, so',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' }, { char: 'ス', romaji: 'su' }, { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' }
        ]
    },
    {
        id: 'katakana-4',
        title: 'Katakana (タ行)',
        description: 'Huruf T-series: ta, chi, tsu, te, to',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'タ', romaji: 'ta' }, { char: 'チ', romaji: 'chi' }, { char: 'ツ', romaji: 'tsu' }, { char: 'テ', romaji: 'te' }, { char: 'ト', romaji: 'to' }
        ]
    },
    {
        id: 'katakana-5',
        title: 'Katakana (ナ行)',
        description: 'Huruf N-series: na, ni, nu, ne, no',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ナ', romaji: 'na' }, { char: 'ニ', romaji: 'ni' }, { char: 'ヌ', romaji: 'nu' }, { char: 'ネ', romaji: 'ne' }, { char: 'ノ', romaji: 'no' }
        ]
    },
    {
        id: 'katakana-6',
        title: 'Katakana (ハ行)',
        description: 'Huruf H-series: ha, hi, fu, he, ho',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ハ', romaji: 'ha' }, { char: 'ヒ', romaji: 'hi' }, { char: 'フ', romaji: 'fu' }, { char: 'ヘ', romaji: 'he' }, { char: 'ホ', romaji: 'ho' }
        ]
    },
    {
        id: 'katakana-7',
        title: 'Katakana (マ行)',
        description: 'Huruf M-series: ma, mi, mu, me, mo',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'マ', romaji: 'ma' }, { char: 'ミ', romaji: 'mi' }, { char: 'ム', romaji: 'mu' }, { char: 'メ', romaji: 'me' }, { char: 'モ', romaji: 'mo' }
        ]
    },
    {
        id: 'katakana-8',
        title: 'Katakana (ヤ行 & ラ行)',
        description: 'Huruf Y-series dan R-series',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ヤ', romaji: 'ya' }, { char: 'ユ', romaji: 'yu' }, { char: 'ヨ', romaji: 'yo' },
            { char: 'ラ', romaji: 'ra' }, { char: 'リ', romaji: 'ri' }, { char: 'ル', romaji: 'ru' }, { char: 'レ', romaji: 're' }, { char: 'ロ', romaji: 'ro' }
        ]
    },
    {
        id: 'katakana-9',
        title: 'Katakana (ワ行 & ン)',
        description: 'Huruf W-series dan N: wa, wo, n',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ワ', romaji: 'wa' }, { char: 'ヲ', romaji: 'wo' }, { char: 'ン', romaji: 'n' }
        ]
    },
    {
        id: 'katakana-10',
        title: 'Katakana (Dakuon & Handakuon)',
        description: 'Huruf turunan: G, Z, D, B, P series',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ガ', romaji: 'ga' }, { char: 'ギ', romaji: 'gi' }, { char: 'グ', romaji: 'gu' }, { char: 'ゲ', romaji: 'ge' }, { char: 'ゴ', romaji: 'go' },
            { char: 'ザ', romaji: 'za' }, { char: 'ジ', romaji: 'ji' }, { char: 'ズ', romaji: 'zu' }, { char: 'ゼ', romaji: 'ze' }, { char: 'ゾ', romaji: 'zo' },
            { char: 'ダ', romaji: 'da' }, { char: 'バ', romaji: 'ba' }, { char: 'パ', romaji: 'pa' }
        ]
    },
    {
        id: 'katakana-11',
        title: 'Katakana (Yoon)',
        description: 'Kombinasi huruf dengan ya, yu, yo kecil',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'キャ', romaji: 'kya' }, { char: 'キュ', romaji: 'kyu' }, { char: 'キョ', romaji: 'kyo' },
            { char: 'シャ', romaji: 'sha' }, { char: 'シュ', romaji: 'shu' }, { char: 'ショ', romaji: 'sho' },
            { char: 'チャ', romaji: 'cha' }, { char: 'チュ', romaji: 'chu' }, { char: 'チョ', romaji: 'cho' },
            { char: 'ギャ', romaji: 'gya' }, { char: 'ジャ', romaji: 'ja' }, { char: 'ビャ', romaji: 'bya' }, { char: 'ピャ', romaji: 'pya' }
        ]
    },
    {
        id: 'katakana-12',
        title: 'Katakana (Bunyi Asing - Bagian 1)',
        description: 'Kombinasi khusus untuk kata serapan (V, W, F series)',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ヴァ', romaji: 'va' }, { char: 'ヴィ', romaji: 'vi' }, { char: 'ヴ', romaji: 'vu' }, { char: 'ヴェ', romaji: 've' }, { char: 'ヴォ', romaji: 'vo' },
            { char: 'ウィ', romaji: 'wi' }, { char: 'ウェ', romaji: 'we' }, { char: 'ウォ', romaji: 'wo' },
            { char: 'ファ', romaji: 'fa' }, { char: 'フィ', romaji: 'fi' }, { char: 'フェ', romaji: 'fe' }, { char: 'フォ', romaji: 'fo' }
        ]
    },
    {
        id: 'katakana-13',
        title: 'Katakana (Bunyi Asing - Bagian 2)',
        description: 'Kombinasi khusus Ti, Di, She, Che, Je, dll',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ティ', romaji: 'ti' }, { char: 'ディ', romaji: 'di' }, { char: 'デュ', romaji: 'dyu' },
            { char: 'シェ', romaji: 'she' }, { char: 'ジェ', romaji: 'je' }, { char: 'チェ', romaji: 'che' },
            { char: 'ツァ', romaji: 'tsa' }, { char: 'ツェ', romaji: 'tse' }, { char: 'ツォ', romaji: 'tso' }
        ]
    },
    {
        id: 'katakana-14',
        title: 'Katakana (Sokuon & Choun)',
        description: 'Mengenal tsu kecil dan tanda bunyi panjang',
        icon: '🔠',
        type: 'katakana',
        completed: false,
        lastAccessed: null,
        characters: [
            { char: 'ッ', romaji: '(double cons)' },
            { char: 'ー', romaji: '(long vowel)' }
        ]
    },
    {
        id: 'grammar-desu',
        title: 'Grammar: です (desu)',
        description: 'Kopula dasar untuk kalimat sopan',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'です (desu) digunakan di akhir kalimat kata benda atau kata sifat untuk menunjukkan kesopanan dan menyatakan keadaan "adalah". Untuk negatif, gunakan ではありません (dewa arimasen).',
            examples: [
                { japanese: '私は学生です。', romaji: 'Watashi wa gakusei desu.', meaning: 'Saya adalah pelajar.' },
                { japanese: 'これは本ではありません。', romaji: 'Kore wa hon dewa arimasen.', meaning: 'Ini bukan buku.' },
                { japanese: '田中さんは先生です。', romaji: 'Tanaka-san wa sensei desu.', meaning: 'Sdr. Tanaka adalah guru.' }
            ]
        }
    },
    {
        id: 'grammar-particles-1',
        title: 'Partikel: は, も, か',
        description: 'Partikel dasar untuk topik, persamaan, dan pertanyaan',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'は (wa) menandai topik kalimat. も (mo) berarti "juga". か (ka) diletakkan di akhir kalimat untuk menjadikannya pertanyaan.',
            examples: [
                { japanese: '私はインドネシア人です。', romaji: 'Watashi wa Indonesia-jin desu.', meaning: 'Saya orang Indonesia.' },
                { japanese: 'マリアさんもインドネシア人です。', romaji: 'Maria-san mo Indonesia-jin desu.', meaning: 'Maria juga orang Indonesia.' },
                { japanese: 'あなたは学生ですか。', romaji: 'Anata wa gakusei desu ka.', meaning: 'Apakah kamu seorang pelajar?' }
            ]
        }
    },
    {
        id: 'grammar-no',
        title: 'Partikel: の (no)',
        description: 'Menunjukkan kepemilikan atau modifikasi kata benda',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'Partikel の (no) menghubungkan dua kata benda. Seringkali menunjukkan kepemilikan (seperti "punya" atau "\'s" dalam bahasa Inggris).',
            examples: [
                { japanese: '私の本です。', romaji: 'Watashi no hon desu.', meaning: 'Buku saya.' },
                { japanese: '先生の車。', romaji: 'Sensei no kuruma.', meaning: 'Mobil guru.' },
                { japanese: '日本語の学生。', romaji: 'Nihongo no gakusei.', meaning: 'Mahasiswa bahasa Jepang.' }
            ]
        }
    },
    {
        id: 'grammar-kosoado-1',
        title: 'Kata Tunjuk: これ, それ, あれ',
        description: 'Menunjuk benda berdasarkan posisi pembicara',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'これ (kore) = dekat pembicara. それ (sore) = dekat lawan bicara. あれ (are) = jauh dari keduanya. どれ (dore) = yang mana?',
            examples: [
                { japanese: 'これは何ですか。', romaji: 'Kore wa nan desu ka.', meaning: 'Ini apa?' },
                { japanese: 'それは私のペンです。', romaji: 'Sore wa watashi no pen desu.', meaning: 'Itu (dekat kamu) adalah pulpen saya.' },
                { japanese: 'あれは山です。', romaji: 'Are wa yama desu.', meaning: 'Itu (jauh) adalah gunung.' }
            ]
        }
    },
    {
        id: 'grammar-arimasu-imasu',
        title: 'Keberadaan: あります & います',
        description: 'Menyatakan keberadaan benda mati dan makhluk hidup',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'あります (arimasu) digunakan untuk benda mati/tumbuhan. います (imasu) digunakan untuk manusia/hewan.',
            examples: [
                { japanese: '机の上に本があります。', romaji: 'Tsukue no ue ni hon ga arimasu.', meaning: 'Ada buku di atas meja.' },
                { japanese: '庭に猫がいます。', romaji: 'Niwa ni neko ga imasu.', meaning: 'Ada kucing di taman.' },
                { japanese: '家族はどこにいますか。', romaji: 'Kazoku wa doko ni imasu ka.', meaning: 'Keluarga ada di mana?' }
            ]
        }
    },
    {
        id: 'grammar-masu-form',
        title: 'Kata Kerja: ～ます (Bentuk Sopan)',
        description: 'Konjugasi kata kerja bentuk dasar (masu-form)',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'Kata kerja bentuk ～ます (masu) menunjukkan kesopanan. Bentuk negatifnya adalah ～ません (masen). Lampau: ～ました (mashita).',
            examples: [
                { japanese: '毎日日本語を勉強します。', romaji: 'Mainichi nihongo wo benkyou shimasu.', meaning: 'Setiap hari belajar bahasa Jepang.' },
                { japanese: '朝ごはんを食べませんでした。', romaji: 'Asagohan wo tabemasen deshita.', meaning: 'Tadi pagi tidak makan sarapan.' },
                { japanese: '明日行きますか。', romaji: 'Ashita ikimasu ka.', meaning: 'Apakah besok akan pergi?' }
            ]
        }
    },
    {
        id: 'grammar-adjectives',
        title: 'Kata Sifat: い vs な',
        description: 'Mengenal dua jenis kata sifat dalam bahasa Jepang',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'I-Adjectives berakhiran "i" (misal: oishii). Na-Adjectives memerlukan "na" saat memodifikasi kata benda (misal: kirei na hana).',
            examples: [
                { japanese: 'このリンゴはおいしいです。', romaji: 'Kono ringo wa oishii desu.', meaning: 'Apel ini enak.' },
                { japanese: '静かな部屋。', romaji: 'Shizuka na heya.', meaning: 'Kamar yang tenang.' },
                { japanese: '昨日は暑かったです。', romaji: 'Kinou wa atsukatta desu.', meaning: 'Kemarin panas.' }
            ]
        }
    },
    {
        id: 'grammar-time-particles',
        title: 'Partikel Waktu: に, から, まで',
        description: 'Menunjukkan waktu spesifik, titik awal, dan titik akhir',
        icon: '📝',
        type: 'grammar',
        completed: false,
        lastAccessed: null,
        content: {
            explanation: 'に (ni) untuk waktu spesifik. から (kara) berarti "dari". まで (made) berarti "sampai".',
            examples: [
                { japanese: '七時に起きます。', romaji: 'Shichi-ji ni okimasu.', meaning: 'Bangun pada jam 7.' },
                { japanese: '九時から五時まで働きます。', romaji: 'Kuji kara goji made hatarakimasu.', meaning: 'Bekerja dari jam 9 sampai jam 5.' },
                { japanese: '学校はどこからですか。', romaji: 'Gakkou wa doko kara desu ka.', meaning: 'Sekolah (mulai) dari mana?' }
            ]
        }
    },
    {
        id: 'conversation-intro',
        title: 'Percakapan: Perkenalan',
        description: 'Dialog perkenalan diri dalam bahasa Jepang',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'はじめまして。', romaji: 'Hajimemashite.', meaning: 'Senang bertemu dengan Anda.' },
            { speaker: 'B', text: 'はじめまして。田中です。どうぞよろしく。', romaji: 'Hajimemashite. Tanaka desu. Douzo yoroshiku.', meaning: 'Senang bertemu dengan Anda. Saya Tanaka. Mohon bantuannya.' },
            { speaker: 'A', text: '私はアリです。インドネシアから来ました。', romaji: 'Watashi wa Ari desu. Indonesia kara kimashita.', meaning: 'Saya Ari. Saya datang dari Indonesia.' }
        ]
    },
    {
        id: 'conversation-shopping',
        title: 'Percakapan: Berbelanja',
        description: 'Cara bertanya harga dan membeli barang',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'すみません、これはいくらですか。', romaji: 'Sumimasen, kore wa ikura desu ka.', meaning: 'Permisi, ini harganya berapa?' },
            { speaker: 'B', text: 'それは三千円です。', romaji: 'Sore wa san-zen en desu.', meaning: 'Itu harganya 3000 yen.' },
            { speaker: 'A', text: 'じゃあ, これをください。', romaji: 'Jaa, kore wo kudasai.', meaning: 'Kalau begitu, tolong berikan saya yang ini.' }
        ]
    },
    {
        id: 'conversation-restaurant',
        title: 'Percakapan: Di Restoran',
        description: 'Memesan makanan dan minuman',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'いらっしゃいませ！何にしますか。', romaji: 'Irasshaimase! Nan ni shimasu ka.', meaning: 'Selamat datang! Mau pesan apa?' },
            { speaker: 'B', text: 'ラーメン一つと茶を二つお願いします。', romaji: 'Raamen hitotsu to ocha wo futatsu onegaishimasu.', meaning: 'Tolong Ramen satu dan teh dua.' },
            { speaker: 'A', text: 'かしこまりました。', romaji: 'Kashikomarimashita.', meaning: 'Baik, saya mengerti.' }
        ]
    },
    {
        id: 'conversation-directions',
        title: 'Percakapan: Bertanya Jalan',
        description: 'Cara bertanya lokasi tempat umum',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'すみません、駅はどこにありますか。', romaji: 'Sumimasen, eki wa doko ni arimasu ka.', meaning: 'Permisi, stasiun ada di mana?' },
            { speaker: 'B', text: '駅はあそこです。銀行の隣にあります。', romaji: 'Eki wa asoko desu. Ginkou no tonari ni arimasu.', meaning: 'Stasiun ada di sana. Ada di sebelah Bank.' },
            { speaker: 'A', text: 'ありがとうございます。', romaji: 'Arigatou gozaimasu.', meaning: 'Terima kasih banyak.' }
        ]
    },
    {
        id: 'conversation-family',
        title: 'Percakapan: Keluarga',
        description: 'Bertanya tentang anggota keluarga',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '何人家族ですか。', romaji: 'Nan-nin kazoku desu ka.', meaning: 'Ada berapa orang di keluargamu?' },
            { speaker: 'B', text: '五人家族です。父と母と兄が二人います。', romaji: 'Go-nin kazoku desu. Chichi to haha to ani ga futari imasu.', meaning: 'Keluarga saya 5 orang. Ada ayah, ibu, dan dua kakak laki-laki.' },
            { speaker: 'A', text: 'お姉さんはいますか。', romaji: 'Oneesan wa imasu ka.', meaning: 'Apakah punya kakak perempuan?' },
            { speaker: 'B', text: 'いいえ, いません。', romaji: 'Iie, imasen.', meaning: 'Tidak, tidak ada.' }
        ]
    },
    {
        id: 'conversation-time',
        title: 'Percakapan: Janji Temu',
        description: 'Bertanya waktu dan hari',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '今何時ですか。', romaji: 'Ima nan-ji desu ka.', meaning: 'Sekarang jam berapa?' },
            { speaker: 'B', text: '午後三時半です。', romaji: 'Gogo san-ji han desu.', meaning: 'Jam 3.30 sore.' },
            { speaker: 'A', text: '明日の会議は何時からですか。', romaji: 'Ashita no kaigi wa nan-ji kara desu ka.', meaning: 'Rapat besok jam berapa?' },
            { speaker: 'B', text: '朝九時からです。', romaji: 'Asa kuji kara desu.', meaning: 'Mulai jam 9 pagi.' }
        ]
    },
    {
        id: 'conversation-weather',
        title: 'Percakapan: Cuaca & Hobi',
        description: 'Basa-basi tentang cuaca dan hobi',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '今日はいい天気ですね。', romaji: 'Kyou wa ii tenki desu ne.', meaning: 'Hari ini cuacanya bagus ya.' },
            { speaker: 'B', text: 'そうですね。週末は何をしましたか。', romaji: 'Sou desu ne. Shuumatsu wa nani wo shimashita ka.', meaning: 'Benar. Akhir pekan kemarin kamu ngapain?' },
            { speaker: 'A', text: '友達とテニスをしました。楽しかったです。', romaji: 'Tomodachi to tenisu wo shimashita. Tanoshikatta desu.', meaning: 'Main tenis sama teman. Menyenangkan.' }
        ]
    },
    {
        id: 'conversation-transport',
        title: 'Percakapan: Naik Transportasi',
        description: 'Membeli tiket kereta dan bertanya rute',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'すみません、東京駅まで一枚ください。', romaji: 'Sumimasen, Tokyo-eki made ichimai kudasai.', meaning: 'Permisi, tolong satu tiket ke Stasiun Tokyo.' },
            { speaker: 'B', text: '片道ですか、往復ですか。', romaji: 'Katamichi desu ka, oufuku desu ka.', meaning: 'Sekali jalan atau pulang pergi?' },
            { speaker: 'A', text: '片道でお願いします。いくらですか。', romaji: 'Katamichi de onegaishimasu. Ikura desu ka.', meaning: 'Sekali jalan saja. Berapa harganya?' },
            { speaker: 'B', text: '五百八十円です。', romaji: 'Gohyaku hachijuu en desu.', meaning: 'Lima ratus delapan puluh yen.' },
            { speaker: 'A', text: '何番線ですか。', romaji: 'Nan-bansen desu ka.', meaning: 'Jalur nomor berapa?' },
            { speaker: 'B', text: '三番線です。あと五分で来ます。', romaji: 'San-bansen desu. Ato go-fun de kimasu.', meaning: 'Jalur tiga. Lima menit lagi datang.' }
        ]
    },
    {
        id: 'conversation-hotel',
        title: 'Percakapan: Check-in Hotel',
        description: 'Memesan kamar dan proses check-in di hotel',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'いらっしゃいませ。ご予約はございますか。', romaji: 'Irasshaimase. Go-yoyaku wa gozaimasu ka.', meaning: 'Selamat datang. Apakah Anda punya reservasi?' },
            { speaker: 'B', text: 'はい、山田という名前で予約しました。', romaji: 'Hai, Yamada to iu namae de yoyaku shimashita.', meaning: 'Ya, saya reservasi atas nama Yamada.' },
            { speaker: 'A', text: 'ありがとうございます。何泊のご予定ですか。', romaji: 'Arigatou gozaimasu. Nan-paku no go-yotei desu ka.', meaning: 'Terima kasih. Berencana menginap berapa malam?' },
            { speaker: 'B', text: '二泊三日です。朝食付きでお願いします。', romaji: 'Ni-haku mikka desu. Choushoku-tsuki de onegaishimasu.', meaning: 'Dua malam tiga hari. Tolong dengan sarapan.' },
            { speaker: 'A', text: 'かしこまりました。お部屋は三〇五号室です。', romaji: 'Kashikomarimashita. O-heya wa san-maru-go goushitsu desu.', meaning: 'Baik. Kamar Anda adalah nomor 305.' }
        ]
    },
    {
        id: 'conversation-hospital',
        title: 'Percakapan: Di Rumah Sakit',
        description: 'Mendaftar dan menjelaskan gejala penyakit',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'どうしましたか。', romaji: 'Dou shimashita ka.', meaning: 'Ada apa? / Kenapa?' },
            { speaker: 'B', text: '昨日から頭が痛くて、熱もあります。', romaji: 'Kinou kara atama ga itakute, netsu mo arimasu.', meaning: 'Sejak kemarin kepala saya sakit dan juga demam.' },
            { speaker: 'A', text: '熱は何度ありますか。', romaji: 'Netsu wa nan-do arimasu ka.', meaning: 'Demamnya berapa derajat?' },
            { speaker: 'B', text: '三十八度五分です。のども痛いです。', romaji: 'Sanjuu hachi do go-fun desu. Nodo mo itai desu.', meaning: '38,5 derajat. Tenggorokan juga sakit.' },
            { speaker: 'A', text: 'アレルギーはありますか。', romaji: 'Arerugii wa arimasu ka.', meaning: 'Apakah ada alergi?' },
            { speaker: 'B', text: 'いいえ、ありません。', romaji: 'Iie, arimasen.', meaning: 'Tidak ada.' }
        ]
    },
    {
        id: 'conversation-phone',
        title: 'Percakapan: Telepon',
        description: 'Percakapan melalui telepon dalam situasi formal',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'もしもし、田中商事でございます。', romaji: 'Moshi moshi, Tanaka Shouji de gozaimasu.', meaning: 'Halo, ini PT Tanaka.' },
            { speaker: 'B', text: 'あ、山田と申しますが、鈴木部長はいらっしゃいますか。', romaji: 'A, Yamada to moushimasu ga, Suzuki buchou wa irasshaimasu ka.', meaning: 'Ah, saya Yamada. Apakah Manajer Suzuki ada?' },
            { speaker: 'A', text: '少々お待ちください。', romaji: 'Shoushou o-machi kudasai.', meaning: 'Mohon tunggu sebentar.' },
            { speaker: 'B', text: 'はい、わかりました。', romaji: 'Hai, wakarimashita.', meaning: 'Baik, saya mengerti.' },
            { speaker: 'A', text: '申し訳ございません。ただいま席を外しております。', romaji: 'Moushiwake gozaimasen. Tadaima seki wo hazushite orimasu.', meaning: 'Mohon maaf. Beliau sedang tidak di tempat.' },
            { speaker: 'B', text: 'では、折り返しお電話いただけますか。', romaji: 'Dewa, orikaeshi o-denwa itadakemasu ka.', meaning: 'Kalau begitu, bisakah minta beliau menelepon balik?' }
        ]
    },
    {
        id: 'conversation-university',
        title: 'Percakapan: Di Kampus',
        description: 'Percakapan antar mahasiswa dan dengan dosen',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'ねえ、今日の授業何時から？', romaji: 'Nee, kyou no jugyou nan-ji kara?', meaning: 'Hei, kuliah hari ini mulai jam berapa?' },
            { speaker: 'B', text: '一時からだよ。もう宿題やった？', romaji: 'Ichi-ji kara da yo. Mou shukudai yatta?', meaning: 'Dari jam satu. Sudah ngerjain PR?' },
            { speaker: 'A', text: 'まだ全然。難しすぎる。', romaji: 'Mada zenzen. Muzukashisugiru.', meaning: 'Belum sama sekali. Susah banget.' },
            { speaker: 'B', text: '一緒にやろうか？図書館に行かない？', romaji: 'Issho ni yarou ka? Toshokan ni ikanai?', meaning: 'Mau ngerjain bareng? Ke perpustakaan yuk?' },
            { speaker: 'A', text: 'いいね！先生に質問もしたいし。', romaji: 'Ii ne! Sensei ni shitsumon mo shitai shi.', meaning: 'Boleh! Aku juga mau tanya ke dosen.' }
        ]
    },
    {
        id: 'conversation-job',
        title: 'Percakapan: Wawancara Kerja',
        description: 'Dialog saat wawancara kerja formal',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '本日はお時間をいただきありがとうございます。', romaji: 'Honjitsu wa o-jikan wo itadaki arigatou gozaimasu.', meaning: 'Terima kasih telah meluangkan waktu hari ini.' },
            { speaker: 'B', text: 'こちらこそ。では、自己紹介をお願いします。', romaji: 'Kochira koso. Dewa, jiko-shoukai wo onegaishimasu.', meaning: 'Sama-sama. Kalau begitu, silakan perkenalkan diri Anda.' },
            { speaker: 'A', text: 'はい。私はアリと申します。大学でコンピューターを専攻しました。', romaji: 'Hai. Watashi wa Ari to moushimasu. Daigaku de konpyuutaa wo senkou shimashita.', meaning: 'Baik. Nama saya Ari. Saya jurusan Komputer di universitas.' },
            { speaker: 'B', text: 'この仕事に応募した理由を教えてください。', romaji: 'Kono shigoto ni oubo shita riyuu wo oshiete kudasai.', meaning: 'Tolong ceritakan alasan Anda melamar pekerjaan ini.' },
            { speaker: 'A', text: '御社の技術力に魅力を感じ、ぜひ貢献したいと思いました。', romaji: 'Onsha no gijutsuryoku ni miryoku wo kanji, zehi kouken shitai to omoimashita.', meaning: 'Saya tertarik dengan kemampuan teknologi perusahaan Anda dan ingin berkontribusi.' }
        ]
    },
    {
        id: 'conversation-hobby',
        title: 'Percakapan: Hobi & Waktu Luang',
        description: 'Berbagi cerita tentang hobi dan kegiatan favorit',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '趣味は何ですか。', romaji: 'Shumi wa nan desu ka.', meaning: 'Apa hobi Anda?' },
            { speaker: 'B', text: '音楽を聴くことと、料理が好きです。あなたは？', romaji: 'Ongaku wo kiku koto to, ryouri ga suki desu. Anata wa?', meaning: 'Saya suka mendengarkan musik dan memasak. Kalau kamu?' },
            { speaker: 'A', text: '私はアニメを見たり、マンガを読んだりします。', romaji: 'Watashi wa anime wo mitari, manga wo yondari shimasu.', meaning: 'Saya nonton anime dan baca manga.' },
            { speaker: 'B', text: 'いいですね！好きなアニメは何ですか。', romaji: 'Ii desu ne! Suki na anime wa nan desu ka.', meaning: 'Bagus! Anime favorit kamu apa?' },
            { speaker: 'A', text: 'ワンピースが一番好きです。毎週見ています。', romaji: 'Wan Piisu ga ichiban suki desu. Maishuu mite imasu.', meaning: 'One Piece paling favorit. Nonton setiap minggu.' }
        ]
    },
    {
        id: 'conversation-asking-help',
        title: 'Percakapan: Meminta Bantuan',
        description: 'Cara meminta tolong dan mengucapkan terima kasih',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'すみません、ちょっとよろしいですか。', romaji: 'Sumimasen, chotto yoroshii desu ka.', meaning: 'Permisi, boleh ganggu sebentar?' },
            { speaker: 'B', text: 'はい、どうぞ。何かお手伝いできますか。', romaji: 'Hai, douzo. Nanika o-tetsudai dekimasu ka.', meaning: 'Ya, silakan. Ada yang bisa saya bantu?' },
            { speaker: 'A', text: 'この書類の書き方を教えていただけますか。', romaji: 'Kono shorui no kakikata wo oshiete itadakemasu ka.', meaning: 'Bisakah Anda mengajari cara mengisi formulir ini?' },
            { speaker: 'B', text: 'もちろんです。まずここに名前を書いてください。', romaji: 'Mochiron desu. Mazu koko ni namae wo kaite kudasai.', meaning: 'Tentu saja. Pertama, tulis nama di sini.' },
            { speaker: 'A', text: 'ありがとうございます。とても助かりました。', romaji: 'Arigatou gozaimasu. Totemo tasukarimashita.', meaning: 'Terima kasih banyak. Sangat membantu.' }
        ]
    },
    {
        id: 'conversation-bank',
        title: 'Percakapan: Di Bank',
        description: 'Membuka rekening dan transaksi di bank',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'いらっしゃいませ。本日はどのようなご用件でしょうか。', romaji: 'Irasshaimase. Honjitsu wa dono you na go-youken deshou ka.', meaning: 'Selamat datang. Ada keperluan apa hari ini?' },
            { speaker: 'B', text: '口座を開きたいのですが。', romaji: 'Kouza wo hirakitai no desu ga.', meaning: 'Saya ingin membuka rekening.' },
            { speaker: 'A', text: 'かしこまりました。身分証明書はお持ちですか。', romaji: 'Kashikomarimashita. Mibun shoumeisho wa o-mochi desu ka.', meaning: 'Baik. Apakah Anda membawa kartu identitas?' },
            { speaker: 'B', text: 'はい、パスポートがあります。', romaji: 'Hai, pasupooto ga arimasu.', meaning: 'Ya, saya punya paspor.' },
            { speaker: 'A', text: 'では、こちらの用紙にご記入ください。', romaji: 'Dewa, kochira no youshi ni go-kinyuu kudasai.', meaning: 'Kalau begitu, silakan isi formulir ini.' }
        ]
    },
    {
        id: 'conversation-pharmacy',
        title: 'Percakapan: Di Apotek',
        description: 'Membeli obat dan bertanya tentang dosis',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'いらっしゃいませ。', romaji: 'Irasshaimase.', meaning: 'Selamat datang.' },
            { speaker: 'B', text: '風邪薬をください。のどが痛くて、鼻水も出ます。', romaji: 'Kaze-gusuri wo kudasai. Nodo ga itakute, hanamizu mo demasu.', meaning: 'Tolong obat flu. Tenggorokan sakit dan hidung meler.' },
            { speaker: 'A', text: 'こちらの薬はいかがですか。一日三回、食後に飲んでください。', romaji: 'Kochira no kusuri wa ikaga desu ka. Ichinichi san-kai, shokugo ni nonde kudasai.', meaning: 'Bagaimana dengan obat ini? Minum tiga kali sehari, setelah makan.' },
            { speaker: 'B', text: 'わかりました。何日分ありますか。', romaji: 'Wakarimashita. Nan-nichi-bun arimasu ka.', meaning: 'Mengerti. Untuk berapa hari?' },
            { speaker: 'A', text: '五日分です。改善しない場合は病院へ行ってください。', romaji: 'Itsuka-bun desu. Kaizen shinai baai wa byouin e itte kudasai.', meaning: 'Untuk lima hari. Jika tidak membaik, pergi ke rumah sakit.' }
        ]
    },
    {
        id: 'conversation-classroom',
        title: 'Percakapan: Di Kelas Bahasa Jepang',
        description: 'Interaksi umum di dalam kelas bahasa Jepang',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'Sensei', text: 'では、始めましょう。教科書の十ページを開いてください。', romaji: 'Dewa, hajimemashou. Kyoukasho no juu peeji wo hiraite kudasai.', meaning: 'Baiklah, mari mulai. Buka buku halaman 10.' },
            { speaker: 'A', text: '先生、すみません。もう一度言っていただけますか。', romaji: 'Sensei, sumimasen. Mou ichido itte itadakemasu ka.', meaning: 'Sensei, maaf. Bisakah Anda mengatakannya sekali lagi?' },
            { speaker: 'Sensei', text: 'もちろん。ゆっくり言います。', romaji: 'Mochiron. Yukkuri iimasu.', meaning: 'Tentu. Saya akan bicara pelan-pelan.' },
            { speaker: 'B', text: '先生、この言葉の意味は何ですか。', romaji: 'Sensei, kono kotoba no imi wa nan desu ka.', meaning: 'Sensei, apa arti kata ini?' },
            { speaker: 'Sensei', text: 'いい質問ですね。辞書で調べてみましょう。', romaji: 'Ii shitsumon desu ne. Jisho de shirabete mimashou.', meaning: 'Pertanyaan bagus. Mari kita cari di kamus.' }
        ]
    },
    {
        id: 'conversation-farewell',
        title: 'Percakapan: Perpisahan & Pamit',
        description: 'Cara berpamitan dalam berbagai situasi',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'そろそろ失礼します。', romaji: 'Sorosoro shitsurei shimasu.', meaning: 'Saya permisi dulu.' },
            { speaker: 'B', text: 'もう帰るんですか。まだ早いですよ。', romaji: 'Mou kaeru n desu ka. Mada hayai desu yo.', meaning: 'Sudah mau pulang? Masih awal lho.' },
            { speaker: 'A', text: 'ええ、明日早いので。今日はありがとうございました。', romaji: 'Ee, ashita hayai node. Kyou wa arigatou gozaimashita.', meaning: 'Iya, besok pagi-pagi. Terima kasih untuk hari ini.' },
            { speaker: 'B', text: 'こちらこそ。気をつけて帰ってください。', romaji: 'Kochira koso. Ki wo tsukete kaette kudasai.', meaning: 'Sama-sama. Hati-hati di jalan.' },
            { speaker: 'A', text: 'はい、ありがとう。またね！', romaji: 'Hai, arigatou. Mata ne!', meaning: 'Iya, terima kasih. Sampai jumpa!' }
        ]
    },
    {
        id: 'conversation-compliment',
        title: 'Percakapan: Memuji & Merespons Pujian',
        description: 'Cara memberi dan menerima pujian dalam bahasa Jepang',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '日本語がとても上手ですね！', romaji: 'Nihongo ga totemo jouzu desu ne!', meaning: 'Bahasa Jepang Anda sangat bagus!' },
            { speaker: 'B', text: 'いいえ、まだまだです。もっと勉強しないといけません。', romaji: 'Iie, madamada desu. Motto benkyou shinai to ikemasen.', meaning: 'Tidak, masih jauh. Saya harus belajar lebih banyak lagi.' },
            { speaker: 'A', text: '謙虚ですね。どのくらい勉強しましたか。', romaji: 'Kenkyo desu ne. Dono kurai benkyou shimashita ka.', meaning: 'Anda rendah hati. Sudah belajar berapa lama?' },
            { speaker: 'B', text: '一年ぐらいです。毎日少しずつ練習しています。', romaji: 'Ichi-nen gurai desu. Mainichi sukoshi zutsu renshuu shite imasu.', meaning: 'Sekitar satu tahun. Setiap hari latihan sedikit-sedikit.' },
            { speaker: 'A', text: 'すごい！継続は力なりですね。', romaji: 'Sugoi! Keizoku wa chikara nari desu ne.', meaning: 'Luar biasa! Konsistensi adalah kekuatan ya.' }
        ]
    },
    {
        id: 'conversation-lost',
        title: 'Percakapan: Tersesat & Minta Bantuan',
        description: 'Cara meminta bantuan saat tersesat di tempat asing',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: 'すみません、道に迷ってしまいました。', romaji: 'Sumimasen, michi ni mayotte shimaimashita.', meaning: 'Permisi, saya tersesat.' },
            { speaker: 'B', text: 'どちらへ行きたいですか。', romaji: 'Dochira e ikitai desu ka.', meaning: 'Mau pergi ke mana?' },
            { speaker: 'A', text: '渋谷駅に行きたいのですが、この地図で教えていただけますか。', romaji: 'Shibuya-eki ni ikitai no desu ga, kono chizu de oshiete itadakemasu ka.', meaning: 'Saya ingin ke Stasiun Shibuya, bisakah tunjukkan di peta ini?' },
            { speaker: 'B', text: 'ああ、ここから歩いて十分ぐらいです。まっすぐ行って、信号を左に曲がってください。', romaji: 'Aa, koko kara aruite juppun gurai desu. Massugu itte, shingou wo hidari ni magatte kudasai.', meaning: 'Oh, sekitar 10 menit jalan kaki dari sini. Jalan lurus, lalu belok kiri di lampu merah.' },
            { speaker: 'A', text: 'ありがとうございます。本当に助かりました。', romaji: 'Arigatou gozaimasu. Hontou ni tasukarimashita.', meaning: 'Terima kasih. Benar-benar sangat membantu.' }
        ]
    },
    {
        id: 'conversation-invitation',
        title: 'Percakapan: Mengundang & Menolak',
        description: 'Cara mengundang seseorang dan menolak dengan sopan',
        icon: '💬',
        type: 'conversation',
        completed: false,
        lastAccessed: null,
        dialogue: [
            { speaker: 'A', text: '今週末、一緒に映画を見に行きませんか。', romaji: 'Konshuumatsu, issho ni eiga wo mi ni ikimasen ka.', meaning: 'Akhir pekan ini, mau nonton film bareng tidak?' },
            { speaker: 'B', text: 'いいですね！何の映画ですか。', romaji: 'Ii desu ne! Nan no eiga desu ka.', meaning: 'Boleh! Film apa?' },
            { speaker: 'A', text: '新しいアクション映画です。土曜日の午後三時はどうですか。', romaji: 'Atarashii akushon eiga desu. Doyoubi no gogo san-ji wa dou desu ka.', meaning: 'Film aksi baru. Bagaimana Sabtu jam 3 sore?' },
            { speaker: 'B', text: 'ちょっと待ってください。土曜日は先約があって…。', romaji: 'Chotto matte kudasai. Doyoubi wa sen-yaku ga atte...', meaning: 'Tunggu sebentar. Sabtu sudah ada janji sebelumnya...' },
            { speaker: 'A', text: 'そうですか。じゃあ、日曜日はどうですか。', romaji: 'Sou desu ka. Jaa, nichiyoubi wa dou desu ka.', meaning: 'Begitu ya. Kalau Minggu bagaimana?' },
            { speaker: 'B', text: '日曜日なら大丈夫です！楽しみにしています。', romaji: 'Nichiyoubi nara daijoubu desu! Tanoshimi ni shite imasu.', meaning: 'Kalau Minggu tidak apa-apa! Saya nantikan.' }
        ]
    }
];

const SampleVocabulary = [
    // Greetings
    { word: 'こんにちは', romaji: 'konnichiwa', meaning: 'Halo / Selamat siang', category: 'greetings', learned: false },
    { word: 'おはよう', romaji: 'ohayou', meaning: 'Selamat pagi', category: 'greetings', learned: false },
    { word: 'こんばんは', romaji: 'konbanwa', meaning: 'Selamat malam', category: 'greetings', learned: false },
    { word: 'さようなら', romaji: 'sayounara', meaning: 'Selamat tinggal', category: 'greetings', learned: false },
    { word: 'ありがとう', romaji: 'arigatou', meaning: 'Terima kasih', category: 'greetings', learned: false },
    { word: 'すみません', romaji: 'sumimasen', meaning: 'Permisi / Maaf', category: 'greetings', learned: false },
    { word: 'はじめまして', romaji: 'hajimemashite', meaning: 'Perkenalkan (pertama kali)', category: 'greetings', learned: false },

    // People 
    { word: '私', romaji: 'watashi', meaning: 'Saya', category: 'people', learned: false },
    { word: 'あなた', romaji: 'anata', meaning: 'Kamu', category: 'people', learned: false },
    { word: '学生', romaji: 'gakusei', meaning: 'Pelajar / Mahasiswa', category: 'people', learned: false },
    { word: '先生', romaji: 'sensei', meaning: 'Guru / Dosen', category: 'people', learned: false },
    { word: '友達', romaji: 'tomodachi', meaning: 'Teman', category: 'people', learned: false },
    { word: '家族', romaji: 'kazoku', meaning: 'Keluarga', category: 'people', learned: false },

    // Objects
    { word: '本', romaji: 'hon', meaning: 'Buku', category: 'objects', learned: false },
    { word: '車', romaji: 'kuruma', meaning: 'Mobil', category: 'objects', learned: false },
    { word: '時計', romaji: 'tokei', meaning: 'Jam', category: 'objects', learned: false },
    { word: '電話', romaji: 'denwa', meaning: 'Telepon', category: 'objects', learned: false },
    { word: '鞄', romaji: 'kaban', meaning: 'Tas', category: 'objects', learned: false },
    { word: '靴', romaji: 'kutsu', meaning: 'Sepatu', category: 'objects', learned: false },
    { word: '傘', romaji: 'kasa', meaning: 'Payung', category: 'objects', learned: false },

    // Verbs
    { word: '食べる', romaji: 'taberu', meaning: 'Makan', category: 'verbs', learned: false },
    { word: '飲む', romaji: 'nomu', meaning: 'Minum', category: 'verbs', learned: false },
    { word: '寝る', romaji: 'neru', meaning: 'Tidur', category: 'verbs', learned: false },
    { word: '起きる', romaji: 'okiru', meaning: 'Bangun', category: 'verbs', learned: false },
    { word: '行く', romaji: 'iku', meaning: 'Pergi', category: 'verbs', learned: false },
    { word: '来る', romaji: 'kuru', meaning: 'Datang', category: 'verbs', learned: false },
    { word: '帰る', romaji: 'kaeru', meaning: 'Pulang', category: 'verbs', learned: false },
    { word: '話す', romaji: 'hanasu', meaning: 'Berbicara', category: 'verbs', learned: false },
    { word: '聞く', romaji: 'kiku', meaning: 'Mendengar / Bertanya', category: 'verbs', learned: false },
    { word: '読む', romaji: 'yomu', meaning: 'Membaca', category: 'verbs', learned: false },
    { word: '書く', romaji: 'kaku', meaning: 'Menulis', category: 'verbs', learned: false },

    // Adjectives
    { word: '大きい', romaji: 'ookii', meaning: 'Besar', category: 'adjectives', learned: false },
    { word: '小さい', romaji: 'chiisai', meaning: 'Kecil', category: 'adjectives', learned: false },
    { word: '高い', romaji: 'takai', meaning: 'Tinggi / Mahal', category: 'adjectives', learned: false },
    { word: '安い', romaji: 'yasui', meaning: 'Murah', category: 'adjectives', learned: false },
    { word: '新しい', romaji: 'atarashii', meaning: 'Baru', category: 'adjectives', learned: false },
    { word: '古い', romaji: 'furui', meaning: 'Lama / Tua', category: 'adjectives', learned: false },
    { word: '暑い', romaji: 'atsui', meaning: 'Panas', category: 'adjectives', learned: false },
    { word: '寒い', romaji: 'samui', meaning: 'Dingin', category: 'adjectives', learned: false },
    { word: '綺麗', romaji: 'kirei', meaning: 'Cantik / Bersih', category: 'adjectives', learned: false },
    { word: '静か', romaji: 'shizuka', meaning: 'Tenang / Sepi', category: 'adjectives', learned: false },

    // Places
    { word: '学校', romaji: 'gakkou', meaning: 'Sekolah', category: 'places', learned: false },
    { word: '大学', romaji: 'daigaku', meaning: 'Universitas', category: 'places', learned: false },
    { word: '駅', romaji: 'eki', meaning: 'Stasiun', category: 'places', learned: false },
    { word: '病院', romaji: 'byouin', meaning: 'Rumah Sakit', category: 'places', learned: false },
    { word: '銀行', romaji: 'ginkou', meaning: 'Bank', category: 'places', learned: false },
    { word: '公園', romaji: 'kouen', meaning: 'Taman', category: 'places', learned: false },
    { word: '家', romaji: 'uchi', meaning: 'Rumah', category: 'places', learned: false },
    { word: '部屋', romaji: 'heya', meaning: 'Kamar', category: 'places', learned: false },

    // Food & Drink
    { word: '水', romaji: 'mizu', meaning: 'Air', category: 'objects', learned: false },
    { word: '御飯', romaji: 'gohan', meaning: 'Nasi / Makanan', category: 'objects', learned: false },
    { word: 'お茶', romaji: 'ocha', meaning: 'Teh', category: 'objects', learned: false },
    { word: '魚', romaji: 'sakana', meaning: 'Ikan', category: 'objects', learned: false },
    { word: '肉', romaji: 'niku', meaning: 'Daging', category: 'objects', learned: false },
    { word: '野菜', romaji: 'yasai', meaning: 'Sayuran', category: 'objects', learned: false },

    // Numbers
    { word: '一', romaji: 'ichi', meaning: 'Satu (1)', category: 'numbers', learned: false },
    { word: '二', romaji: 'ni', meaning: 'Dua (2)', category: 'numbers', learned: false },
    { word: '三', romaji: 'san', meaning: 'Tiga (3)', category: 'numbers', learned: false },
    { word: '四', romaji: 'shi / yon', meaning: 'Empat (4)', category: 'numbers', learned: false },
    { word: '五', romaji: 'go', meaning: 'Lima (5)', category: 'numbers', learned: false },
    { word: '六', romaji: 'roku', meaning: 'Enam (6)', category: 'numbers', learned: false },
    { word: '七', romaji: 'shichi / nana', meaning: 'Tujuh (7)', category: 'numbers', learned: false },
    { word: '八', romaji: 'hachi', meaning: 'Delapan (8)', category: 'numbers', learned: false },
    { word: '九', romaji: 'kyuu', meaning: 'Sembilan (9)', category: 'numbers', learned: false },
    { word: '十', romaji: 'juu', meaning: 'Sepuluh (10)', category: 'numbers', learned: false },
    { word: '百', romaji: 'hyaku', meaning: 'Seratus (100)', category: 'numbers', learned: false },
    { word: '千', romaji: 'sen', meaning: 'Seribu (1000)', category: 'numbers', learned: false },
    { word: '万', romaji: 'man', meaning: 'Sepuluh Ribu (10.000)', category: 'numbers', learned: false },

    // Time & Days
    { word: '今日', romaji: 'kyou', meaning: 'Hari ini', category: 'time', learned: false },
    { word: '明日', romaji: 'ashita', meaning: 'Besok', category: 'time', learned: false },
    { word: '昨日', romaji: 'kinou', meaning: 'Kemarin', category: 'time', learned: false },
    { word: '今', romaji: 'ima', meaning: 'Sekarang', category: 'time', learned: false },
    { word: '毎日', romaji: 'mainichi', meaning: 'Setiap hari', category: 'time', learned: false },
    { word: '週', romaji: 'shuu', meaning: 'Minggu', category: 'time', learned: false },
    { word: '月', romaji: 'tsuki / gatsu', meaning: 'Bulan', category: 'time', learned: false },
    { word: '年', romaji: 'toshi / nen', meaning: 'Tahun', category: 'time', learned: false },
    { word: '月曜日', romaji: 'getsuyoubi', meaning: 'Senin', category: 'time', learned: false },
    { word: '火曜日', romaji: 'kayoubi', meaning: 'Selasa', category: 'time', learned: false },
    { word: '水曜日', romaji: 'suiyoubi', meaning: 'Rabu', category: 'time', learned: false },
    { word: '木曜日', romaji: 'mokuyoubi', meaning: 'Kamis', category: 'time', learned: false },
    { word: '金曜日', romaji: 'kinyoubi', meaning: 'Jumat', category: 'time', learned: false },
    { word: '土曜日', romaji: 'doyoubi', meaning: 'Sabtu', category: 'time', learned: false },
    { word: '日曜日', romaji: 'nichiyoubi', meaning: 'Minggu', category: 'time', learned: false },

    // Weather & Seasons
    { word: '春', romaji: 'haru', meaning: 'Musim Semi', category: 'weather', learned: false },
    { word: '夏', romaji: 'natsu', meaning: 'Musim Panas', category: 'weather', learned: false },
    { word: '秋', romaji: 'aki', meaning: 'Musim Gugur', category: 'weather', learned: false },
    { word: '冬', romaji: 'fuyu', meaning: 'Musim Dingin', category: 'weather', learned: false },
    { word: '雨', romaji: 'ame', meaning: 'Hujan', category: 'weather', learned: false },
    { word: '雪', romaji: 'yuki', meaning: 'Salju', category: 'weather', learned: false },
    { word: '方', romaji: 'kaze', meaning: 'Angin', category: 'weather', learned: false },
    { word: '晴れ', romaji: 'hare', meaning: 'Cerah', category: 'weather', learned: false },
    { word: '雲', romaji: 'kumo', meaning: 'Awan', category: 'weather', learned: false },

    // Body Parts
    { word: '目', romaji: 'me', meaning: 'Mata', category: 'body', learned: false },
    { word: '耳', romaji: 'mimi', meaning: 'Telinga', category: 'body', learned: false },
    { word: '口', romaji: 'kuchi', meaning: 'Mulut', category: 'body', learned: false },
    { word: '鼻', romaji: 'hana', meaning: 'Hidung', category: 'body', learned: false },
    { word: '手', romaji: 'te', meaning: 'Tangan', category: 'body', learned: false },
    { word: '足', romaji: 'ashi', meaning: 'Kaki', category: 'body', learned: false },
    { word: '髪', romaji: 'kami', meaning: 'Rambut', category: 'body', learned: false },

    // Animals
    { word: '犬', romaji: 'inu', meaning: 'Anjing', category: 'animals', learned: false },
    { word: '猫', romaji: 'neko', meaning: 'Kucing', category: 'animals', learned: false },
    { word: '鳥', romaji: 'tori', meaning: 'Burung', category: 'animals', learned: false },
    { word: '魚', romaji: 'sakana', meaning: 'Ikan', category: 'animals', learned: false },
    { word: '馬', romaji: 'uma', meaning: 'Kuda', category: 'animals', learned: false },
    { word: '牛', romaji: 'ushi', meaning: 'Sapi', category: 'animals', learned: false },

    // Colors
    { word: '赤', romaji: 'aka', meaning: 'Merah', category: 'colors', learned: false },
    { word: '青', romaji: 'ao', meaning: 'Biru', category: 'colors', learned: false },
    { word: '緑', romaji: 'midori', meaning: 'Hijau', category: 'colors', learned: false },
    { word: '黄', romaji: 'kiiro', meaning: 'Kuning', category: 'colors', learned: false },
    { word: '黒', romaji: 'kuro', meaning: 'Hitam', category: 'colors', learned: false },
    { word: '白', romaji: 'shiro', meaning: 'Putih', category: 'colors', learned: false }
];

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    loadTheme();
    checkAuth();
    registerServiceWorker();
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('Offline mode active (PWA)'))
            .catch(err => console.log('PWA Error:', err));
    }
}

// ===== Authentication =====
function checkAuth() {
    const savedUser = localStorage.getItem('learnjapango-current-user');

    if (savedUser) {
        AppState.currentUser = savedUser;
        loadUserData();
        showMainApp();
    } else {
        showLoginScreen();
    }
}

function showLoginScreen() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';

    // Login form handler
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    document.getElementById('password').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });
}

function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('loginError');

    // 1. Check in localStorage first (for existing/updated users)
    let authenticatedUser = null;
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('learnjapango-data-')) {
            try {
                const data = JSON.parse(localStorage.getItem(key));
                if (data.username === username && data.password === password) {
                    authenticatedUser = { username: data.username, name: data.name, password: data.password };
                    break;
                }
            } catch (e) { }
        }
    }

    // 2. Fallback to APP_CONFIG
    if (!authenticatedUser) {
        authenticatedUser = APP_CONFIG.users.find(u => u.username === username && u.password === password);
    }

    if (authenticatedUser) {
        // Success
        AppState.currentUser = authenticatedUser.username;
        localStorage.setItem('learnjapango-current-user', authenticatedUser.username);

        // Load or create user data
        let userDataStr = localStorage.getItem(`learnjapango-data-${authenticatedUser.username}`);
        if (!userDataStr) {
            // First time login
            const userData = createUserData(authenticatedUser.username, authenticatedUser.name, authenticatedUser.password);
            userData.lessons = SampleLessons;
            userData.vocabulary = SampleVocabulary;
            saveUserData(userData);
        }

        loadUserData();
        showMainApp();
    } else {
        // Error
        errorEl.textContent = '❌ Username atau password salah!';
        errorEl.classList.add('show');

        setTimeout(() => {
            errorEl.classList.remove('show');
        }, 3000);
    }
}

function loadUserData() {
    const username = AppState.currentUser;
    const savedData = localStorage.getItem(`learnjapango-data-${username}`);

    if (savedData) {
        AppState.userData = JSON.parse(savedData);

        // Update last login
        AppState.userData.lastLogin = new Date().toISOString();

        // Check and update streak
        updateStreak();

        // Reset daily progress if new day
        checkDailyReset();

        saveUserData();
    }
}

function saveUserData(data = null) {
    const dataToSave = data || AppState.userData;
    const username = AppState.currentUser;
    localStorage.setItem(`learnjapango-data-${username}`, JSON.stringify(dataToSave));
}

function updateStreak() {
    const today = new Date().toDateString();
    const lastStudy = AppState.userData.lastStudyDate;

    if (lastStudy) {
        const lastDate = new Date(lastStudy);
        const todayDate = new Date(today);
        const diffTime = Math.abs(todayDate - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            AppState.userData.streak++;
        } else if (diffDays > 1) {
            AppState.userData.streak = 0;
        }
    }

    AppState.userData.lastStudyDate = today;
}

function checkDailyReset() {
    const today = new Date().toDateString();

    if (AppState.userData.dailyProgress.date !== today) {
        AppState.userData.dailyProgress = {
            vocab: 0,
            write: 0,
            quiz: 0,
            flashcard: 0,
            date: today
        };
        AppState.userData.stats.todayStudyTime = 0;
    }
}

function showMainApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';

    initializeMainApp();
    loadDashboard();
}

// ===== Main App Initialization =====
function initializeMainApp() {
    // Set user name
    document.getElementById('userName').textContent = AppState.userData.name;
    document.getElementById('welcomeName').textContent = AppState.userData.name;

    // Navigation
    initializeNavigation();

    // Theme toggle
    initializeTheme();

    // Profile dropdown
    initializeProfileMenu();

    // Modals
    initializeModals();

    // Practice Listeners
    initializePracticeListeners();

    // AI Chat Helper
    initAIChat();

    // New Practice Modes
    initAdditionalPractice();

    // Update Header Level
    updateHeaderLevel();

    // Auto-save every 30 seconds
    setInterval(saveUserData, 30000);
}

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const profileDropdown = document.getElementById('profileDropdown');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateToPage(page);

            // Close mobile menu if active
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');

            // Close profile dropdown
            if (profileDropdown) profileDropdown.classList.remove('show');
        });
    });

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

function navigateToPage(pageName) {
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });

    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(`${pageName}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
        AppState.currentPage = pageName;

        // Load page content
        switch (pageName) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'lessons':
                loadLessons();
                break;
            case 'vocabulary':
                loadVocabulary();
                break;
            case 'practice':
                loadPractice();
                break;
            case 'profile':
                renderProfile();
                break;
            case 'help-center':
                initAIChat();
                break;
            case 'history':
                loadHistory();
                break;
        }
    }
}

// ===== Theme =====
function loadTheme() {
    const savedTheme = localStorage.getItem('learnjapango-theme') || 'light';
    AppState.theme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-icon');

    // Set initial icon
    themeIcon.textContent = AppState.theme === 'light' ? '🌙' : '☀️';

    themeToggle.addEventListener('click', () => {
        AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', AppState.theme);
        themeIcon.textContent = AppState.theme === 'light' ? '🌙' : '☀️';
        localStorage.setItem('learnjapango-theme', AppState.theme);

        showToast('success', `Mode ${AppState.theme === 'dark' ? 'Gelap' : 'Terang'} diaktifkan`);
    });
}

// ===== Profile Menu =====
function initializeProfileMenu() {
    const profileBtn = document.getElementById('userProfileBtn');
    const dropdown = document.getElementById('profileDropdown');

    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => {
        dropdown.classList.remove('show');
    });

    // Settings
    document.getElementById('settingsBtn').addEventListener('click', () => {
        openSettings();
        dropdown.classList.remove('show');
    });


    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        logout();
    });

    // Profile Account Form
    document.getElementById('profileAccountForm').addEventListener('submit', (e) => {
        e.preventDefault();
        updateAccountSettings();
    });

    // Profile Page Link
    document.getElementById('navProfileBtn').addEventListener('click', () => {
        navigateToPage('profile');
        dropdown.classList.remove('show');
    });
}

function logout() {
    if (confirm('Yakin ingin keluar?')) {
        localStorage.removeItem('learnjapango-current-user');
        location.reload();
    }
}

// ===== Dashboard =====
function loadDashboard() {
    updateDailyProgress();
    updateQuickStats();
    loadRecentLessons();
    loadDashboardBookmarks();
}

function updateDailyProgress() {
    const progress = AppState.userData.dailyProgress;
    const targets = AppState.userData.targets;

    // Update values
    document.getElementById('vocabProgress').textContent = progress.vocab;
    document.getElementById('vocabTarget').textContent = targets.vocab;
    document.getElementById('writeProgress').textContent = progress.write;
    document.getElementById('writeTarget').textContent = targets.write;
    document.getElementById('quizProgress').textContent = progress.quiz;
    document.getElementById('quizTarget').textContent = targets.quiz;
    document.getElementById('flashcardProgress').textContent = progress.flashcard;
    document.getElementById('flashcardTarget').textContent = targets.flashcard;

    // Calculate percentage
    const total = (targets.vocab || 0) + (targets.write || 0) + (targets.quiz || 0) + (targets.flashcard || 0);
    const completed = (progress.vocab || 0) + (progress.write || 0) + (progress.quiz || 0) + (progress.flashcard || 0);
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Update circular progress
    const percentEl = document.getElementById('progressPercent');
    if (percentEl) {
        percentEl.textContent = `${percentage}%`;
    }

    const circle = document.getElementById('progressCircle');
    if (circle) {
        const circumference = 339.292;
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
    }

    // Update streak
    const streakEl = document.getElementById('streakDays');
    if (streakEl) streakEl.textContent = AppState.userData.streak;

    const studyTimeEl = document.getElementById('todayStudyTime');
    if (studyTimeEl) studyTimeEl.textContent = AppState.userData.stats.todayStudyTime;
}

function updateQuickStats() {
    const stats = AppState.userData.stats;

    document.getElementById('totalVocab').textContent = stats.totalVocab;
    document.getElementById('completedLessons').textContent = stats.completedLessons;
    document.getElementById('avgQuizScore').textContent = `${stats.avgQuizScore}%`;
    document.getElementById('totalStudyTime').textContent = `${Math.floor(stats.totalStudyTime / 60)}h`;
}

function loadRecentLessons() {
    const recentLessons = AppState.userData.lessons
        .filter(l => l.lastAccessed)
        .sort((a, b) => new Date(b.lastAccessed) - new Date(a.lastAccessed))
        .slice(0, 3);

    const container = document.getElementById('recentLessons');

    if (recentLessons.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">Belum ada materi yang dipelajari. Mulai belajar sekarang!</p>';
        return;
    }

    container.innerHTML = recentLessons.map(lesson => `
        <div class="lesson-card" onclick="openLesson('${lesson.id}')">
            <div class="lesson-header">
                <div class="lesson-icon">${lesson.icon}</div>
                <div class="lesson-status ${lesson.completed ? 'completed' : ''}">${lesson.completed ? '✓ Selesai' : 'Berlangsung'}</div>
            </div>
            <h3 class="lesson-title">${lesson.title}</h3>
            <p class="lesson-description">${lesson.description}</p>
        </div>
    `).join('');
}

function loadDashboardBookmarks() {
    const bookmarks = AppState.userData.bookmarks.slice(0, 4);
    const container = document.getElementById('dashboardBookmarks');

    if (bookmarks.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1/-1; text-align: center;">Belum ada bookmark</p>';
        return;
    }

    container.innerHTML = bookmarks.map(b => `
        <div class="lesson-card" onclick="openLesson('${b.id}')">
            <div class="lesson-icon">${b.icon}</div>
            <h4>${b.title}</h4>
        </div>
    `).join('');
}

// ===== Lessons =====
function loadLessons() {
    const container = document.getElementById('lessonsGrid');
    const lessons = AppState.userData.lessons;

    container.innerHTML = lessons.map(lesson => {
        const isBookmarked = AppState.userData.bookmarks.some(b => b.id === lesson.id);
        return `
            <div class="lesson-card" onclick="openLesson('${lesson.id}')">
                <div class="lesson-header">
                    <div class="lesson-icon">${lesson.icon}</div>
                    <div class="lesson-actions">
                        <button class="btn-bookmark ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmark('${lesson.id}')">
                            ${isBookmarked ? '🔖' : '📑'}
                        </button>
                        <div class="lesson-status ${lesson.completed ? 'completed' : ''}">${lesson.completed ? '✓ Selesai' : 'Belum'}</div>
                    </div>
                </div>
                <h3 class="lesson-title">${lesson.title}</h3>
                <p class="lesson-description">${lesson.description}</p>
            </div>
        `;
    }).join('');

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const type = btn.dataset.type;
            filterLessons(type);
        });
    });
}

function filterLessons(type) {
    const lessons = type === 'all'
        ? AppState.userData.lessons
        : AppState.userData.lessons.filter(l => l.type === type);

    const container = document.getElementById('lessonsGrid');
    container.innerHTML = lessons.map(lesson => {
        const isBookmarked = AppState.userData.bookmarks.some(b => b.id === lesson.id);
        return `
            <div class="lesson-card" onclick="openLesson('${lesson.id}')">
                <div class="lesson-header">
                    <div class="lesson-icon">${lesson.icon}</div>
                    <div class="lesson-actions">
                        <button class="btn-bookmark ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmark('${lesson.id}')">
                            ${isBookmarked ? '🔖' : '📑'}
                        </button>
                        <div class="lesson-status ${lesson.completed ? 'completed' : ''}">${lesson.completed ? '✓ Selesai' : 'Belum'}</div>
                    </div>
                </div>
                <h3 class="lesson-title">${lesson.title}</h3>
                <p class="lesson-description">${lesson.description}</p>
            </div>
        `;
    }).join('');
}

function openLesson(lessonId) {
    const lesson = AppState.userData.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    const isBookmarked = AppState.userData.bookmarks.some(b => b.id === lessonId);

    // Update last accessed
    lesson.lastAccessed = new Date().toISOString();

    // Add to history
    addToHistory('lesson', lesson.title, `Membuka materi: ${lesson.title}`);

    const modal = document.getElementById('lessonModal');
    const modalBody = document.getElementById('lessonModalBody');

    let content = `<h2>${lesson.icon} ${lesson.title}</h2><p>${lesson.description}</p>`;

    if (lesson.type === 'hiragana' || lesson.type === 'katakana') {
        content += `<div class="character-grid">`;
        lesson.characters.forEach(char => {
            content += `
                <div class="character-card">
                    <div class="char-display">${char.char}</div>
                    <div class="char-romaji">${char.romaji}</div>
                    <button class="audio-btn" onclick="playAudio('${char.char}')">🔊</button>
                </div>
            `;
        });
        content += `</div>`;
    } else if (lesson.type === 'grammar' && lesson.content) {
        content += `
            <div class="grammar-content">
                <p>${lesson.content.explanation}</p>
                <h3>Contoh:</h3>
                <div class="example-list">
                    ${lesson.content.examples.map(ex => `
                        <div class="example-item">
                            <div class="example-japanese">${ex.japanese}</div>
                            <div class="example-romaji">${ex.romaji}</div>
                            <div class="example-meaning">${ex.meaning}</div>
                            <button class="audio-btn" onclick="playAudio('${ex.japanese}')">🔊</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (lesson.type === 'conversation' && lesson.dialogue) {
        content += `<div class="conversation-content">`;
        lesson.dialogue.forEach(line => {
            content += `
                <div class="dialogue-line">
                    <div class="speaker">Speaker ${line.speaker}:</div>
                    <div class="dialogue-japanese">${line.text}</div>
                    <div class="dialogue-romaji">${line.romaji}</div>
                    <div class="dialogue-meaning">${line.meaning}</div>
                    <button class="audio-btn" onclick="playAudio('${line.text}')">🔊</button>
                </div>
            `;
        });
        content += `</div>`;
    }

    content += `
        <div class="modal-actions-bar mt-2">
            <button class="btn btn-secondary" onclick="toggleBookmark('${lessonId}'); openLesson('${lessonId}')">
                ${isBookmarked ? '🔖 Hapus Simpanan' : '📑 Simpan Materi'}
            </button>
            <button class="btn btn-primary btn-large" onclick="completeLesson('${lessonId}')">Tandai Selesai</button>
        </div>
    `;

    modalBody.innerHTML = content;
    modal.classList.add('active');

    // Update study time
    AppState.userData.stats.todayStudyTime += 5;
    AppState.userData.stats.totalStudyTime += 5;
    saveUserData();
    updateDailyProgress();
}

function completeLesson(lessonId) {
    const lesson = AppState.userData.lessons.find(l => l.id === lessonId);
    if (!lesson || lesson.completed) return;

    lesson.completed = true;
    AppState.userData.stats.completedLessons++;

    addToHistory('completion', lesson.title, `Menyelesaikan materi: ${lesson.title}`);

    saveUserData();
    closeModal('lessonModal');
    showToast('success', '🎉 Materi selesai!');
    addExp(50); // Reward for completing a lesson

    if (AppState.currentPage === 'lessons') {
        loadLessons();
    }
    if (AppState.currentPage === 'dashboard') {
        loadDashboard();
    }
}

function toggleBookmark(lessonId) {
    const lesson = AppState.userData.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    const index = AppState.userData.bookmarks.findIndex(b => b.id === lessonId);
    if (index > -1) {
        AppState.userData.bookmarks.splice(index, 1);
        showToast('info', 'Materi dihapus dari simpanan');
    } else {
        AppState.userData.bookmarks.push(lesson);
        showToast('success', 'Materi disimpan!');
    }

    saveUserData();
    if (AppState.currentPage === 'lessons') loadLessons();
    if (AppState.currentPage === 'dashboard') loadDashboard();
}

// ===== Vocabulary =====
function loadVocabulary() {
    const container = document.getElementById('vocabList');
    const vocab = AppState.userData.vocabulary;

    renderVocabulary(vocab);

    // Search
    document.getElementById('vocabSearch').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = vocab.filter(v =>
            v.word.includes(query) ||
            v.romaji.toLowerCase().includes(query) ||
            v.meaning.toLowerCase().includes(query)
        );
        renderVocabulary(filtered);
    });

    // Filter
    document.getElementById('vocabFilter').addEventListener('change', (e) => {
        const category = e.target.value;
        const filtered = category === 'all' ? vocab : vocab.filter(v => v.category === category);
        renderVocabulary(filtered);
    });

    // Add vocab button
    document.getElementById('addVocabBtn').addEventListener('click', () => {
        openAddVocabModal();
    });
}

function renderVocabulary(vocab) {
    const container = document.getElementById('vocabList');

    if (vocab.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary);">Tidak ada kosakata ditemukan</p>';
        return;
    }

    container.innerHTML = vocab.map((v, index) => `
        <div class="vocab-item">
            <div class="vocab-japanese">${v.word}</div>
            <div class="vocab-details">
                <div class="vocab-romaji">${v.romaji}</div>
                <div class="vocab-meaning">${v.meaning}</div>
            </div>
            <button class="audio-btn" onclick="playAudio('${v.romaji}')">🔊</button>
            <button class="btn-icon-only" onclick="toggleVocabLearned(${index})">
                ${v.learned ? '✅' : '⭕'}
            </button>
        </div>
    `).join('');
}

function toggleVocabLearned(index) {
    const vocab = AppState.userData.vocabulary[index];
    vocab.learned = !vocab.learned;

    if (vocab.learned) {
        AppState.userData.stats.totalVocab++;
        AppState.userData.dailyProgress.vocab++;
        showToast('success', '📚 Kosakata dikuasai!');
        addExp(10); // Reward for learning new vocab
    } else {
        AppState.userData.stats.totalVocab--;
        AppState.userData.dailyProgress.vocab--;
    }

    saveUserData();
    updateDailyProgress();
    loadVocabulary();
}

function openAddVocabModal() {
    const modal = document.getElementById('addVocabModal');
    modal.classList.add('active');

    document.getElementById('addVocabForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const newVocab = {
            word: document.getElementById('newVocabWord').value,
            romaji: document.getElementById('newVocabRomaji').value,
            meaning: document.getElementById('newVocabMeaning').value,
            category: document.getElementById('newVocabCategory').value,
            example: document.getElementById('newVocabExample').value,
            learned: false,
            addedAt: new Date().toISOString()
        };

        AppState.userData.vocabulary.push(newVocab);
        saveUserData();

        closeModal('addVocabModal');
        loadVocabulary();
        showToast('success', '✅ Kosakata baru ditambahkan!');

        // Reset form
        e.target.reset();
    });
}

// ===== Practice =====
function initializePracticeListeners() {
    document.querySelectorAll('.practice-card').forEach(card => {
        card.addEventListener('click', () => {
            const practice = card.dataset.practice;
            openPractice(practice);
        });
    });
}

function loadPractice() {
    // This function can now be used for page-specific data loading if needed
}

function openPractice(type) {
    switch (type) {
        case 'writing':
            openWritingPractice();
            break;
        case 'flashcard':
            openFlashcard();
            break;
        case 'quiz':
            openQuiz();
            break;
        case 'jlpt':
            openJLPT();
            break;
    }
}

// ===== JLPT Simulation =====
let jlptSession = {
    questions: [],
    currentIndex: 0,
    userAnswers: [],
    timer: 15 * 60, // 15 minutes
    timerInterval: null
};

function openJLPT() {
    const modal = document.getElementById('jlptModal');
    modal.classList.add('active');

    // Always allow access - use SampleVocabulary as fallback
    const lockMessage = document.getElementById('jlptLockMessage');
    const startBtn = document.getElementById('startJlptBtn');

    lockMessage.style.display = 'none';
    startBtn.disabled = false;
    startBtn.style.opacity = '1';

    document.getElementById('jlptStartScreen').style.display = 'block';
    document.getElementById('jlptTestScreen').style.display = 'none';
    document.getElementById('jlptResultScreen').style.display = 'none';

    startBtn.onclick = startJLPT;
}

function startJLPT() {
    // Generate questions from learned material
    const learnedVocab = AppState.userData.vocabulary.filter(v => v.learned);
    const grammarLessons = AppState.userData.lessons.filter(l => l.type === 'grammar' && l.completed);

    // Mix and match to get 20 questions
    const pool = [];

    // 1. Vocabulary questions (up to 12)
    const vocabPool = learnedVocab.length > 0 ? learnedVocab : SampleVocabulary;
    const shuffledVocab = [...vocabPool].sort(() => 0.5 - Math.random()).slice(0, 12);

    shuffledVocab.forEach(v => {
        const type = Math.random() > 0.5 ? 'meaning' : 'kanji';
        const isMeaning = type === 'meaning';

        const otherOptions = SampleVocabulary
            .filter(sv => sv.word !== v.word)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(sv => isMeaning ? sv.meaning : sv.romaji);

        const correct = isMeaning ? v.meaning : v.romaji;
        const options = [...new Set([...otherOptions, correct])].sort(() => 0.5 - Math.random());

        pool.push({
            section: 'KOSAKATA',
            question: isMeaning ? `Apa arti dari "${v.word}"?` : `Bagaimana cara baca "${v.word}"?`,
            correct: correct,
            options: options,
            romaji: isMeaning ? v.romaji : ''
        });
    });

    // 2. Grammar questions (up to 8)
    const grammarPool = grammarLessons.length > 0 ? grammarLessons : SampleLessons.filter(l => l.type === 'grammar');
    const shuffledGrammar = [...grammarPool].sort(() => 0.5 - Math.random()).slice(0, 8);

    shuffledGrammar.forEach(g => {
        if (g.content && g.content.examples) {
            const example = g.content.examples[0];
            // Simple grammar question: fill in the gap or identify meaning
            pool.push({
                section: 'TATA BAHASA',
                question: `Materi ${g.title}:<br>"${example.japanese}" memiliki arti...`,
                correct: example.meaning,
                options: [
                    example.meaning,
                    ...SampleVocabulary.sort(() => 0.5 - Math.random()).slice(0, 3).map(v => v.meaning)
                ].sort(() => 0.5 - Math.random()),
                romaji: example.romaji
            });
        }
    });

    // Ensure we have 20 (or as many as we got)
    jlptSession.questions = pool.slice(0, 20);
    jlptSession.currentIndex = 0;
    jlptSession.userAnswers = new Array(jlptSession.questions.length).fill(null);
    jlptSession.timer = 15 * 60;

    document.getElementById('jlptStartScreen').style.display = 'none';
    document.getElementById('jlptTestScreen').style.display = 'block';

    startJLPTTimer();
    renderJLPTQuestion();

    // Event listeners for navigation
    document.getElementById('jlptPrevBtn').onclick = () => {
        if (jlptSession.currentIndex > 0) {
            jlptSession.currentIndex--;
            renderJLPTQuestion();
        }
    };

    document.getElementById('jlptNextBtn').onclick = () => {
        if (jlptSession.currentIndex < jlptSession.questions.length - 1) {
            jlptSession.currentIndex++;
            renderJLPTQuestion();
        }
    };

    document.getElementById('jlptSubmitBtn').onclick = submitJLPT;
}

function startJLPTTimer() {
    clearInterval(jlptSession.timerInterval);
    jlptSession.timerInterval = setInterval(() => {
        jlptSession.timer--;
        const mins = Math.floor(jlptSession.timer / 60).toString().padStart(2, '0');
        const secs = (jlptSession.timer % 60).toString().padStart(2, '0');
        const timerEl = document.getElementById('jlptTimer');
        timerEl.textContent = `⏱️ ${mins}:${secs}`;

        if (jlptSession.timer <= 60) timerEl.style.color = '#ef4444';
        if (jlptSession.timer <= 0) {
            clearInterval(jlptSession.timerInterval);
            showToast('info', 'Waktu habis! Jawaban Anda telah dikumpulkan.');
            submitJLPT();
        }
    }, 1000);
}

function renderJLPTQuestion() {
    const q = jlptSession.questions[jlptSession.currentIndex];
    const area = document.getElementById('jlptQuestionArea');
    const counter = document.getElementById('jlptCounter');
    const progress = document.getElementById('jlptProgressBar');
    const sectionTag = document.getElementById('jlptSectionTag');

    if (!q) return;

    sectionTag.textContent = `BAGIAN: ${q.section}`;
    counter.textContent = `Soal ${jlptSession.currentIndex + 1}/${jlptSession.questions.length}`;
    progress.style.width = `${((jlptSession.currentIndex + 1) / jlptSession.questions.length) * 100}%`;

    area.innerHTML = `
        <h3 style="font-size: 1.5rem; text-align: center; margin-bottom: 2rem;">${q.question}</h3>
        <div class="quiz-options-grid" id="jlptOptionsGrid">
            <!-- Options will be added here -->
        </div>
    `;

    const optionsGrid = document.getElementById('jlptOptionsGrid');
    q.options.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'quiz-option';
        if (jlptSession.userAnswers[jlptSession.currentIndex] === opt) {
            btn.classList.add('active-option');
        }
        btn.textContent = opt;
        btn.onclick = () => selectJLPTAnswer(opt, btn);
        optionsGrid.appendChild(btn);
    });

    // Navigation buttons
    document.getElementById('jlptPrevBtn').disabled = jlptSession.currentIndex === 0;
    const isLast = jlptSession.currentIndex === jlptSession.questions.length - 1;
    document.getElementById('jlptNextBtn').style.display = isLast ? 'none' : 'block';
    document.getElementById('jlptSubmitBtn').style.display = isLast ? 'block' : 'none';
}

function selectJLPTAnswer(answer, element) {
    jlptSession.userAnswers[jlptSession.currentIndex] = answer;

    // Visual feedback - scoped to current options grid
    const optionsGrid = element.parentElement;
    const options = optionsGrid.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.classList.remove('active-option'));
    element.classList.add('active-option');
}

function submitJLPT() {
    clearInterval(jlptSession.timerInterval);

    let score = 0;
    jlptSession.questions.forEach((q, i) => {
        if (jlptSession.userAnswers[i] === q.correct) score++;
    });

    const finalScore = Math.round((score / jlptSession.questions.length) * 100);
    const passed = finalScore >= 60;

    document.getElementById('jlptTestScreen').style.display = 'none';
    document.getElementById('jlptResultScreen').style.display = 'block';

    document.getElementById('jlptFinalScore').textContent = finalScore;
    const statusText = document.getElementById('jlptStatusText');
    statusText.textContent = passed ? 'LULUS' : 'GAGAL';
    statusText.style.color = passed ? '#10b981' : '#ef4444';

    const resultIcon = document.getElementById('jlptResultIcon');
    resultIcon.textContent = passed ? '🎓' : '📚';

    const resultText = document.getElementById('jlptResultText');
    resultText.textContent = passed
        ? `Luar biasa! Anda berhasil lulus simulasi JLPT N5 dengan menjawab ${score} soal benar.`
        : `Jangan pantang menyerah! Anda menjawab ${score} soal benar. Teruslah belajar untuk mencapai ambang kelulusan.`;

    // Update stats
    addToHistory('practice', 'Simulasi JLPT', `Menyelesaikan simulasi dengan skor ${finalScore}% (${passed ? 'Lulus' : 'Gagal'})`);

    // Add specific entry for JLPT history if needed (already handled by addToHistory generically)
    // But let's keep a record of the score in a separate field if we want to track JLPT progress specifically
    if (!AppState.userData.jlptHistory) AppState.userData.jlptHistory = [];
    AppState.userData.jlptHistory.push({
        score: finalScore,
        passed: passed,
        timestamp: new Date().toISOString()
    });

    saveUserData();

    document.getElementById('finishJlptBtn').onclick = () => {
        closeModal('jlptModal');
        if (AppState.currentPage === 'dashboard') loadDashboard();
    };
}

// ===== Quiz System =====
let currentQuiz = {
    questions: [],
    currentIndex: 0,
    score: 0,
    timer: 0,
    timerInterval: null
};

function openQuiz() {
    const modal = document.getElementById('quizModal');
    modal.classList.add('active');

    // Reset UI
    document.getElementById('quizStartScreen').style.display = 'block';
    document.getElementById('quizQuestionScreen').style.display = 'none';
    document.getElementById('quizResultScreen').style.display = 'none';

    document.getElementById('startQuizBtn').onclick = startQuiz;
}

function startQuiz() {
    // Adaptive Difficulty: Level affects question count & options
    const level = AppState.userData.level || 1;
    const questionCount = 5 + Math.min(level, 10); // More questions for higher levels

    const vocab = [...SampleVocabulary];
    const shuffled = vocab.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, questionCount);

    currentQuiz.questions = selected.map(word => {
        // Higher level = more confusing options
        const optionPoolCount = level > 5 ? 5 : 3;
        const otherOptions = vocab
            .filter(v => v.word !== word.word)
            .sort(() => 0.5 - Math.random())
            .slice(0, optionPoolCount)
            .map(v => v.meaning);

        const options = [word.meaning, ...otherOptions].sort(() => 0.5 - Math.random());

        return {
            question: `Apa arti dari "${word.word}"?`,
            correct: word.meaning,
            options: options,
            romaji: word.romaji
        };
    });

    currentQuiz.currentIndex = 0;
    currentQuiz.score = 0;
    currentQuiz.timer = 0;

    document.getElementById('quizStartScreen').style.display = 'none';
    document.getElementById('quizQuestionScreen').style.display = 'block';

    startQuizTimer();
    loadQuizQuestion();
}

function startQuizTimer() {
    clearInterval(currentQuiz.timerInterval);
    currentQuiz.timerInterval = setInterval(() => {
        currentQuiz.timer++;
        const mins = Math.floor(currentQuiz.timer / 60).toString().padStart(2, '0');
        const secs = (currentQuiz.timer % 60).toString().padStart(2, '0');
        document.getElementById('quizTimer').textContent = `⏱️ ${mins}:${secs}`;
    }, 1000);
}

function loadQuizQuestion() {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const progress = ((currentQuiz.currentIndex + 1) / currentQuiz.questions.length) * 100;

    document.getElementById('quizProgressFill').style.width = `${progress}%`;
    document.getElementById('quizQuestionCounter').textContent = `Soal ${currentQuiz.currentIndex + 1}/${currentQuiz.questions.length}`;
    document.getElementById('quizQuestionText').innerHTML = `${q.question}<br><small style="color:var(--text-tertiary); font-weight:normal;">(${q.romaji})</small>`;

    const optionsGrid = document.getElementById('quizOptions');
    optionsGrid.innerHTML = '';

    q.options.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'quiz-option';
        btn.textContent = opt;
        btn.onclick = () => handleQuizAnswer(opt, btn);
        optionsGrid.appendChild(btn);
    });
}

function handleQuizAnswer(selected, element) {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const options = document.querySelectorAll('.quiz-option');

    // Disable all options
    options.forEach(opt => opt.style.pointerEvents = 'none');

    if (selected === q.correct) {
        element.classList.add('correct');
        currentQuiz.score++;
        showToast('success', 'Benar!');
    } else {
        element.classList.add('wrong');
        // Highlight correct one
        options.forEach(opt => {
            if (opt.textContent === q.correct) opt.classList.add('correct');
        });
        showToast('error', 'Salah!');
    }

    setTimeout(() => {
        currentQuiz.currentIndex++;
        if (currentQuiz.currentIndex < currentQuiz.questions.length) {
            loadQuizQuestion();
        } else {
            finishQuiz();
        }
    }, 1500);
}

function finishQuiz() {
    clearInterval(currentQuiz.timerInterval);
    const finalScore = Math.round((currentQuiz.score / currentQuiz.questions.length) * 100);

    document.getElementById('quizQuestionScreen').style.display = 'none';
    document.getElementById('quizResultScreen').style.display = 'block';

    document.getElementById('quizFinalScore').textContent = finalScore;
    document.getElementById('quizResultText').textContent = `Anda menjawab ${currentQuiz.score} dari ${currentQuiz.questions.length} soal dengan benar.`;

    // Visual feedback based on score
    const icon = document.getElementById('quizResultIcon');
    const title = document.getElementById('quizResultTitle');

    if (finalScore >= 80) {
        icon.textContent = '🏆';
        title.textContent = 'Luar Biasa!';
    } else if (finalScore >= 60) {
        icon.textContent = '⭐';
        title.textContent = 'Bagus!';
    } else {
        icon.textContent = '💪';
        title.textContent = 'Terus Berlatih!';
    }

    // Update progress
    AppState.userData.dailyProgress.quiz++;
    AppState.userData.stats.totalQuizzes++;
    AppState.userData.stats.avgQuizScore = Math.round((AppState.userData.stats.avgQuizScore + finalScore) / 2);

    saveUserData();
    updateDailyProgress();
    addToHistory('practice', 'Kuis Selesai', `Menyelesaikan kuis dengan skor ${finalScore}%`);
    addExp(finalScore >= 80 ? 40 : 20); // Reward based on performance
    if (finalScore === 100) awardBadge('quiz-master');

    document.getElementById('finishQuizBtn').onclick = () => {
        closeModal('quizModal');
        if (AppState.currentPage === 'dashboard') loadDashboard();
    };
}

// ===== Writing Practice =====
let isDrawing = false;
let currentPracticeChar = 'あ';
let currentPracticeRomaji = 'a';

function openWritingPractice() {
    const modal = document.getElementById('writingModal');
    modal.classList.add('active');

    const canvas = document.getElementById('writingCanvas');
    const ctx = canvas.getContext('2d');

    // Reset Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Pick a character if not set (from Hiragana)
    const hiraganaLessons = SampleLessons.filter(l => l.type === 'hiragana');
    const randomLesson = hiraganaLessons[Math.floor(Math.random() * hiraganaLessons.length)];
    const randomChar = randomLesson.characters[Math.floor(Math.random() * randomLesson.characters.length)];

    currentPracticeChar = randomChar.char;
    currentPracticeRomaji = randomChar.romaji;

    // Update UI Preview
    document.getElementById('targetCharDisplay').textContent = currentPracticeChar;
    document.getElementById('targetRomajiDisplay').textContent = currentPracticeRomaji;

    drawGuide();

    function drawGuide() {
        // Clear everything first
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw Guide Character - REMOVED for clean canvas practice
        // ctx.fillText(currentPracticeChar, canvas.width / 2, canvas.height / 2);

        // Draw grid lines
        ctx.strokeStyle = '#eee';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height);
        ctx.moveTo(0, canvas.height / 2); ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Set drawing style
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 15;
    ctx.strokeStyle = '#333';

    function getMousePos(canvas, e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function startDrawing(e) {
        isDrawing = true;
        const pos = getMousePos(canvas, e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    }

    function draw(e) {
        if (!isDrawing) return;
        const pos = getMousePos(canvas, e);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    function stopDrawing() {
        isDrawing = false;
    }

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Touch events for mobile
    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrawing(e);
    });
    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        draw(e);
    });
    canvas.addEventListener('touchend', stopDrawing);

    document.getElementById('clearCanvas').addEventListener('click', () => {
        drawGuide();
        document.getElementById('writingScoreDisplay').style.display = 'none';
    });

    document.getElementById('checkWriting').addEventListener('click', () => {
        checkWritingAccuracy();
    });

    document.getElementById('nextCharacter').addEventListener('click', () => {
        const randomLesson = hiraganaLessons[Math.floor(Math.random() * hiraganaLessons.length)];
        const randomChar = randomLesson.characters[Math.floor(Math.random() * randomLesson.characters.length)];
        currentPracticeChar = randomChar.char;
        currentPracticeRomaji = randomChar.romaji;

        document.getElementById('targetCharDisplay').textContent = currentPracticeChar;
        document.getElementById('targetRomajiDisplay').textContent = currentPracticeRomaji;

        drawGuide();
        document.getElementById('writingScoreDisplay').style.display = 'none';
        showToast('info', `Berlatih huruf: ${currentPracticeChar} (${currentPracticeRomaji})`);
    });

    function checkWritingAccuracy() {
        // Create an offscreen canvas for reference
        const refCanvas = document.createElement('canvas');
        refCanvas.width = canvas.width;
        refCanvas.height = canvas.height;
        const refCtx = refCanvas.getContext('2d');

        // Draw the reference character
        refCtx.font = '300px "Noto Sans JP"';
        refCtx.textAlign = 'center';
        refCtx.textBaseline = 'middle';
        refCtx.fillStyle = '#000';
        refCtx.fillText(currentPracticeChar, canvas.width / 2, canvas.height / 2);

        // Grid-based comparison (Lenient "Shape Similarity")
        const gridSize = 12; // 12x12 blocks
        const stepX = canvas.width / gridSize;
        const stepY = canvas.height / gridSize;

        const refData = refCtx.getImageData(0, 0, canvas.width, canvas.height).data;
        const userData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

        let score = 0;
        let activeBlocks = 0;

        for (let gx = 0; gx < gridSize; gx++) {
            for (let gy = 0; gy < gridSize; gy++) {
                const x1 = Math.floor(gx * stepX);
                const y1 = Math.floor(gy * stepY);

                let refDensity = 0;
                let userDensity = 0;

                // Sample density in this block
                for (let x = x1; x < x1 + stepX; x += 3) {
                    for (let y = y1; y < y1 + stepY; y += 3) {
                        const idx = (y * canvas.width + x) * 4;
                        if (refData[idx + 3] > 50) refDensity++;
                        if (userData[idx + 3] > 50) userDensity++;
                    }
                }

                // If this block is part of the character
                if (refDensity > 2) {
                    activeBlocks++;
                    // Score based on whether user also drew here
                    if (userDensity > 1) {
                        score += 1;
                    }
                } else if (userDensity > 8) {
                    // Penalty for drawing in large empty blocks
                    score -= 0.2;
                }
            }
        }

        let finalScore = Math.max(0, Math.floor((score / activeBlocks) * 100));

        // Show result
        const scoreDisplay = document.getElementById('writingScoreDisplay');
        const scoreValue = document.getElementById('writingScore');
        scoreDisplay.style.display = 'block';
        scoreValue.textContent = `${finalScore}%`;

        if (finalScore >= 50) { // Lenient threshold
            scoreValue.style.color = '#10b981';
            AppState.userData.dailyProgress.write++;
            updateDailyProgress();
            saveUserData();
            showToast('success', `✅ Kemiripan: ${finalScore}% - Bagus!`);
            addToHistory('practice', 'Latihan Menulis', `Berhasil menulis huruf ${currentPracticeChar} (${finalScore}%)`);
            addExp(20); // Reward for writing correctly
        } else {
            scoreValue.style.color = '#ef4444';
            showToast('info', `Coba lagi, usahakan bentuknya lebih mirip. Skor: ${finalScore}%`);
        }
    }
}

// Flashcard
let flashcardIndex = 0;
let flashcardQueue = [];

function openFlashcard() {
    const modal = document.getElementById('flashcardModal');
    modal.classList.add('active');

    // Shuffle vocabulary for this session
    flashcardQueue = [...AppState.userData.vocabulary];
    for (let i = flashcardQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcardQueue[i], flashcardQueue[j]] = [flashcardQueue[j], flashcardQueue[i]];
    }

    flashcardIndex = 0;
    loadFlashcard();

    const flashcard = document.getElementById('flashcard');
    // Use named function to avoid multiple listeners
    const flipCard = () => flashcard.classList.toggle('flipped');
    flashcard.removeEventListener('click', flipCard);
    flashcard.addEventListener('click', flipCard);

    document.getElementById('flashcardHard').onclick = () => nextFlashcard();
    document.getElementById('flashcardGood').onclick = () => nextFlashcard();
    document.getElementById('flashcardEasy').onclick = () => nextFlashcard();

    document.getElementById('flashcardAudio').onclick = (e) => {
        e.stopPropagation();
        const vocab = flashcardQueue[flashcardIndex];
        if (vocab) playAudio(vocab.word);
    };
}

function loadFlashcard() {
    const vocab = flashcardQueue[flashcardIndex];
    if (!vocab) return;

    document.getElementById('flashcardWord').textContent = vocab.word;
    document.getElementById('flashcardMeaning').textContent = vocab.meaning;
    document.getElementById('flashcardRomaji').textContent = vocab.romaji;
    document.getElementById('flashcardCounter').textContent = `${flashcardIndex + 1}/${flashcardQueue.length}`;

    document.getElementById('flashcard').classList.remove('flipped');
}

function nextFlashcard() {
    AppState.userData.dailyProgress.flashcard++;
    updateDailyProgress();

    flashcardIndex++;

    if (flashcardIndex >= flashcardQueue.length) {
        showToast('success', '🎉 Semua flashcard selesai!');
        closeModal('flashcardModal');
    } else {
        loadFlashcard();
    }

    saveUserData();
}

// ===== History =====
function loadHistory() {
    const history = AppState.userData.history;

    document.getElementById('totalSessions').textContent = history.length;
    document.getElementById('totalMaterials').textContent = AppState.userData.stats.completedLessons;
    document.getElementById('totalQuizzes').textContent = AppState.userData.stats.totalQuizzes;

    const timeline = document.getElementById('historyTimeline');

    if (history.length === 0) {
        timeline.innerHTML = '<p style="color: var(--text-secondary);">Belum ada riwayat belajar</p>';
        return;
    }

    timeline.innerHTML = history.slice().reverse().map(item => `
        <div class="history-item">
            <div class="history-date">${new Date(item.timestamp).toLocaleString('id-ID')}</div>
            <div class="history-title">${item.title}</div>
            <div class="history-description">${item.description}</div>
        </div>
    `).join('');
}

function addToHistory(type, title, description) {
    AppState.userData.history.push({
        type,
        title,
        description,
        timestamp: new Date().toISOString()
    });
    saveUserData();
}

// ===== Settings =====
function openSettings() {
    const modal = document.getElementById('settingsModal');
    modal.classList.add('active');

    // Load current settings
    document.getElementById('settingVocabTarget').value = AppState.userData.targets.vocab;
    document.getElementById('settingWriteTarget').value = AppState.userData.targets.write;
    document.getElementById('settingQuizTarget').value = AppState.userData.targets.quiz;
    document.getElementById('settingFlashcardTarget').value = AppState.userData.targets.flashcard;
    document.getElementById('settingReminder').checked = AppState.userData.settings.reminder;
    document.getElementById('settingReminderTime').value = AppState.userData.settings.reminderTime;
    document.getElementById('settingVoiceGender').value = AppState.userData.settings.voiceGender || 'female';
    document.getElementById('settingTheme').value = AppState.userData.settings.theme || 'light';

    // Save settings
    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
        AppState.userData.targets.vocab = parseInt(document.getElementById('settingVocabTarget').value);
        AppState.userData.targets.write = parseInt(document.getElementById('settingWriteTarget').value);
        AppState.userData.targets.quiz = parseInt(document.getElementById('settingQuizTarget').value);
        AppState.userData.targets.flashcard = parseInt(document.getElementById('settingFlashcardTarget').value);
        AppState.userData.settings.reminder = document.getElementById('settingReminder').checked;
        AppState.userData.settings.reminderTime = document.getElementById('settingReminderTime').value;
        AppState.userData.settings.voiceGender = document.getElementById('settingVoiceGender').value;
        AppState.userData.settings.theme = document.getElementById('settingTheme').value;

        // Apply theme immediately
        document.documentElement.setAttribute('data-theme', AppState.userData.settings.theme);
        localStorage.setItem('learnjapango-theme', AppState.userData.settings.theme);

        saveUserData();
        closeModal('settingsModal');
        showToast('success', '✅ Pengaturan disimpan!');

        if (AppState.currentPage === 'dashboard') {
            loadDashboard();
        }
    });

    // Reset progress
    document.getElementById('resetProgressBtn').addEventListener('click', () => {
        if (confirm('⚠️ Yakin ingin reset semua progress? Tindakan ini tidak bisa dibatalkan!')) {
            const username = AppState.currentUser;
            const user = APP_CONFIG.users.find(u => u.username === username);
            AppState.userData = createUserData(username, user.name);
            AppState.userData.lessons = SampleLessons;
            AppState.userData.vocabulary = SampleVocabulary;
            saveUserData();
            closeModal('settingsModal');
            showToast('success', '✅ Progress direset!');
            loadDashboard();
        }
    });
}


function updateAccountSettings() {
    const newName = document.getElementById('editDisplayName').value.trim();
    const newUsername = document.getElementById('editUsername').value.trim();
    const newPassword = document.getElementById('editPassword').value;

    if (!newName || !newUsername) {
        showToast('error', 'Nama dan Username tidak boleh kosong!');
        return;
    }

    const oldUsername = AppState.currentUser;
    const userData = AppState.userData;

    // Update data
    userData.name = newName;
    userData.username = newUsername;
    if (newPassword) {
        userData.password = newPassword;
    }

    // If username changed, we need to move the data in localStorage
    if (newUsername !== oldUsername) {
        // Check if new username already exists in LOCAL fallback (optional)
        // But here we'll just move it
        localStorage.removeItem(`learnjapango-data-${oldUsername}`);
        AppState.currentUser = newUsername;
        localStorage.setItem('learnjapango-current-user', newUsername);
    }

    saveUserData(userData);

    // Update Header
    document.getElementById('userName').textContent = newName;
    document.getElementById('navUserLevel').textContent = `Lv. ${userData.level}`;

    // Update Profile Displays
    renderProfile();

    showToast('success', '✅ Akun berhasil diperbarui!');

    // Clear password field
    document.getElementById('editPassword').value = '';
}

// ===== Modals =====
function initializeModals() {
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            modal.classList.remove('active');
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            const modal = overlay.closest('.modal');
            modal.classList.remove('active');
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

// ===== Toast Notifications =====
function showToast(type, message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-message">${message}</div>
        <button class="toast-close">×</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);

    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.remove();
    });
}

// ===== Audio Playback (Using Web Speech API) =====
function playAudio(text) {
    if (!window.speechSynthesis) {
        showToast('error', 'Browser Anda tidak mendukung fitur suara');
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP'; // Set language to Japanese
    utterance.rate = 0.8;    // Slightly slower for learning
    utterance.pitch = 1.0;

    // Find a Japanese voice matching gender preference
    const voices = window.speechSynthesis.getVoices();
    const jaVoices = voices.filter(v => v.lang === 'ja-JP' || v.lang === 'ja_JP');

    if (jaVoices.length > 0) {
        const preferredGender = AppState.userData.settings.voiceGender || 'female';
        let selectedVoice = null;

        if (preferredGender === 'male') {
            // Heuristic for male voices
            selectedVoice = jaVoices.find(v =>
                v.name.toLowerCase().includes('male') ||
                v.name.toLowerCase().includes('keita') ||
                v.name.toLowerCase().includes('ichiro') ||
                v.name.toLowerCase().includes('guy') ||
                v.name.toLowerCase().includes('mizuki') // Mizuki is often male in some implementations
            );
        } else {
            // Heuristic for female voices
            selectedVoice = jaVoices.find(v =>
                v.name.toLowerCase().includes('female') ||
                v.name.toLowerCase().includes('nanako') ||
                v.name.toLowerCase().includes('kyoko') ||
                v.name.toLowerCase().includes('shiori') ||
                v.name.toLowerCase().includes('google 日本語')
            );
        }

        // Fallback to any Japanese voice if preference not found
        utterance.voice = selectedVoice || jaVoices[0];
    }

    window.speechSynthesis.speak(utterance);
    showToast('info', `🔊 Memutar: ${text}`);
}

// ===== EXP & Leveling System =====
function addExp(amount) {
    if (!AppState.userData.exp) AppState.userData.exp = 0;
    if (!AppState.userData.level) AppState.userData.level = 1;

    AppState.userData.exp += amount;

    // Check level up (Level up every 100 EXP)
    const expNeeded = AppState.userData.level * 100;
    if (AppState.userData.exp >= expNeeded) {
        AppState.userData.exp -= expNeeded;
        AppState.userData.level++;
        showToast('success', `🎊 Selamat! Anda naik ke Level ${AppState.userData.level}!`);
        awardBadge('level-up');
    }

    // Update study dates for calendar
    const today = new Date().toISOString().split('T')[0];
    const studyDateEntry = AppState.userData.studyDates.find(d => d.date === today);
    if (studyDateEntry) {
        studyDateEntry.expLearned += amount;
    } else {
        AppState.userData.studyDates.push({ date: today, expLearned: amount });
    }

    saveUserData();
    updateHeaderLevel();
    if (AppState.currentPage === 'profile') renderProfile();
}

function updateHeaderLevel() {
    const levelDisplay = document.getElementById('headerLevel');
    const expFill = document.getElementById('headerExpFill');
    if (levelDisplay) levelDisplay.textContent = AppState.userData.level;
    if (expFill) {
        const expNeeded = AppState.userData.level * 100;
        const percent = (AppState.userData.exp / expNeeded) * 100;
        expFill.style.width = `${percent}%`;
    }
}

// ===== Badge System =====
const BADGES_DB = [
    { id: 'first-login', name: 'Pendatang Baru', icon: '🐣', description: 'Memulai perjalanan belajar' },
    { id: 'streak-3', name: 'Pelajar Konsisten', icon: '🔥', description: 'Mencapai 3 hari streak' },
    { id: 'vocab-50', name: 'Kamus Berjalan', icon: '📖', description: 'Menguasai 50 kosakata' },
    { id: 'quiz-master', name: 'Master Kuis', icon: '🏆', description: 'Skor 100% di kuis' },
    { id: 'level-up', name: 'Lebih Kuat', icon: '📈', description: 'Naik level pertama kali' },
    { id: 'listening-pro', name: 'Telinga Tajam', icon: '🎧', description: 'Menyelesaikan latihan mendengar' }
];

function awardBadge(badgeId) {
    if (!AppState.userData.badges) AppState.userData.badges = [];
    if (AppState.userData.badges.includes(badgeId)) return;

    AppState.userData.badges.push(badgeId);
    const badge = BADGES_DB.find(b => b.id === badgeId);
    if (badge) {
        showToast('success', `🏅 Lencana Baru: ${badge.name}!`);
    }
    saveUserData();
}

// ===== Profile Rendering =====
function renderProfile() {
    const user = AppState.userData;

    // Basic Info
    document.getElementById('profileNameDisplay').textContent = user.name;
    document.getElementById('profileUsernameDisplay').textContent = `@${user.username}`;
    document.getElementById('profileLevel').textContent = `Level ${user.level}`;

    const expNeeded = user.level * 100;
    document.getElementById('profileExpText').textContent = `${user.exp} / ${expNeeded} EXP`;
    document.getElementById('profileExpFill').style.width = `${(user.exp / expNeeded) * 100}%`;

    document.getElementById('profileStreak').textContent = user.streak || 0;
    document.getElementById('profileBadgesCount').textContent = (user.badges || []).length;

    // Pre-fill Account Settings Form
    document.getElementById('editDisplayName').value = user.name;
    document.getElementById('editUsername').value = user.username;

    // Render Badges
    const badgeGrid = document.getElementById('badgesDisplay');
    badgeGrid.innerHTML = BADGES_DB.map(b => {
        const isEarned = (user.badges || []).includes(b.id);
        return `
            <div class="badge-item ${isEarned ? 'earned' : ''}" title="${b.description}">
                <div class="badge-icon">${b.icon}</div>
                <div class="badge-name">${b.name}</div>
            </div>
        `;
    }).join('');

    // Render Weekly Targets
    const targetsList = document.getElementById('weeklyTargetsList');
    const targets = [
        { label: 'EXP Mingguan', current: AppState.userData.exp, target: AppState.userData.targets.weekly || 50 },
        { label: 'Materi Selesai', current: AppState.userData.stats.completedLessons, target: 10 }
    ];

    targetsList.innerHTML = targets.map(t => {
        const percent = Math.min((t.current / t.target) * 100, 100);
        return `
            <div class="target-item-weekly">
                <div class="target-header">
                    <span>${t.label}</span>
                    <span>${t.current}/${t.target}</span>
                </div>
                <div class="exp-bar">
                    <div class="exp-fill" style="width: ${percent}%"></div>
                </div>
            </div>
        `;
    }).join('');

    renderCalendar();
    initCharts();
}

// ===== Stats Chart =====
let statsChart = null;
function initCharts() {
    const ctx = document.getElementById('progressChart').getContext('2d');
    if (statsChart) statsChart.destroy();

    // Mock data for the last 7 days
    const labels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    const accuracyData = [65, 78, 82, 75, 90, 85, 95];

    statsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Akurasi Kuis (%)',
                data: accuracyData,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });
}

// ===== Calendar =====
function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    const monthYear = document.getElementById('calendarMonth');

    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    monthYear.textContent = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    grid.innerHTML = '';

    // Padding for first day
    for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
        grid.innerHTML += '<div></div>';
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const studied = AppState.userData.studyDates.some(d => d.date === dateStr);
        const isToday = day === now.getDate();

        grid.innerHTML += `
            <div class="calendar-day ${studied ? 'studied' : ''} ${isToday ? 'today' : ''}">
                ${day}
            </div>
        `;
    }
}

// ===== Leaderboard =====
function loadLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) return;

    // Mock other users
    const mockUsers = [
        { name: 'Yuki', level: 12, exp: 1250, avatar: '🦊' },
        { name: 'Kenji', level: 10, exp: 1020, avatar: '👺' },
        { name: 'Sakura', level: 8, exp: 850, avatar: '🌸' },
        { name: 'Takeshi', level: 5, exp: 540, avatar: '🥋' }
    ];

    const currentUserEntry = {
        name: AppState.userData.name + ' (Anda)',
        level: AppState.userData.level,
        exp: AppState.userData.exp + (AppState.userData.level - 1) * 100,
        avatar: '👤',
        isCurrent: true
    };

    const allEntries = [...mockUsers, currentUserEntry].sort((a, b) => b.exp - a.exp);

    leaderboardList.innerHTML = allEntries.map((entry, index) => `
        <div class="leaderboard-item ${entry.isCurrent ? 'is-current-user' : ''}">
            <div class="rank-val ${index < 3 ? 'top-' + (index + 1) : ''}">${index + 1}</div>
            <div class="leader-avatar">${entry.avatar}</div>
            <div class="leader-info">
                <div class="leader-name">${entry.name}</div>
                <div class="leader-level">Level ${entry.level}</div>
            </div>
            <div class="leader-score">${entry.exp} EXP</div>
        </div>
    `).join('');
}

// Update loadDashboard to include leaderboard
const originalLoadDashboard = typeof loadDashboard !== 'undefined' ? loadDashboard : null;
loadDashboard = function () {
    if (originalLoadDashboard) originalLoadDashboard();
    loadLeaderboard();
};

// ===== Kamus Terjemahan Indonesia → Jepang =====
const TRANSLATE_DICT = {
    // Salam & Sapaan
    'halo': { jp: 'こんにちは', romaji: 'Konnichiwa' },
    'selamat pagi': { jp: 'おはようございます', romaji: 'Ohayou gozaimasu' },
    'pagi': { jp: 'おはよう', romaji: 'Ohayou' },
    'selamat siang': { jp: 'こんにちは', romaji: 'Konnichiwa' },
    'selamat sore': { jp: 'こんにちは', romaji: 'Konnichiwa' },
    'selamat malam': { jp: 'こんばんは', romaji: 'Konbanwa' },
    'selamat tidur': { jp: 'おやすみなさい', romaji: 'Oyasuminasai' },
    'selamat tinggal': { jp: 'さようなら', romaji: 'Sayounara' },
    'sampai jumpa': { jp: 'またね', romaji: 'Mata ne' },
    'sampai nanti': { jp: 'じゃあ、また', romaji: 'Jaa, mata' },
    'apa kabar': { jp: 'お元気ですか', romaji: 'Ogenki desu ka' },
    'baik': { jp: '元気です', romaji: 'Genki desu' },
    // Ungkapan Umum
    'terima kasih': { jp: 'ありがとうございます', romaji: 'Arigatou gozaimasu' },
    'terima kasih banyak': { jp: '本当にありがとうございます', romaji: 'Hontou ni arigatou gozaimasu' },
    'sama-sama': { jp: 'どういたしまして', romaji: 'Dou itashimashite' },
    'maaf': { jp: 'すみません', romaji: 'Sumimasen' },
    'minta maaf': { jp: 'ごめんなさい', romaji: 'Gomen nasai' },
    'permisi': { jp: 'すみません', romaji: 'Sumimasen' },
    'tolong': { jp: 'お願いします', romaji: 'Onegaishimasu' },
    'ya': { jp: 'はい', romaji: 'Hai' },
    'tidak': { jp: 'いいえ', romaji: 'Iie' },
    'silakan': { jp: 'どうぞ', romaji: 'Douzo' },
    'selamat': { jp: 'おめでとうございます', romaji: 'Omedetou gozaimasu' },
    'semangat': { jp: '頑張って', romaji: 'Ganbatte' },
    // Perkenalan
    'nama saya': { jp: '私の名前は', romaji: 'Watashi no namae wa' },
    'siapa namamu': { jp: 'お名前は何ですか', romaji: 'Onamae wa nan desu ka' },
    'senang bertemu': { jp: 'はじめまして', romaji: 'Hajimemashite' },
    'mohon bantuannya': { jp: 'よろしくお願いします', romaji: 'Yoroshiku onegaishimasu' },
    'saya orang indonesia': { jp: '私はインドネシア人です', romaji: 'Watashi wa Indoneshia-jin desu' },
    // Kata Ganti
    'saya': { jp: '私 (わたし)', romaji: 'Watashi' },
    'aku': { jp: '僕 (ぼく)', romaji: 'Boku' },
    'kamu': { jp: 'あなた', romaji: 'Anata' },
    'dia': { jp: '彼 / 彼女', romaji: 'Kare / Kanojo' },
    'kami': { jp: '私たち', romaji: 'Watashitachi' },
    'mereka': { jp: '彼ら', romaji: 'Karera' },
    'ini': { jp: 'これ', romaji: 'Kore' },
    'itu': { jp: 'それ / あれ', romaji: 'Sore / Are' },
    // Keluarga
    'ibu': { jp: 'お母さん', romaji: 'Okaasan' },
    'ayah': { jp: 'お父さん', romaji: 'Otousan' },
    'kakak laki-laki': { jp: 'お兄さん', romaji: 'Oniisan' },
    'kakak perempuan': { jp: 'お姉さん', romaji: 'Oneesan' },
    'adik laki-laki': { jp: '弟', romaji: 'Otouto' },
    'adik perempuan': { jp: '妹', romaji: 'Imouto' },
    'kakek': { jp: 'おじいさん', romaji: 'Ojiisan' },
    'nenek': { jp: 'おばあさん', romaji: 'Obaasan' },
    'keluarga': { jp: '家族', romaji: 'Kazoku' },
    'anak': { jp: '子供', romaji: 'Kodomo' },
    'teman': { jp: '友達', romaji: 'Tomodachi' },
    // Angka
    'satu': { jp: '一 (いち)', romaji: 'Ichi' },
    'dua': { jp: '二 (に)', romaji: 'Ni' },
    'tiga': { jp: '三 (さん)', romaji: 'San' },
    'empat': { jp: '四 (よん)', romaji: 'Yon' },
    'lima': { jp: '五 (ご)', romaji: 'Go' },
    'enam': { jp: '六 (ろく)', romaji: 'Roku' },
    'tujuh': { jp: '七 (なな)', romaji: 'Nana' },
    'delapan': { jp: '八 (はち)', romaji: 'Hachi' },
    'sembilan': { jp: '九 (きゅう)', romaji: 'Kyuu' },
    'sepuluh': { jp: '十 (じゅう)', romaji: 'Juu' },
    'seratus': { jp: '百 (ひゃく)', romaji: 'Hyaku' },
    'seribu': { jp: '千 (せん)', romaji: 'Sen' },
    // Waktu
    'hari ini': { jp: '今日', romaji: 'Kyou' },
    'besok': { jp: '明日', romaji: 'Ashita' },
    'kemarin': { jp: '昨日', romaji: 'Kinou' },
    'sekarang': { jp: '今', romaji: 'Ima' },
    'nanti': { jp: '後で', romaji: 'Ato de' },
    'jam berapa': { jp: '何時ですか', romaji: 'Nanji desu ka' },
    'senin': { jp: '月曜日', romaji: 'Getsuyoubi' },
    'selasa': { jp: '火曜日', romaji: 'Kayoubi' },
    'rabu': { jp: '水曜日', romaji: 'Suiyoubi' },
    'kamis': { jp: '木曜日', romaji: 'Mokuyoubi' },
    'jumat': { jp: '金曜日', romaji: 'Kinyoubi' },
    'sabtu': { jp: '土曜日', romaji: 'Doyoubi' },
    'minggu': { jp: '日曜日', romaji: 'Nichiyoubi' },
    // Makanan & Minuman
    'makan': { jp: '食べる (たべる)', romaji: 'Taberu' },
    'minum': { jp: '飲む (のむ)', romaji: 'Nomu' },
    'nasi': { jp: 'ご飯', romaji: 'Gohan' },
    'air': { jp: '水', romaji: 'Mizu' },
    'teh': { jp: 'お茶', romaji: 'Ocha' },
    'kopi': { jp: 'コーヒー', romaji: 'Koohii' },
    'roti': { jp: 'パン', romaji: 'Pan' },
    'daging': { jp: '肉', romaji: 'Niku' },
    'ikan': { jp: '魚', romaji: 'Sakana' },
    'sayur': { jp: '野菜', romaji: 'Yasai' },
    'buah': { jp: '果物', romaji: 'Kudamono' },
    'telur': { jp: '卵', romaji: 'Tamago' },
    'sushi': { jp: '寿司', romaji: 'Sushi' },
    'ramen': { jp: 'ラーメン', romaji: 'Raamen' },
    'enak': { jp: '美味しい (おいしい)', romaji: 'Oishii' },
    'lapar': { jp: 'お腹が空いた', romaji: 'Onaka ga suita' },
    'kenyang': { jp: 'お腹がいっぱい', romaji: 'Onaka ga ippai' },
    'selamat makan': { jp: 'いただきます', romaji: 'Itadakimasu' },
    // Tempat & Arah
    'di mana': { jp: 'どこですか', romaji: 'Doko desu ka' },
    'di sini': { jp: 'ここ', romaji: 'Koko' },
    'di sana': { jp: 'そこ / あそこ', romaji: 'Soko / Asoko' },
    'kiri': { jp: '左', romaji: 'Hidari' },
    'kanan': { jp: '右', romaji: 'Migi' },
    'lurus': { jp: 'まっすぐ', romaji: 'Massugu' },
    'dekat': { jp: '近い', romaji: 'Chikai' },
    'jauh': { jp: '遠い', romaji: 'Tooi' },
    'rumah': { jp: '家', romaji: 'Ie / Uchi' },
    'sekolah': { jp: '学校', romaji: 'Gakkou' },
    'stasiun': { jp: '駅', romaji: 'Eki' },
    'rumah sakit': { jp: '病院', romaji: 'Byouin' },
    'toilet': { jp: 'トイレ', romaji: 'Toire' },
    'toko': { jp: '店', romaji: 'Mise' },
    'restoran': { jp: 'レストラン', romaji: 'Resutoran' },
    'hotel': { jp: 'ホテル', romaji: 'Hoteru' },
    'bandara': { jp: '空港', romaji: 'Kuukou' },
    // Kata Kerja
    'pergi': { jp: '行く (いく)', romaji: 'Iku' },
    'datang': { jp: '来る (くる)', romaji: 'Kuru' },
    'pulang': { jp: '帰る (かえる)', romaji: 'Kaeru' },
    'membeli': { jp: '買う (かう)', romaji: 'Kau' },
    'belajar': { jp: '勉強する', romaji: 'Benkyou suru' },
    'bekerja': { jp: '働く (はたらく)', romaji: 'Hataraku' },
    'bicara': { jp: '話す (はなす)', romaji: 'Hanasu' },
    'menulis': { jp: '書く (かく)', romaji: 'Kaku' },
    'membaca': { jp: '読む (よむ)', romaji: 'Yomu' },
    'melihat': { jp: '見る (みる)', romaji: 'Miru' },
    'mendengar': { jp: '聞く (きく)', romaji: 'Kiku' },
    'tidur': { jp: '寝る (ねる)', romaji: 'Neru' },
    'bangun': { jp: '起きる (おきる)', romaji: 'Okiru' },
    'berlari': { jp: '走る (はしる)', romaji: 'Hashiru' },
    'berjalan': { jp: '歩く (あるく)', romaji: 'Aruku' },
    'menunggu': { jp: '待つ (まつ)', romaji: 'Matsu' },
    'bermain': { jp: '遊ぶ (あそぶ)', romaji: 'Asobu' },
    // Kata Sifat
    'besar': { jp: '大きい (おおきい)', romaji: 'Ookii' },
    'kecil': { jp: '小さい (ちいさい)', romaji: 'Chiisai' },
    'panas': { jp: '暑い (あつい)', romaji: 'Atsui' },
    'dingin': { jp: '寒い (さむい)', romaji: 'Samui' },
    'bagus': { jp: 'いい / 良い', romaji: 'Ii / Yoi' },
    'cantik': { jp: '綺麗 (きれい)', romaji: 'Kirei' },
    'tampan': { jp: 'かっこいい', romaji: 'Kakkoii' },
    'lucu': { jp: 'かわいい', romaji: 'Kawaii' },
    'mahal': { jp: '高い (たかい)', romaji: 'Takai' },
    'murah': { jp: '安い (やすい)', romaji: 'Yasui' },
    'cepat': { jp: '速い (はやい)', romaji: 'Hayai' },
    'lambat': { jp: '遅い (おそい)', romaji: 'Osoi' },
    'baru': { jp: '新しい (あたらしい)', romaji: 'Atarashii' },
    'sulit': { jp: '難しい (むずかしい)', romaji: 'Muzukashii' },
    'mudah': { jp: '簡単 (かんたん)', romaji: 'Kantan' },
    'menyenangkan': { jp: '楽しい (たのしい)', romaji: 'Tanoshii' },
    // Emosi
    'senang': { jp: '嬉しい (うれしい)', romaji: 'Ureshii' },
    'sedih': { jp: '悲しい (かなしい)', romaji: 'Kanashii' },
    'marah': { jp: '怒っている', romaji: 'Okotte iru' },
    'takut': { jp: '怖い (こわい)', romaji: 'Kowai' },
    'lelah': { jp: '疲れた (つかれた)', romaji: 'Tsukareta' },
    'suka': { jp: '好き (すき)', romaji: 'Suki' },
    'cinta': { jp: '愛 (あい)', romaji: 'Ai' },
    'saya suka kamu': { jp: '好きです', romaji: 'Suki desu' },
    'saya cinta kamu': { jp: '愛しています', romaji: 'Aishite imasu' },
    // Belanja & Perjalanan
    'berapa harganya': { jp: 'いくらですか', romaji: 'Ikura desu ka' },
    'terlalu mahal': { jp: '高すぎます', romaji: 'Takasugimasu' },
    'saya mau ini': { jp: 'これをください', romaji: 'Kore o kudasai' },
    'tiket': { jp: '切符 (きっぷ)', romaji: 'Kippu' },
    // Kalimat Penting
    'saya tidak mengerti': { jp: 'わかりません', romaji: 'Wakarimasen' },
    'saya mengerti': { jp: 'わかりました', romaji: 'Wakarimashita' },
    'saya sedang belajar bahasa jepang': { jp: '日本語を勉強しています', romaji: 'Nihongo o benkyou shite imasu' },
    'apa ini': { jp: 'これは何ですか', romaji: 'Kore wa nan desu ka' },
    'di mana toiletnya': { jp: 'トイレはどこですか', romaji: 'Toire wa doko desu ka' },
    'tunggu sebentar': { jp: 'ちょっと待ってください', romaji: 'Chotto matte kudasai' },
    'tidak apa-apa': { jp: '大丈夫です', romaji: 'Daijoubu desu' },
    'saya mau pulang': { jp: '帰りたいです', romaji: 'Kaeritai desu' },
    'bahasa jepang': { jp: '日本語', romaji: 'Nihongo' },
    'jepang': { jp: '日本', romaji: 'Nihon' },
    'indonesia': { jp: 'インドネシア', romaji: 'Indoneshia' },
    // Warna
    'merah': { jp: '赤 (あか)', romaji: 'Aka' },
    'biru': { jp: '青 (あお)', romaji: 'Ao' },
    'kuning': { jp: '黄色 (きいろ)', romaji: 'Kiiro' },
    'hijau': { jp: '緑 (みどり)', romaji: 'Midori' },
    'putih': { jp: '白 (しろ)', romaji: 'Shiro' },
    'hitam': { jp: '黒 (くろ)', romaji: 'Kuro' },
    // Alam
    'hujan': { jp: '雨', romaji: 'Ame' },
    'salju': { jp: '雪', romaji: 'Yuki' },
    'matahari': { jp: '太陽', romaji: 'Taiyou' },
    'bulan': { jp: '月', romaji: 'Tsuki' },
    'bintang': { jp: '星', romaji: 'Hoshi' },
    'gunung': { jp: '山', romaji: 'Yama' },
    'laut': { jp: '海', romaji: 'Umi' },
    'bunga': { jp: '花', romaji: 'Hana' },
    'sakura': { jp: '桜', romaji: 'Sakura' },
    // Hewan
    'kucing': { jp: '猫 (ねこ)', romaji: 'Neko' },
    'anjing': { jp: '犬 (いぬ)', romaji: 'Inu' },
    'burung': { jp: '鳥 (とり)', romaji: 'Tori' },
    'ikan': { jp: '魚 (さかな)', romaji: 'Sakana' },
    'kuda': { jp: '馬 (うま)', romaji: 'Uma' },
    // Tambahan Sehari-hari
    'lapar': { jp: 'お腹が空きました', romaji: 'Onaka ga sukimashita' },
    'haus': { jp: '喉が渇きました', romaji: 'Nodo ga kawakimashita' },
    'makan': { jp: '食べる (たべる)', romaji: 'Taberu' },
    'minum': { jp: '飲む (のむ)', romaji: 'Nomu' },
    'tidur': { jp: '寝る (ねる)', romaji: 'Neru' },
    'pergi': { jp: '行く (いく)', romaji: 'Iku' },
    'datang': { jp: '来る (くる)', romaji: 'Kuru' },
    'belajar': { jp: '勉強する', romaji: 'Benkyou suru' },
    'bekerja': { jp: '働く (はたらく)', romaji: 'Hataraku' },
    'bermain': { jp: '遊ぶ (あそぶ)', romaji: 'Asobu' },
    'selamat malam': { jp: 'こんばんは', romaji: 'Konbanwa' },
    'selamat tidur': { jp: 'おやすみなさい', romaji: 'Oyasumi nasai' },
    'sampai jumpa': { jp: 'またね / さようなら', romaji: 'Mata ne / Sayounara' },
    'hati-hati': { jp: '気をつけて', romaji: 'Ki o tsukete' },
    'semangat': { jp: '頑張って', romaji: 'Ganbatte' },
};

function translateToJapanese(text) {
    const lower = text.toLowerCase().trim();
    const sortedKeys = Object.keys(TRANSLATE_DICT).sort((a, b) => b.length - a.length);
    // Match longest phrase first
    for (const key of sortedKeys) {
        if (lower === key || lower.includes(key)) {
            const entry = TRANSLATE_DICT[key];
            return { found: true, original: key, japanese: entry.jp, romaji: entry.romaji, single: true };
        }
    }
    // Try per-word translation
    const words = lower.split(/\s+/);
    const results = [];
    const notFound = [];
    for (const word of words) {
        if (TRANSLATE_DICT[word]) {
            results.push({ original: word, japanese: TRANSLATE_DICT[word].jp, romaji: TRANSLATE_DICT[word].romaji });
        } else { notFound.push(word); }
    }
    if (results.length > 0) return { found: true, results, notFound, single: false };
    return { found: false };
}

function formatTranslation(result) {
    if (result.single) {
        return `🇯🇵 Terjemahan:\n\n"${result.original}"\n→  ${result.japanese}\n📖 Romaji: ${result.romaji}\n\n🔊 Tip: Coba ucapkan dengan mode Pronunciation di menu Latihan!`;
    }
    let text = '🇯🇵 Terjemahan:\n\n';
    result.results.forEach(r => { text += `• "${r.original}" → ${r.japanese} (${r.romaji})\n`; });
    if (result.notFound && result.notFound.length > 0) text += `\n⚠️ Belum tersedia: ${result.notFound.join(', ')}`;
    text += '\n\n💡 Tip: Ketik kata atau frasa Indonesia untuk diterjemahkan!';
    return text;
}

// Online translation via MyMemory API (free, no API key)
async function translateOnline(text) {
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=id|ja`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.responseStatus === 200 && data.responseData.translatedText) {
            const translated = data.responseData.translatedText;

            // Try to get romaji (ja-Latn) if possible, though MyMemory sometimes struggles with it
            // We'll provide a fallback romaji or just skip it if not found
            return {
                success: true,
                original: text,
                japanese: translated,
                romaji: '(tidak tersedia)'
            };
        }
        return { success: false };
    } catch (err) {
        console.error('Translation API error:', err);
        return { success: false };
    }
}


function isTranslationRequest(text) {
    const lower = text.toLowerCase();
    const keywords = ['terjemahkan', 'terjemahan', 'translate', 'bahasa jepangnya', 'apa jepangnya', 'ke jepang', 'dalam jepang', 'artinya', 'arti dari', 'cara bilang', 'gimana bilang'];
    return keywords.some(k => lower.includes(k));
}

function extractTranslationQuery(text) {
    let result = text.toLowerCase();
    const removePatterns = [/terjemahkan\s*/i, /terjemahan\s*/i, /translate\s*/i, /apa bahasa jepangnya\s*/i, /bahasa jepangnya\s*/i, /apa jepangnya\s*/i, /dalam bahasa jepang\s*/i, /dalam jepang\s*/i, /ke bahasa jepang\s*/i, /ke jepang\s*/i, /artinya apa\s*/i, /arti dari\s*/i, /artinya\s*/i, /cara bilang\s*/i, /gimana bilang\s*/i, /[?？!！.。,、]/g];
    for (const p of removePatterns) { result = result.replace(p, ''); }
    return result.trim();
}

// ===== Pusat Bantuan LearnJapanGo =====
function initAIChat() {
    console.log('🤖 Initializing Help Center Page...');
    const send = document.getElementById('aiChatSend');
    const input = document.getElementById('aiChatInput');
    const messages = document.getElementById('aiChatMessages');
    const suggestionsContainer = document.getElementById('aiChatSuggestions');

    if (!messages) return;

    // Helper: Add Message
    const addMessage = (text, role) => {
        const typing = messages.querySelector('.typing');
        if (typing) typing.remove();

        const msg = document.createElement('div');
        msg.className = `ai-message ${role}`;
        msg.style.whiteSpace = 'pre-line';
        msg.textContent = text;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    };

    // Helper: Show Typing
    const showTyping = () => {
        const msg = document.createElement('div');
        msg.className = 'ai-message bot typing';
        msg.innerHTML = `
            <span class="typing-text">Tunggu sebentar ya kakak 🤖</span>
            <div class="typing-dots-row">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    };

    // FAQ Data
    const faqData = [
        { q: "🌐 Menerjemahkan?", a: "Saya bisa menerjemahkan kata atau kalimat apapun dari Indonesia ke Jepang!\n\nContoh:\n• 'terjemahkan saya lapar'\n• 'apa bahasa jepangnya selamat malam'\n• Atau langsung ketik kalimat apapun!\n\n🔌 Online: Terjemahan dari Google via MyMemory\n📚 Offline: 200+ kata dasar tersedia" },
        { q: "Materi Belajar?", a: "Klik menu 'Materi' untuk belajar Hiragana, Katakana, dan Tata Bahasa. Semuanya disusun agar mudah dipelajari pemula (N5)." },
        { q: "Cara Latihan?", a: "Di menu 'Latihan', pilih 'Flashcards' untuk menghafal, atau 'Writing' untuk berlatih menulis Hiragana. Ada juga 'Pronunciation' untuk melatih suaramu!" },
        { q: "Sistem Level?", a: "Selesaikan materi dan kuis untuk naik level! Level tinggi akan membuka lencana prestisius di profilmu." },
        { q: "Simpan Materi?", a: "Klik ikon ⭐ bintang pada materi apapun untuk menyimpannya ke Dashboard agar bisa dibuka lagi dengan cepat." },
    ];



    // FAQ Render
    if (suggestionsContainer) {
        suggestionsContainer.innerHTML = '';
        faqData.forEach(item => {
            const chip = document.createElement('div');
            chip.className = 'faq-chip';
            chip.textContent = item.q;
            chip.onclick = () => {
                addMessage(item.q, 'user');
                setTimeout(() => {
                    showTyping();
                    setTimeout(() => addMessage(item.a, 'bot'), 800);
                }, 200);
            };
            suggestionsContainer.appendChild(chip);
        });
    }

    // Handle Send
    const handleSend = async () => {
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';

        const lower = text.toLowerCase();

        // Search in FAQ
        const faqMatch = faqData.find(f => lower.includes(f.q.toLowerCase().replace('🌐 ', '').replace('?', '')));
        if (faqMatch) {
            showTyping();
            setTimeout(() => addMessage(faqMatch.a, 'bot'), 800);
            return;
        }

        // Translation logic
        const query = isTranslationRequest(lower) ? extractTranslationQuery(text) : text;

        // Priority:
        // 1. If it's a single word and in dictionary -> use dictionary
        // 2. If it's a short phrase and in dictionary -> use dictionary
        // 3. Otherwise -> try online

        const localResult = translateToJapanese(query);
        const isLongSentence = query.split(/\s+/).length > 2;

        if (localResult.found && !isLongSentence) {
            showTyping();
            setTimeout(() => addMessage(formatTranslation(localResult), 'bot'), 800);
            return;
        }

        // Online API with feedback
        showTyping();
        const typingMsg = messages.querySelector('.typing');
        const statusMsg = document.createElement('div');
        statusMsg.className = 'ai-message bot-status';
        statusMsg.style.fontSize = '0.8rem';
        statusMsg.style.opacity = '0.7';
        statusMsg.textContent = 'Tunggu sebentar ya kakak 🤖';
        messages.insertBefore(statusMsg, typingMsg);

        const apiResult = await translateOnline(query);
        statusMsg.remove();

        if (apiResult.success) {
            let response = `🇯🇵 Terjemahan Online:\n\n"${apiResult.original}"\n→  ${apiResult.japanese}`;
            if (apiResult.romaji && apiResult.romaji !== '(tidak tersedia)') {
                response += `\n📖 Romaji: ${apiResult.romaji}`;
            }
            response += `\n\n🌐 Sumber: MyMemory/Google\n💡 Tip: Latih kalimat ini di menu Latihan!`;
            addMessage(response, 'bot');
        } else if (localResult.found) {
            // Fallback to local if online fails
            addMessage(formatTranslation(localResult), 'bot');
        } else {
            addMessage(`Maaf, saya tidak dapat menemukan terjemahan untuk "${query}" saat ini. Coba kata yang lebih sederhana!`, 'bot');
        }
    };



    if (send) send.onclick = handleSend;
    if (input) {
        input.onkeypress = (e) => {
            if (e.key === 'Enter') handleSend();
        };
    }
}


// ===== Additional Practice Modes =====
function initAdditionalPractice() {
    // Add cards to practice page if needed
    const practiceGrid = document.querySelector('.practice-grid');
    if (practiceGrid && !document.getElementById('practice-listening')) {
        const newCards = `
            <div class="practice-card" data-practice="listening" id="practice-listening">
                <div class="practice-icon">🎧</div>
                <h3>Listening</h3>
                <p>Latih pendengaran Romaji/Hiragana</p>
            </div>
            <div class="practice-card" data-practice="puzzle" id="practice-puzzle">
                <div class="practice-icon">🧩</div>
                <h3>Puzzle Kata</h3>
                <p>Cocokkan kata dan arti</p>
            </div>
            <div class="practice-card" data-practice="grammar">
                <div class="practice-icon">🏗️</div>
                <h3>Grammar Builder</h3>
                <p>Susun kalimat Jepang yang benar</p>
            </div>
        `;
        practiceGrid.innerHTML += newCards;
        initializePracticeListeners(); // Re-bind
    }
}

// Override openPractice to support new modes
const originalOpenPractice = typeof openPractice !== 'undefined' ? openPractice : null;
openPractice = function (type) {
    if (type === 'listening') openListeningModal();
    else if (type === 'puzzle') openPuzzleModal();
    else if (type === 'grammar') openGrammarModal();
    else if (originalOpenPractice) originalOpenPractice(type);
};

// Listening Mode
function openListeningModal() {
    const modal = document.getElementById('listeningModal');
    modal.classList.add('active');

    let currentWord = SampleVocabulary[Math.floor(Math.random() * SampleVocabulary.length)];

    document.getElementById('playListeningAudio').onclick = () => playAudio(currentWord.word);

    document.getElementById('checkListening').onclick = () => {
        const answer = document.getElementById('listeningAnswer').value.trim().toLowerCase();
        if (answer === currentWord.romaji.toLowerCase() || answer === currentWord.word) {
            showToast('success', 'Benar! Pintar sekali.');
            addExp(15);
            awardBadge('listening-pro');
            closeModal('listeningModal');
        } else {
            showToast('error', `Salah. Itu adalah "${currentWord.romaji}"`);
        }
    };
}

// Puzzle Mode
function openPuzzleModal() {
    const modal = document.getElementById('puzzleModal');
    modal.classList.add('active');

    const grid = document.getElementById('puzzleGrid');
    const timerEl = document.getElementById('puzzleTimer');
    const attemptsEl = document.getElementById('puzzleAttempts');

    let attempts = 0;
    let seconds = 60;
    let selected = null;
    let matched = 0;

    // Reset display
    timerEl.textContent = seconds + 's';
    attemptsEl.textContent = '0';

    // Start Timer
    const timerInterval = setInterval(() => {
        if (!modal.classList.contains('active')) {
            clearInterval(timerInterval);
            return;
        }
        seconds--;
        timerEl.textContent = seconds + 's';

        if (seconds <= 0) {
            clearInterval(timerInterval);
            showToast('error', 'Waktu habis! Puzzle ditutup.');
            closeModal('puzzleModal');
        }
    }, 1000);

    // Pick 4 words
    const words = [...SampleVocabulary].sort(() => 0.5 - Math.random()).slice(0, 4);
    const tiles = [];
    words.forEach(w => {
        tiles.push({ id: w.word, text: w.word, pair: w.word });
        tiles.push({ id: w.word + '_m', text: w.meaning, pair: w.word });
    });

    tiles.sort(() => 0.5 - Math.random());

    grid.innerHTML = '';
    tiles.forEach(tile => {
        const div = document.createElement('div');
        div.className = 'puzzle-tile';
        div.textContent = tile.text;
        div.onclick = () => {
            if (div.classList.contains('matched') || div.classList.contains('selected')) return;

            div.classList.add('selected');
            if (!selected) {
                selected = { dom: div, data: tile };
            } else {
                attempts++;
                attemptsEl.textContent = attempts;

                if (selected.data.pair === tile.pair && selected.dom !== div) {
                    div.classList.add('matched');
                    selected.dom.classList.add('matched');
                    matched++;
                    if (matched === 4) {
                        clearInterval(timerInterval);
                        showToast('success', `Puzzle selesai dalam ${attempts} percobaan!`);
                        addExp(25);
                        closeModal('puzzleModal');
                    }
                } else {
                    const prev = selected.dom;
                    setTimeout(() => {
                        div.classList.remove('selected');
                        prev.classList.remove('selected');
                    }, 500);
                }
                selected = null;
            }
        };
        grid.appendChild(div);
    });
}

// Grammar Builder
function openGrammarModal() {
    const modal = document.getElementById('grammarBuilderModal');
    modal.classList.add('active');

    const target = "Saya makan sushi.";
    const correctOrder = ["私", "は", "寿司", "を", "食べます"];
    const poolWords = ["私", "は", "寿司", "を", "食べます", "魚", "の", "です"].sort(() => 0.5 - Math.random());

    const sentenceSlots = document.getElementById('sentenceSlots');
    const wordPool = document.getElementById('wordPool');

    sentenceSlots.innerHTML = '';
    wordPool.innerHTML = '';

    poolWords.forEach(word => {
        const div = document.createElement('div');
        div.className = 'word-tile';
        div.textContent = word;
        div.onclick = () => {
            if (div.parentElement === wordPool) {
                sentenceSlots.appendChild(div);
            } else {
                wordPool.appendChild(div);
            }
        };
        wordPool.appendChild(div);
    });

    document.getElementById('resetBuilder').onclick = () => {
        Array.from(sentenceSlots.children).forEach(word => wordPool.appendChild(word));
    };

    document.getElementById('checkBuilder').onclick = () => {
        const currentOrder = Array.from(sentenceSlots.children).map(c => c.textContent);
        if (JSON.stringify(currentOrder) === JSON.stringify(correctOrder)) {
            showToast('success', 'Kalimat benar sempurna!');
            addExp(30);
            closeModal('grammarBuilderModal');
        } else {
            showToast('error', 'Susunan kalimat masih salah.');
        }
    };
}

// ===== Edit Target Button =====
document.addEventListener('click', (e) => {
    if (e.target.id === 'editTargetBtn') {
        openSettings();
    }
});





// Pronunciation Practice Logic (Speech Recognition)
function openPronunciationModal() {
    const modal = document.getElementById('pronunciationModal');
    modal.classList.add('active');

    const recordBtn = document.getElementById('recordBtn');
    const status = document.getElementById('recordStatus');
    const resultArea = document.getElementById('pronounceResult');
    const targetChar = document.getElementById('pronounceTargetChar');
    const targetRomaji = document.getElementById('pronounceTargetRomaji');

    // Pick random target
    const target = SampleVocabulary[Math.floor(Math.random() * SampleVocabulary.length)];
    targetChar.textContent = target.word;
    targetRomaji.textContent = target.romaji;
    resultArea.style.display = 'none';

    let recognition = null;
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.lang = 'ja-JP';
        recognition.interimResults = false;

        recognition.onstart = () => {
            recordBtn.classList.add('recording');
            status.textContent = "Mendengarkan... Silakan bicara.";
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const accuracy = Math.floor(Math.random() * 40) + 60; // Mock comparison for demo

            resultArea.style.display = 'block';
            document.getElementById('transcriptText').textContent = `"${transcript}"`;
            document.getElementById('pronounceAccuracy').textContent = `${accuracy}%`;

            if (accuracy > 80) {
                showToast('success', 'Pengucapan sangat bagus!');
                addExp(20);
            }
        };

        recognition.onend = () => {
            recordBtn.classList.remove('recording');
            status.textContent = "Klik mic untuk ulang...";
        };

        recognition.onerror = () => {
            recordBtn.classList.remove('recording');
            status.textContent = "Gagal mendeteksi suara.";
        };
    }

    recordBtn.onclick = () => {
        if (!recognition) {
            showToast('error', 'Browser Anda tidak mendukung Speech Recognition');
            return;
        }
        recognition.start();
    };
}



// Override openPractice to support new modes
openPractice = function (type) {
    if (type === 'listening') openListeningModal();
    else if (type === 'puzzle') openPuzzleModal();
    else if (type === 'grammar') openGrammarModal();
    else if (type === 'pronunciation') openPronunciationModal();
    else if (originalOpenPractice) originalOpenPractice(type);
};

// Add card to practice page UI
const originalInitAdditionalPractice = initAdditionalPractice;
initAdditionalPractice = function () {
    originalInitAdditionalPractice();
    const practiceGrid = document.querySelector('.practice-grid');
    if (practiceGrid && !document.getElementById('practice-pronunciation')) {
        practiceGrid.innerHTML += `
            <div class="practice-card" data-practice="pronunciation" id="practice-pronunciation">
                <div class="practice-icon">🗣️</div>
                <h3>Pronunciation</h3>
                <p>Uji pengucapan dengan mic</p>
            </div>
        `;
        initializePracticeListeners();
    }
};

console.log('🌸 LearnJapanGo Personal Learning App Initialized!');

