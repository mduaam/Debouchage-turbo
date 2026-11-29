import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Admin | Debouchage Turbo',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminIndexPage() {
  redirect('/admin/seo');
}
