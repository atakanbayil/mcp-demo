import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { TkButton, TkIcon } from "@takeoff-ui/react";
import Group86 from "../../assets/Group86.svg";

type HeaderProps = {
  size?: "small" | "base" | "large";
  topBar?: boolean;
  mode?: "default" | "center";
};

const TkHeader = ({}: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/create-tkbutton-variations', label: 'Create TkButton Variations', icon: 'add_circle' },
    { path: '/refactor-tkbutton', label: 'Refactor TkButton', icon: 'edit' },
    { path: '/figma-to-code', label: 'Figma To Code', icon: 'code' }
  ];

  return (
    <header>
      <div className="tk-header">
        <div className="w-full base">
          <div className="tk-header-start">
            <div 
              className="tk-header-logo"
              onClick={() => navigate('/')}
              style={{ 
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <img 
                src={Group86} 
                alt="TakeOff UI MCP" 
                style={{ 
                  height: '32px',
                  width: 'auto'
                }} 
              />
            </div>
          </div>
          
          <div className="tk-header-center center">
            <div className="tk-menu-item-group">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={`tk-menu-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                >
                  <i className="material-symbols-outlined">{item.icon}</i>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
          
          <div className="tk-header-end">
            {/* Empty space for balance */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TkHeader;