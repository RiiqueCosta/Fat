import PDFDocument from 'pdfkit';

function money(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}

export function buildInvoicePdfBuffer({ company, invoice }) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    const chunks = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));

    doc.rect(0, 0, 595, 120).fill('#ff9a1f');
    doc.fillColor('#ffffff').fontSize(32).text(company.name || 'Lori-TI', 40, 40);
    doc.fontSize(16).text('SOLUÇÕES EM TI', 40, 78);
    doc.fontSize(11).text(company.phone || '', 440, 40, { align: 'right' });
    doc.text(company.site || '', 440, 58, { align: 'right' });
    doc.text(company.email || '', 440, 76, { align: 'right' });

    doc.fillColor('#333333').fontSize(34).text('FATURA', 40, 145);
    doc.fontSize(12).fillColor('#666666').text(new Intl.DateTimeFormat('pt-BR').format(new Date(invoice.issueDate)), 40, 185);

    doc.fillColor('#111111').fontSize(14).text(`FATURA PARA: ${invoice.client.name}`, 40, 230);
    doc.fontSize(12).fillColor('#666666').text(invoice.client.email || '', 40, 250);
    doc.text(invoice.client.company || '', 40, 267);

    doc.fillColor('#111111').fontSize(13)
      .text(`NÚMERO: ${invoice.number}`, 360, 230)
      .text(`DATA: ${new Intl.DateTimeFormat('pt-BR').format(new Date(invoice.issueDate))}`, 360, 250)
      .text(`VENCIMENTO: ${new Intl.DateTimeFormat('pt-BR').format(new Date(invoice.dueDate))}`, 360, 270);

    doc.rect(40, 330, 515, 28).fill('#ff9a1f');
    doc.fillColor('#ffffff').fontSize(12)
      .text('Descrição', 50, 338)
      .text('Qtd', 300, 338)
      .text('Preço unitário', 350, 338)
      .text('Imposto', 465, 338)
      .text('Total', 520, 338, { width: 50, align: 'right' });

    const subtotal = invoice.quantity * invoice.unitPrice;
    const tax = subtotal * (invoice.taxRate / 100);
    const total = subtotal + tax;

    doc.fillColor('#222222').fontSize(13)
      .text(invoice.description, 50, 380, { width: 220 })
      .text(String(invoice.quantity), 305, 380)
      .text(money(invoice.unitPrice), 350, 380)
      .text(`${invoice.taxRate}%`, 470, 380)
      .text(money(total), 495, 380, { width: 55, align: 'right' });

    doc.moveTo(40, 430).lineTo(555, 430).strokeColor('#dddddd').stroke();

    doc.fontSize(14).fillColor('#111111')
      .text(`SUBTOTAL: ${money(subtotal)}`, 350, 450, { align: 'right' })
      .text(`IMPOSTO: ${money(tax)}`, 350, 475, { align: 'right' })
      .text(`TOTAL: ${money(total)}`, 350, 500, { align: 'right' });

    doc.rect(310, 545, 245, 42).fill('#333333');
    doc.fillColor('#ffffff').fontSize(18).text(`SALDO DEVIDO  ${money(total)}`, 325, 557);

    doc.fillColor('#111111').fontSize(12).text('Assinatura', 410, 690);
    doc.moveTo(360, 685).lineTo(530, 685).strokeColor('#999999').stroke();
    doc.fontSize(14).text('Luiz Henrique de Souza Costa', 350, 700);

    doc.end();
  });
}
