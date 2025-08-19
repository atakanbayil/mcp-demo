import React, { useState } from 'react';
import { TkCard, TkButton, TkIcon, TkDivider, TkInput, TkTextarea, TkAlert, TkTabs, TkTabsItem, TkTable, TkBadge } from '@takeoff-ui/react';
import styles from './FigmaToCode.module.css';

const FigmaToCode = () => {
  // Form state
  const [flightNumber, setFlightNumber] = useState('TK1842');
  const [flightRoute, setFlightRoute] = useState('IST - ESB');
  
  // Tab state
  const [activeTab, setActiveTab] = useState(2); // "Özet Bilgiler" tab active
  
  // Table state
  const [selectedRows, setSelectedRows] = useState([]);

  // Table configuration
  const tableColumns = [
    {
      field: "flightStatus",
      header: "Uçuş durumu",
      sortable: true,
      html: (row) => `<a href="#" style="color: #295bac; text-decoration: underline;">${row.flightStatus}</a>`
    },
    {
      field: "passengerCount",
      header: "Bağlantılı Yolcu Sayısı",
      sortable: true,
    },
    {
      field: "passengerStatus",
      header: "Yolcu Durumu", 
      html: (row) => `<tk-badge variant="success" label="${row.passengerStatus}" icon="bolt" type="filledlight"></tk-badge>`
    },
    {
      field: "wheelchairPassengers",
      header: "Tekerlekli Sandalyeli Yolcu",
      sortable: true,
    },
    {
      field: "vip",
      header: "VIP",
      sortable: true,
      html: (row) => row.vip > 0 ? `<a href="#" style="color: #295bac; text-decoration: underline;">${row.vip}</a>` : row.vip
    },
    {
      field: "infant",
      header: "Infant",
      sortable: true,
    }
  ];

  // Sample table data matching the design
  const tableData = [
    {
      id: 1,
      flightStatus: "Miscon Statu",
      passengerCount: 190,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 0,
      infant: "09:00"
    },
    {
      id: 2,
      flightStatus: "Miscon Statu", 
      passengerCount: 190,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 10,
      infant: "09:00"
    },
    {
      id: 3,
      flightStatus: "Miscon Statu",
      passengerCount: 155,
      passengerStatus: "Uygun", 
      wheelchairPassengers: 0,
      vip: 10,
      infant: "09:00"
    },
    {
      id: 4,
      flightStatus: "Miscon Statu",
      passengerCount: 155,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 5,
      infant: "09:00"
    },
    {
      id: 5,
      flightStatus: "Miscon Statu",
      passengerCount: 155,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 10,
      infant: "09:00"
    },
    {
      id: 6,
      flightStatus: "Miscon Statu",
      passengerCount: 190,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 0,
      infant: "09:00"
    },
    {
      id: 7,
      flightStatus: "Miscon Statu",
      passengerCount: 155,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 10,
      infant: "09:00"
    },
    {
      id: 8,
      flightStatus: "Miscon Statu",
      passengerCount: 155,
      passengerStatus: "Uygun", 
      wheelchairPassengers: 0,
      vip: 10,
      infant: "09:00"
    },
    {
      id: 9,
      flightStatus: "Miscon Statu",
      passengerCount: 180,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 5,
      infant: "09:00"
    },
    {
      id: 10,
      flightStatus: "Miscon Statu",
      passengerCount: 180,
      passengerStatus: "Uygun",
      wheelchairPassengers: 0,
      vip: 10,
      infant: "09:00"
    }
  ];

  // Event handlers
  const handleSearch = () => {
    console.log('Searching flights:', { flightNumber, flightRoute });
    // Add search logic here
  };

  const handleClear = () => {
    setFlightNumber('');
    setFlightRoute('');
  };

  return (
    <div style={{ 
      background: '#f9fafc',
      minHeight: '100vh',
      fontFamily: 'Geologica, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    }}>
      {/* Header Section */}
      <div style={{ textAlign: 'center', padding: '2rem 2rem 1rem', background: '#f9fafc' }}>
        <TkIcon 
          icon="flight" 
          variant="primary" 
          size="xxlarge" 
          style={{ marginBottom: '1rem' }}
        />
        <h1 style={{ 
          fontSize: '2.2rem', 
          color: '#222530', 
          marginBottom: '1rem',
          fontWeight: '300',
          fontFamily: 'Geologica, sans-serif'
        }}>
          Flight Search System
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          color: '#525866', 
          maxWidth: '600px', 
          margin: '0 auto'
        }}>
          Search and manage flight information with real-time data and comprehensive passenger details.
        </p>
      </div>
      {/* Flight Search Interface */}
      <div className={styles.container}>
        {/* Form Field Section */}
        <TkCard className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2 className={styles.title}>Uçuş Sorgulama</h2>
            <div className={styles.formInputs}>
              <div className={styles.inputGroup}>
                <TkInput
                  label="Uçuş Numarası"
                  value={flightNumber}
                  onTkChange={(e) => setFlightNumber(e.detail)}
                  size="base"
                />
              </div>
              <div className={styles.inputGroup}>
                <TkInput
                  label="Uçuş Rotası"
                  value={flightRoute}
                  onTkChange={(e) => setFlightRoute(e.detail)}
                  size="base"
                />
              </div>
            </div>
            <div className={styles.formActions}>
              <TkButton
                label="Temizle"
                variant="neutral"
                type="outlined"
                onTkClick={handleClear}
              />
              <TkButton
                label="Ara"
                variant="primary"
                onTkClick={handleSearch}
              />
            </div>
          </div>
        </TkCard>

        {/* Table Section with Tabs */}
        <TkCard className={styles.tableCard}>
          <TkTabs activeIndex={activeTab} onTkTabClick={(e) => setActiveTab(e.detail)}>
            <TkTabsItem label="Divert Eden Seferler">
              <div className={styles.tabContent}>
                <p>Divert Eden Seferler içeriği</p>
              </div>
            </TkTabsItem>
            <TkTabsItem label="Divert Sonrası Devam Eden Seferler">
              <div className={styles.tabContent}>
                <p>Divert Sonrası Devam Eden Seferler içeriği</p>
              </div>
            </TkTabsItem>
            <TkTabsItem label="Özet Bilgiler">
              <div className={styles.tabContent}>
                <TkTable
                  columns={tableColumns}
                  data={tableData}
                  dataKey="id"
                  selectionMode="checkbox"
                  onTkSelectionChange={(e) => setSelectedRows(e.detail)}
                  size="base"
                  headerType="basic"
                />
              </div>
            </TkTabsItem>
          </TkTabs>
        </TkCard>
      </div>
      
    </div>
  );
};

export default FigmaToCode;
