import React from "react";

export interface ChildrenProp {
  children: React.ReactNode;
}

export interface LayoutConfig {
  menuMode: string;
}

export interface LayoutState {
  staticMenuDesktopInactive: boolean;
  settingsPanelVisible: boolean;
  notificationPanelVisible: boolean;
  staticMenuMobileActive: boolean;
  sidebarMode: string;
  resetMenu?: boolean;
}

export interface LayoutContextType {
  layoutConfig: LayoutConfig;
  setLayoutConfig: React.Dispatch<React.SetStateAction<LayoutConfig>>;
  layoutState: LayoutState;
  setLayoutState: React.Dispatch<React.SetStateAction<LayoutState>>;
  onMenuToggle: () => void;
  onMenuModeToggle: () => void;
  isDesktop: () => boolean;
}

export interface MenuContextType {
  activeMenu: string;
  setActiveMenu: React.Dispatch<React.SetStateAction<string>>;
}

export interface MenuItem {
  label: string;
  icon?: string;
  to?: string;
  class?: string;
  items?: MenuItem[];
}
