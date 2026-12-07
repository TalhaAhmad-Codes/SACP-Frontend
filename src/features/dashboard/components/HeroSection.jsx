import { useState } from "react";
import { MotionParent, MotionCard } from "@shared/components/Motion/DashboardMotion";
import { ScrollRevealCard } from "@shared/components/Dashboard/CountUpOnScroll";
import EngagementGraph from "./EngagementGraph";
import MessageActivityGraph from "./MessageActivityGraph";
import QuickActionsCard from "./QuickActionsCard";
import StatCards from "./StatCards";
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
}) => {
  const [activeTab] = useState("overview");

  const isAdmin = role === "admin";
  const isFaculty = role === "faculty";
  const showEngagementGraph = isAdmin || isFaculty;
  const showMessageActivityGraph = isAdmin;
  const showQuickActions = isAdmin || isFaculty;
  const showAImessageAnalysis = isAdmin;
  const hasAdminSidePanel = isAdmin && (showQuickActions || showAImessageAnalysis);

  const {
    todayCommunication = [],
    communicationInsights = [],
    studentMessages = [],
    myCampaigns = [],
    automationRules = [],
  } = facultyData;

  return (
    <MotionParent className="flex flex-col h-full w-full font-semibold gap-6">
      <MotionCard tabKey={activeTab} className="flex flex-col gap-5 w-full">
        {/* Stat Cards Container */}
        <MotionCard className="w-full min-w-0">
          <StatCards cardData={cardData} role={role} />
        </MotionCard>

        {/* Engagement Graph + Admin Side Panel */}
        {(showEngagementGraph || hasAdminSidePanel) && (
          <ScrollRevealCard className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
            {/* Engagement Graph */}
            {showEngagementGraph && (
              <MotionCard
                delay={0.12}
                className={`order-2 xl:order-1 w-full min-w-0 flex flex-col ${
                  hasAdminSidePanel ? "xl:w-2/3" : "xl:w-full"
                }`}
              >
                <EngagementGraph role={role} theme={theme} />
              </MotionCard>
            )}

            {/* Admin: Quick Actions + AI Message Analysis */}
            {hasAdminSidePanel && (
              <div className="order-1 xl:order-2 w-full xl:w-1/3 min-w-0 flex flex-col md:flex-row xl:flex-col items-stretch gap-4">
                {showQuickActions && (
                  <MotionCard
                    delay={0.16}
                    className="w-full md:flex-1 xl:flex-none min-w-0 flex flex-col"
                  >
                    <QuickActionsCard role={role} />
                  </MotionCard>
                )}

                {showAImessageAnalysis && (
                  <MotionCard
                    delay={0.2}
                    className="w-full md:flex-1 min-w-0 flex-1 flex flex-col"
                  >
                    <AImessageAnalysis role={role} />
                  </MotionCard>
                )}
              </div>
            )}
          </ScrollRevealCard>
        )}

        {/* Faculty Dashboard Rows */}
        {isFaculty && (
          <div className="flex flex-col gap-4 w-full">
            <ScrollRevealCard className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
              {showQuickActions && (
                <MotionCard
                  delay={0.16}
                  className="w-full min-w-0 flex-1 flex flex-col"
                >
                  <QuickActionsCard role={role} />
                </MotionCard>
              )}

              <MotionCard
                delay={0.2}
                className="w-full min-w-0 flex-1 flex flex-col"
              >
                <TodayCommunication data={todayCommunication} />
              </MotionCard>

              <MotionCard
                delay={0.24}
                className="w-full min-w-0 flex-1 flex flex-col"
              >
                <CommunicationInsights data={communicationInsights} />
              </MotionCard>
            </ScrollRevealCard>

            <ScrollRevealCard
              delayMs={80}
              className="flex flex-col xl:flex-row gap-4 items-stretch w-full"
            >
              <MotionCard
                delay={0.28}
                className="w-full min-w-0 flex-1 flex flex-col"
              >
                <StudentMessages data={studentMessages} />
              </MotionCard>

              <MotionCard
                delay={0.32}
                className="w-full min-w-0 flex-1 flex flex-col"
              >
                <MyCampaigns data={myCampaigns} />
              </MotionCard>

              <MotionCard
                delay={0.36}
                className="w-full min-w-0 flex-1 flex flex-col"
              >
                <AutomationRules data={automationRules} />
              </MotionCard>
            </ScrollRevealCard>
          </div>
        )}

        {/* Admin Lower Sections */}
        {showMessageActivityGraph && (
          <ScrollRevealCard className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
            <MotionCard
              delay={0.24}
              className="w-full min-w-0 flex flex-col xl:flex-[2]"
            >
              <MessageActivityGraph role={role} theme={theme} />
              
            </MotionCard>

            <div className="w-full min-w-0 flex flex-col gap-4 xl:flex-1">
              <MotionCard
                delay={0.28}
                className="w-full min-w-0 flex-1 flex flex-col"
              >
                <SystemAlerts />
              </MotionCard>

              {automationSection && (
                <MotionCard
                  delay={0.32}
                  className="w-full min-w-0 flex-1 flex flex-col"
                >
                  {automationSection}
                </MotionCard>
              )}
              {alertsSection && (
                <MotionCard
                  delay={0.36}
                  className="w-full min-w-0 flex-1 flex flex-col"
                >
                  {alertsSection}
                </MotionCard>
              )}
            </div>
          </div>
        )}

        {isAdmin && (
          <>
            <div className="flex flex-col xl:flex-row gap-4 items-stretch w-full">
              <MotionCard
                delay={0.36}
                className="w-full min-w-0 flex flex-col xl:flex-[2]"
              >
                <CampaignMonitoring />
              </MotionCard>
              <MotionCard
                delay={0.4}
                className="w-full min-w-0 flex flex-col xl:flex-1"
              >
                <WorkflowHealth />
              </MotionCard>
            </div>
            <MotionCard delay={0.44} className="w-full min-w-0">
              <StatsSection />
            </MotionCard>
          </>
        )}
        )}

        {campaignsSection && (
          <ScrollRevealCard className="w-full min-w-0">
            <MotionCard delay={0.4} className="w-full min-w-0">
              {campaignsSection}
            </MotionCard>
          </ScrollRevealCard>
        )}
      </MotionCard>
    </MotionParent>
  );
};

export default HeroSection;