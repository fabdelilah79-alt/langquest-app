import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import BasicInfo from './BasicInfo'
import LevelSelect from './LevelSelect'
import PlacementTest from './PlacementTest'
import GoalSelect from './GoalSelect'
import DailyCommitment from './DailyCommitment'
import StepIndicator from '../common/StepIndicator'
import { useUser } from '../../context/UserContext'

const TOTAL_STEPS = 5

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [skipTest, setSkipTest] = useState(false)
  const { dispatch } = useUser()
  const { t } = useTranslation()

  const next = () => setStep(s => Math.min(s + 1, TOTAL_STEPS))
  const back = () => setStep(s => Math.max(s - 1, 1))

  const handleFinish = () => {
    dispatch({ type: 'COMPLETE_ONBOARDING' })
  }

  const handleSkipTest = () => {
    setSkipTest(true)
    setStep(4)
  }

  const renderStep = () => {
    switch (step) {
      case 1: return <BasicInfo onNext={next} />
      case 2: return <LevelSelect onNext={next} onBack={back} />
      case 3: return <PlacementTest onNext={next} onBack={back} onSkip={handleSkipTest} />
      case 4: return <GoalSelect onNext={next} onBack={back} />
      case 5: return <DailyCommitment onFinish={handleFinish} onBack={back} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <div className="p-6 pt-8">
        <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
      </div>
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
