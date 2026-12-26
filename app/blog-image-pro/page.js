import Link from 'next/link';
import BlogImagePro from './BlogImagePro';
import { IMAGE_PRO_ENABLED } from '@/lib/feature-flags';

export const metadata = {
  title: '프리미엄 이미지 생성기 | 뚝딱툴',
  description: '블로그 글에 맞는 이미지를 만드는 도구입니다.',
  alternates: { canonical: 'https://ddukddaktool.co.kr/blog-image-pro' },
  robots: IMAGE_PRO_ENABLED ? undefined : { index: false, follow: false },
};

export default function BlogImageProPage() {
  if (!IMAGE_PRO_ENABLED) {
    return (
      <main
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          padding: '48px 24px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>프리미엄 이미지 기능을 종료했어요</h1>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: '#6B6B6B', margin: 0 }}>
          블로그 글과 카드뉴스는 그대로 이용할 수 있어요.
        </p>
        <Link
          href="/card-news"
          style={{ padding: '12px 24px', borderRadius: 50, background: '#1A1A1A', color: '#fff', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}
        >
          카드뉴스 만들기
        </Link>
      </main>
    );
  }
  return <BlogImagePro />;
}
