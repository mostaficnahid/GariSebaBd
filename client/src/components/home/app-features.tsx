import { CheckBadgeIcon } from "@/lib/icons";

export default function AppFeatures() {
  return (
    <section className="mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Why Choose GariSeba?</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FeatureCard 
          title="Official Information"
          description="Access authentic BRTA data and official records for your vehicle registration, fitness, and tax information."
        />
        
        <FeatureCard 
          title="All-in-One Solution"
          description="Manage all your vehicle-related needs in a single app including fines, insurance, service history, and marketplace."
          badgeColor="bg-green-100 dark:bg-green-900/30 text-secondary dark:text-green-400"
        />
        
        <FeatureCard 
          title="Local Support"
          description="Dedicated support in Bangla and English with understanding of Bangladesh's unique automotive ecosystem."
          badgeColor="bg-yellow-100 dark:bg-yellow-900/30 text-accent dark:text-yellow-400"
        />
      </div>
    </section>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  badgeColor?: string;
}

function FeatureCard({ 
  title, 
  description,
  badgeColor = "bg-blue-100 dark:bg-blue-900/30 text-primary dark:text-blue-400" 
}: FeatureCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md">
      <div className={`h-12 w-12 rounded-full ${badgeColor} flex items-center justify-center mb-4`}>
        <CheckBadgeIcon className="h-6 w-6" />
      </div>
      <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}
