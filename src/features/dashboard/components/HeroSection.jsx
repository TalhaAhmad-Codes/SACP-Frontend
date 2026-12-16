// src/features/dashboard/components/HeroSection.jsx
import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MotionParent,
  MotionCard,
} from "@shared/components/Motion/DashboardMotion";
import { ScrollRevealCard } from "@shared/components/Dashboard/CountUpOnScroll";
import QuickActions2 from "./QuickActions2";
import EngagementGraph from "./EngagementGraph";
import MessageActivityGraph from "./MessageActivityGraph";
import StatCards from "./StatCards";
import ImportantAnnouncements from "./studentDashboard/ImportantAnnouncements";
import RecentChats from "./studentDashboard/RecentChats";
import UpcomingEvents from "./studentDashboard/UpcomingEvents";
import OtherUpdates from "./studentDashboard/OtherUpdates";
import YourMessages from "./studentDashboard/YourMessages";
import AImessageAnalysis from "./adminDashboard/AImessageAnalysisGraph";
import {
  CampaignMonitoring,
  WorkflowHealth,
} from "./adminDashboard/statsSection";
import SystemAlerts from "./adminDashboard/SystemAlerts";
import TodayCommunication from "./facultyDashboard/TodayCommunication";
import CommunicationInsights from "./facultyDashboard/CommunicationInsights";
import StudentMessages from "./facultyDashboard/StudentMessages";
import MyCampaigns from "./facultyDashboard/MyCampaigns";
import AutomationRules from "./facultyDashboard/AutomationRules";

const HeroSection = ({
  cardData,
  role,
  theme = "light",
  facultyData = {},
  campaignsSection = null,
  automationSection = null,
  alertsSection = null,
  onQuickActionTrigger,
}) => {
  const [statCardsDone, setStatCardsDone] = useState(false);
  const handleStatComplete = useCallback(() => setStatCardsDone(true), []);
  const isAdmin = role === "admin";
  const isFaculty = role === "faculty";
  const isStudent = role === "student";
  const showQuickActions = isAdmin || isFaculty;
  const showEngagementGraph = isAdmin || isFaculty;
  const showMessageActivityGraph = isAdmin;
  const showAImessageAnalysis = isAdmin;
  const showStudentWidgets = isStudent;
  const hasAdminSidePanel = isAdmin && showAImessageAnalysis;
  const {
    todayCommunication = [],
    communicationInsights = [],
    studentMessages = [],
    myCampaigns = [],
    automationRules = [],
  } = facultyData;

  return (
    <div className="flex flex-col h-full w-full font-semibold gap-4 sm:gap-5 lg:gap-6">
      {showQuickActions && (
        <QuickActions2 role={role} onActionTrigger={onQuickActionTrigger} />
      )}
      <MotionParent className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
        <MotionCard className="w-full min-w-0">
          <StatCards
            cardData={cardData}
            role={role}
            onComplete={handleStatComplete}
          />
        </MotionCard>
      </MotionParent>
      <AnimatePresence>
        {statCardsDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4 sm:gap-5 lg:gap-6"
          >
            {(showEngagementGraph || hasAdminSidePanel) && (
              <ScrollRevealCard
                isLocked={!statCardsDone}
                className="flex flex-col xl:flex-row gap-4 items-stretch w-full"
              >
                {showEngagementGraph && (
                  <div
                    className={`w-full min-w-0 flex flex-col ${hasAdminSidePanel ? "xl:w-2/3" : "xl:w-full"}`}
                  >
                    <EngagementGraph role={role} theme={theme} />
                  </div>
                )}
                {hasAdminSidePanel && (
                  <div className="w-full xl:w-1/3 min-w-0 flex flex-col">
                    <AImessageAnalysis role={role} />
                  </div>
                )}
              </ScrollRevealCard>
            )}

            {/* ─── STUDENT — ImportantAnnouncements & YourMessages ─── */}
            {showStudentWidgets && (
              <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6 w-full">
                <ScrollRevealCard
                  isLocked={!statCardsDone}
                  className="grid w-full min-w-0 grid-cols-1 items-stretch gap-4 lg:grid-cols-3"
                >
                  <div className="flex min-w-0 flex-col lg:col-span-2">
                    <ImportantAnnouncements />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <RecentChats role={role} />
                  </div>
                </ScrollRevealCard>

                <ScrollRevealCard
                  isLocked={!statCardsDone}
                  delayMs={40}
                  className="grid w-full grid-cols-1 items-stretch gap-4 md:grid-cols-2"
                >
                  <div className="flex min-w-0 flex-col">
                    <UpcomingEvents />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <OtherUpdates />
                  </div>
                </ScrollRevealCard>

                <ScrollRevealCard
                  isLocked={!statCardsDone}
                  delayMs={80}
                  className="w-full min-w-0 flex flex-col"
                >
                  <div
                    className="w-full min-w-0 flex flex-col rounded-2xl"
                    style={{ background: "var(--color-message-bg)" }}
                  >
                    <YourMessages />
                  </div>
                </ScrollRevealCard>
              </div>
            )}

            {isFaculty && (
              <div className="flex flex-col gap-4 w-full">
                <ScrollRevealCard
                  isLocked={!statCardsDone}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch w-full"
                >
                  <div className="min-w-0 flex flex-col">
                    <TodayCommunication data={todayCommunication} />
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <CommunicationInsights data={communicationInsights} />
                  </div>
                  <div className="min-w-0 flex flex-col md:col-span-2 xl:col-span-1">
                    <StudentMessages data={studentMessages} />
                  </div>
                </ScrollRevealCard>
                <ScrollRevealCard
                  isLocked={!statCardsDone}
                  delayMs={80}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch w-full"
                >
                  <div className="min-w-0 flex flex-col">
                    <MyCampaigns data={myCampaigns} />
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <AutomationRules data={automationRules} />
                  </div>
                </ScrollRevealCard>
              </div>
            )}
            {showMessageActivityGraph && (
              <ScrollRevealCard
                isLocked={!statCardsDone}
                className="flex flex-col xl:flex-row gap-4 items-stretch w-full"
              >
                <div className="w-full min-w-0 flex flex-col xl:flex-2">
                  <MessageActivityGraph role={role} theme={theme} />
                </div>
                <div className="w-full min-w-0 flex flex-col md:flex-row xl:flex-col gap-4 xl:flex-1">
                  <div className="w-full min-w-0 flex-1 flex flex-col">
                    <SystemAlerts />
                  </div>
                  {automationSection && (
                    <div className="w-full min-w-0 flex-1 flex flex-col">
                      {automationSection}
                    </div>
                  )}
                  {alertsSection && (
                    <div className="w-full min-w-0 flex-1 flex flex-col">
                      {alertsSection}
                    </div>
                  )}
                </div>
              </ScrollRevealCard>
            )}
            {isAdmin && (
              <ScrollRevealCard
                isLocked={!statCardsDone}
                className="grid grid-cols-1 xl:grid-cols-3 gap-4 items-stretch w-full"
              >
                <div className="min-w-0 flex flex-col xl:col-span-2">
                  <CampaignMonitoring />
                </div>
                <div className="min-w-0 flex flex-col xl:col-span-1">
                  <WorkflowHealth />
                </div>
              </ScrollRevealCard>
            )}
            {campaignsSection && (
              <ScrollRevealCard
                isLocked={!statCardsDone}
                className="w-full min-w-0"
              >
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
