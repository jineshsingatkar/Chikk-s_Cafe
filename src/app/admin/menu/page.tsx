import { MenuClient } from '@/components/cafe/MenuClient';
import { menuItems } from '@/lib/data';

export default function AdminMenuPage() {
  return <MenuClient menuItems={menuItems} />;
}
