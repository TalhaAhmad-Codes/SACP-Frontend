import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MotionParent, MotionCard } from "@shared/components/Motion/DashboardMotion";
import { ScrollRevealCard } from "@shared/components/Dashboard/CountUpOnScroll";
import EngagementGraph from "./EngagementGraph";
import MessageActivityGraph from "./MessageActivityGraph";
import QuickActionsCard from "./QuickActionsCard";
import StatCards from "./StatCards";
import AImessageAnalysis from "./adminDashboard/AImessageAnalysisGraph";
import { CampaignMonitoring, WorkflowHealth } from "./adminDashboard/statsSection";
import SystemAlerts from "./adminDashboard/SystemAlerts";
import TodayCommunication from "./facultyDashboard/TodayCommunication";
import CommunicationInsights from "./facultyDashboard/CommunicationInsights";
import StudentMessages from "./facultyDashboard/StudentMessages";
import MyCampaigns from "./facultyDashboard/MyCampaigns";
import AutomationRules from "./facultyDashboard/AutomationRules";

const HeroSection = ({
  cardData, role, theme = "light", facultyData = {},
  campaignsSection = null, automationSection = null, alertsSection = null,
}) => {
  const [statCardsDone, setStatCardsDone] = useState(false);

  // ⭐ useCallback - warna StatCards ka useEffect har render pe timer reset karega
  const handleStatComplete = useCallback(() => setStatCardsDone(true), []);

  const isAdmin = role === "admin";
  const isFaculty = role === "faculty";
  const showEngagementGraph = isAdmin || isFaculty;
  const showMessageActivityGraph = isAdmin;
  const showQuickActions = isAdmin || isFaculty;
  const showAImessageAnalysis = isAdmin;
  const hasAdminSidePanel = isAdmin && (showQuickActions || showAImessageAnalysis);

  const {
    todayCommunication = [], communicationInsights = [],
    studentMessages = [], myCampaigns = [], automationRules = [],
  } = facultyData;

  return (
    <div className="flex flex-col h-full w-full font-semibold gap-6">
      <MotionParent className="flex flex-col gap-6">
        <MotionCard className="w-full min-w-0">
          <StatCards cardData={cardData} role={role} onComplete={handleStatComplete} />
        </MotionCard>
      </MotionParent>

      <AnimatePresence>
        {statCardsDone && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="flex flex-col gap-6">
            {(showEngagementGraph || hasAdminSidePanel) && (
              <ScrollRevealCard isLocked={!statCardsDone} className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
                {showEngagementGraph && (
                  <div className={`order-2 xl:order-1 w-full min-w-0 flex flex-col ${hasAdminSidePanel ? "xl:w-2/3" : "xl:w-full"}`}>
                    <EngagementGraph role={role} theme={theme} />
                  </div>
                )}
                {hasAdminSidePanel && (
                  <div className="order-1 xl:order-2 w-full xl:w-1/3 min-w-0 flex flex-col md:flex-row xl:flex-col items-stretch gap-4">
                    {showQuickActions && <div className="w-full md:flex-1 xl:flex-none min-w-0 flex flex-col"><QuickActionsCard role={role} /></div>}
                    {showAImessageAnalysis && <div className="w-full md:flex-1 min-w-0 flex-1 flex flex-col"><AImessageAnalysis role={role} /></div>}
                  </div>
                )}
              </ScrollRevealCard>
            )}

            {isFaculty && (
              <div className="flex flex-col gap-4 w-full">
                <ScrollRevealCard isLocked={!statCardsDone} className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
                  {showQuickActions && <div className="w-full min-w-0 flex-1 flex flex-col"><QuickActionsCard role={role} /></div>}
                  <div className="w-full min-w-0 flex-1 flex flex-col"><TodayCommunication data={todayCommunication} /></div>
                  <div className="w-full min-w-0 flex-1 flex flex-col"><CommunicationInsights data={communicationInsights} /></div>
                </ScrollRevealCard>
                <ScrollRevealCard isLocked={!statCardsDone} delayMs={80} className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
                  <div className="w-full min-w-0 flex-1 flex flex-col"><StudentMessages data={studentMessages} /></div>
                  <div className="w-full min-w-0 flex-1 flex flex-col"><MyCampaigns data={myCampaigns} /></div>
                  <div className="w-full min-w-0 flex-1 flex flex-col"><AutomationRules data={automationRules} /></div>
                </ScrollRevealCard>
              </div>
            )}

            {showMessageActivityGraph && (
              <ScrollRevealCard isLocked={!statCardsDone} className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
                <div className="w-full min-w-0 flex flex-col xl:flex-[2]"><MessageActivityGraph role={role} theme={theme} /></div>
                <div className="w-full min-w-0 flex flex-col gap-4 xl:flex-1">
                  <div className="w-full min-w-0 flex-1 flex flex-col"><SystemAlerts /></div>
                  {automationSection && <div className="w-full min-w-0 flex-1 flex flex-col">{automationSection}</div>}
                  {alertsSection && <div className="w-full min-w-0 flex-1 flex flex-col">{alertsSection}</div>}
                </div>
              </ScrollRevealCard>
            )}

            {isAdmin && (
              <ScrollRevealCard isLocked={!statCardsDone} className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
                <div className="w-full min-w-0 flex flex-col xl:flex-[2]"><CampaignMonitoring /></div>
                <div className="w-full min-w-0 flex flex-col xl:flex-1"><WorkflowHealth /></div>
              </ScrollRevealCard>
            )}

            {campaignsSection && (
              <ScrollRevealCard isLocked={!statCardsDone} className="w-full min-w-0">
                {campaignsSection}
              </ScrollRevealCard>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HeroSection;