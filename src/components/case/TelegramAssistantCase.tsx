import React from 'react';
import OptimizedImage from '../ui/optimized-image';

const TelegramAssistantCase: React.FC = () => {
  // Base scale for 1280px frame width
  // font-size = (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';

  return (
    <div 
      style={{ 
        width: '100%',
        backgroundColor: '#F1FFFF',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontSize: baseScale,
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
      <div style={{ position: 'relative', width: '128em', height: '543.6em' }}>
        
        {/* SECTION 1 - telegram asis (Group '1:52') */}
        <div style={{ position: 'absolute', left: '2em', top: '0em', width: '124em', height: '89.2em' }}>
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_65.png"
            alt="Hero Background"
            style={{ position: 'absolute', left: '-2em', top: '0em', width: '61.5em', height: '89.2em', zIndex: 1, objectFit: 'cover' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_7.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '-2em', top: '1.61em', width: '102.35em', height: '79.19em' }}
          />
          <div style={{ position: 'absolute', left: '51.4em', top: '29.93em', width: '69.6em', height: '15em', zIndex: 1 }}>
            <p 
              style={{ color: '#010230', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '2.4em', lineHeight: '1.25em' }}
            >
              Our client implemented a <strong>Telegram AI assistant</strong> that automates routine personal tasks including expense tracking, scheduling, message replies, and other daily activities. This solution enhances productivity by saving time and simplifying task management.
            </p>
          </div>
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_57-2ee69f.png"
            alt="Interface Preview"
            style={{ position: 'absolute', left: '70.9em', top: '-15em', width: '44.4em', height: '51.6em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/adobe_express_3-4b59b1.png"
            alt="Abstract Decoration"
            style={{ position: 'absolute', left: '74em', top: '45.3em', width: '48.6em', height: '38.1em', zIndex: 1, objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_58.png"
            alt="UI Element"
            style={{ position: 'absolute', left: '76.5em', top: '50.3em', width: '43.2em', height: '30.45em', objectFit: 'cover' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_56.png"
            alt="Icon"
            style={{ position: 'absolute', left: '105.8em', top: '4em', width: '16.2em', height: '16.2em', objectFit: 'cover' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/vector_1.svg"
            alt="Decorative Line"
            style={{ position: 'absolute', left: '38.3em', top: '11.53em', width: '65.2em', height: '12.04em' }}
          />
        </div>

        {/* SECTION 2 - client (Group '1:31') */}
        <div style={{ position: 'absolute', left: '0em', top: '74.1em', width: '128em', height: '179.13em' }}>
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_66.png"
            alt="Client Section Background"
            style={{ position: 'absolute', left: '0em', top: '0em', width: '128em', height: '135.9em', objectFit: 'cover' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_5.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '0', top: '38.04em', width: '128em', height: '35.01em' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_6.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '0', top: '117.23em', width: '128em', height: '28.6em' }}
          />
          
          {/* Client's Task Group */}
          <div style={{ position: 'absolute', left: '8em', top: '17.13em', width: '85.6em', height: '30.8em' }}>
            <h2 
              style={{ color: '#010230', fontFamily: 'Michroma', fontWeight: 'normal', fontSize: '4.8em', lineHeight: '1.42em', paddingBottom: '0.25em' }}
            >
              Client's Task :
            </h2>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '0em', top: '2.2em', width: '0.2em', height: '20em', backgroundColor: '#010230' }} />
              <p 
                style={{ position: 'relative', left: '1em', top: '1.1em', color: '#010230', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em', width: '25.6em' }}
              >
                Our client needed an intelligent assistant to automate routine personal tasks including expense tracking, restaurant reservations, message replies, email management, and other daily activities.
              </p>
            </div>
          </div>

          <OptimizedImage
            src="/images/telegram-ai-assistant/adobe_express_7-54a249.png"
            alt="Client's Task Image"
            disableTransitionClasses
            style={{ position: 'absolute', left: '56.8em', top: '51.2em', width: '62.3em', height: '22.4em', objectFit: 'contain' }}
          />

          {/* Before Us Group */}
          <h2 
            style={{ position: 'absolute', left: '6em', top: '15.8em', color: '#010230', fontFamily: 'Michroma', fontWeight: 'normal', fontSize: '4.8em', lineHeight: '1.42em' }}
          >
            Before Us :
          </h2>
          <div style={{ position: 'absolute', left: '56.8em', top: '95.53em', width: '63.2em', height: '25.6em' }}>
            <div style={{ position: 'absolute', left: '0', top: '0', width: '60em', height: '0.2em', backgroundColor: '#010230' }} />
            <p 
              style={{ position: 'relative', top: '1.6em', color: '#010230', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em' }}
            >
              Previously, the client managed <strong>all tasks manually</strong>. Tracking expenses, responding to messages, and organizing daily activities consumed significant time and diverted attention from higher-priority responsibilities.
            </p>
          </div>

          <OptimizedImage
            src="/images/telegram-ai-assistant/image_61-1d76e1.png"
            alt="Process Before"
            style={{ position: 'absolute', left: '0em', top: '86.6em', width: '54.5em', height: '49.2em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_60-66c99c.png"
            alt="Process Details"
            style={{ position: 'absolute', left: '0em', top: '122.4em', width: '40.7em', height: '42.3em', objectFit: 'contain', zIndex: 1 }}
          />

          {/* Our Solution Group */}
          <div style={{ position: 'absolute', left: '15.5em', top: '147.93em', width: '98.4em', height: '31.2em' }}>
            <h2 
              style={{ position: 'relative', left: '3.5em', top: '-0.6em', width: '8em', color: '#010230', fontFamily: 'Michroma', fontWeight: 'normal', fontSize: '4.8em', lineHeight: '1.42em', paddingBottom: '0.25em' }}
            >
              Our Solution
            </h2>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '0', top: '4.4em', width: '0.2em', height: '20em', backgroundColor: '#010230' }} />
              <p 
                style={{ position: 'relative', left: '1em', top: '2em', color: '#000000', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em', width: '30.4em', zIndex: 1 }}
              >
                We developed an <strong>AI assistant in Telegram</strong> capable of handling everyday routine tasks. The assistant helps track expenses, plan activities, reply to messages, and manage other small operations, freeing up the client's time for more important matters.
              </p>
            </div>
          </div>

          <OptimizedImage
            src="/images/telegram-ai-assistant/image___63.png"
            alt="Solution Image"
            style={{ position: 'absolute', left: '80.4em', top: '124.9em', width: '47.6em', height: '54.1em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/vector_86.svg"
            alt="Decoration Vector"
            style={{ position: 'absolute', left: '47.6em', top: '129.93em', width: '31.3em', height: '13.22em' }}
          />
        </div>

        {/* SECTION 3 - result (Group '1:24') */}
        <div style={{ position: 'absolute', left: '0em', top: '250.1em', width: '128em', height: '103.7em' }}>
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_67-745583.png"
            alt="Result Background"
            style={{ position: 'absolute', left: '-8em', top: '0em', width: '140em', height: '86.5em', objectFit: 'cover', zIndex: 1 }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_68-29fac0.png"
            alt="Result Foreground"
            style={{ position: 'absolute', left: '0em', top: '22.1em', width: '128em', height: '81.6em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_4.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '0', top: '56.53em', width: '128em', height: '36.5em' }}
          />
          <div 
            style={{ position: 'absolute', left: '35.4em', top: '82.53em', width: '58.5em', height: '14.8em', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25em' }}
          >
            <h2 
              style={{ color: '#000000', fontFamily: 'Michroma', fontWeight: 'normal', fontSize: '4.8em', lineHeight: '1.42em' }}
            >
              Result
            </h2>
            <p 
              style={{ color: '#000000', fontFamily: 'Bai Jamjuree', fontWeight: '500', fontSize: '3.2em', lineHeight: '1.25em', textAlign: 'center', width: '19em' }}
            >
              With the AI assistant, the client gained:
            </p>
          </div>
        </div>

        {/* SECTION 4 - with the (Group '1:3') */}
        <div style={{ position: 'absolute', left: '0em', top: '341.9em', width: '128em', height: '201.7em' }}>
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_81.png"
            alt="Final Section Background"
            style={{ position: 'absolute', left: '0em', top: '0em', width: '128em', height: '172.9em', objectFit: 'cover' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_83.png"
            alt="Three Phone Screens"
            style={{ position: 'absolute', left: '95em', top: '163em', width: '40em', height: '34em', objectFit: 'contain', zIndex: 1 }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_1.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '0', top: '114.27em', width: '128em', height: '25.16em' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_2.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '0', top: '155.75em', width: '128em', height: '44.99em' }}
          />
          
          {/* Benefit Cards */}
          <div style={{ position: 'absolute', left: '0', top: '7.3em', width: '70.9em', height: '27.2em' }}>
            <OptimizedImage
              src="/images/telegram-ai-assistant/image_80-12ed1d.png"
              alt="Benefit 1 Background"
              style={{ position: 'absolute', left: '0em', top: '0em', width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <p 
              style={{ position: 'absolute', left: '3em', top: '2.5em', width: '14.9em', color: '#F1FFFF', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em' }}
            >
              <span style={{ color: '#B8F65B' }}>Time savings:</span> routine tasks are automated without constant user involvement.
            </p>
          </div>

          <div style={{ position: 'absolute', left: '50.3em', top: '34.9em', width: '77.7em', height: '25.6em' }}>
            <OptimizedImage
              src="/images/telegram-ai-assistant/image_79.png"
              alt="Benefit 2 Background"
              style={{ position: 'absolute', left: '0em', top: '0em', width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <p 
              style={{ position: 'absolute', left: '2em', top: '2.3em', width: '19.4em', color: '#F1FFFF', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em', textAlign: 'right' }}
            >
              <span style={{ color: '#B8F65B' }}>Convenience and order:</span> all personal operations and tracking are centralized through a single assistant.
            </p>
          </div>

          <div style={{ position: 'absolute', left: '0', top: '56em', width: '72.5em', height: '31.9em' }}>
            <OptimizedImage
              src="/images/telegram-ai-assistant/image_78-fix_v3.png"
              alt="Benefit 3 Background"
              style={{ position: 'absolute', left: '0em', top: '0em', width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <p 
              style={{ position: 'absolute', left: '3em', top: '4em', width: '16.5em', color: '#F1FFFF', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em' }}
            >
              <span style={{ color: '#B8F65B' }}>Increased productivity:</span> the client can now focus on key tasks without being distracted by routine.
            </p>
          </div>

          {/* Bottom Images */}
          <OptimizedImage
            src="/images/telegram-ai-assistant/adobe_express_14-3bcb4c.png"
            alt="Benefit Image 1"
            style={{ position: 'absolute', left: '34.6em', top: '18.1em', width: '40.8em', height: '41.2em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/adobe_express_15-7a3e9d.png"
            alt="Benefit Image 2"
            style={{ position: 'absolute', left: '51.3em', top: '45.1em', width: '49.4em', height: '50.8em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/generated_image-fix_v3.png"
            alt="Benefit Image 3"
            style={{ position: 'absolute', left: '75.9em', top: '17.1em', width: '50.2em', height: '20.8em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_69-fix_v3.png"
            alt="Benefit Image 4"
            style={{ position: 'absolute', left: '107.3em', top: '60.3em', width: '32.7em', height: '27.8em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_70-795da1.png"
            alt="App Screens Preview"
            style={{ position: 'absolute', left: '3.5em', top: '93em', width: '121.2em', height: '100.7em', objectFit: 'contain' }}
          />
          
          <div style={{ position: 'absolute', left: '11em', top: '188.73em', width: '95.9em', height: '4em' }}>
            <p 
              style={{ color: '#010230', fontFamily: 'Bai Jamjuree', fontWeight: 'normal', fontSize: '3.2em', lineHeight: '1.25em' }}
            >
              AI in your pocket — automating routine tasks with a <strong>single click</strong>
            </p>
          </div>
          <OptimizedImage
            src="/images/telegram-ai-assistant/image_71-afc08d.png"
            alt="Small Icon"
            style={{ position: 'absolute', left: '-14em', top: '182.4em', width: '34.8em', height: '34.3em', objectFit: 'contain' }}
          />
          <OptimizedImage
            src="/images/telegram-ai-assistant/subtract_3-5d77ee.svg"
            alt="Decoration"
            style={{ position: 'absolute', left: '98.3em', top: '159.83em', width: '29.7em', height: '39.47em' }}
          />
        </div>

      </div>
    </div>
  );
};

export default TelegramAssistantCase;
