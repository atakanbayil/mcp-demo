import React, { useState } from 'react';
import { TkButton, TkInput, TkCard, TkAlert, TkIcon } from '@takeoff-ui/react';

const RefactorTkButton = () => {
  const [inputValue, setInputValue] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);


  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '0 auto', 
      padding: '2rem',
      background: 'var(--figma-background)',
      minHeight: 'calc(100vh - 80px)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <TkIcon 
          icon="edit" 
          variant="primary" 
          size="xxlarge" 
          sign 
          style={{ marginBottom: '1rem' }}
        />
        <h1 style={{ 
          fontSize: '2rem', 
          color: 'var(--app-text-darker)', 
          marginBottom: '1rem',
          fontWeight: '300'
        }}>
          Refactor TkButton Demo
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          color: 'var(--app-text-darker)'
        }}>
          Takeoff UI Button and Input component demonstration
        </p>
      </div>

      <TkCard 
        header="Input Form" 
        headerType="primary"
        enableHoverShadow
      >
        <div style={{ padding: '1.5rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontWeight: '500',
              color: 'var(--app-text-darker)'
            }}>
              Enter your message
            </label>
            <TkInput
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type something here..."
              fullWidth
              icon="message"
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <TkButton
              severity="success"
              label="Submit"
              icon="send"
              iconPosition="right"
              onClick={() => setIsSubmitted(true)}
              fullWidth
            />
          </div>

          {isSubmitted && (
            <TkAlert 
              variant="success"
              style={{ marginTop: '1rem' }}
              message={"Your input submitted successfully."}
            />
          )}
        </div>
      </TkCard>
    </div>
  );
};

export default RefactorTkButton;
