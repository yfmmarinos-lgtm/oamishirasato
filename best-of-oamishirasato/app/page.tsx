import HeroBanner from '@/components/home/HeroBanner';
import RankingTop3 from '@/components/home/RankingTop3';
import NewArrivals from '@/components/home/NewArrivals';
import CategoryGrid from '@/components/home/CategoryGrid';
import PhotoMapPreview from '@/components/home/PhotoMapPreview';
import AboutSection from '@/components/home/AboutSection';

export default function HomePage() {
  return (
    <div className="pb-10">
      <HeroBanner />

      <div className="mx-auto mt-8 max-w-[1440px] space-y-10 px-4 md:px-8">
        {/* PC：3カラム、モバイル：縦積み（元デザインの1枚の白カード構成を再現） */}
        <div className="rounded-card bg-white p-5 shadow-card md:p-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-1">
              <RankingTop3 />
            </div>
            <div className="lg:col-span-1">
              <NewArrivals />
            </div>
            <div className="lg:col-span-1">
              <CategoryGrid />
            </div>
          </div>
        </div>

        <PhotoMapPreview />
        <AboutSection />
      </div>
    </div>
  );
}
