import React from 'react';
import { TkCard, TkButton, TkIcon, TkDivider } from '@takeoff-ui/react';

const CreateTkButtonVariations = () => {
  const buttonVariants = ['primary', 'secondary', 'neutral', 'info', 'success', 'danger', 'warning'];
  const buttonTypes = ['filled', 'outlined', 'text'];
  const buttonSizes = ['small', 'base', 'large'];

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem',
      background: 'var(--figma-background)',
      minHeight: 'calc(100vh - 80px)'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <TkIcon
          icon="add_circle"
          variant="primary"
          size="xxlarge"
          sign
          style={{ marginBottom: '1rem' }}
        />
        <h1 style={{
          fontSize: '2.2rem',
          color: 'var(--app-text-darker)',
          marginBottom: '1rem',
          fontWeight: '300'
        }}>
          Create TkButton Variations
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: 'var(--app-text-darker)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Explore different variations of TkButton components with various styles, sizes, and configurations.
        </p>
      </div>

      <TkDivider>Button Variants</TkDivider>


      {/* Button Variants */}


    </div>
  );
};

export default CreateTkButtonVariations;
