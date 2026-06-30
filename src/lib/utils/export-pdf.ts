import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Client } from '$lib/types';
import { clientTotal, formatCurrency } from '$lib/utils/format';

function formatQty(qty: number): string {
	return Number.isInteger(qty) ? String(qty) : qty.toLocaleString('de-DE');
}

function safeFilename(name: string): string {
	return name.replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-') || 'invoice';
}

export function exportClientPdf(client: Client, issuerName: string): void {
	if (client.items.length === 0) return;

	const doc = new jsPDF();
	const total = clientTotal(client);
	const date = new Date().toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	});

	doc.setFont('helvetica', 'bold');
	doc.setFontSize(20);
	doc.setTextColor(17, 17, 16);
	doc.text('Invoiced', 14, 22);

	doc.setFont('helvetica', 'normal');
	doc.setFontSize(10);
	doc.setTextColor(107, 107, 103);
	doc.text(`From: ${issuerName}`, 14, 32);
	doc.text(`Date: ${date}`, 14, 38);

	doc.setFont('helvetica', 'bold');
	doc.setFontSize(14);
	doc.setTextColor(17, 17, 16);
	doc.text(client.name, 14, 52);

	doc.setFont('helvetica', 'normal');
	doc.setFontSize(10);
	doc.setTextColor(107, 107, 103);
	doc.text('Invoice', 14, 58);

	autoTable(doc, {
		startY: 66,
		head: [['Description', 'Unit price', 'Qty', 'Subtotal']],
		body: client.items.map((item) => [
			item.name,
			formatCurrency(item.price),
			formatQty(item.qty),
			formatCurrency(item.price * item.qty)
		]),
		foot: [['', '', 'Total due', formatCurrency(total)]],
		theme: 'plain',
		headStyles: {
			fillColor: [247, 247, 245],
			textColor: [107, 107, 103],
			fontStyle: 'bold',
			fontSize: 9
		},
		footStyles: {
			fillColor: [255, 255, 255],
			textColor: [0, 102, 255],
			fontStyle: 'bold',
			fontSize: 11
		},
		bodyStyles: {
			textColor: [17, 17, 16],
			fontSize: 10
		},
		columnStyles: {
			1: { halign: 'right' },
			2: { halign: 'center' },
			3: { halign: 'right' }
		},
		margin: { left: 14, right: 14 }
	});

	doc.save(`${safeFilename(client.name)}-invoice.pdf`);
}
