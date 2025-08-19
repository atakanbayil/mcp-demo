import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TkCard, TkButton, TkIcon } from '@takeoff-ui/react';

const Home = () => {
  const navigate = useNavigate();

  const cardData = [
    {
      path: '/create-tkbutton-variations',
      title: 'Create TkButton Variations',
      description: 'Create different variations of TkButton components with various styles, sizes, and configurations.',
      icon: 'add_circle',
      variant: 'primary'
    },
    {
      path: '/refactor-tkbutton',
      title: 'Refactor TkButton',
      description: 'Demonstrate and refactor TkButton components to improve code quality and fix common issues.',
      icon: 'edit',
      variant: 'success'
    },
    {
      path: '/figma-to-code',
      title: 'Figma To Code',
      description: 'Convert Figma designs to code using automated tools and best practices of Takeoff UI MCP.',
      icon: 'code',
      variant: 'info'
    }
  ];

  return (
    <div style={{ 
      maxWidth: "80vw", 
      margin: '0 auto', 
      padding: '3rem 2rem',
      minHeight: 'calc(100vh - 80px)',
      background: 'var(--figma-background)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          color: 'var(--app-text-darker)', 
          marginBottom: '1rem',
          fontWeight: '300'
        }}>
          Welcome to Takeoff UI Toolkit
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: 'var(--app-text-darker)', 
          maxWidth: '600px', 
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Choose from our comprehensive suite of development tools to enhance your workflow
        </p>
      </div>

      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '2rem',
        marginTop: '3rem'
      }}>
        {cardData.map((card) => (
          <TkCard
            key={card.path}
            header={card.title}
            headerType="primary"
            enableHoverShadow
            containerStyle={{ 
              height: '100%',
              borderRadius: '12px',
              border: '1px solid var(--figma-border)',
              boxShadow: '0 4px 6px var(--figma-shadow)',
              background: 'var(--figma-card-bg)'
            }}
          >
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              height: '100%',
              gap: '1rem'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                <TkIcon 
                  icon={card.icon} 
                  variant={card.variant} 
                  size="large" 
                  sign 
                />
                <div style={{ flex: 1 }}>
                  <p style={{ 
                    margin: 0, 
                    color: 'var(--app-text-secondary)',
                    lineHeight: '1.5',
                    fontSize: '0.95rem'
                  }}>
                    {card.description}
                  </p>
                </div>
              </div>
              
              <div style={{ marginTop: 'auto' }}>
                <TkButton
                  variant={card.variant}
                  type="filled"
                  label="Get Started"
                  icon="arrow_forward"
                  iconPosition="right"
                  fullWidth
                  onClick={() => navigate(card.path)}
                />
              </div>
            </div>
          </TkCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
