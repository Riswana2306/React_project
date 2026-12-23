const ReactTestPdfViewer = () => {
  const pdfUrl = '/assets/Day-04/React Test 1.pdf'

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">React Test 1.pdf</h3>
          <p className="text-sm text-slate-500">Original PDF resource found in Day4/</p>
        </div>
        <div className="flex gap-2">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Open in New Tab
          </a>
          <a
            href={pdfUrl}
            download
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Download PDF
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
        <iframe
          src={pdfUrl}
          title="React Test 1 PDF"
          className="h-[600px] w-full"
        />
      </div>
    </div>
  )
}

export default ReactTestPdfViewer
