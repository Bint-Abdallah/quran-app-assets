export interface TawhidBook {
    id: string;
    title: string;
    arabicTitle: string;
    author: string;
    description: string;
    pdfSource: any;
    audios: {
        id: number;
        title: string;
        source: any;
    }[];
}

export const tawhidBooks: TawhidBook[] = [
    {
        id: 'ussul-uth-thalata',
        title: 'Les Trois Fondements',
        arabicTitle: 'الأصول الثلاثة',
        author: 'Muhammad Ibn Abd al-Wahhab',
        description: 'Un livre essentiel expliquant les trois questions posées dans la tombe : Qui est ton Seigneur ? Quelle est ta religion ? Qui est ton Prophète ?',
        pdfSource: require('./Ussul-uth-thalata/Al-Ussul-ath-Thalata.pdf'),
        audios: [
            { id: 1, title: 'Introduction', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 1.mp3') },
            { id: 2, title: 'Partie 2', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 2.mp3') },
            { id: 3, title: 'Partie 3', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 3.mp3') },
            { id: 4, title: 'Partie 4', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 4.mp3') },
            { id: 5, title: 'Partie 5', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 5.mp3') },
            { id: 6, title: 'Partie 6', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 6.mp3') },
            { id: 7, title: 'Partie 7', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 7.mp3') },
            { id: 8, title: 'Partie 8', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 8.mp3') },
            { id: 9, title: 'Partie 9', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 9.mp3') },
            { id: 10, title: 'Partie 10', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 10.mp3') },
            { id: 11, title: 'Partie 11', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 11.mp3') },
            { id: 12, title: 'Partie 12', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 12.mp3') },
            { id: 13, title: 'Partie 13', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 13.mp3') },
            { id: 14, title: 'Partie 14', source: require('./Ussul-uth-thalata/Ussul-uth-thalata 14.mp3') },
        ]
    },
    {
        id: 'nawakhidul-islam',
        title: 'Les Annulatifs de l\'Islam',
        arabicTitle: 'نواقض الإسلام',
        author: 'Muhammad Ibn Abd al-Wahhab',
        description: 'Un livre important expliquant les dix actes qui annulent l\'Islam et font sortir une personne de la religion.',
        pdfSource: require('./Nawakhidul islam/nawakhidul-islam.pdf'),
        audios: [
            { id: 1, title: 'Introduction', source: require('./Nawakhidul islam/nawaakhidul-islam 1.mp3') },
            { id: 2, title: 'Partie 2', source: require('./Nawakhidul islam/nawaakhidul-islam 2.mp3') },
            { id: 3, title: 'Partie 3', source: require('./Nawakhidul islam/nawaakhidul-islam 3.mp3') },
            { id: 4, title: 'Partie 4', source: require('./Nawakhidul islam/nawaakhidul-islam 4.mp3') },
            { id: 5, title: 'Partie 5', source: require('./Nawakhidul islam/nawaakhidul-islam 5.mp3') },
            { id: 6, title: 'Partie 6', source: require('./Nawakhidul islam/nawaakhidul-islam 6.mp3') },
            { id: 7, title: 'Partie 7', source: require('./Nawakhidul islam/nawaakhidul-islam 7.mp3') },
            { id: 8, title: 'Partie 8', source: require('./Nawakhidul islam/nawaakhidul-islam 8.mp3') },
            { id: 9, title: 'Partie 9', source: require('./Nawakhidul islam/nawaakhidul-islam 9.mp3') },
            { id: 10, title: 'Partie 10', source: require('./Nawakhidul islam/nawaakhidul-islam 10.mp3') },
        ]
    },
    {
        id: 'soual-wal-jawab-fil-aqida',
        title: '50 Questions-Réponses sur la Aqida',
        arabicTitle: '٥٠ سؤلا وجوابا في العقيدة',
        author: 'Sheikh Muhammad Ibn Salih al-Uthaymin',
        description: 'Un livre de questions-réponses essentielles sur la croyance islamique (Aqida), couvrant les fondements de la foi.',
        pdfSource: require('./SouAl wal diawab fil hakhida/50-questions-aqida.pdf'),
        audios: [
            { id: 1, title: 'Introduction', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 1.mp3') },
            { id: 2, title: 'Partie 2', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 2.mp3') },
            { id: 3, title: 'Partie 3', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 3.mp3') },
            { id: 4, title: 'Partie 4', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 4.mp3') },
            { id: 5, title: 'Partie 5', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 5.mp3') },
            { id: 6, title: 'Partie 6', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 6.mp3') },
            { id: 7, title: 'Partie 7', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 7.mp3') },
            { id: 8, title: 'Partie 8', source: require('./SouAl wal diawab fil hakhida/SouAl wal diawab fil hakhida 8.mp3') },
        ]
    },
    {
        id: 'Lamiya',
        title: 'Al-Qasida Al-Lamiyyah',
        arabicTitle: 'القصيدة اللامية',
        author: 'Cheikh Al-Islam Ibn Taymiyyah',
        description: 'Un poème célèbre et concis résumant la croyance (Aqida) des gens de la Sunna et du consensus.',
        pdfSource: require('./Lamiyya/lamiyya.pdf'),
        audios: [
        ]
    }
];
