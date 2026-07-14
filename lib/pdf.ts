import jsPDF from "jspdf";

export function downloadPDF(
  title: string,
  report: string
) {
  const pdf = new jsPDF();

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);

  pdf.text(title, 15, 20);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);

  const lines = pdf.splitTextToSize(report, 180);

  pdf.text(lines, 15, 35);

  pdf.save(`${title}.pdf`);
}