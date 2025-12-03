import React from 'react';
import OptimizedImage from '../ui/optimized-image';

const NotaryAutomationCase: React.FC = () => {
  // Расчет baseScale: (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';

  return (
    <main id="main-content">
      <div 
        className="relative w-full overflow-hidden notary-case-root"
        style={{ 
          fontSize: baseScale,
          backgroundColor: '#010230',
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
        {/* ========== СЕКЦИЯ 1: Hero ========== */}
        <div 
          className="relative mx-auto notary-section-1"
          style={{
            width: '100%',
            maxWidth: '128em',
            aspectRatio: '1280 / 937',
            position: 'relative',
          }}
        >
          {/* Фоновое изображение */}
          <OptimizedImage
            src="/images/notary-automation/image-49-59491e.png"
            alt="Hero background"
            className="absolute"
            style={{
              left: '0',
              top: '0',
              width: '128em',
              height: '93.7em',
              objectFit: 'cover',
            }}
            priority={true}
            sizes="100vw"
          />

          {/* Vector декоративный элемент */}
          <img
            src="/images/notary-automation/Vector (1).png"
            alt="Decorative vector"
            className="absolute"
            style={{
              left: '102.5em',
              top: '4em',
              width: '21.5em',
              height: '21.5em',
              zIndex: 10,
              objectFit: 'contain',
              pointerEvents: 'none',
            }}
          />

          {/* Group 166 - Текстовая группа */}
          <div
            className="absolute"
            style={{
              left: '63.2em',
              top: '61.7em',
              width: '56.8em',
              height: '20.7em',
            }}
          >
            {/* Line 3 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: '0',
                height: '20.7em',
                borderLeft: '0.2em solid #B8F65B',
              }}
            />

            {/* Основной текст */}
            <p
              className="absolute text-white"
              style={{
                left: '0.7em',
                top: '0.8em',
                width: '28.2em',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 400,
                fontSize: '2em',
                lineHeight: '1.25em',
                color: 'rgb(255, 255, 255)',
                whiteSpace: 'pre-line',
              }}
            >
              We built an automation system that fully digitizes and streamlines the notary's workflow. All cases, documents, payments, and client interactions are unified into a single platform with smart search, financial tracking, analytics, and seamless communication tools. The result is a transparent, fast, and well-organized operating system that saves hours every week and eliminates operational chaos.
            </p>
          </div>

          {/* Group 145 */}
          <OptimizedImage
            src="/images/notary-automation/group-145.svg"
            alt="Group 145"
            className="absolute"
            style={{
              left: '13.6em',
              top: '25.1em',
              width: '35.7em',
              height: '3.9em',
            }}
            sizes="(max-width: 768px) 36vw, 357px"
          />

          {/* Group 146 */}
          <OptimizedImage
            src="/images/notary-automation/group-146.svg"
            alt="Group 146"
            className="absolute"
            style={{
              left: '13.6em',
              top: '63.9em',
              width: '35.97em',
              height: '4.3em',
            }}
            sizes="(max-width: 768px) 36vw, 360px"
          />

          {/* Group 147 */}
          <OptimizedImage
            src="/images/notary-automation/group-147.svg"
            alt="Group 147"
            className="absolute"
            style={{
              left: '54.8em',
              top: '39.4em',
              width: '59.7em',
              height: '3.886em',
            }}
            sizes="(max-width: 768px) 60vw, 597px"
          />
        </div>

        {/* ========== СЕКЦИЯ 2: Client's Task ========== */}
        <div 
          className="relative mx-auto notary-section-2"
          style={{
            width: '100%',
            maxWidth: '128em',
            aspectRatio: '1280 / 1437',
            position: 'relative',
            bottom: '4.4em',
          }}
        >
          {/* Фоновая форма Subtract */}
          <OptimizedImage
            src="/images/notary-automation/subtract-7.svg"
            alt="Background shape"
            className="absolute"
            style={{
              left: '0.01em',
              top: '31.659em',
              width: '128em',
              height: '72.87em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* Group 154 - SVG */}
          <OptimizedImage
            src="/images/notary-automation/group-154.svg"
            alt="Group 154"
            className="absolute"
            style={{
              left: '0px',
              top: '58.342em',
              width: '128.001em',
              height: '74.303em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* Заголовок */}
          <h2
            className="absolute"
            style={{
              left: '2.001em',
              top: '0em',
              width: 'auto',
              height: 'auto',
              fontFamily: 'Michroma, sans-serif',
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.42188em',
              textTransform: 'uppercase',
              color: 'rgb(184, 246, 91)',
            }}
          >
            Client's Task
          </h2>

          {/* Подзаголовок */}
          <p
            className="absolute"
            style={{
              left: '2.5em',
              top: '2.6em',
              width: 'auto',
              height: 'auto',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '3.2em',
              lineHeight: '1.25em',
              color: 'rgb(241, 255, 255)',
            }}
          >
            The notary needed a centralized system that would:
          </p>

          {/* Список задач */}
          <div
            className="absolute"
            style={{
              left: '8.5em',
              top: '16.6em',
              width: '65.4em',
              height: '33em',
            }}
          >
            <p
              className="absolute text-white"
              style={{
                left: '0px',
                top: '0px',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: 'rgb(241, 255, 255)',
                whiteSpace: 'pre-line',
              }}
            >
              • Store all cases in one place with advanced filtering{'\n'}
              {'\n'}
              • Track payments and link them to specific cases{'\n'}
              {'\n'}
              • Manage documents: creation, storage, linking, search{'\n'}
              {'\n'}
              • Monitor client activity and connected real-estate agents{'\n'}
              {'\n'}
              • Provide clear analytics on workload and profitability{'\n'}
              {'\n'}
              • Simplify communication through built-in tools
            </p>
          </div>

          {/* Цитата */}
          <p
            className="absolute"
            style={{
              left: '3em',
              top: '23.1em',
              width: '101.3em',
              height: 'auto',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              color: 'rgb(184, 246, 91)',
              zIndex: 1,
            }}
          >
            The goal was to replace a fragmented manual workflow with a streamlined digital ecosystem
          </p>

          {/* Изображение справа */}
          <OptimizedImage
            src="/images/notary-automation/image-50.png"
            alt="Client task illustration"
            className="absolute"
            style={{
              left: '81.601em',
              top: '3.9em',
              width: '46.4em',
              height: '55.5em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 464px"
          />

          {/* Изображение внизу слева */}
          <OptimizedImage
            src="/images/notary-automation/generated-image-1-623d6c.png"
            alt="Workflow illustration"
            className="absolute"
            style={{
              left: '0.01em',
              top: '59.7em',
              width: '43.8em',
              height: '47.8em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 438px"
          />

          {/* Текст внизу */}
          <p
            className="absolute text-white"
            style={{
              left: '3.5em',
              top: '48em',
              width: '47em',
              height: '30em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              color: 'rgb(241, 255, 255)',
              whiteSpace: 'pre-line',
            }}
          >
            The notary's processes were scattered across spreadsheets, email threads, printed documents, and external tools{'\n\n'}
            Finding the right case or document took time{'\n\n'}
            Payments were tracked manually, sometimes leading to missed or duplicated records{'\n\n'}
            Analytics had to be calculated separately, and team communication happened across different apps{'\n\n'}
            This slowed down the team and created a high risk of errors
          </p>
        </div>

        {/* ========== СЕКЦИЯ 3: Our Solution ========== */}
        <div 
          className="relative mx-auto notary-section-3"
          style={{
            width: '100%',
            maxWidth: '128em',
            aspectRatio: '1280 / 1542',
            position: 'relative',
          }}
        >
          {/* Фоновые формы */}
          <OptimizedImage
            src="/images/notary-automation/subtract-6.svg"
            alt="Background shape top"
            className="absolute"
            style={{
              left: '0',
              top: '0',
              width: '128em',
              height: '16.851em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />
          <OptimizedImage
            src="/images/notary-automation/subtract-5.svg"
            alt="Background shape bottom"
            className="absolute"
            style={{
              left: '0',
              top: '56.158em',
              width: '128em',
              height: '32.229em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* Заголовок */}
          <h2
            className="absolute"
            style={{
              left: '54.4em',
              top: '11.685em',
              width: '65.6em',
              height: '6.8em',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4.8em',
              lineHeight: '1.421875em',
              textAlign: 'right',
              color: '#B8F65B',
            }}
          >
            Our Solution
          </h2>

          {/* Подзаголовок */}
          <p
            className="absolute"
            style={{
              left: '17.6em',
              top: '20.885em',
              width: '102.4em',
              height: '3em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              textAlign: 'right',
              color: '#F1FFFF',
            }}
          >
            We created a Notary Management Platform that automates and centralizes the full workflow
          </p>

          {/* Изображение слева */}
          <OptimizedImage
            src="/images/notary-automation/image-55.png"
            alt="Solution illustration"
            className="absolute"
            style={{
              left: '0',
              top: '5.085em',
              width: '11.75em',
              height: '25.35em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 117px"
          />

          {/* Case Management блок */}
          <div
            className="absolute"
            style={{
              left: '7.2em',
              top: '30.285em',
              width: '60.6em',
              height: '11.2em',
            }}
          >
            <h3
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 700,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#F1FFFF',
              }}
            >
              Case Management
            </h3>
            <div
              className="absolute"
              style={{
                left: '1.6em',
                top: '4.6em',
                width: '59em',
                height: '6.6em',
              }}
            >
              <div
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: '0',
                  height: '6.6em',
                  borderLeft: '0.2em solid #B8F65B',
                }}
              />
              <p
                className="absolute text-white"
                style={{
                  left: '0.5em',
                  top: '0.5em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: 'rgb(241, 255, 255)',
                  whiteSpace: 'pre-line',
                }}
              >
                • Unified storage for all cases with intelligent search{'\n'}
                • Quick filtering by status, date, client, service type, or agent
              </p>
            </div>
          </div>

          {/* Document System блок */}
          <div
            className="absolute"
            style={{
              left: '60.2em',
              top: '47.985em',
              width: '59.8em',
              height: '13.7em',
            }}
          >
            <h3
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 700,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                textAlign: 'right',
                color: '#F1FFFF',
              }}
            >
              Document System
            </h3>
            <div
              className="absolute"
              style={{
                left: '0.8em',
                top: '4.6em',
                width: '59em',
                height: '9.1em',
              }}
            >
              <p
                className="absolute text-white"
                style={{
                  left: '0.5em',
                  top: '0.5em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: 'rgb(241, 255, 255)',
                  whiteSpace: 'pre-line',
                }}
              >
                • Automated document generation and attachment{'\n'}
                • Secure storage and instant access{'\n'}
                • Linking documents to cases, clients, and payments
              </p>
              <div
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: '0',
                  height: '9.1em',
                  borderLeft: '0.2em solid #B8F65B',
                }}
              />
            </div>
          </div>

          {/* Изображения */}
          <OptimizedImage
            src="/images/notary-automation/image-51.png"
            alt="Document system"
            className="absolute"
            style={{
              left: '0',
              top: '42.785em',
              width: '52.6em',
              height: '28.6em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 526px"
          />

          <OptimizedImage
            src="/images/notary-automation/adobe-express-37-736062.png"
            alt="Document illustration"
            className="absolute"
            style={{
              left: '70.2em',
              top: '26.785em',
              width: '57.8em',
              height: '18.8em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 578px"
          />

          {/* Payments & Finance блок */}
          <div
            className="absolute"
            style={{
              left: '7.2em',
              top: '74.585em',
              width: '53em',
              height: '16.2em',
            }}
          >
            <h3
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 700,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#F1FFFF',
              }}
            >
              Payments & Finance
            </h3>
            <div
              className="absolute"
              style={{
                left: '0.8em',
                top: '4.6em',
                width: '52.2em',
                height: '11.6em',
              }}
            >
              <div
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: '0',
                  height: '11.6em',
                  borderLeft: '0.2em solid #B8F65B',
                }}
              />
              <p
                className="absolute text-white"
                style={{
                  left: '0.5em',
                  top: '0.5em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: 'rgb(241, 255, 255)',
                  whiteSpace: 'pre-line',
                }}
              >
                • Fully automated payment tracking{'\n'}
                • Connecting each payment to its corresponding case{'\n'}
                • Detailed financial records and transaction history{'\n'}
                • Real-time insights into revenue by service type
              </p>
            </div>
          </div>

          {/* Изображение Payments */}
          <OptimizedImage
            src="/images/notary-automation/image-52.png"
            alt="Payments illustration"
            className="absolute"
            style={{
              left: '66.5em',
              top: '65.285em',
              width: '61.55em',
              height: '28.2em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 615px"
          />

          {/* Client & Realtor Management блок */}
          <div
            className="absolute"
            style={{
              left: '53.8em',
              top: '93.985em',
              width: '66.2em',
              height: '11.2em',
            }}
          >
            <h3
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 700,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#F1FFFF',
              }}
            >
              Client & Realtor Management
            </h3>
            <div
              className="absolute"
              style={{
                left: '0.8em',
                top: '4.6em',
                width: '65.4em',
                height: '6.6em',
              }}
            >
              <p
                className="absolute text-white"
                style={{
                  left: '0.5em',
                  top: '0.5em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: 'rgb(241, 255, 255)',
                  whiteSpace: 'pre-line',
                }}
              >
                • Tracking of client relationships and associated real-estate agents{'\n'}
                • Unified card for each client with history, documents, and payments
              </p>
              <div
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: '0',
                  height: '6.6em',
                  borderLeft: '0.2em solid #B8F65B',
                }}
              />
            </div>
          </div>

          {/* Изображение Client Management */}
          <OptimizedImage
            src="/images/notary-automation/generated-image-2-51d5cf.png"
            alt="Client management"
            className="absolute"
            style={{
              left: '12.5em',
              top: '91.985em',
              width: '34.9em',
              height: '14.5em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 349px"
          />

          {/* Analytics блок */}
          <div
            className="absolute"
            style={{
              left: '7.2em',
              top: '111.185em',
              width: '36em',
              height: '16.2em',
            }}
          >
            <h3
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 700,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#F1FFFF',
              }}
            >
              Analytics
            </h3>
            <div
              className="absolute"
              style={{
                left: '0.8em',
                top: '4.6em',
                width: '35.2em',
                height: '11.6em',
              }}
            >
              <div
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: '0',
                  height: '11.6em',
                  borderLeft: '0.2em solid #B8F65B',
                }}
              />
              <p
                className="absolute text-white"
                style={{
                  left: '0.5em',
                  top: '0.5em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: 'rgb(241, 255, 255)',
                  whiteSpace: 'pre-line',
                }}
              >
                • Workload dashboards{'\n'}
                • Service profitability{'\n'}
                • Team activity insights{'\n'}
                • Trend forecasting
              </p>
            </div>
          </div>

          {/* Изображение Analytics */}
          <OptimizedImage
            src="/images/notary-automation/image-53.png"
            alt="Analytics illustration"
            className="absolute"
            style={{
              left: '0',
              top: '126.485em',
              width: '48.5em',
              height: '27.7em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 485px"
          />

          {/* Generated Image для Communication */}
          <OptimizedImage
            src="/images/notary-automation/generated-image-3-5452c2.png"
            alt="Communication illustration"
            className="absolute"
            style={{
              left: '45.8em',
              top: '111.185em',
              width: '82.2em',
              height: '13.7em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 822px"
          />

          {/* Communication & Integrations блок */}
          <div
            className="absolute"
            style={{
              left: '52em',
              top: '131.685em',
              width: '67.5em',
              height: '13.7em',
            }}
          >
            <h3
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: 'auto',
                height: 'auto',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 700,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                textAlign: 'right',
                color: '#F1FFFF',
              }}
            >
              Communication & Integrations
            </h3>
            <div
              className="absolute"
              style={{
                left: '0.8em',
                top: '4.6em',
                width: '66.7em',
                height: '9.1em',
              }}
            >
              <div
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: '0',
                  height: '9.1em',
                  borderLeft: '0.2em solid #B8F65B',
                }}
              />
              <p
                className="absolute text-white"
                style={{
                  left: '0.5em',
                  top: '0.5em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: 'rgb(241, 255, 255)',
                  whiteSpace: 'pre-line',
                }}
              >
                • Built-in chat for internal discussions{'\n'}
                • Integrated email inboxes{'\n'}
                • Ability to connect external sources (websites, messengers, CRMs)
              </p>
            </div>
          </div>
        </div>

        {/* ========== СЕКЦИЯ 4: Results ========== */}
        <div 
          className="relative mx-auto notary-section-4"
          style={{
            width: '100%',
            maxWidth: '128em',
            aspectRatio: '1280 / 3895',
            position: 'relative',
          }}
        >
          {/* Фоновые формы */}
          <OptimizedImage
            src="/images/notary-automation/subtract-4.svg"
            alt="Background shape 1"
            className="absolute"
            style={{
              left: '0',
              top: '29.738em',
              width: '128em',
              height: '86.312em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />
          <svg
            className="absolute"
            style={{
              left: '0',
              top: '137.161em',
              width: '128em',
              height: '36.253em',
            }}
            width="1280"
            height="174"
            viewBox="0 0 1280 174"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1280 0.999023C1273.7 1.169 1267.77 2.5785 1262.11 6.02539C1248.62 14.2536 1236.57 34.184 1225.12 77.1494C1224 81.3534 1222.58 89.0721 1220.49 98.4512C1218.41 107.806 1215.7 118.762 1212.01 129.348C1208.33 139.929 1203.67 150.168 1197.7 158.078C1191.73 165.989 1184.41 171.614 1175.42 172.86C1166.42 174.107 1155.67 169.808 1143.17 162.95C1136.91 159.513 1130.18 155.413 1122.97 151.007C1115.76 146.598 1108.07 141.881 1099.88 137.197C1067.15 118.462 1026.53 100.311 977.223 104.904L977.224 104.905C959.63 106.594 942.131 112.12 924.578 117.781C907.045 123.436 889.454 129.227 871.754 131.387C854.045 133.548 836.248 132.074 818.444 129.282C800.673 126.496 782.781 122.375 765.041 119.254C729.492 113 694.044 110.655 658.651 110.489C623.279 110.323 587.86 112.337 552.245 106.747C534.441 103.953 516.571 99.2559 498.778 95.2588C480.969 91.2579 463.215 87.9524 445.567 87.9092C410.259 87.8229 375.303 100.786 340.197 112.686C305.127 124.572 269.942 135.379 234.397 134.158C216.624 133.547 198.778 129.931 180.949 125.713C163.106 121.491 145.297 116.673 127.528 113.629C92.0142 107.545 56.6975 108.563 21.5791 116.603C14.3788 118.251 7.18657 120.195 0 122.374V121.329C7.11123 119.18 14.2296 117.26 21.3564 115.628C56.6025 107.559 92.0516 106.536 127.696 112.643C145.506 115.694 163.378 120.528 181.179 124.739C198.995 128.955 216.761 132.552 234.431 133.159C269.771 134.374 304.798 123.629 339.877 111.739C374.92 99.8615 410.057 86.8223 445.57 86.9092C463.333 86.9527 481.175 90.2791 498.998 94.2832C516.838 98.2911 534.64 102.972 552.4 105.76C587.916 111.334 623.202 109.323 658.656 109.49C694.089 109.657 729.595 112.002 765.214 118.269C783.057 121.408 800.806 125.504 818.6 128.294C836.361 131.079 854.055 132.538 871.633 130.394C889.22 128.248 906.714 122.492 924.271 116.829C941.809 111.173 959.409 105.611 977.128 103.91L977.129 103.909C1026.75 99.2867 1067.58 117.56 1100.38 136.329C1108.58 141.021 1116.28 145.748 1123.49 150.154C1130.7 154.563 1137.42 158.65 1143.66 162.074C1156.17 168.94 1166.64 173.066 1175.28 171.87C1183.92 170.673 1191.02 165.265 1196.9 157.476C1202.78 149.685 1207.4 139.555 1211.06 129.019C1214.73 118.486 1217.44 107.574 1219.52 98.2344C1221.59 88.9202 1223.03 81.1165 1224.16 76.8906C1235.61 33.9188 1247.73 13.6236 1261.59 5.17188C1267.43 1.61437 1273.55 0.171711 1280 0V0.999023Z"
              fill="#B8F65B"
            />
          </svg>
          <OptimizedImage
            src="/images/notary-automation/subtract-1.svg"
            alt="Background shape 3"
            className="absolute"
            style={{
              left: '0',
              top: '265.281em',
              width: '128em',
              height: '86.81em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />
          <OptimizedImage
            src="/images/notary-automation/subtract-2.svg"
            alt="Background shape 4"
            className="absolute"
            style={{
              left: '0',
              top: '200.161em',
              width: '128em',
              height: '36.253em',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* Основной текст */}
          <p
            className="absolute"
            style={{
              left: '4em',
              top: '191.45em',
              width: '58em',
              height: '5em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '2em',
              lineHeight: '1.25em',
              color: '#B8F65B',
            }}
          >
            The platform became a digital command center for the notary's business — reliable, structured, automated, and ready for higher volumes.
          </p>

          {/* Group 155 - сетка изображений */}
          <div
            className="absolute"
            style={{
              left: '8em',
              top: '73.8em',
              width: '112em',
              height: '305.4em',
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'wrap',
              gap: '3.42em',
            }}
          >
            {/* Сетка 2x9 изображений */}
            <OptimizedImage
              src="/images/notary-automation/group155-img-1-abdde2.png"
              alt="Gallery image 1"
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-2.png"
              alt="Gallery image 2"
              className="absolute"
              style={{
                left: '56.9em',
                top: '0',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-3.png"
              alt="Gallery image 3"
              className="absolute"
              style={{
                left: '0',
                top: '34.2em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-4.png"
              alt="Gallery image 4"
              className="absolute"
              style={{
                left: '56.9em',
                top: '34.2em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-5.png"
              alt="Gallery image 5"
              className="absolute"
              style={{
                left: '0',
                top: '68.4em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-6.png"
              alt="Gallery image 6"
              className="absolute"
              style={{
                left: '56.9em',
                top: '68.4em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-7.png"
              alt="Gallery image 7"
              className="absolute"
              style={{
                left: '0',
                top: '102.6em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-8.png"
              alt="Gallery image 8"
              className="absolute"
              style={{
                left: '56.9em',
                top: '102.6em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-9.png"
              alt="Gallery image 9"
              className="absolute"
              style={{
                left: '0',
                top: '136.8em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-10.png"
              alt="Gallery image 10"
              className="absolute"
              style={{
                left: '56.9em',
                top: '136.8em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-11.png"
              alt="Gallery image 11"
              className="absolute"
              style={{
                left: '0',
                top: '171em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-12.png"
              alt="Gallery image 12"
              className="absolute"
              style={{
                left: '56.9em',
                top: '171em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-13.png"
              alt="Gallery image 13"
              className="absolute"
              style={{
                left: '0',
                top: '205.2em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-14.png"
              alt="Gallery image 14"
              className="absolute"
              style={{
                left: '56.9em',
                top: '205.2em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-15.png"
              alt="Gallery image 15"
              className="absolute"
              style={{
                left: '0',
                top: '239.4em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-16.png"
              alt="Gallery image 16"
              className="absolute"
              style={{
                left: '56.9em',
                top: '239.4em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-17.png"
              alt="Gallery image 17"
              className="absolute"
              style={{
                left: '0',
                top: '273.6em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
            <OptimizedImage
              src="/images/notary-automation/group155-img-18.png"
              alt="Gallery image 18"
              className="absolute"
              style={{
                left: '56.9em',
                top: '273.6em',
                width: '55.1em',
                height: '31.8em',
                objectFit: 'cover',
              }}
              sizes="(max-width: 768px) 100vw, 551px"
            />
          </div>

          {/* Результаты */}
          <div
            className="absolute"
            style={{
              left: '8em',
              top: '0',
              width: '110.9em',
              height: '66.6em',
            }}
          >
            {/* Result 1 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '0',
                width: '110.9em',
                height: '9.1em',
              }}
            >
              <h4
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: '6.4em',
                  lineHeight: '1.421875em',
                  textAlign: 'right',
                  color: '#B8F65B',
                }}
              >
                Result
              </h4>
              <p
                className="absolute"
                style={{
                  left: '16em',
                  top: '2em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: '#F1FFFF',
                }}
              >
                <span style={{ color: '#B8F65B' }}>Total transparency:</span> every payment, case, and document is connected and easy to find
              </p>
            </div>

            {/* Result 2 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '11.5em',
                width: '86.5em',
                height: '9.1em',
              }}
            >
              <h4
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: '6.4em',
                  lineHeight: '1.421875em',
                  textAlign: 'right',
                  color: '#B8F65B',
                }}
              >
                Result
              </h4>
              <p
                className="absolute"
                style={{
                  left: '16em',
                  top: '2em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: '#F1FFFF',
                }}
              >
                <span style={{ color: '#B8F65B' }}>Faster operations:</span> routine search tasks reduced to seconds
              </p>
            </div>

            {/* Result 3 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '23em',
                width: '99.5em',
                height: '9.1em',
              }}
            >
              <h4
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: '6.4em',
                  lineHeight: '1.421875em',
                  textAlign: 'right',
                  color: '#B8F65B',
                }}
              >
                Result
              </h4>
              <p
                className="absolute"
                style={{
                  left: '16em',
                  top: '2em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: '#F1FFFF',
                }}
              >
                <span style={{ color: '#B8F65B' }}>Financial clarity:</span> full revenue and payment tracking without manual effort
              </p>
            </div>

            {/* Result 4 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '34.5em',
                width: '102.2em',
                height: '9.1em',
              }}
            >
              <h4
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: '6.4em',
                  lineHeight: '1.421875em',
                  textAlign: 'right',
                  color: '#B8F65B',
                }}
              >
                Result
              </h4>
              <p
                className="absolute"
                style={{
                  left: '16em',
                  top: '2em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: '#F1FFFF',
                }}
              >
                <span style={{ color: '#B8F65B' }}>Smart analytics:</span> daily visibility into performance, efficiency, and bottlenecks
              </p>
            </div>

            {/* Result 5 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '46em',
                width: '110.4em',
                height: '9.1em',
              }}
            >
              <h4
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: '6.4em',
                  lineHeight: '1.421875em',
                  textAlign: 'right',
                  color: '#B8F65B',
                }}
              >
                Result
              </h4>
              <p
                className="absolute"
                style={{
                  left: '16em',
                  top: '2em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: '#F1FFFF',
                }}
              >
                <span style={{ color: '#B8F65B' }}>Unified workspace:</span> communication, documents, and payments now live in one system
              </p>
            </div>

            {/* Result 6 */}
            <div
              className="absolute"
              style={{
                left: '0',
                top: '57.5em',
                width: '97.5em',
                height: '9.1em',
              }}
            >
              <h4
                className="absolute"
                style={{
                  left: '0',
                  top: '0',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Michroma', sans-serif",
                  fontWeight: 400,
                  fontSize: '6.4em',
                  lineHeight: '1.421875em',
                  textAlign: 'right',
                  color: '#B8F65B',
                }}
              >
                Result
              </h4>
              <p
                className="absolute"
                style={{
                  left: '16em',
                  top: '2em',
                  width: 'auto',
                  height: 'auto',
                  fontFamily: "'Bai Jamjuree', sans-serif",
                  fontWeight: 400,
                  fontSize: '2em',
                  lineHeight: '1.25em',
                  color: '#F1FFFF',
                }}
              >
                <span style={{ color: '#B8F65B' }}>Scalability:</span> the notary can grow operations without increasing workload
              </p>
            </div>
          </div>

          {/* Изображение справа */}
          <OptimizedImage
            src="/images/notary-automation/image-54.png"
            alt="Results illustration"
            className="absolute"
            style={{
              left: '108.1em',
              top: '12.1em',
              width: '19.9em',
              height: '29.8em',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 199px"
          />
        </div>

      </div>
    </main>
  );
};

export default NotaryAutomationCase;
