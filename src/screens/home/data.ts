import type { DiscoverItem, LibraryItem, LibraryKind } from './types';

import focusSystemsCover from '../../../assets/images/book-covers/focus-systems-epub.png';
import gradSeminarCover from '../../../assets/images/book-covers/grad-seminar-pack.png';
import marketLandscapeCover from '../../../assets/images/book-covers/market-landscape-brief.png';
import neuralReadingCover from '../../../assets/images/book-covers/neural-reading-paper.png';
import productSyncCover from '../../../assets/images/book-covers/product-sync-recap.png';
import researchNotesCover from '../../../assets/images/book-covers/research-notes-q3.png';
import slidesAccessibilityCover from '../../../assets/images/book-covers/slides-accessibility.png';
import weeklyStrategyCover from '../../../assets/images/book-covers/weekly-strategy-memo.png';
import anOfferPdf from '../../../assets/books/an-offer-from-a-gentleman.pdf';
import anOfferCover from '../../../assets/images/book-covers/an-offer-from-a-gentleman.png';
import accessibleReadingCover from '../../../assets/images/discover-covers/accessible-reading-guide.png';
import learningAudioCover from '../../../assets/images/discover-covers/learning-with-audio.png';
import listeningFocusCover from '../../../assets/images/discover-covers/listening-for-focus.png';
import meetingsReplayingCover from '../../../assets/images/discover-covers/meetings-worth-replaying.png';
import notesAfterClassCover from '../../../assets/images/discover-covers/notes-after-class.png';
import portableRoutineCover from '../../../assets/images/discover-covers/portable-reading-routine.png';
import readerWorkflowsCover from '../../../assets/images/discover-covers/reader-friendly-workflows.png';
import researchSprintCover from '../../../assets/images/discover-covers/research-sprint-kit.png';
import slidesSummariesCover from '../../../assets/images/discover-covers/slides-to-summaries.png';
import studyNotesCover from '../../../assets/images/discover-covers/study-notes-that-stick.png';

export const libraryItems: LibraryItem[] = [
  {
    id: 'an-offer-from-a-gentleman',
    title: 'An Offer from a Gentleman',
    kind: 'pdf',
    progress: 0,
    readerType: 'pdf',
    source: 'sample',
    fileName: 'An Offer from a Gentleman.pdf',
    fileAsset: anOfferPdf,
    coverAsset: anOfferCover,
  },
  { id: 'research-notes-q3', title: 'Research notes Q3', kind: 'notes', progress: 68, readerType: 'unsupported', source: 'sample', coverAsset: researchNotesCover },
  { id: 'product-sync-recap', title: 'Product sync recap', kind: 'audio', progress: 12, readerType: 'unsupported', source: 'sample', coverAsset: productSyncCover },
  { id: 'neural-reading-paper', title: 'Neural reading paper', kind: 'pdf', progress: 44, readerType: 'pdf', source: 'sample', coverAsset: neuralReadingCover },
  { id: 'slides-accessibility', title: 'Accessibility workshop slides', kind: 'slides', progress: 80, readerType: 'unsupported', source: 'sample', coverAsset: slidesAccessibilityCover },
  { id: 'market-landscape-brief', title: 'Market landscape brief', kind: 'pdf', progress: 31, readerType: 'pdf', source: 'sample', coverAsset: marketLandscapeCover },
  { id: 'focus-systems-epub', title: 'Focus systems handbook', kind: 'epub', progress: 56, readerType: 'epub', source: 'sample', coverAsset: focusSystemsCover },
  { id: 'grad-seminar-pack', title: 'Graduate seminar packet', kind: 'pdf', progress: 7, readerType: 'pdf', source: 'sample', coverAsset: gradSeminarCover },
  { id: 'weekly-strategy-memo', title: 'Weekly strategy memo', kind: 'audio', progress: 92, readerType: 'unsupported', source: 'sample', coverAsset: weeklyStrategyCover },
];

export const discoverItems: DiscoverItem[] = [
  { id: 'learning-with-audio', title: 'Learning with audio', shelf: 'Recommended for you', coverAsset: learningAudioCover },
  { id: 'reader-friendly-workflows', title: 'Reader-friendly workflows', shelf: 'Recommended for you', coverAsset: readerWorkflowsCover },
  { id: 'study-notes-that-stick', title: 'Study notes that stick', shelf: 'Recommended for you', coverAsset: studyNotesCover },
  { id: 'meetings-worth-replaying', title: 'Meetings worth replaying', shelf: 'Recommended for you', coverAsset: meetingsReplayingCover },
  { id: 'accessible-reading-guide', title: 'Accessible reading guide', shelf: 'Recommended for you', coverAsset: accessibleReadingCover },
  { id: 'research-sprint-kit', title: 'Research sprint kit', shelf: 'New this week', coverAsset: researchSprintCover },
  { id: 'listening-for-focus', title: 'Listening for focus', shelf: 'New this week', coverAsset: listeningFocusCover },
  { id: 'slides-to-summaries', title: 'Slides to summaries', shelf: 'New this week', coverAsset: slidesSummariesCover },
  { id: 'portable-reading-routine', title: 'Portable reading routine', shelf: 'New this week', coverAsset: portableRoutineCover },
  { id: 'notes-after-class', title: 'Notes after class', shelf: 'New this week', coverAsset: notesAfterClassCover },
];

export const kindLabels: Record<LibraryKind, string> = {
  doc: 'Doc',
  audio: 'Audio',
  epub: 'Epub',
  notes: 'Notes',
  pdf: 'PDF',
  slides: 'Slides',
};
