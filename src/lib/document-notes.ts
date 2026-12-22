export interface ParsedProjectNotes {
  projectTitle: string;
  notes: string;
}

export function parseProjectNotes(rawNotes?: string | null): ParsedProjectNotes {
  if (!rawNotes) {
    return { projectTitle: '', notes: '' };
  }

  const normalized = rawNotes.replace(/\r\n/g, '\n');
  const match = normalized.match(/(?:^|\n)Proyecto:\s*([^\n]*)/);

  if (match) {
    const projectTitle = match[1].trim();
    const withoutProject = normalized
      .replace(/(?:^|\n)Proyecto:\s*[^\n]*(?:\n|$)/, (segment, offset) => {
        if (offset === 0) return '';
        return segment.endsWith('\n') ? '\n' : '';
      })
      .trim();

    return { projectTitle, notes: withoutProject };
  }

  // Handle converted quotes like: "Convertida de Cotización 173. Proyecto: Cocina\nNotas..."
  const inlineMatch = normalized.match(/Proyecto:\s*([^\n]*)/);
  if (inlineMatch) {
    const projectTitle = inlineMatch[1].trim();
    const withoutProject = normalized
      .replace(/\s*Proyecto:\s*[^\n]*(?:\n|$)/, '\n')
      .replace(/\n{2,}/g, '\n')
      .trim();

    return { projectTitle, notes: withoutProject };
  }

  return { projectTitle: '', notes: normalized };
}

export function buildProjectNotes(projectTitle: string, notes: string): string {
  const trimmedProject = projectTitle.trim();
  const trimmedNotes = notes.trim();

  if (!trimmedProject) {
    return notes;
  }

  return trimmedNotes
    ? `Proyecto: ${trimmedProject}\n${notes}`
    : `Proyecto: ${trimmedProject}`;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
