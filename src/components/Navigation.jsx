import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TkButton, TkIcon } from '@takeoff-ui/react';
import Group86 from '../assets/Group86.svg';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/create-tkbutton-variations', label: 'Create TkButton Variations', icon: 'add_circle' },
    { path: '/refactor-tkbutton', label: 'Refactor TkButton', icon: 'edit' },
    { path: '/figma-to-code', label: 'Figma To Code', icon: 'code' }
  ];

  return (
    <nav className="gradient-purple" style={{ 
      padding: '1rem 0',
      boxShadow: '0 4px 12px var(--figma-shadow)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 2rem',
        gap: '2rem'
      }}>
        <div 
          onClick={() => navigate('/')}
          style={{ 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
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
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {navItems.map((item) => (
            <TkButton
              key={item.path}
              variant={location.pathname === item.path ? 'white' : 'white'}
              type={location.pathname === item.path ? 'filled' : 'text'}
              icon={item.icon}
              label={item.label}
              onClick={() => navigate(item.path)}
              size="base"
            />
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
