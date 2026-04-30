import styles from './Notes.module.css';

const mockNotes = [
  { id: 1, title: 'Zakupy na sobotę', content: 'Mleko, jajka, chleb, coś na obiad, owoce, kawa.', tag: 'Dom' },
  { id: 2, title: 'Projekt na studia', content: 'Dokończyć analizę danych i przygotować prezentację na wtorek.', tag: 'Uczelnia' },
  { id: 3, title: 'Prezent dla mamy', content: 'Sprawdzić biżuterię albo jakąś fajną książkę o ogrodnictwie.', tag: 'Pomysły' },
  { id: 4, title: 'Wymiana opon', content: 'Zadzwonić do mechanika i umówić się na przyszły tydzień.', tag: 'Auto' },
];

export default function NotesPage() {
  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Notatki & Przypomnienia</h1>
        <button className="btn btn-primary">+ Nowa notatka</button>
      </header>

      <div className={styles.notesGrid}>
        {mockNotes.map(note => (
          <div key={note.id} className={`glass-card ${styles.noteCard}`}>
            <h3 className={styles.noteTitle}>{note.title}</h3>
            <p className={styles.noteContent}>{note.content}</p>
            <div className={styles.noteFooter}>
              <span className={styles.noteTag}>{note.tag}</span>
              <span>2 dni temu</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
