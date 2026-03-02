import React, { useState } from 'react';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import StepsOverview from './components/StepsOverview';
import Step1Licenses from './components/Step1Licenses';
import Step1Insurance from './components/Step1Insurance';
import AlgorithmFactors from './components/AlgorithmFactors';
import LeadStatuses from './components/LeadStatuses';
import Step2Background from './components/Step2Background';
import SpeedRule from './components/SpeedRule';
import GoogleBusinessProfile from './components/GoogleBusinessProfile';
import ReviewsFuel from './components/ReviewsFuel';
import BudgetStrategy from './components/BudgetStrategy';
import LaunchChecklist from './components/LaunchChecklist';
import AutomatedCredits from './components/AutomatedCredits';
import FinalCTA from './components/FinalCTA';
import LeadFormModal from './components/LeadFormModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans overflow-x-hidden">
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <Benefits />
      <StepsOverview />
      <Step1Licenses />
      <Step1Insurance />
      <AlgorithmFactors />
      <LeadStatuses />
      <Step2Background />
      <SpeedRule />
      <GoogleBusinessProfile />
      <ReviewsFuel />
      <BudgetStrategy />
      <LaunchChecklist />
      <AutomatedCredits />
      <FinalCTA onOpenModal={() => setIsModalOpen(true)} />
      <LeadFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default App;
