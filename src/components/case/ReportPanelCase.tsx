import React from 'react';
import OptimizedImage from '../ui/optimized-image';

const ReportPanelCase: React.FC = () => {
  return (
    <div 
      className="report-panel-case-container"
      style={{ 
        fontSize: '0.520833vw', 
        width: '100%',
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
      <div className="w-full bg-[#F1FFFF] overflow-hidden">
      {/* ========== СЕКЦИЯ 1: First screen ========== */}
      <div 
        className="relative mx-auto report-panel-container-first"
        style={{
          width: '100%',
        //   maxWidth: '1920px',
          aspectRatio: '1920 / 1157',
          marginTop: '0',
        }}
      >
        <div 
          className="absolute report-panel-inner-first" 
          style={{
            left: '0%',
            top: '-1%',
            width: '100%',
            height: '101%',
          }}
        >
          {/* Фоновое изображение image 31 */}
          <OptimizedImage
            src="/images/report-panel/image 31.png"
            alt="First screen background"
            className="absolute report-panel-first-bg"
            style={{
              left: '0%',
              top: '0%',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            priority={true}
            sizes="100vw"
          />

          {/* Vector декоративный элемент */}
          <div
            className="absolute report-panel-first-vector-1"
            style={{
              left: '34.89%',
              top: '7.15%',
              width: '61.03%',
              height: '40.13%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 1171.74 464.44" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<path d="M669.83 82.79L1841.57 547.23" stroke="#010230" stroke-width="1"/>
</svg>`
            }}
          />

          {/* Группа с текстом Group 125 */}
          <div 
            className="absolute report-panel-first-text-group"
            style={{
              left: '14.84%',
              top: '105%',
              zIndex: '1',
              width: '58.02%',
              height: '15.9%',
            }}
          >
            {/* Линия Line 2 */}
            <div
              className="absolute report-panel-first-line"
              style={{
                left: '0%',
                top: '0%',
                width: '0.1%',
                height: '100%',
                borderLeft: '2px solid #010230',
              }}
            />

            {/* Текст */}
            <p
              className="absolute report-panel-first-text"
              style={{
                left: '2.24%',
                top: '6.52%',
                width: '97.76%',
                height: '86.96%',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 600,
                fontSize: '3.2em',
                lineHeight: '1.25em',
                letterSpacing: '0.02em',
                color: '#000330',
                textAlign: 'left',
              }}
            >
              We built an automated panel that collects data through forms, generates personalized PDFs, and sends smart notifications. The solution saves time, eliminates manual work, and keeps reporting fully on track
            </p>
          </div>

        </div>
      </div>

      {/* ========== СЕКЦИЯ 2: Client's Task ========== */}
      <div 
        className="relative mx-auto report-panel-container-client-task"
        style={{
          width: '100%',
        //   maxWidth: '1920px',
          aspectRatio: '1920 / 2035',
          marginTop: '-3.1em',
        }}
      >
        <div 
          className="absolute report-panel-inner-client-task" 
          style={{
            left: '0%',
            top: '0%',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Фоновое изображение image 20 */}
          <OptimizedImage
            src="/images/report-panel/image-20.png"
            alt="Client task background"
            className="absolute report-panel-client-task-bg-1"
            style={{
              left: '0%',
              top: '0%',
              width: '100%',
              height: '63.12%',
              objectFit: 'cover',
              borderRadius: '0 28.5em 0 0',
            }}
            sizes="100vw"
          />

          {/* Фоновое изображение image 19 */}
          <OptimizedImage
            src="/images/report-panel/image-19.png"
            alt="Client task background 2"
            className="absolute report-panel-client-task-bg-2"
            style={{
              left: '14.58%',
              top: '21.82%',
              width: '75.21%',
              height: '53.12%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 75vw, 1444px"
          />

          {/* Фоновое изображение image 18 */}
          <OptimizedImage
            src="/images/report-panel/image-18.png"
            alt="Client task background 3"
            className="absolute report-panel-client-task-bg-3"
            style={{
              left: '0%',
              top: '62.31%',
              width: '100%',
              height: '37.69%',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* Vector декоративный элемент */}
          <div
            className="absolute report-panel-client-task-vector"
            style={{
              left: '0%',
              top: '8.16%',
              width: '90.32%',
              height: '13.66%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="1690" height="180" viewBox="0 0 1690 180" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M-30.9146 0.36322C59.1541 85.5731 149.223 170.783 245.167 174.628C341.106 178.473 442.916 100.952 540.511 81.8573C638.11 62.7631 731.489 102.091 825.745 129.28C920 156.47 1015.13 171.516 1110.98 176.704C1206.82 181.89 1303.37 177.221 1400.54 164.043C1497.71 150.867 1595.5 129.182 1689.63 158.06" stroke="#010230"/>
</svg>`
            }}
          />

          {/* Заголовок "Client's Task :" */}
          <p
            className="absolute report-panel-client-task-title"
            style={{
              left: '41.9%',
              top: '14.99%',
              width: '21.75%',
              height: '2.8%',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.421875em',
              letterSpacing: '0.02em',
              color: '#000330',
              textAlign: 'left',
            }}
          >
            Client's Task :
          </p>
        </div>
      </div>

      {/* ========== СЕКЦИЯ 3: Before us ========== */}
      <div 
        className="relative mx-auto report-panel-container-before-us"
        style={{
          width: '100%',
        //   maxWidth: '1920px',
          // Динамический aspect-ratio
          // На 90% зума он будет ~1300, на 50% ~950, на 25% ~700
          aspectRatio: '1907 / 1400',
          marginTop: '-43em',
        }}
      >
        {/* Изображение Adobe Express - file (21) 1 */}
        <OptimizedImage
          src="/images/report-panel/adobe-express-file-21-1.png"
          alt="Before us illustration"
          className="absolute report-panel-before-us-image"
          style={{
            left: '50.25%',
            top: '7.63%',
            width: '50%',
            height: '50%',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 50vw, 960px"
        />

        {/* Vector декоративный элемент */}
        <div
          className="absolute report-panel-before-us-vector"
          style={{
            left: '6%',
            top: '6%',
            width: '89.9%',
            height: '58%',
          }}
          dangerouslySetInnerHTML={{
            __html: `<svg width="100%" height="100%" viewBox="0 0 1467 1417" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<path d="M-1136.84 1259.78C-1094.04 1231.15 -788.542 1426.81 -729.782 1415.02C-675.913 1404.21 -700.622 1372 -705.003 1265.3C-709.384 1158.6 -685.537 1077.26 -613.981 1055.74C-515.055 1025.98 -406.412 1155.82 -344.677 1158.54C-282.941 1161.26 -300.132 1054.82 -267.824 1008.84C-235.515 962.864 -152.864 1000.19 -105.582 978.993C-58.2994 957.796 -46.3782 878.064 -20.9403 820.713C4.49539 763.359 43.4571 728.38 80.9445 690.971C118.432 653.562 154.452 613.714 217.32 618.312C280.186 622.905 429.135 676.192 464.655 635.528C500.177 594.867 431.241 476.432 490.408 474.903C549.572 473.371 661.713 584.478 692.449 535.895C723.187 487.316 623.665 236.717 641.001 165.957C658.337 95.1984 784.45 190.47 862.26 219.796C940.07 249.122 1009.5 234.134 1044.19 192.104C1078.89 150.073 1102.86 77.9564 1167.63 85.701C1232.4 93.4455 1337.97 185.561 1394.54 179.729C1451.11 173.901 1458.68 86.9687 1466.25 0.0433872" stroke="#010230"></path>
<path d="M-1136.84 1259.78C-1094.04 1231.15 -788.542 1426.81 -729.782 1415.02C-675.913 1404.21 -700.622 1372 -705.003 1265.3C-709.384 1158.6 -685.537 1077.26 -613.981 1055.74C-515.055 1025.98 -406.412 1155.82 -344.677 1158.54C-282.941 1161.26 -300.132 1054.82 -267.824 1008.84C-235.515 962.864 -152.864 1000.19 -105.582 978.993C-58.2994 957.796 -46.3782 878.064 -20.9403 820.713C4.49539 763.359 43.4571 728.38 80.9445 690.971C118.432 653.562 154.452 613.714 217.32 618.312C280.186 622.905 429.135 676.192 464.655 635.528C500.177 594.867 431.241 476.432 490.408 474.903C549.572 473.371 661.713 584.478 692.449 535.895C723.187 487.316 623.665 236.717 641.001 165.957C658.337 95.1984 784.45 190.47 862.26 219.796C940.07 249.122 1009.5 234.134 1044.19 192.104C1078.89 150.073 1102.86 77.9564 1167.63 85.701C1232.4 93.4455 1337.97 185.561 1394.54 179.729C1451.11 173.901 1458.68 86.9687 1466.25 0.0433872" stroke="#010230"></path>
</svg>`
          }}
        />

        <div 
          className="absolute report-panel-inner-before-us" 
          style={{
            left: '13%',
            top: '8%',
            width: '32.55%',
            height: '19%',
          }}
        >
          {/* Группа с текстом Group 127 */}
          <div 
            className="absolute report-panel-before-us-text-group"
            style={{
              left: '0%',
              top: '85%',
              width: '100%',
              height: '16.47%',
            }}
          >
            {/* Линия Line 3 */}
            <div
              className="absolute report-panel-before-us-line"
              style={{
                left: '0%',
                top: '0%',
                width: '0%',
                height: '650%',
                borderLeft: '2px solid #010230',
              }}
            />

            {/* Текст */}
            <p
              className="absolute report-panel-before-us-text"
              style={{
                left: '5.54%',
                top: '3.95%',
                width: '94.46%',
                height: '92.11%',
                fontFamily: "'Bai Jamjuree', sans-serif",
                fontWeight: 600,
                fontSize: '3.2em',
                lineHeight: '1.25em',
                letterSpacing: '0.02em',
                color: '#000330',
                textAlign: 'left',
              }}
            >
              Managers had to<br />manually collect reports,<br />track deadlines, and<br />create documents.  The<br />process was time-<br />consuming, slow, and<br />prone to errors
            </p>
          </div>
        </div>
      </div>

      {/* ========== СЕКЦИЯ 4: Our Solution ========== */}
      <div 
        className="relative mx-auto report-panel-container-our-solution"
        style={{
          width: '100%',
        //   maxWidth: '1920px',
          aspectRatio: '1920 / 2040',
          marginTop: '-60em',
        }}
      >
        <div 
          className="absolute report-panel-inner-our-solution" 
          style={{
            left: '0%',
            top: '0%',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Изображение Our Solution - десктопная версия */}
          <OptimizedImage
            src="/images/report-panel/our1.png"
            alt="Our solution"
            className="absolute report-panel-our-solution-image report-panel-our-solution-image-desktop"
            style={{
              left: '0%',
              top: '0%',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            sizes="(min-width: 768px) 100vw, 0px"
          />
          {/* Изображение Our Solution - мобильная версия */}
          <OptimizedImage
            src="/images/report-panel/our2.png"
            alt="Our solution mobile"
            className="absolute report-panel-our-solution-image report-panel-our-solution-image-mobile"
            style={{
              left: '0%',
              top: '0%',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 100vw, 0px"
          />
        </div>
      </div>

      {/* ========== СЕКЦИЯ 5: Result ========== */}
      <div 
        className="relative mx-auto report-panel-container-result"
        style={{
          width: '100%',
        //   maxWidth: '1920px',
          aspectRatio: '1920 / 2832',
          marginTop: '-1em',
        }}
      >
        <div 
          className="absolute report-panel-inner-result" 
          style={{
            left: '-2.45%',
            top: '0%',
            width: '103.54%',
            height: '100%',
          }}
        >
          {/* Фоновое изображение image 30 */}
          <OptimizedImage
            src="/images/report-panel/image-30-4b89b8.png"
            alt="Result background"
            className="absolute report-panel-result-bg"
            style={{
              left: '2.39%',
              top: '4.13%',
              width: '96.6%',
              height: '95.87%',
              objectFit: 'cover',
            }}
            sizes="96.6vw"
          />

          {/* Заголовок текста */}
          <p
            className="absolute report-panel-result-title"
            style={{
              left: '29%',
              top: '91.35%',
              width: '45%',
              height: '3.18%',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 600,
              fontSize: '3.6em',
              lineHeight: '1.25em',
              color: '#000330',
              textAlign: 'left',
            }}
          >
            The tool became a reliable assistant for organizing reporting and task tracking in the company
          </p>

          {/* Сетка изображений результатов */}
          {/* image 11 */}
          <OptimizedImage
            src="/images/report-panel/image-11.png"
            alt="Result image 11"
            className="absolute report-panel-result-img-11"
            style={{
              left: '32.7%',
              top: '21.93%',
              width: '26.21%',
              height: '12.36%',
              objectFit: 'cover',
              borderRadius: '1.6em',
            }}
            sizes="(max-width: 768px) 26vw, 503px"
          />

          {/* image 12 */}
          <OptimizedImage
            src="/images/report-panel/image-12.png"
            alt="Result image 12"
            className="absolute report-panel-result-img-12"
            style={{
              left: '32.8%',
              top: '35.63%',
              width: '37.01%',
              height: '12.57%',
              objectFit: 'cover',
              borderRadius: '1.6em',
            }}
            sizes="(max-width: 768px) 37vw, 711px"
          />

          {/* image 13 */}
          <OptimizedImage
            src="/images/report-panel/image-13.png"
            alt="Result image 13"
            className="absolute report-panel-result-img-13"
            style={{
              left: '37.53%',
              top: '50.39%',
              width: '27.15%',
              height: '12.53%',
              objectFit: 'cover',
              borderRadius: '1.6em',
            }}
            sizes="(max-width: 768px) 27vw, 521px"
          />

          {/* image 14 */}
          <OptimizedImage
            src="/images/report-panel/rep14.png"
            alt="Result image 14"
            className="absolute report-panel-result-img-14"
            style={{
              left: '28.37%',
              top: '64.05%',
              width: '44.63%',
              height: '12.29%',
              objectFit: 'cover',
              borderRadius: '1.6em',
            }}
            sizes="(max-width: 768px) 45vw, 857px"
          />

          {/* image 15 */}
          <OptimizedImage
            src="/images/report-panel/image-15.png"
            alt="Result image 15"
            className="absolute report-panel-result-img-15"
            style={{
              left: '28.32%',
              top: '79.03%',
              width: '44.63%',
              height: '10.73%',
              objectFit: 'cover',
              borderRadius: '1.6em',
            }}
            sizes="(max-width: 768px) 45vw, 857px"
          />

          {/* Adobe Express - file (32) 1 */}
          <OptimizedImage
            src="/images/report-panel/adobe-express-file-32-1-342ace.png"
            alt="Result file 32"
            className="absolute report-panel-result-file-32"
            style={{
              left: '60.66%',
              top: '19%',
              width: '27.668%',
              height: '13%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 28vw, 531px"
          />

          {/* Adobe Express - file (33) 1 */}
          <OptimizedImage
            src="/images/report-panel/adobe-express-file-33-1-14ef97.png"
            alt="Result file 33"
            className="absolute report-panel-result-file-33"
            style={{
              left: '2.36%',
              top: '35.63%',
              width: '22.18%',
              height: '13.35%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 22vw, 426px"
          />

          {/* Adobe Express - file (35) 1 */}
          <OptimizedImage
            src="/images/report-panel/adobe-express-file-35-1-218efa.png"
            alt="Result file 35"
            className="absolute report-panel-result-file-35"
            style={{
              left: '81%',
              top: '51%',
              width: '14.008%',
              height: '14%',
              objectFit: 'cover',
              transform: 'rotate(339deg)',
            }}
            sizes="(max-width: 768px) 14vw, 269px"
          />

          {/* image 26 */}
          <OptimizedImage
            src="/images/report-panel/image-26.png"
            alt="Result image 26"
            className="absolute report-panel-result-img-26"
            style={{
              left: '2.36%',
              top: '0%',
              width: '96.6%',
              height: '4.87%',
              objectFit: 'cover',
            }}
            sizes="96.6vw"
          />

          {/* image 27 - десктопная версия */}
          <OptimizedImage
            src="/images/report-panel/image-27.png"
            alt="Result image 27"
            className="absolute report-panel-result-img-27"
            style={{
              left: '16.15%',
              top: '10.59%',
              width: '29.02%',
              height: '2%',
            }}
            sizes="(min-width: 768px) 29vw, 0px"
          />

          {/* image 28 - десктопная версия */}
          <OptimizedImage
            src="/images/report-panel/image-28.png"
            alt="Result image 28"
            className="absolute report-panel-result-img-28"
            style={{
              left: '44.64%',
              top: '14.65%',
              width: '32.03%',
              height: '1.84%',
              objectFit: 'cover',
            }}
            sizes="(min-width: 768px) 32vw, 0px"
          />


          {/* image 29 - десктопная версия */}
          <OptimizedImage
            src="/images/report-panel/image-29.png"
            alt="Result image 29"
            className="absolute report-panel-result-img-29"
            style={{
              left: '16.15%',
              top: '18.59%',
              width: '29.02%',
              height: '1.68%',
              objectFit: 'cover',
            }}
            sizes="(min-width: 768px) 29vw, 0px"
          />
        </div>
      </div>

      
      </div>
    </div>
  );
};

export default ReportPanelCase;
