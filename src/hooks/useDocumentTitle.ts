import { useEffect } from 'react';

export default function useDocumentTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} | Eternal` : 'Eternal';
    return () => { document.title = prev; };
  }, [title]);
}
