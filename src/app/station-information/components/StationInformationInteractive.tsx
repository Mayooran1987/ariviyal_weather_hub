'use client';

import { useState, useEffect } from 'react';
import StationOverview from './StationOverview';
import EquipmentCard from './EquipmentCard';
import MethodologySection from './MethodologySection';
import QualityMetrics from './QualityMetrics';
import CertificationCard from './CertificationCard';
import PartnershipCard from './PartnershipCard';
import ExpansionTimeline from './ExpansionTimeline';
import MaintenanceSchedule from './MaintenanceSchedule';
import Icon from '@/components/ui/AppIcon';

interface StationData {
  id: string;
  name: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  elevation: string;
  established: string;
  status: 'active' | 'maintenance' | 'offline';
  image: string;
  alt: string;
}

interface Equipment {
  id: string;
  name: string;
  category: string;
  manufacturer: string;
  model: string;
  accuracy: string;
  range: string;
  calibrationDate: string;
  nextCalibration: string;
  status: 'operational' | 'calibration' | 'maintenance';
  image: string;
  alt: string;
}

interface MethodologyItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  steps: string[];
}

interface Metric {
  id: string;
  label: string;
  value: string;
  target: string;
  status: 'excellent' | 'good' | 'fair';
  icon: string;
}

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  certificateNumber: string;
  status: 'valid' | 'expiring' | 'expired';
  logo: string;
  alt: string;
}

interface Partnership {
  id: string;
  organization: string;
  type: string;
  description: string;
  since: string;
  website: string;
  logo: string;
  alt: string;
}

interface TimelineEvent {
  id: string;
  phase: string;
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in-progress' | 'planned';
  milestones: string[];
}

interface MaintenanceTask {
  id: string;
  equipment: string;
  taskType: string;
  frequency: string;
  lastCompleted: string;
  nextScheduled: string;
  priority: 'high' | 'medium' | 'low';
}

const StationInformationInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const stationData: StationData = {
    id: 'station-001',
    name: 'Ariviyal Nagar Primary Weather Station',
    location: 'Ariviyal Nagar, Tamil Nadu, India',
    coordinates: {
      lat: 11.0168,
      lng: 76.9558
    },
    elevation: '426 meters above sea level',
    established: 'January 15, 2020',
    status: 'active',
    image: "https://images.unsplash.com/photo-1734175889600-b4772a2ba506",
    alt: 'Modern weather station with white instruments mounted on metal tower against clear blue sky in rural agricultural setting'
  };

  const equipmentList: Equipment[] = [
  {
    id: 'eq-001',
    name: 'Temperature & Humidity Sensor',
    category: 'Atmospheric',
    manufacturer: 'Vaisala',
    model: 'HMP155',
    accuracy: '±0.2°C, ±2% RH',
    range: '-80°C to +60°C, 0-100% RH',
    calibrationDate: '15/11/2025',
    nextCalibration: '15/05/2026',
    status: 'operational',
    image: "https://images.unsplash.com/photo-1652785723146-ca1a6daf5ecc",
    alt: 'White cylindrical temperature and humidity sensor with protective radiation shield mounted on metal pole'
  },
  {
    id: 'eq-002',
    name: 'Barometric Pressure Sensor',
    category: 'Atmospheric',
    manufacturer: 'Setra Systems',
    model: 'Model 276',
    accuracy: '±0.05 hPa',
    range: '600-1100 hPa',
    calibrationDate: '20/11/2025',
    nextCalibration: '20/05/2026',
    status: 'operational',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ee5f4b37-1764700075726.png",
    alt: 'Digital barometric pressure sensor with LCD display showing atmospheric pressure readings'
  },
  {
    id: 'eq-003',
    name: 'Anemometer & Wind Vane',
    category: 'Wind',
    manufacturer: 'R.M. Young',
    model: '05103V',
    accuracy: '±0.3 m/s, ±3°',
    range: '0-60 m/s, 0-360°',
    calibrationDate: '10/12/2025',
    nextCalibration: '10/06/2026',
    status: 'operational',
    image: "https://images.unsplash.com/photo-1636357518214-085b73adb884",
    alt: 'Three-cup anemometer with wind vane mounted on top of weather station tower against cloudy sky'
  },
  {
    id: 'eq-004',
    name: 'Rain Gauge',
    category: 'Precipitation',
    manufacturer: 'Texas Electronics',
    model: 'TR-525M',
    accuracy: '±1% up to 50mm/hr',
    range: '0-500mm/hr',
    calibrationDate: '05/01/2026',
    nextCalibration: '05/07/2026',
    status: 'operational',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c97c1300-1765477033239.png",
    alt: 'Tipping bucket rain gauge with funnel collector and electronic counter mechanism'
  },
  {
    id: 'eq-005',
    name: 'Solar Radiation Sensor',
    category: 'Radiation',
    manufacturer: 'Kipp & Zonen',
    model: 'CMP3',
    accuracy: '±5%',
    range: '0-2000 W/m²',
    calibrationDate: '28/12/2025',
    nextCalibration: '28/06/2026',
    status: 'calibration',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18330f563-1765477036148.png",
    alt: 'Pyranometer solar radiation sensor with glass dome mounted horizontally on leveling platform'
  },
  {
    id: 'eq-006',
    name: 'Soil Moisture Probe',
    category: 'Soil',
    manufacturer: 'Campbell Scientific',
    model: 'CS655',
    accuracy: '±3% VWC',
    range: '0-100% VWC',
    calibrationDate: '18/11/2025',
    nextCalibration: '18/05/2026',
    status: 'operational',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fb36cb23-1766980569781.png",
    alt: 'Soil moisture sensor probe with metal rods inserted into dark agricultural soil'
  }];


  const methodologies: MethodologyItem[] = [
  {
    id: 'meth-001',
    title: 'Automated Data Collection',
    description: 'Continuous monitoring with 5-minute sampling intervals for all meteorological parameters',
    icon: 'CloudIcon',
    steps: [
    'Sensors automatically record measurements every 5 minutes',
    'Data is transmitted to central logger via wireless protocol',
    'Automated quality checks validate data ranges and consistency',
    'Validated data is stored in time-series database',
    'Real-time alerts trigger for anomalous readings']

  },
  {
    id: 'meth-002',
    title: 'Quality Control Protocol',
    description: 'Multi-tier validation ensuring data accuracy and reliability',
    icon: 'ShieldCheckIcon',
    steps: [
    'Automated range checks against physical limits',
    'Temporal consistency validation comparing adjacent readings',
    'Spatial consistency checks with nearby stations',
    'Manual review of flagged data by meteorologist',
    'Monthly statistical analysis for trend validation']

  },
  {
    id: 'meth-003',
    title: 'Calibration Procedures',
    description: 'Regular equipment calibration following ISO 17025 standards',
    icon: 'AdjustmentsHorizontalIcon',
    steps: [
    'Bi-annual calibration using NIST-traceable standards',
    'Pre-calibration performance testing and documentation',
    'Adjustment of sensor parameters to reference standards',
    'Post-calibration verification and certification',
    'Calibration records maintained for audit trail']

  }];


  const qualityMetrics: Metric[] = [
  {
    id: 'metric-001',
    label: 'Data Availability',
    value: '99.7%',
    target: '≥99%',
    status: 'excellent',
    icon: 'SignalIcon'
  },
  {
    id: 'metric-002',
    label: 'Forecast Accuracy',
    value: '94.2%',
    target: '≥90%',
    status: 'excellent',
    icon: 'ChartBarIcon'
  },
  {
    id: 'metric-003',
    label: 'Calibration Compliance',
    value: '100%',
    target: '100%',
    status: 'excellent',
    icon: 'CheckBadgeIcon'
  },
  {
    id: 'metric-004',
    label: 'Response Time',
    value: '4.8s',
    target: '≤5s',
    status: 'excellent',
    icon: 'BoltIcon'
  },
  {
    id: 'metric-005',
    label: 'Data Validation Rate',
    value: '98.5%',
    target: '≥95%',
    status: 'excellent',
    icon: 'ShieldCheckIcon'
  },
  {
    id: 'metric-006',
    label: 'Equipment Uptime',
    value: '99.3%',
    target: '≥98%',
    status: 'excellent',
    icon: 'ServerIcon'
  }];


  const certifications: Certification[] = [
  {
    id: 'cert-001',
    name: 'ISO 17025 Accreditation',
    issuer: 'National Accreditation Board for Testing and Calibration Laboratories (NABL)',
    issueDate: '15/03/2024',
    expiryDate: '14/03/2027',
    certificateNumber: 'TC-9876',
    status: 'valid',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_10a8d1b80-1766761682034.png",
    alt: 'NABL accreditation certificate logo with blue and gold emblem'
  },
  {
    id: 'cert-002',
    name: 'WMO Station Certification',
    issuer: 'World Meteorological Organization',
    issueDate: '22/06/2023',
    expiryDate: '21/06/2028',
    certificateNumber: 'WMO-IN-2023-456',
    status: 'valid',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1f06e99e6-1767923841208.png",
    alt: 'WMO certification emblem with globe and meteorological symbols'
  },
  {
    id: 'cert-003',
    name: 'Environmental Monitoring Certification',
    issuer: 'Central Pollution Control Board (CPCB)',
    issueDate: '10/01/2025',
    expiryDate: '09/01/2027',
    certificateNumber: 'CPCB-2025-TN-089',
    status: 'valid',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1778e6054-1767923841535.png",
    alt: 'CPCB environmental certification seal with green leaf emblem'
  }];


  const partnerships: Partnership[] = [
  {
    id: 'partner-001',
    organization: 'Indian Meteorological Department',
    type: 'Government Partnership',
    description: 'Official data sharing agreement for regional weather forecasting and climate monitoring. Our station contributes to national weather network.',
    since: '2020',
    website: 'imd.gov.in',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_173e1e8d0-1764920382692.png",
    alt: 'Indian Meteorological Department official logo with national emblem'
  },
  {
    id: 'partner-002',
    organization: 'Tamil Nadu Agricultural University',
    type: 'Academic Partnership',
    description: 'Research collaboration for agricultural meteorology studies and crop-weather modeling. Joint publications and student research projects.',
    since: '2021',
    website: 'tnau.ac.in',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1dfb9ff62-1767923841307.png",
    alt: 'Tamil Nadu Agricultural University emblem with agricultural symbols'
  },
  {
    id: 'partner-003',
    organization: 'National Institute of Technology',
    type: 'Research Partnership',
    description: 'Collaborative research on climate change impacts and weather prediction algorithms. Access to advanced computational resources.',
    since: '2022',
    website: 'nitt.edu',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_19900318f-1767923840495.png",
    alt: 'NIT institutional logo with engineering and technology symbols'
  },
  {
    id: 'partner-004',
    organization: 'Weather Underground',
    type: 'Data Network',
    description: 'Contributing station to global weather observation network. Real-time data sharing with international meteorological community.',
    since: '2020',
    website: 'wunderground.com',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1537d4e34-1767404948290.png",
    alt: 'Weather Underground network logo with cloud and data symbols'
  }];


  const expansionTimeline: TimelineEvent[] = [
  {
    id: 'timeline-001',
    phase: 'Phase 1',
    title: 'Primary Station Establishment',
    description: 'Initial station setup with core meteorological equipment and data infrastructure',
    date: 'January 2020',
    status: 'completed',
    milestones: [
    'Site selection and environmental assessment completed',
    'Core equipment installation and calibration',
    'Data transmission infrastructure established',
    'ISO 17025 accreditation achieved',
    'Integration with national weather network']

  },
  {
    id: 'timeline-002',
    phase: 'Phase 2',
    title: 'Agricultural Monitoring Enhancement',
    description: 'Addition of soil sensors and agricultural-specific monitoring capabilities',
    date: 'June 2021',
    status: 'completed',
    milestones: [
    'Soil moisture and temperature probes installed',
    'Leaf wetness sensors deployed',
    'Agricultural advisory system developed',
    'Farmer training programs initiated',
    'Mobile app for agricultural alerts launched']

  },
  {
    id: 'timeline-003',
    phase: 'Phase 3',
    title: 'Network Expansion - North Zone',
    description: 'Establishment of secondary station in northern agricultural region',
    date: 'March 2026',
    status: 'in-progress',
    milestones: [
    'Site preparation and foundation work ongoing',
    'Equipment procurement completed',
    'Network infrastructure installation in progress',
    'Staff training scheduled for April 2026',
    'Expected operational date: May 2026']

  },
  {
    id: 'timeline-004',
    phase: 'Phase 4',
    title: 'Advanced Monitoring Systems',
    description: 'Integration of weather radar and lightning detection systems',
    date: 'September 2026',
    status: 'planned',
    milestones: [
    'Weather radar site survey and approval',
    'Lightning detection network planning',
    'Advanced forecasting model implementation',
    'Real-time severe weather alert system',
    'Integration with disaster management authorities']

  },
  {
    id: 'timeline-005',
    phase: 'Phase 5',
    title: 'Regional Network Completion',
    description: 'Full coverage with 5 interconnected stations across the region',
    date: 'March 2027',
    status: 'planned',
    milestones: [
    'Three additional stations in strategic locations',
    'Complete regional weather coverage',
    'Advanced mesoscale forecasting capabilities',
    'Research-grade data quality across network',
    'International data sharing partnerships']

  }];


  const maintenanceTasks: MaintenanceTask[] = [
  {
    id: 'task-001',
    equipment: 'Temperature Sensor',
    taskType: 'Calibration',
    frequency: 'Bi-annual',
    lastCompleted: '15/11/2025',
    nextScheduled: '15/05/2026',
    priority: 'medium'
  },
  {
    id: 'task-002',
    equipment: 'Rain Gauge',
    taskType: 'Cleaning & Inspection',
    frequency: 'Monthly',
    lastCompleted: '28/12/2025',
    nextScheduled: '28/01/2026',
    priority: 'high'
  },
  {
    id: 'task-003',
    equipment: 'Anemometer',
    taskType: 'Bearing Lubrication',
    frequency: 'Quarterly',
    lastCompleted: '15/12/2025',
    nextScheduled: '15/03/2026',
    priority: 'medium'
  },
  {
    id: 'task-004',
    equipment: 'Solar Sensor',
    taskType: 'Calibration',
    frequency: 'Bi-annual',
    lastCompleted: '28/12/2025',
    nextScheduled: '28/06/2026',
    priority: 'high'
  },
  {
    id: 'task-005',
    equipment: 'Barometer',
    taskType: 'Calibration',
    frequency: 'Bi-annual',
    lastCompleted: '20/11/2025',
    nextScheduled: '20/05/2026',
    priority: 'medium'
  },
  {
    id: 'task-006',
    equipment: 'Data Logger',
    taskType: 'Software Update',
    frequency: 'Quarterly',
    lastCompleted: '10/12/2025',
    nextScheduled: '10/03/2026',
    priority: 'low'
  },
  {
    id: 'task-007',
    equipment: 'Wind Vane',
    taskType: 'Alignment Check',
    frequency: 'Quarterly',
    lastCompleted: '15/12/2025',
    nextScheduled: '15/03/2026',
    priority: 'medium'
  },
  {
    id: 'task-008',
    equipment: 'Soil Probes',
    taskType: 'Calibration',
    frequency: 'Bi-annual',
    lastCompleted: '18/11/2025',
    nextScheduled: '18/05/2026',
    priority: 'medium'
  }];


  const tabs = [
  { id: 'overview', label: 'Station Overview', icon: 'HomeIcon' },
  { id: 'equipment', label: 'Equipment', icon: 'CubeIcon' },
  { id: 'methodology', label: 'Methodology', icon: 'BeakerIcon' },
  { id: 'quality', label: 'Quality Metrics', icon: 'ShieldCheckIcon' },
  { id: 'certifications', label: 'Certifications', icon: 'CheckBadgeIcon' },
  { id: 'partnerships', label: 'Partnerships', icon: 'UsersIcon' },
  { id: 'expansion', label: 'Expansion Plans', icon: 'RocketLaunchIcon' },
  { id: 'maintenance', label: 'Maintenance', icon: 'WrenchScrewdriverIcon' }];


  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-16" />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-12 bg-muted rounded-lg w-1/3" />
            <div className="h-64 bg-muted rounded-xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) =>
              <div key={i} className="h-48 bg-muted rounded-xl" />
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <div className="h-16" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-headline font-bold text-foreground mb-2">
            Station Information
          </h1>
          <p className="text-lg text-muted-foreground">
            Comprehensive details about our meteorological equipment, methodology, and quality assurance
          </p>
        </div>

        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {tabs.map((tab) =>
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === tab.id ?
              'bg-primary text-white shadow-md' :
              'bg-card text-foreground hover:bg-muted border border-border'}`
              }>

                <Icon name={tab.icon as any} size={20} variant={activeTab === tab.id ? 'solid' : 'outline'} />
                <span className="text-sm">{tab.label}</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-8">
          {activeTab === 'overview' &&
          <StationOverview station={stationData} />
          }

          {activeTab === 'equipment' &&
          <div>
              <div className="mb-6">
                <h2 className="text-2xl font-headline font-bold text-foreground mb-2">
                  Meteorological Equipment
                </h2>
                <p className="text-muted-foreground">
                  Professional-grade instruments ensuring accurate and reliable weather data collection
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {equipmentList.map((equipment) =>
              <EquipmentCard key={equipment.id} equipment={equipment} />
              )}
              </div>
            </div>
          }

          {activeTab === 'methodology' &&
          <MethodologySection methodologies={methodologies} />
          }

          {activeTab === 'quality' &&
          <QualityMetrics metrics={qualityMetrics} />
          }

          {activeTab === 'certifications' &&
          <div>
              <div className="mb-6">
                <h2 className="text-2xl font-headline font-bold text-foreground mb-2">
                  Professional Certifications
                </h2>
                <p className="text-muted-foreground">
                  Accreditations and certifications demonstrating our commitment to quality and standards
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((certification) =>
              <CertificationCard key={certification.id} certification={certification} />
              )}
              </div>
            </div>
          }

          {activeTab === 'partnerships' &&
          <div>
              <div className="mb-6">
                <h2 className="text-2xl font-headline font-bold text-foreground mb-2">
                  Strategic Partnerships
                </h2>
                <p className="text-muted-foreground">
                  Collaborations with leading institutions advancing meteorological science
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {partnerships.map((partnership) =>
              <PartnershipCard key={partnership.id} partnership={partnership} />
              )}
              </div>
            </div>
          }

          {activeTab === 'expansion' &&
          <ExpansionTimeline events={expansionTimeline} />
          }

          {activeTab === 'maintenance' &&
          <MaintenanceSchedule tasks={maintenanceTasks} />
          }
        </div>
      </div>
    </div>);

};

export default StationInformationInteractive;