import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { FileText, Download } from 'lucide-react';
import type { SchoolDocument } from '@/data/documents';

export function publishedPdf(file?: SchoolDocument['file']) {
  return file && /^\/documents\/(?:[\w-]+\/)*[\w.-]+\.pdf$/i.test(file) && existsSync(join(process.cwd(), 'public', file)) ? file : undefined;
}

export function DocumentStatus({ file, applicable }: { file?: string; applicable?: boolean }) {
  if (file) return <span className="doc-status available">Available</span>;
  return <span className="doc-status">{applicable === false ? 'Not applicable' : 'PDF'}</span>;
}

export function DocumentTable({ documents, title }: { documents: SchoolDocument[]; title: string }) {
  return <table className="document-table">
    <caption className="sr-only">{title}</caption>
    <thead><tr><th scope="col">Document</th><th scope="col">Status and access</th></tr></thead>
    <tbody>{documents.map(record => {
      const file = record.published && record.applicable !== false ? publishedPdf(record.file) : undefined;
      return <tr key={record.title}>
        <th scope="row"><span className="document-name"><FileText size={18} />{record.title}</span>
          <small>{record.category}</small>{record.description && <small>{record.description}</small>}
        </th>
        <td><DocumentStatus file={file} applicable={record.applicable} />
          {file && <>
            <div className="pdf-actions"><a href={file} target="_blank" rel="noreferrer">View PDF</a><a href={file} download><Download size={15} />Download</a></div>
            {record.issueDate && <small>Issued <time>{record.issueDate}</time></small>}
            {record.expires && <small>Valid until <time>{record.expires}</time></small>}
            {record.updated && <small>Updated <time>{record.updated}</time></small>}
          </>}
        </td>
      </tr>;
    })}</tbody>
  </table>;
}

export function InfoTable({ rows, title, pendingPdf = false }: { rows: { label: string; value: string }[]; title: string; pendingPdf?: boolean }) {
  return <table className="document-table info-table">
    <caption className="sr-only">{title}</caption>
    <tbody>{rows.map(({ label, value }) => <tr key={label}><th scope="row">{label}</th><td>{value || (pendingPdf ? <span className="doc-status">PDF</span> : <span className="pending-text">Awaiting school confirmation</span>)}</td></tr>)}</tbody>
  </table>;
}
