import { useEffect, useState } from 'react';

// Effet "machine à écrire" qui fait défiler une liste de mots
export function useTypewriter(words, { typing = 70, deleting = 40, pause = 1600 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setText(words[0]); return; }

    const word = words[index % words.length];
    let delay = isDeleting ? deleting : typing;
    if (!isDeleting && text === word) delay = pause;

    const t = setTimeout(() => {
      if (!isDeleting && text === word) setIsDeleting(true);
      else if (isDeleting && text === '') { setIsDeleting(false); setIndex((i) => i + 1); }
      else setText(word.slice(0, text.length + (isDeleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, isDeleting, index, words, typing, deleting, pause]);

  return text;
}
