import { TableGrid } from '@/components/cafe/TableGrid';
import { tables } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AdminTablesPage() {
  const qrCodeImage = PlaceHolderImages.find(p => p.id === 'qr-code-placeholder');

  if (!qrCodeImage) {
    return <div>Error: QR code placeholder image not found.</div>;
  }
  
  return <TableGrid tables={tables} qrCodeImage={qrCodeImage} />;
}
