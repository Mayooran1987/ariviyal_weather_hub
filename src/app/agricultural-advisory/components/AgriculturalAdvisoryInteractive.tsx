'use client';

import { useState, useEffect } from 'react';
import CropWeatherCard from './CropWeatherCard';
import IrrigationScheduler from './IrrigationScheduler';
import PestDiseaseAlert from './PestDiseaseAlert';
import HarvestTimingOptimizer from './HarvestTimingOptimizer';
import FarmerTestimonials from './FarmerTestimonials';

interface CropWeatherData {
  id: string;
  cropName: string;
  cropImage: string;
  cropImageAlt: string;
  currentStage: string;
  weatherSuitability: 'excellent' | 'good' | 'moderate' | 'poor';
  temperature: {
    current: number;
    optimal: string;
    status: 'ideal' | 'acceptable' | 'warning';
  };
  rainfall: {
    last7Days: number;
    required: string;
    status: 'sufficient' | 'deficit' | 'excess';
  };
  humidity: {
    current: number;
    optimal: string;
  };
  recommendations: string[];
  alerts: string[];
}

interface IrrigationSchedule {
  day: string;
  date: string;
  recommendation: 'irrigate' | 'skip' | 'monitor';
  waterAmount: string;
  reason: string;
  soilMoisture: number;
  evapotranspiration: number;
}

interface PestDiseaseData {
  id: string;
  name: string;
  type: 'pest' | 'disease';
  severity: 'low' | 'medium' | 'high' | 'critical';
  affectedCrops: string[];
  riskLevel: number;
  weatherConditions: string;
  symptoms: string[];
  preventiveMeasures: string[];
  image: string;
  imageAlt: string;
  lastUpdated: string;
}

interface HarvestWindow {
  cropName: string;
  currentMaturity: number;
  optimalHarvestDate: string;
  weatherWindow: {
    start: string;
    end: string;
    conditions: string;
  };
  qualityFactors: {
    name: string;
    status: 'optimal' | 'good' | 'fair';
    value: string;
  }[];
  recommendations: string[];
  riskFactors: string[];
}

interface Testimonial {
  id: string;
  farmerName: string;
  location: string;
  cropType: string;
  photo: string;
  photoAlt: string;
  testimonial: string;
  impact: string;
  rating: number;
  date: string;
}

const AgriculturalAdvisoryInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const mockCropData: CropWeatherData[] = [
  {
    id: 'rice-1',
    cropName: 'Paddy Rice',
    cropImage: "https://images.unsplash.com/photo-1646075595488-ec5bc712d03e",
    cropImageAlt: 'Lush green paddy rice field with water reflecting sunlight in rural farmland',
    currentStage: 'Flowering Stage',
    weatherSuitability: 'excellent',
    temperature: {
      current: 28,
      optimal: '25-30°C',
      status: 'ideal'
    },
    rainfall: {
      last7Days: 45,
      required: '40-50mm/week',
      status: 'sufficient'
    },
    humidity: {
      current: 75,
      optimal: '70-80%'
    },
    recommendations: [
    'Maintain consistent water levels at 5-7cm depth',
    'Monitor for brown plant hopper activity',
    'Apply potassium fertilizer for grain filling',
    'Prepare for harvest in 25-30 days'],

    alerts: []
  },
  {
    id: 'sugarcane-1',
    cropName: 'Sugarcane',
    cropImage: "https://images.unsplash.com/photo-1650192388648-65800ec59fee",
    cropImageAlt: 'Tall green sugarcane stalks growing densely in agricultural field under clear sky',
    currentStage: 'Grand Growth Phase',
    weatherSuitability: 'good',
    temperature: {
      current: 32,
      optimal: '26-32°C',
      status: 'acceptable'
    },
    rainfall: {
      last7Days: 25,
      required: '30-40mm/week',
      status: 'deficit'
    },
    humidity: {
      current: 65,
      optimal: '60-70%'
    },
    recommendations: [
    'Increase irrigation frequency to compensate for rainfall deficit',
    'Apply nitrogen fertilizer for vegetative growth',
    'Remove weeds to reduce water competition',
    'Monitor soil moisture levels daily'],

    alerts: ['Rainfall below optimal range - increase irrigation']
  },
  {
    id: 'cotton-1',
    cropName: 'Cotton',
    cropImage: "https://images.unsplash.com/photo-1710513568468-e008effb1126",
    cropImageAlt: 'White fluffy cotton bolls ready for harvest on green cotton plant stems',
    currentStage: 'Boll Development',
    weatherSuitability: 'moderate',
    temperature: {
      current: 35,
      optimal: '28-32°C',
      status: 'warning'
    },
    rainfall: {
      last7Days: 15,
      required: '20-30mm/week',
      status: 'deficit'
    },
    humidity: {
      current: 55,
      optimal: '50-60%'
    },
    recommendations: [
    'Implement drip irrigation to manage heat stress',
    'Apply foliar spray to reduce heat impact',
    'Monitor for bollworm activity',
    'Consider shade netting for young bolls'],

    alerts: ['High temperature alert - implement heat stress management']
  }];


  const mockIrrigationSchedule: IrrigationSchedule[] = [
  {
    day: 'Mon',
    date: '13 Jan',
    recommendation: 'irrigate',
    waterAmount: '25mm',
    reason: 'Soil moisture at 45%, below optimal threshold. Clear weather forecast allows efficient water uptake.',
    soilMoisture: 45,
    evapotranspiration: 5.2
  },
  {
    day: 'Tue',
    date: '14 Jan',
    recommendation: 'skip',
    waterAmount: '-',
    reason: 'Recent irrigation sufficient. Soil moisture at 72%, within optimal range.',
    soilMoisture: 72,
    evapotranspiration: 4.8
  },
  {
    day: 'Wed',
    date: '15 Jan',
    recommendation: 'monitor',
    waterAmount: '-',
    reason: 'Light rain expected (8mm). Monitor soil moisture levels after rainfall event.',
    soilMoisture: 68,
    evapotranspiration: 3.5
  },
  {
    day: 'Thu',
    date: '16 Jan',
    recommendation: 'skip',
    waterAmount: '-',
    reason: 'Post-rain soil moisture adequate at 78%. High humidity reduces evapotranspiration.',
    soilMoisture: 78,
    evapotranspiration: 3.2
  },
  {
    day: 'Fri',
    date: '17 Jan',
    recommendation: 'irrigate',
    waterAmount: '20mm',
    reason: 'Soil moisture declining to 52%. Clear sunny weather increases water demand.',
    soilMoisture: 52,
    evapotranspiration: 5.8
  },
  {
    day: 'Sat',
    date: '18 Jan',
    recommendation: 'skip',
    waterAmount: '-',
    reason: 'Recent irrigation maintains optimal moisture at 75%. Moderate cloud cover reduces ET.',
    soilMoisture: 75,
    evapotranspiration: 4.1
  },
  {
    day: 'Sun',
    date: '19 Jan',
    recommendation: 'monitor',
    waterAmount: '-',
    reason: 'Soil moisture at 65%, borderline. Check field conditions before deciding on irrigation.',
    soilMoisture: 65,
    evapotranspiration: 4.5
  }];


  const mockPestDiseaseAlerts: PestDiseaseData[] = [
  {
    id: 'pest-1',
    name: 'Brown Plant Hopper',
    type: 'pest',
    severity: 'high',
    affectedCrops: ['Paddy Rice', 'Wheat'],
    riskLevel: 75,
    weatherConditions: 'High humidity (75-80%) and warm temperatures (28-32°C) create ideal breeding conditions',
    symptoms: [
    'Yellowing and wilting of lower leaves',
    'Hopper burn appearance on plants',
    'Presence of small brown insects on stems',
    'Honeydew secretion on plant surfaces'],

    preventiveMeasures: [
    'Apply neem-based organic pesticides',
    'Maintain proper plant spacing for air circulation',
    'Remove alternate host plants from field borders',
    'Use light traps for early detection and monitoring'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c2905d57-1765647416067.png",
    imageAlt: 'Close-up of brown plant hopper insect on green rice plant stem showing pest damage',
    lastUpdated: '09 Jan 2026, 08:30 AM'
  },
  {
    id: 'disease-1',
    name: 'Blast Disease',
    type: 'disease',
    severity: 'medium',
    affectedCrops: ['Paddy Rice'],
    riskLevel: 55,
    weatherConditions: 'Prolonged leaf wetness from morning dew combined with moderate temperatures (25-28°C)',
    symptoms: [
    'Diamond-shaped lesions on leaves with gray centers',
    'Brown borders around leaf spots',
    'Neck rot in severe cases',
    'Reduced grain filling and quality'],

    preventiveMeasures: [
    'Apply fungicide spray during early morning hours',
    'Avoid excessive nitrogen fertilization',
    'Ensure proper field drainage',
    'Use resistant rice varieties for next season'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d8458339-1764844196230.png",
    imageAlt: 'Rice plant leaf showing diamond-shaped blast disease lesions with brown borders and gray centers',
    lastUpdated: '09 Jan 2026, 07:15 AM'
  },
  {
    id: 'pest-2',
    name: 'Bollworm Complex',
    type: 'pest',
    severity: 'critical',
    affectedCrops: ['Cotton', 'Tomato'],
    riskLevel: 85,
    weatherConditions: 'Warm nights (22-25°C) and moderate humidity (60-70%) favor larval development',
    symptoms: [
    'Holes in cotton bolls and squares',
    'Frass (insect droppings) on plant parts',
    'Damaged flowers and young fruits',
    'Presence of green or pink caterpillars'],

    preventiveMeasures: [
    'Install pheromone traps immediately',
    'Apply Bt-based biopesticides',
    'Hand-pick and destroy affected bolls',
    'Release natural predators like Trichogramma wasps'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a15600e4-1765810447459.png",
    imageAlt: 'Green bollworm caterpillar feeding on cotton boll causing visible damage to crop',
    lastUpdated: '09 Jan 2026, 09:45 AM'
  }];


  const mockHarvestData: HarvestWindow[] = [
  {
    cropName: 'Paddy Rice',
    currentMaturity: 85,
    optimalHarvestDate: '03 Feb 2026',
    weatherWindow: {
      start: '01 Feb 2026',
      end: '05 Feb 2026',
      conditions: 'Clear skies with low humidity (50-60%) and no rainfall expected. Ideal conditions for harvesting and drying.'
    },
    qualityFactors: [
    { name: 'Grain Moisture', status: 'optimal', value: '22%' },
    { name: 'Grain Filling', status: 'optimal', value: '95%' },
    { name: 'Weather Stability', status: 'good', value: '4 days' },
    { name: 'Field Accessibility', status: 'optimal', value: 'Dry' }],

    recommendations: [
    'Begin harvest when grain moisture reaches 20-22%',
    'Complete harvesting within the 4-day weather window',
    'Arrange for immediate threshing and drying facilities',
    'Monitor weather updates daily for any changes'],

    riskFactors: [
    'Potential rain forecast after 05 Feb may delay harvest',
    'Bird damage risk increases if harvest is delayed beyond optimal date']

  },
  {
    cropName: 'Sugarcane',
    currentMaturity: 92,
    optimalHarvestDate: '20 Jan 2026',
    weatherWindow: {
      start: '18 Jan 2026',
      end: '25 Jan 2026',
      conditions: 'Dry weather with moderate temperatures (25-30°C). Optimal for sugar content and harvest operations.'
    },
    qualityFactors: [
    { name: 'Sugar Content', status: 'optimal', value: '18.5%' },
    { name: 'Cane Maturity', status: 'optimal', value: '92%' },
    { name: 'Weather Stability', status: 'optimal', value: '7 days' },
    { name: 'Field Conditions', status: 'good', value: 'Firm' }],

    recommendations: [
    'Harvest during early morning hours for maximum sugar content',
    'Transport to mill within 24 hours of cutting',
    'Cut canes close to ground level for better ratoon crop',
    'Avoid harvesting during or immediately after rain'],

    riskFactors: [
    'Sugar content may decline if harvest is delayed beyond 25 Jan']

  },
  {
    cropName: 'Cotton',
    currentMaturity: 78,
    optimalHarvestDate: '15 Feb 2026',
    weatherWindow: {
      start: '12 Feb 2026',
      end: '18 Feb 2026',
      conditions: 'Dry conditions with low humidity (40-50%). Favorable for cotton picking and fiber quality.'
    },
    qualityFactors: [
    { name: 'Boll Opening', status: 'good', value: '75%' },
    { name: 'Fiber Quality', status: 'optimal', value: 'Grade A' },
    { name: 'Weather Stability', status: 'optimal', value: '6 days' },
    { name: 'Moisture Content', status: 'fair', value: '8%' }],

    recommendations: [
    'Wait for 80% boll opening before starting harvest',
    'Pick cotton during dry weather to maintain fiber quality',
    'Store picked cotton in dry, covered areas',
    'Complete first picking within the weather window'],

    riskFactors: [
    'High humidity after 18 Feb may affect fiber quality',
    'Delayed harvest increases risk of boll rot']

  }];


  const mockTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    farmerName: 'Rajesh Kumar',
    location: 'Ariviyal Nagar, Tamil Nadu',
    cropType: 'Paddy Rice Farmer',
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_13ece6189-1763298625917.png",
    photoAlt: 'Middle-aged Indian farmer in traditional white dhoti standing in green paddy field smiling',
    testimonial: 'The weather-based irrigation schedule has transformed my farming. I reduced water usage by 30% while increasing my yield by 15%. The pest alerts helped me prevent a major brown plant hopper outbreak that would have cost me lakhs.',
    impact: '30% water savings, 15% yield increase, prevented ₹2.5 lakh crop loss',
    rating: 5,
    date: '05 Jan 2026'
  },
  {
    id: 'test-2',
    farmerName: 'Lakshmi Devi',
    location: 'Ariviyal Nagar, Tamil Nadu',
    cropType: 'Cotton & Vegetable Farmer',
    photo: "https://images.unsplash.com/photo-1709207515161-6b1ca1006724",
    photoAlt: 'Indian woman farmer in colorful saree holding cotton bolls in agricultural field',
    testimonial: 'As a woman farmer, having scientific weather data at my fingertips has given me confidence in decision-making. The harvest timing optimizer helped me pick cotton during the perfect weather window, resulting in premium grade fiber and better market prices.',
    impact: 'Premium grade cotton, 20% better market price, improved decision confidence',
    rating: 5,
    date: '28 Dec 2025'
  },
  {
    id: 'test-3',
    farmerName: 'Murugan Selvam',
    location: 'Ariviyal Nagar, Tamil Nadu',
    cropType: 'Sugarcane Farmer',
    photo: "https://img.rocket.new/generatedImages/rocket_gen_img_1d7437585-1763294112440.png",
    photoAlt: 'Young Indian farmer in blue shirt examining sugarcane crop in field during daytime',
    testimonial: 'The crop-specific weather guidance is incredibly accurate. I planned my sugarcane harvest based on their recommendations and achieved 18.5% sugar content - the highest in our village. The agricultural advisory has become my farming partner.',
    impact: 'Highest sugar content in village, optimal harvest timing, increased profitability',
    rating: 5,
    date: '15 Dec 2025'
  }];


  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse space-y-8 p-6">
          <div className="h-12 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) =>
            <div key={i} className="h-96 bg-muted rounded-xl" />
            )}
          </div>
        </div>
      </div>);

  }

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-headline font-bold text-foreground mb-6">
          Crop Weather Dashboard
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {mockCropData.map((crop) =>
          <CropWeatherCard key={crop.id} crop={crop} />
          )}
        </div>
      </section>

      <section>
        <IrrigationScheduler schedules={mockIrrigationSchedule} />
      </section>

      <section>
        <PestDiseaseAlert alerts={mockPestDiseaseAlerts} />
      </section>

      <section>
        <HarvestTimingOptimizer harvestData={mockHarvestData} />
      </section>

      <section>
        <FarmerTestimonials testimonials={mockTestimonials} />
      </section>
    </div>);

};

export default AgriculturalAdvisoryInteractive;