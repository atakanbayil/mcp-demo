import React, { useCallback, useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import classNames from "classnames";
import TkHeader from "./Header/TkHeader";
import { LayoutContext } from "../context/LayoutContext";

const TkLayout = ({ children }) => {
  const { layoutConfig, layoutState } = useContext(LayoutContext);
  const location = useLocation();

  // Simplified container without sidebar-related classes
  const containerClassName = classNames("layout-container-wrapper", {
    "layout-no-sidebar": true, // Custom class for no-sidebar layout
    "layout-static": layoutConfig.menuMode === "static",
  });

  return (
    <React.Fragment>
      <div className={containerClassName}>
        {/* TkHeader with navigation */}
        <TkHeader />

        {/* Content wrapper without sidebar space */}
        <div className="layout-content-wrapper" style={{
          marginLeft: 0, // No sidebar margin
          width: '100%',
          minHeight: 'calc(100vh - 120px)' // Adjust based on header/footer height
        }}>
          <div className="layout-content" style={{
            padding: '0',
            background: 'var(--figma-background)'
          }}>
            <div className="w-full">
              {children}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="tk-footer" style={{
          background: 'var(--figma-surface)',
          padding: '1rem 2rem',
          borderTop: '1px solid var(--figma-border)',
          textAlign: 'center',
          color: 'var(--app-text-secondary)'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            © 2024 TakeOff UI MCP - Powered by Takeoff UI Components
          </p>
        </footer>

        {/* Settings and Notifications can be added as needed */}
        {/* You can uncomment these when you have the actual components */}
        {/* <TkSettings /> */}
        {/* <TkNotification /> */}
      </div>
    </React.Fragment>
  );
};

export default TkLayout;
