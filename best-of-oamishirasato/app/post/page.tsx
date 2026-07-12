import UploadForm from '@/components/post/UploadForm';

export default function PostPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-6 md:px-8 md:py-8">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-brand-navy md:text-2xl">写真を投稿する</h1>
        <p className="mt-1 text-sm text-brand-navy/50">
          市内で撮影したお気に入りの一枚をシェアしましょう。
        </p>
        <p className="mt-1 text-xs font-bold text-brand-blue">
          ※これは企画提案用デモです。投稿内容は保存されません。
        </p>
      </div>

      <div className="rounded-card bg-white p-5 shadow-card md:p-7">
        <UploadForm />
      </div>
    </div>
  );
}
