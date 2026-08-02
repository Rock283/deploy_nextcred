import React from "react";
import { ClientOverviewModule } from "./modules/OverviewModule";
import { ClientAnalyticsModule } from "./modules/AnalyticsModule";
import { ClientBulkUploadModule } from "./modules/BulkUploadModule";
import { ClientNewRequestModule } from "./modules/NewRequestModule";
import { ClientBillingModule, ClientApiModule, ClientUsersModule, ClientNotificationsModule, ClientSettingsModule } from "./modules/AccountModules";
import { ClientIntelligenceModule, ClientReportsModule, ClientPackagesModule } from "./modules/InsightsModules";

export const clientRegistry: Record<string, React.ComponentType> = {
  "analytics": ClientAnalyticsModule,
  "requests/new": ClientNewRequestModule,
  "requests/bulk": ClientBulkUploadModule,
  "requests": ClientOverviewModule, // Track Status uses same live table as overview
  "packages": ClientPackagesModule,
  "intelligence": ClientIntelligenceModule,
  "reports": ClientReportsModule,
  "billing": ClientBillingModule,
  "api": ClientApiModule,
  "users": ClientUsersModule,
  "notifications": ClientNotificationsModule,
  "settings": ClientSettingsModule,
};

export function hasClientModule(path: string) {
  return path in clientRegistry;
}
