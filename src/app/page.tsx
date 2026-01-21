import SpotlightSearch from '@/components/SpotlightSearch';
import MoodSlider from '@/components/MoodSlider';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-onemenu to-purple-500 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-onemenu uppercase">
            OneMenu Intelligence
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">
            What are we eating, <span className="text-transparent bg-clip-text bg-gradient-to-r from-onemenu to-purple-600">Shaurya?</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Compare prices across Swiggy & Zomato in real-time. Stop overpaying for the same food.
          </p>
        </div>

        <div className="pt-8">
          <SpotlightSearch />
        </div>

        <MoodSlider />

      </div>
    </main>
  );
}
