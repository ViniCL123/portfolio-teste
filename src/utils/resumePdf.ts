import { PORTFOLIO } from '../data/portfolio';

/**
 * Maps Unicode characters commonly used in Portuguese to PDF WinAnsiEncoding bytes
 * so downloaded PDFs render accents cleanly in all standard PDF viewers.
 */
function encodeWinAnsiPdfText(input: string): string {
  const map: Record<number, number> = {
    0x2013: 0x96, // en-dash –
    0x2014: 0x97, // em-dash —
    0x2018: 0x91, // ‘
    0x2019: 0x92, // ’
    0x201c: 0x93, // “
    0x201d: 0x94, // ”
    0x2022: 0x95, // •
    0x2026: 0x85, // …
  };

  let out = '';
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code === 0x28 || code === 0x29 || code === 0x5c) {
      out += `\\${input[i]}`;
    } else if (code >= 0x20 && code <= 0x7e) {
      out += input[i];
    } else {
      const byte = map[code] ?? (code >= 0xa0 && code <= 0xff ? code : 0x3f);
      out += `\\${byte.toString(8).padStart(3, '0')}`;
    }
  }
  return out;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePdfBytes(): Uint8Array<ArrayBuffer> {
  // A4 dimensions in PDF points: 595 x 842
  const left = 52;
  const right = 543;
  let y = 796;
  const ops: string[] = [];

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    gray: number
  ) => {
    ops.push(`${gray.toFixed(2)} g`);
    ops.push(`BT /${font} ${size} Tf 1 0 0 1 ${x} ${yPos} Tm (${encodeWinAnsiPdfText(text)}) Tj ET`);
  };

  const drawRule = (yPos: number, gray = 0.82, width = 0.6) => {
    ops.push(`${width} w ${gray.toFixed(2)} G ${left} ${yPos} m ${right} ${yPos} l S`);
  };

  const sectionHeading = (title: string) => {
    y -= 10;
    drawText(title.toUpperCase(), left, y, 'F2', 8.5, 0.16);
    y -= 4;
    drawRule(y, 0.78, 0.6);
    y -= 12;
  };

  // Header
  drawText(PORTFOLIO.name, left, y, 'F2', 19, 0.05);
  y -= 15;
  drawText(`${PORTFOLIO.role} · ${PORTFOLIO.institution} · ${PORTFOLIO.location}`, left, y, 'F1', 9.8, 0.30);
  y -= 13;
  drawText(
    `${PORTFOLIO.email}  ·  ${PORTFOLIO.phoneDisplay}  ·  ${PORTFOLIO.githubLabel}`,
    left,
    y,
    'F1',
    8.3,
    0.42
  );
  y -= 11;
  drawText(PORTFOLIO.linkedinLabel, left, y, 'F1', 8.3, 0.42);
  y -= 9;
  drawRule(y, 0.20, 1.0);
  y -= 8;

  // Resumo
  sectionHeading('Resumo');
  for (const line of wrapText(PORTFOLIO.resumeSummary, 102)) {
    drawText(line, left, y, 'F1', 9, 0.18);
    y -= 11.5;
  }

  // Formação
  sectionHeading('Formação Acadêmica');
  for (const item of PORTFOLIO.education) {
    drawText(`${item.title} — ${item.organization}`, left, y, 'F2', 9.5, 0.08);
    drawText(item.period, right - 76, y, 'F1', 8.2, 0.42);
    y -= 11.5;
    for (const line of wrapText(item.description, 102)) {
      drawText(line, left, y, 'F1', 8.6, 0.28);
      y -= 11;
    }
    y -= 4;
  }

  // Experiência
  sectionHeading('Experiência e Projetos Acadêmicos');
  for (const item of PORTFOLIO.experience) {
    drawText(`${item.title} — ${item.organization}`, left, y, 'F2', 9.5, 0.08);
    drawText(item.period, right - 76, y, 'F1', 8.2, 0.42);
    y -= 11.5;
    for (const line of wrapText(item.description, 102)) {
      drawText(line, left, y, 'F1', 8.6, 0.28);
      y -= 11;
    }
    if (item.highlights) {
      for (const hl of item.highlights) {
        const lines = wrapText(hl, 98);
        lines.forEach((line, idx) => {
          drawText(idx === 0 ? `• ${line}` : `  ${line}`, left + 6, y, 'F1', 8.4, 0.26);
          y -= 10.5;
        });
      }
    }
    y -= 4;
  }

  // Projetos
  sectionHeading('Projetos em Destaque');
  for (const project of PORTFOLIO.projects) {
    drawText(`${project.title} (${project.year})`, left, y, 'F2', 9.2, 0.08);
    drawText(project.technologies.slice(0, 3).join(' · '), right - 148, y, 'F1', 8, 0.42);
    y -= 11;
    for (const line of wrapText(project.summary, 102)) {
      drawText(line, left, y, 'F1', 8.5, 0.28);
      y -= 10.5;
    }
    y -= 4;
  }

  // Habilidades
  sectionHeading('Habilidades Técnicas');
  for (const group of PORTFOLIO.skills) {
    const label = `${group.category}: `;
    drawText(label, left, y, 'F2', 8.8, 0.12);
    drawText(group.items.join(', '), left + 104, y, 'F1', 8.5, 0.28);
    y -= 12.5;
  }

  const streamContent = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const buffer = new ArrayBuffer(pdf.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

export function downloadResumePdf(): void {
  const bytes = buildResumePdfBytes();
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Curriculo-Vinicius-Costa-Lopes.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
