import { useRouter } from 'next/router';
import Head from 'next/head';

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <>
      <Head>
        <title>FreshNest - Chi Tiết Sản Phẩm</title>
      </Head>
      <div>
        <h1>Chi Tiết Sản Phẩm #{id}</h1>
        <p>Thông tin chi tiết về sản phẩm.</p>
      </div>
    </>
  );
}
