import React from 'react';
import OptimizedImage from '../ui/optimized-image';

const AutomatisationNCase: React.FC = () => {
  // Формула из промта: (10 / FrameWidth) * 100
  // FrameWidth = 1280px => (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';

  return (
    <div 
      className="w-full bg-[#010230] overflow-hidden" 
      style={{ 
        fontSize: baseScale, 
        width: '100%',
        height: '823em',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
        WebkitTouchCallout: 'none',
        pointerEvents: 'auto'
      }}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* SECTION 1 - Intro (Group '1') */}
      <div 
        className="relative mx-auto section-container"
        style={{
          width: '128em',
          height: '90.45em',
          backgroundColor: '#010230',
        }}
      >
        <OptimizedImage
          src="/images/automatisation-n/image_32.png"
          alt="Intro Background"
          className="absolute"
          style={{
            left: '0',
            top: '0',
            width: '128em',
            height: '87.2em',
            objectFit: 'cover',
          }}
          priority={true}
        />
        
        {/* Group 160 */}
        <div 
          className="absolute"
          style={{
            left: '0',
            top: '47em',
            width: '71.1em',
            height: '43.45em',
          }}
        >
          <OptimizedImage
            src="/images/automatisation-n/image_31.png"
            alt="Automation Platform"
            className="absolute"
            style={{
              left: '0',
              top: '0',
              width: '71.1em',
              height: '43.45em',
              objectFit: 'cover',
            }}
          />
          
          {/* Group 183 */}
          <div 
            className="absolute"
            style={{
              left: '7.4em',
              top: '11.6em',
              width: '56.8em',
              height: '20.7em',
            }}
          >
            {/* Line 3 */}
            <div 
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                width: '0.2em',
                height: '20.7em',
                backgroundColor: '#B8F65B',
              }}
            />
            
            <p
              style={{
                position: 'absolute',
                left: '1.6em',
                top: '0.5em',
                width: '29.2em',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 400,
                fontSize: '2em',
                lineHeight: '1.25em',
                color: '#F1FFFF',
                textAlign: 'left',
              }}
            >
              We built an automation system that fully digitizes and streamlines the notary’s workflow. All cases, documents, payments, and client interactions are unified into a single platform with smart search, financial tracking, analytics, and seamless communication tools. The result is a transparent, fast, and well-organized operating system that saves hours every week and eliminates operational chaos.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2 - Client's Task (Group '2') */}
      <div 
        className="relative mx-auto section-container"
        style={{
          width: '128em',
          height: '66.4em',
          backgroundColor: '#010230',
        }}
      >
        <div 
          className="absolute"
          style={{
            left: '8em',
            top: '0',
            width: '120em',
            height: '66.4em',
          }}
        >
          <h2
            style={{
              position: 'absolute',
              left: '11em',
              top: '0em',
              width: '11.2em',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.42em',
              textTransform: 'uppercase',
              color: '#B8F65B',
            }}
          >
            Client’s Task
          </h2>
          
          <p
            style={{
              position: 'absolute',
              left: '0em',
              top: '2.7em',
              width: '24.8em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '3.2em',
              lineHeight: '1.25em',
              color: '#F1FFFF',
            }}
          >
            The notary needed a centralized system that would:
          </p>
          
          <div className="absolute" style={{ left: '1.5em', top: '16.6em', width: '65.4em', height: '33em' }}>
            <p className="absolute text-white" style={{ left: '0px', top: '0px', width: 'auto', height: 'auto', fontFamily: "'Bai Jamjuree', sans-serif", fontWeight: 400, fontSize: '2.4em', lineHeight: '1.25em', color: '#F1FFFF', whiteSpace: 'pre-line' }}>
              • Store all cases in one place with advanced filtering{'\n'}{'\n'}
              • Track payments and link them to specific cases{'\n'}{'\n'}
              • Manage documents: creation, storage, linking, search{'\n'}{'\n'}
              • Monitor client activity and connected real-estate agents{'\n'}{'\n'}
              • Provide clear analytics on workload and profitability{'\n'}{'\n'}
              • Simplify communication through built-in tools
            </p>
          </div>
          
          <p
            style={{
              position: 'absolute',
              left: '0px',
              top: '24.8em',
              width: '101.3em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              color: '#B8F65B',
            }}
          >
            The goal was to replace a fragmented manual workflow with a streamlined digital ecosystem
          </p>
          
          <OptimizedImage
            src="/images/automatisation-n/image_2.png"
            alt="Client Task Visualization"
            className="absolute"
            style={{
              left: '56.1em',
              top: '0',
              width: '63.9em',
              height: '66.4em',
              objectFit: 'contain',
            }}
          />
        </div>
      </div>

      {/* SECTION 3 - Problem (Group '3') */}
      <div 
        className="relative mx-auto section-container"
        style={{
          width: '128em',
          height: '114.7em',
          backgroundColor: '#010230',
        }}
      >
        {/* Decorative SVG lines from Figma */}
        <OptimizedImage
          src="/images/automatisation-n/vector_section3_top.svg"
          alt=""
          className="absolute"
          style={{ left: '0', top: '0', width: '128em', height: '42.1em', objectFit: 'cover', pointerEvents: 'none' }}
        />

        <OptimizedImage
          src="/images/automatisation-n/image_3.png"
          alt="Processes visualization"
          className="absolute"
          style={{ left: '1em', top: '17.6em', width: '42.8em', height: '45.4em', objectFit: 'cover', zIndex: 2 }}
        />
        
        <OptimizedImage
          src="/images/automatisation-n/image_5.png"
          alt="Processes visualization 2"
          className="absolute"
          style={{ left: '0px', top: '34.5em', width: '44.6em', height: '52.4em', objectFit: 'contain', zIndex: 1 }}
        />
        
        <OptimizedImage
          src="/images/automatisation-n/image_33.png"
          alt="Processes visualization 3"
          className="absolute"
          style={{ left: '0', top: '23.9em', width: '128.05em', height: '38.9em', objectFit: 'cover' }}
        />

        <p
          style={{
            position: 'absolute',
            left: '3em',
            top: '29.3em',
            width: '47em',
            fontFamily: "'Bai Jamjuree', sans-serif",
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#F1FFFF',
            whiteSpace: 'pre-line',
          }}
        >
          The notary’s processes were scattered across spreadsheets, email threads, printed documents, and external tools{'\n'}{'\n'}
          Finding the right case or document took time{'\n'}{'\n'}
          Payments were tracked manually, sometimes leading to missed or duplicated records{'\n'}{'\n'}
          Analytics had to be calculated separately, and team communication happened across different apps{'\n'}{'\n'}
          This slowed down the team and created a high risk of errors
        </p>
      </div>

      {/* SVG overlay that overlaps Section 4 */}
      <OptimizedImage
        src="/images/automatisation-n/vector_section3_bottom.svg"
        alt=""
        className="absolute"
        style={{ left: '0.7em', top: 'calc(90.45em + 66.4em + 102.4em)', width: '127.2em', height: '25.3em', objectFit: 'cover', pointerEvents: 'none', zIndex: 10 }}
      />

      {/* SECTION 4 - Solution (Group '4') */}
      <div 
        className="relative mx-auto section-container"
        style={{
          width: '128em',
          height: '164.1em',
          backgroundColor: '#010230',
          top: '-13em',
        }}
      >
        <OptimizedImage
          src="/images/automatisation-n/image_7.png"
          alt="Solution Background"
          className="absolute"
          style={{ left: '9.5em', top: '0px', width: '118.5em', height: '164.1em', objectFit: 'cover' }}
        />

        {/* Decorative SVG line from Figma */}
        <OptimizedImage
          src="/images/automatisation-n/vector_section4.svg"
          alt=""
          className="absolute"
          style={{ left: '0px', top: '125.6em', width: '127.7em', height: '26.1em', objectFit: 'cover', pointerEvents: 'none' }}
        />
        
        <p
          style={{
            position: 'absolute',
            left: '6em',
            top: '10.8em',
            width: '22.8em',
            fontFamily: "'Bai Jamjuree', sans-serif",
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#F1FFFF',
          }}
        >
          We created a <span style={{ color: '#B8F65B' }}>Notary Management Platform</span> that automates and centralizes the full workflow
        </p>

        {/* Case Management Card (Group 165) */}
        <div className="absolute" style={{ left: '5.7em', top: '30.9em', width: '75.2em', height: '32.5em', zIndex: 1 }}>
          <OptimizedImage src="/images/automatisation-n/image_11.png" alt="Case Management" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <p style={{ position: 'absolute', left: '1.3em', top: '3.5em', fontSize: '2.4em', fontWeight: 700, color: '#F1FFFF', fontFamily: 'Bai Jamjuree' }}>Case Management</p>
          <div style={{ position: 'absolute', left: '3.1em', top: '13.8em', width: '59em', height: '6.6em' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: '0.2em', height: '6.6em', backgroundColor: '#B8F65B' }} />
            <p style={{ marginLeft: '1.6em', fontSize: '2em', color: '#F1FFFF', fontFamily: 'Bai Jamjuree', whiteSpace: 'pre-line', width: '28em' }}>• Unified storage for all cases with intelligent search{'\n'}• Quick filtering by status, date, client, service type, or agent</p>
          </div>
        </div>

        {/* Document System Card (Group 166) */}
        <div className="absolute" style={{ left: '51.4em', top: '53.8em', width: '70.8em', height: '25.2em' }}>
          <OptimizedImage src="/images/automatisation-n/image_16.png" alt="Document System" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <p style={{ position: 'absolute', left: '1.7em', top: '3.3em', fontSize: '2.4em', fontWeight: 700, color: '#F1FFFF', fontFamily: 'Bai Jamjuree' }}>Document System</p>
          <div style={{ position: 'absolute', left: '4.3em', top: '12.9em', width: '59em', height: '9.1em' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: '0.2em', height: '9.1em', backgroundColor: '#B8F65B' }} />
            <p style={{ marginLeft: '1.6em', fontSize: '2em', color: '#F1FFFF', fontFamily: 'Bai Jamjuree', whiteSpace: 'pre-line' }}>• Automated document generation and attachment{'\n'}• Secure storage and instant access{'\n'}• Linking documents to cases, clients, and payments</p>
          </div>
        </div>

        {/* Payments & Finance Card (Group 168) */}
        <div className="absolute" style={{ left: '5.8em', top: '58em', width: '47.1em', height: '39.1em' }}>
          <OptimizedImage src="/images/automatisation-n/image_13.png" alt="Payments & Finance" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <p style={{ position: 'absolute', left: '1.2em', top: '3em', fontSize: '2.4em', fontWeight: 700, color: '#F1FFFF', fontFamily: 'Bai Jamjuree', width: '10em' }}>Payments & Finance</p>
          <div className="absolute" style={{ left: '2.4em', top: '6.9em', width: '38.9em', height: '24.2em' }}>
             <div style={{ position: 'absolute', left: '0.5em', top: '5.1em', width: '38.4em', height: '19.1em' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, width: '0.2em', height: '19.1em', backgroundColor: '#B8F65B' }} />
                <ul style={{ margin: '0.5em 0px 0px 1.6em', padding: 0, listStyle: 'none' }}>
                  <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                    <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Fully automated payment tracking</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                    <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Connecting each payment to its corresponding case</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                    <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Detailed financial records and transaction history</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                    <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Real-time insights into revenue by service type</p>
                  </li>
                </ul>
             </div>
          </div>
        </div>

        {/* Client & Realtor Management Card (Group 170) */}
        <div className="absolute" style={{ left: '48.3em', top: '80.3em', width: '68.9em', height: '21.6em' }}>
           <OptimizedImage src="/images/automatisation-n/image_14.png" alt="Client & Realtor Management" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
           <p style={{ position: 'absolute', left: '3.5em', top: '1em', fontSize: '2.4em', fontWeight: 700, color: '#F1FFFF', fontFamily: 'Bai Jamjuree' }}>Client & Realtor Management</p>
           <div className="absolute" style={{ left: '8.3em', top: '7.6em', width: '58.1em', height: '11.6em' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: '0.2em', height: '11.6em', backgroundColor: '#B8F65B' }} />
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', marginLeft: '1.6em' }}>
                <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                  <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif" }}>•</span>
                  <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Tracking of client relationships and associated real-estate agents</p>
                </li>
                <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                  <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif" }}>•</span>
                  <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Unified card for each client with history, documents, and payments</p>
                </li>
              </ul>
           </div>
        </div>

        {/* Analytics Card (Group 172) */}
        <div className="absolute" style={{ left: '5.7em', top: '91.6em', width: '46.4em', height: '25.15em', zIndex: 1 }}>
           <OptimizedImage src="/images/automatisation-n/image_19.png" alt="Analytics" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
           <p style={{ position: 'absolute', left: '5.1em', top: '2.3em', fontSize: '2.4em', fontWeight: 700, color: '#F1FFFF', fontFamily: 'Bai Jamjuree' }}>Analytics</p>
           <div className="absolute" style={{ left: '3em', top: '10.5em', width: '25.2em', height: '11.6em' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: '0.2em', height: '11.6em', backgroundColor: '#B8F65B' }} />
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', marginLeft: '1.6em' }}>
                <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                  <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                  <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Workload dashboards</p>
                </li>
                <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                  <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                  <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Service profitability</p>
                </li>
                <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                  <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                  <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Team activity insights</p>
                </li>
                <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                  <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                  <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Trend forecasting</p>
                </li>
              </ul>
           </div>
        </div>

        {/* Communication Card (Group 174) */}
        <div className="absolute" style={{ left: '36.9em', top: '103.7em', width: '85.7em', height: '22.8em' }}>
           <OptimizedImage src="/images/automatisation-n/image_21.png" alt="Communication" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
           <p style={{ position: 'absolute', left: '8em', top: '1.5em', fontSize: '2.4em', fontWeight: 700, color: '#F1FFFF', fontFamily: 'Bai Jamjuree', width: '15.1em' }}>Communication & Integrations</p>
           <div className="absolute" style={{ left: '18.4em', top: '3.4em', width: '52.5em', height: '16.2em' }}>
              <div className="absolute" style={{ left: '0.9em', top: '4.6em', width: '51.6em', height: '11.6em' }}>
                 <div style={{ position: 'absolute', left: 0, top: 0, width: '0.2em', height: '11.6em', backgroundColor: '#B8F65B' }} />
                 <ul style={{ margin: 0, padding: 0, listStyle: 'none', marginLeft: '1.6em' }}>
                   <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                     <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                     <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Built-in chat for internal discussions</p>
                   </li>
                   <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                     <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                     <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Integrated email inboxes</p>
                   </li>
                   <li style={{ display: 'flex', alignItems: 'baseline', gap: '0.5em', marginBottom: '-0.3em' }}>
                     <span style={{ flexShrink: 0, minWidth: '0.5em', fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", paddingTop: '0.1em' }}>•</span>
                     <p style={{ flex: '1 1 0%', margin: 0, fontSize: '2em', color: '#F1FFFF', fontFamily: "'Bai Jamjuree', sans-serif", lineHeight: '1.1' }}>Ability to connect external sources (websites, messengers, CRMs)</p>
                   </li>
                 </ul>
              </div>
           </div>
        </div>

        {/* Bottom decorative elements */}
        <OptimizedImage src="/images/automatisation-n/image_24.png" alt="Decoration" className="absolute" style={{ left: '74.3em', top: '120.6em', width: '53.7em', height: '43.5em' }} />
        <OptimizedImage src="/images/automatisation-n/image_54.png" alt="Decoration" className="absolute" style={{ left: '0', top: '119.2em', width: '60.1em', height: '44.9em' }} />
        <div className="absolute" style={{ left: '74.3em', top: '147.6em', width: '32.7em', height: '11.9em' }}>
           <p style={{ fontSize: '3.2em', fontFamily: 'Michroma', color: 'rgb(1, 2, 48)', textAlign: 'right' }}>And what?</p>
           <OptimizedImage src="/images/automatisation-n/image_25.png" alt="Arrow" className="absolute" style={{ left: '10.5em', top: '6.1em', width: '2.55em', height: '5.8em' }} />
        </div>
        <OptimizedImage src="/images/automatisation-n/image_26.png" alt="Decoration" className="absolute" style={{ left: '0', top: '15em', width: '11.7em', height: '34.4em' }} />
      </div>

      {/* SECTION 5 - Results (Group '5') */}
      <div className="relative mx-auto" style={{ width: '128em', position: 'relative' }}>
        <div 
          className="section-container"
          style={{
            width: '128em',
            height: '66.6em',
            backgroundColor: '#010230',
            bottom: '13em',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div className="absolute" style={{ left: '8em', top: '0px', width: '110.9em', height: '66.6em' }}>
            {[
              { title: 'Result', text: 'Total transparency: every payment, case, and document is connected and easy to find', y: 0, titleWidth: '5em' },
              { title: 'Result', text: 'Faster operations: routine search tasks reduced to seconds', y: 11.5, titleWidth: '4.3em' },
              { title: 'Result', text: 'Financial clarity: full revenue and payment tracking without manual effort', y: 23, titleWidth: '4.3em' },
              { title: 'Result', text: 'Smart analytics: daily visibility into performance, efficiency, and bottlenecks', y: 34.5, titleWidth: '4.3em' },
              { title: 'Result', text: 'Unified workspace: communication, documents, and payments now live in one system', y: 46, titleWidth: '4.3em' },
              { title: 'Result', text: 'Scalability: the notary can grow operations without increasing workload', y: 57.5, titleWidth: '4.3em' },
            ].map((item, i) => {
              const colonIndex = item.text.indexOf(':');
              const beforeColon = colonIndex !== -1 ? item.text.substring(0, colonIndex + 1) : '';
              const afterColon = colonIndex !== -1 ? item.text.substring(colonIndex + 1).trim() : item.text;
              
              return (
                <div key={i} className="absolute" style={{ left: '0px', top: `${item.y}em`, width: '110.9em', height: '9.1em' }}>
                   <p style={{ position: 'absolute', left: '0px', top: '0px', width: item.titleWidth, fontSize: '6.4em', fontFamily: 'Michroma', color: '#B8F65B' }}>{item.title}</p>
                   <p style={{ position: 'absolute', left: '15.3em', top: '1.7em', width: '79.6em', fontSize: '2em', fontFamily: 'Bai Jamjuree' }}>
                     <span style={{ color: '#B8F65B' }}>{beforeColon}</span>
                     {beforeColon && ' '}
                     <span style={{ color: '#F1FFFF' }}>{afterColon}</span>
                   </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SVG overlay for Results section */}
        <OptimizedImage
          src="/images/automatisation-n/subtract_1.svg"
          alt=""
          className="absolute"
          style={{ left: '0.9em', top: '18.8em', width: '128em', height: '86.8em', objectFit: 'cover', pointerEvents: 'none', zIndex: 10, position: 'absolute' }}
        />
      </div>

      {/* SECTION 6 - Footer (Group '6') */}
      <div 
        className="relative mx-auto section-container"
        style={{
          width: '128em',
          height: '366.7em',
          bottom: '46em',
        }}
      >
         {/* Footer background SVG layers (Subtract) */}
         <OptimizedImage
           src="/images/automatisation-n/subtract_4.svg"
           alt=""
           className="absolute"
           style={{ left: '0.9em', top: '234em', width: '128em', height: '86.3em', objectFit: 'cover', pointerEvents: 'none' }}
         />
         <OptimizedImage
           src="/images/automatisation-n/subtract_3.svg"
           alt=""
           className="absolute"
           style={{ left: '0.9em', top: '116.7em', width: '128em', height: '17.3em', objectFit: 'cover', pointerEvents: 'none' }}
         />
         <OptimizedImage
           src="/images/automatisation-n/subtract_2.svg"
           alt=""
           className="absolute"
           style={{ left: '0.9em', top: '170.4em', width: '128em', height: '36.3em', objectFit: 'cover', pointerEvents: 'none' }}
         />

         <OptimizedImage src="/images/automatisation-n/group_155.svg" alt="Central Graphic" className="absolute" style={{ left: '8.9em', top: '44em', width: '112em', height: '303.7em', zIndex: 11 }} />
         
         <p style={{ position: 'absolute', left: '4.5em', top: '175.7em', width: '57em', fontSize: '2em', fontFamily: 'Bai Jamjuree', color: '#B8F65B', textAlign: 'left' }}>
            The platform became a digital command center for the notary's business — reliable, structured, automated, and ready for higher volumes.
         </p>
         
         <OptimizedImage src="/images/automatisation-n/image_27.png" alt="" className="absolute" style={{ left: '0.9em', top: '42.9em', width: '67.5em', height: '90.6em' }} />
         <OptimizedImage src="/images/automatisation-n/image_28.png" alt="" className="absolute" style={{ left: '83.2em', top: '136.4em', width: '45.7em', height: '71.5em' }} />
         <OptimizedImage src="/images/automatisation-n/image_29.png" alt="" className="absolute" style={{ left: '27.5em', top: '236.4em', width: '64.7em', height: '66.9em' }} />
         <OptimizedImage src="/images/automatisation-n/image_30.png" alt="" className="absolute" style={{ left: '94.8em', top: '348.4em', width: '34.1em', height: '18.3em' }} />
      </div>
    </div>
  );
};

export default AutomatisationNCase;
