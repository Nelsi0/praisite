import React from 'react';
import OptimizedImage from '../ui/optimized-image';

const FinanceCase: React.FC = () => {
  return (
    <div 
      className="w-full bg-[#010230] overflow-hidden" 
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
      <div 
        className="relative mx-auto finance-case-container"
        style={{
          width: '100%',
          maxWidth: '192em',
          aspectRatio: '1920 / 1215',
          minHeight: '100vh',
          backgroundColor: '#010230',
        }}
      >
        {/* First screen группа */}
        <div className="absolute finance-case-inner" style={{
          left: '-0.26%',
          top: '-10.78%',
          width: '88.41%',
          height: '112.85%',
        }}>
          {/* Фоновое изображение */}
          <OptimizedImage
            src="/images/finance-case/first-screen-bg.png"
            alt="Finance case first screen"
            className="absolute finance-bg-image"
            style={{
              left: '0%',
              top: '9.34%',
              width: '77.82%',
              height: '89.08%',
              objectFit: 'cover',
            }}
            priority={true}
            sizes="(max-width: 768px) 78vw, 1494px"
          />

          {/* Untitled 3 - декоративный элемент */}
          <OptimizedImage
            src="/images/finance-case/выфяв.png"
            alt="Decorative element"
            className="absolute finance-decor-1"
            style={{
              left: '1.13%',
              top: '5.22%',
              width: '35.09%',
              height: '43.4%',
              transform: 'rotate(46.2165deg)',
              transformOrigin: 'center center',
            }}
            sizes="(max-width: 768px) 35vw, 674px"
          />

          {/* Untitled 4 */}
          <OptimizedImage
            src="/images/finance-case/gfdsdfz.png"
            alt="Decorative element"
            className="absolute finance-decor-2"
            style={{
              left: '48.33%',
              top: '13.2%',
              width: '15.97%',
              height: '19.75%',
            }}
            sizes="(max-width: 768px) 16vw, 307px"
          />

          {/* Untitled 9 */}
          <OptimizedImage
            src="/images/finance-case/image_2025-11-24_23-10-45.png"
            alt="Decorative element"
            className="absolute finance-decor-3"
            style={{
              left: '64.42%',
              top: '66.35%',
              width: '27.18%',
              height: '33.63%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 27vw, 522px"
          />

          {/* Vector элементы - SVG из Figma */}
          <div
            className="absolute finance-vector-1"
            style={{
              left: '11.8%',
              top: '22.06%',
              width: '35.93%',
              height: '28.8%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 601 383" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2038" y="-22.2038" width="644.965" height="427.408"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_1_82_clip_path_vector1_first);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M317.706 47.1281C384.275 39.8924 442.918 -12.6607 505.101 3.60724C565.204 19.3308 575.217 75.2331 589.131 118.136C601.666 156.788 608.751 199.43 579.996 234.546C553.272 267.182 486.798 269.715 445.051 294.086C399.912 320.438 386.024 374.68 327.919 381.703C270.491 388.644 227.808 348.563 180.905 326.012C135.348 304.109 87.3983 284.981 58.8575 252.34C25.2799 213.939 -14.2691 169.358 6.05046 126.039C26.3395 82.7846 95.2155 57.2069 157.824 41.3547C209.571 28.2525 263.41 53.0299 317.706 47.1281Z" fill="url(#paint0_radial_1_82_vector1_first)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_82_clip_path_vector1_first" transform="translate(22.2038 22.2038)"><path fill-rule="evenodd" clip-rule="evenodd" d="M317.706 47.1281C384.275 39.8924 442.918 -12.6607 505.101 3.60724C565.204 19.3308 575.217 75.2331 589.131 118.136C601.666 156.788 608.751 199.43 579.996 234.546C553.272 267.182 486.798 269.715 445.051 294.086C399.912 320.438 386.024 374.68 327.919 381.703C270.491 388.644 227.808 348.563 180.905 326.012C135.348 304.109 87.3983 284.981 58.8575 252.34C25.2799 213.939 -14.2691 169.358 6.05046 126.039C26.3395 82.7846 95.2155 57.2069 157.824 41.3547C209.571 28.2525 263.41 53.0299 317.706 47.1281Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_82_vector1_first" cx="0" cy="0" r="1" gradientTransform="matrix(-4.81529 1061.75 -1685.94 7.46079 301.238 194.442)" gradientUnits="userSpaceOnUse">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />

          <div
            className="absolute finance-vector-2"
            style={{
              left: '14.15%',
              top: '67.78%',
              width: '30.88%',
              height: '30.4%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 526 418" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2" y="-22.2" width="569.401" height="462.4"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_1_83_clip_path_vector2_first);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M253.823 81.1228C297.621 59.8864 319.733 -4.91145 369.66 0.862676C410.635 5.60159 383.928 72.4215 410.733 99.2698C438.858 127.44 508.807 118.555 522.274 153.723C535.153 187.357 488.858 217.218 467.52 247.562C451.002 271.051 424.679 287.957 410.576 312.564C391.908 345.136 411.033 400.926 371.716 414.72C331.065 428.983 293.002 384.558 253.823 367.561C229.02 356.801 205.464 345.749 182.331 332.56C161.717 320.808 144.9 305.967 124.565 293.868C96.6762 277.273 60.0477 270.853 39.6394 247.656C17.0627 221.995 -9.85076 187.093 4.55063 157.456C19.9687 125.727 71.1659 120.626 108.062 106.851C133.547 97.3367 160.545 93.8549 187.789 89.0461C209.832 85.1553 234.255 90.6108 253.823 81.1228Z" fill="url(#paint0_radial_1_83_vector2_first)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_83_clip_path_vector2_first" transform="translate(22.2 22.2)"><path fill-rule="evenodd" clip-rule="evenodd" d="M253.823 81.1228C297.621 59.8864 319.733 -4.91145 369.66 0.862676C410.635 5.60159 383.928 72.4215 410.733 99.2698C438.858 127.44 508.807 118.555 522.274 153.723C535.153 187.357 488.858 217.218 467.52 247.562C451.002 271.051 424.679 287.957 410.576 312.564C391.908 345.136 411.033 400.926 371.716 414.72C331.065 428.983 293.002 384.558 253.823 367.561C229.02 356.801 205.464 345.749 182.331 332.56C161.717 320.808 144.9 305.967 124.565 293.868C96.6762 277.273 60.0477 270.853 39.6394 247.656C17.0627 221.995 -9.85076 187.093 4.55063 157.456C19.9687 125.727 71.1659 120.626 108.062 106.851C133.547 97.3367 160.545 93.8549 187.789 89.0461C209.832 85.1553 234.255 90.6108 253.823 81.1228Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_83_vector2_first" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(262.5 209) rotate(90) scale(772.873 971.188)">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />

          <div
            className="absolute finance-vector-3"
            style={{
              left: '45.25%',
              top: '-14%',
              width: '47.92%',
              height: '58.61%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 539 658" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2101" y="-22.2101" width="583.171" height="702.42"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_1_84_clip_path_vector3_first);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M498.528 137.774C520.521 178.868 551.391 217.725 532.258 276.019C514.2 331.036 448.475 367.771 406.535 418.054C346.089 490.525 317.808 591.957 236.99 630.022C146.618 672.588 43.79 666.665 8.59034 605.489C-25.2952 546.597 56.652 445.022 81.6205 359.995C103.678 284.881 86.3919 212.014 144.298 143.356C208.381 67.3746 306.182 1.75158 384.811 0.512471C459.035 -0.657232 468.807 82.2396 498.528 137.774Z" fill="url(#paint0_radial_1_84_vector3_first)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_84_clip_path_vector3_first" transform="translate(22.2101 22.2101)"><path fill-rule="evenodd" clip-rule="evenodd" d="M498.528 137.774C520.521 178.868 551.391 217.725 532.258 276.019C514.2 331.036 448.475 367.771 406.535 418.054C346.089 490.525 317.808 591.957 236.99 630.022C146.618 672.588 43.79 666.665 8.59034 605.489C-25.2952 546.597 56.652 445.022 81.6205 359.995C103.678 284.881 86.3919 212.014 144.298 143.356C208.381 67.3746 306.182 1.75158 384.811 0.512471C459.035 -0.657232 468.807 82.2396 498.528 137.774Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_84_vector3_first" cx="0" cy="0" r="1" gradientTransform="matrix(-1145.38 911.751 -520.545 -703.179 245.494 338.014)" gradientUnits="userSpaceOnUse">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />

          {/* Group 101 - декоративный элемент */}
          <OptimizedImage
            src="/images/finance-case/group-101.svg"
            alt="Group 101"
            className="absolute finance-group-101"
            style={{
              left: '28.35%',
              top: '32.98%',
              width: '41.08%',
              height: '5.54%',
            }}
            sizes="(max-width: 768px) 41vw, 789px"
          />

          {/* Group 99 */}
          <OptimizedImage
            src="/images/finance-case/group-99.svg"
            alt="Group 99"
            className="absolute finance-group-99"
            style={{
              left: '64.42%',
              top: '41.0%',
              width: '14.97%',
              height: '4.96%',
            }}
            sizes="(max-width: 768px) 15vw, 287px"
          />

          {/* Vector с эффектом */}
          <div
            className="absolute finance-vector-4"
            style={{
              left: '72.44%',
              top: '45.42%',
              width: '23.75%',
              height: '45.0%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 404 618" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-12" y="-12" width="428" height="642"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(6px);clip-path:url(#bgblur_0_1_100_clip_path_vector4_first);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="12" fill-rule="evenodd" clip-rule="evenodd" d="M198.532 4.37282C239.89 -11.2102 282.45 23.0178 318.151 57.4529C355.26 93.2458 398.386 136.913 403.214 201.796C408.001 266.128 351.283 304.809 341.246 367.819C329.521 441.434 376.276 533.38 341.524 589.094C308.472 642.082 246.953 606.561 198.532 596.615C156.648 588.011 112.408 578.815 81.886 535.759C53.0956 495.146 54.2973 430.229 41.269 374.772C27.896 317.849 -12.4183 261.703 4.63957 206.952C22.0731 150.995 82.3364 169.096 116.453 133.451C149.926 98.4784 158.759 19.3591 198.532 4.37282Z" fill="url(#paint0_radial_1_100_vector4_first)" fill-opacity="0.4" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_100_clip_path_vector4_first" transform="translate(12 12)"><path fill-rule="evenodd" clip-rule="evenodd" d="M198.532 4.37282C239.89 -11.2102 282.45 23.0178 318.151 57.4529C355.26 93.2458 398.386 136.913 403.214 201.796C408.001 266.128 351.283 304.809 341.246 367.819C329.521 441.434 376.276 533.38 341.524 589.094C308.472 642.082 246.953 606.561 198.532 596.615C156.648 588.011 112.408 578.815 81.886 535.759C53.0956 495.146 54.2973 430.229 41.269 374.772C27.896 317.849 -12.4183 261.703 4.63957 206.952C22.0731 150.995 82.3364 169.096 116.453 133.451C149.926 98.4784 158.759 19.3591 198.532 4.37282Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_100_vector4_first" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(202 309) rotate(90) scale(987.029 644.688)">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />

          {/* Line 1 */}
          <div
            className="absolute finance-line"
            style={{
              left: '53.24%',
              top: '55.48%',
              width: '0.06%',
              height: '12.26%',
              backgroundColor: '#B8F65B',
            }}
          />

          {/* Основной текст */}
          <p
            className="absolute text-white finance-text-main"
            style={{
              left: '54.71%',
              top: 'calc(42.8% + 14em + 1em)',
              width: '54.3em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              color: '#B8F65B',
              whiteSpace: 'pre-line',
            }}
          >
            The client now saves hours, avoids errors, and<br />
            manages money with full flexibility and control
          </p>

          {/* Untitled 7 - декоративный элемент с тенью */}
          <OptimizedImage
            src="/images/finance-case/2цуы.png"
            alt="Decorative element"
            className="absolute finance-decor-4"
            style={{
              left: '76.1%',
              top: '31.57%',
              width: '23.95%',
              height: '27.62%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 24vw, 460px"
          />

          {/* Описательный текст */}
          <p
            className="absolute text-white finance-text-desc"
            style={{
              left: '54.71%',
              top: '55.8%',
              width: 'auto',
              height: 'auto',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '3em',
              lineHeight: '1.25em',
              color: '#F1FFFF',
              whiteSpace: 'pre-line',
            }}
          >
            We created an AI-powered assistant that<br />
            automates bookkeeping, tracks income<br />
            and expenses, and categorizes finances<br />
            across text, voice, and photo inputs
          </p>

          {/* Frame 77 */}
          <div
            className="absolute finance-frame-77"
            style={{
              left: '89.12%',
              top: '22.03%',
              width: '7.07%',
              height: '8.75%',
            }}
          />

          {/* Untitled 8 */}
          <OptimizedImage
            src="/images/finance-case/image_2025-11-24_23-39-29.png"
            alt="Decorative element"
            className="absolute finance-decor-5"
            style={{
              left: '38.19%',
              top: '71.54%',
              width: '12.88%',
              height: '14.85%',
            }}
            sizes="(max-width: 768px) 13vw, 247px"
          />

          {/* Змейка - декоративный SVG элемент */}
          <OptimizedImage
            src="/images/finance-case/snake.svg"
            alt="Snake decoration"
            className="absolute finance-snake"
            style={{
              left: '100%',
              top: '20.25%',
              width: '7.07%',
              height: '9.63%',
            }}
            sizes="(max-width: 768px) 7vw, 136px"
          />
        </div>
      </div>

      {/* Client's Task - вторая часть */}
      <div 
        className="relative mx-auto finance-case-container-second"
        style={{
          width: '100%',
          maxWidth: '192em',
          aspectRatio: '1920 / 860',
          marginTop: '-10em',
        }}
      >
        <div 
          className="absolute finance-case-inner-second" 
          style={{
            left: '11.46%',
            top: '0%',
            width: '74.92%',
            height: '100%',
          }}
        >
          {/* Заголовок "Client's Task :" */}
          <p
            className="absolute text-white finance-client-task-title"
            style={{
              left: '50%',
              top: '0%',
              width: 'auto',
              minWidth: '34.9em',
              height: '5.7em',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.421875em',
              color: '#F1FFFF',
              textAlign: 'center',
              margin: 0,
              transform: 'translateX(-50%)',
              padding: 0,
              whiteSpace: 'nowrap',
            }}
          >
            Client's Task :
          </p>

          {/* image 45 */}
          <OptimizedImage
            src="/images/finance-case/client-task-image-45.png"
            alt="Client task image 45"
            className="absolute finance-client-task-img-45"
            style={{
              left: '4.93%',
              top: '13.36%',
              width: '90.99%',
              height: '19.81%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 91vw, 1747px"
          />

          {/* Adobe Express - file (6) 1 */}
          <OptimizedImage
            src="/images/finance-case/client-task-adobe-express-6-53e8b8.png"
            alt="Client task adobe express"
            className="absolute finance-client-task-adobe"
            style={{
              left: '50.28%',
              top: '11.27%',
              width: '48.78%',
              height: '66.55%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 49vw, 936px"
          />

          {/* image 44 */}
          <OptimizedImage
            src="/images/finance-case/client-task-image-44.png"
            alt="Client task image 44"
            className="absolute finance-client-task-img-44"
            style={{
              left: '0%',
              top: '71.48%',
              width: '100%',
              height: '28.52%',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* image 46 */}
          <OptimizedImage
            src="/images/finance-case/client-task-image-46.png"
            alt="Client task image 46"
            className="absolute finance-client-task-img-46"
            style={{
              left: '13.55%',
              top: '21.27%',
              width: '0.14%',
              height: '46.51%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 0.14vw, 3px"
          />

          {/* Текст описания */}
          <p
            className="absolute text-white finance-client-task-text"
            style={{
              left: '15.37%',
              top: '28.25%',
              width: '14em',
              height: 'auto',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '3.2em',
              lineHeight: '1.25em',
              color: '#F1FFFF',
              textAlign: 'left',
            }}
          >
            The client sought to develop an intelligent <span style={{ color: '#B8F65B' }}>assistant-accountant</span> that could track income and expenses, calculate profit, and categorize costs saving time and reducing errors
          </p>

          {/* Untitled 11 - декоративный элемент (монетка с эффектами) */}
          <OptimizedImage
            src="/images/finance-case/Untitled 11.png"
            alt="Decorative coin element"
            className="absolute finance-client-task-decor"
            style={{
              left: '23.28%',
              top: '59.83%',
              width: '20.51%',
              height: '34.30%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 21vw, 394px"
          />
        </div>
      </div>

      {/* Before Us - третья часть */}
      <div 
        className="relative mx-auto finance-case-container-before-us"
        style={{
          width: '100%',
          maxWidth: '192em',
          aspectRatio: '1962.98 / 1385.74',
          marginTop: '-10em',
        }}
      >
        <div 
          className="absolute finance-case-inner-before-us" 
          style={{
            left: '0%',
            top: '0%',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Group 106 - фоновое изображение */}
          <OptimizedImage
            src="/images/finance-case/group-106.svg"
            alt="Before Us background"
            className="absolute finance-before-us-bg"
            style={{
              left: '2.27%',
              top: '0%',
              width: '93.92%',
              height: '87.31%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 94vw, 1803px"
          />

          {/* Vector 1 - декоративный элемент с blur */}
          <div
            className="absolute finance-before-us-vector-1"
            style={{
              left: '0%',
              top: '28.88%',
              width: '34.88%',
              height: '39.64%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 595 394" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2024" y="-22.2024" width="638.942" height="438.405"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_1_69_clip_path_vector1);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M310.868 64.0497C365.561 51.5674 407.161 -15.4039 461.751 4.0046C506.554 19.9335 459.269 87.9834 482.436 125.047C506.742 163.936 587.616 172.084 593.647 215.028C599.415 256.097 539.686 277.609 507.868 306.126C483.237 328.202 484.667 421.147 429.318 385.41C349.309 333.752 387.042 263.963 339.308 269.256C289.954 274.729 276.391 414.626 236.776 385.41C211.698 366.915 188.096 348.415 165.521 327.627C145.405 309.103 130.352 288.098 110.639 269.256C83.6032 243.416 44.1181 226.726 27.1931 195.416C8.4697 160.779 -12.7349 114.651 11.1085 85.1309C36.6352 53.5269 95.466 61.0629 140.475 55.1645C171.564 51.0902 225.452 123.387 257.299 125.047C283.068 126.391 236.776 64.0497 310.868 64.0497Z" fill="url(#paint0_radial_1_69_vector1)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_69_clip_path_vector1" transform="translate(22.2024 22.2024)"><path fill-rule="evenodd" clip-rule="evenodd" d="M310.868 64.0497C365.561 51.5674 407.161 -15.4039 461.751 4.0046C506.554 19.9335 459.269 87.9834 482.436 125.047C506.742 163.936 587.616 172.084 593.647 215.028C599.415 256.097 539.686 277.609 507.868 306.126C483.237 328.202 484.667 421.147 429.318 385.41C349.309 333.752 387.042 263.963 339.308 269.256C289.954 274.729 276.391 414.626 236.776 385.41C211.698 366.915 188.096 348.415 165.521 327.627C145.405 309.103 130.352 288.098 110.639 269.256C83.6032 243.416 44.1181 226.726 27.1931 195.416C8.4697 160.779 -12.7349 114.651 11.1085 85.1309C36.6352 53.5269 95.466 61.0629 140.475 55.1645C171.564 51.0902 225.452 123.387 257.299 125.047C283.068 126.391 236.776 64.0497 310.868 64.0497Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_69_vector1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(293.785 182.667) rotate(114.831) scale(863.247 1228.42)">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />

          {/* Untitled 12 - монетка с тенью */}
          <OptimizedImage
            src="/images/finance-case/Untitled-12.png"
            alt="Before Us coin 1"
            className="absolute finance-before-us-coin-1"
            style={{
              left: '2.99%',
              top: '46.28%',
              width: '22.19%',
              height: '31.44%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 22vw, 426px"
          />

          {/* Заголовок "Before Us :" */}
          <p
            className="absolute text-white finance-before-us-title"
            style={{
              left: '50%',
              top: '5.79%',
              width: 'auto',
              minWidth: '27.8em',
              height: '5.7em',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.421875em',
              color: '#F1FFFF',
              textAlign: 'center',
              margin: 0,
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
              padding: 0,
            }}
          >
            Before Us :
          </p>

          {/* befcube - изображение */}
          <OptimizedImage
            src="/images/finance-case/befcube.png"
            alt="Before Us"
            className="absolute finance-before-us-befcube"
            style={{
              left: '58%',
              top: '15.68%',
              width: '27.45%',
              height: '54.32%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 27vw, 527px"
          />

          {/* Vector 2 - декоративный элемент с blur */}
          <div
            className="absolute finance-before-us-vector-2"
            style={{
              left: '59.09%',
              top: '44.66%',
              width: '40.95%',
              height: '55.33%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 633 556" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2156" y="-22.2156" width="677.431" height="599.852"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_1_77_clip_path_vector2);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M529.522 37.599C573.167 70.3479 620.386 126.268 630.618 186.633C640.274 243.607 610.489 311.96 593.195 371.061C568.27 456.24 617.679 454.119 554.202 512.421C483.221 577.615 449.917 560.006 382.418 511.934C317.438 465.655 106.153 506.104 88.212 418.867C72.3629 341.801 -58.1289 258.281 31.9338 200.827C264.098 52.7234 168.031 -15.3243 302.739 3.59679C437.446 22.5179 470.539 -6.65789 529.522 37.599Z" fill="url(#paint0_radial_1_77_vector2)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_77_clip_path_vector2" transform="translate(22.2156 22.2156)"><path fill-rule="evenodd" clip-rule="evenodd" d="M529.522 37.599C573.167 70.3479 620.386 126.268 630.618 186.633C640.274 243.607 610.489 311.96 593.195 371.061C568.27 456.24 617.679 454.119 554.202 512.421C483.221 577.615 449.917 560.006 382.418 511.934C317.438 465.655 106.153 506.104 88.212 418.867C72.3629 341.801 -58.1289 258.281 31.9338 200.827C264.098 52.7234 168.031 -15.3243 302.739 3.59679C437.446 22.5179 470.539 -6.65789 529.522 37.599Z"/>
</clipPath>
<radialGradient id="paint0_radial_1_77_vector2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(326.762 273.148) rotate(122.786) scale(890.04 976.714)">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />
        </div>
      </div>

      {/* Our Solution - четвертая часть */}
      <div 
        className="relative mx-auto finance-case-container-our-solution"
        style={{
          width: '100%',
          maxWidth: '192em',
          aspectRatio: '1879.5 / 2053.61',
          marginTop: '-10em',
        }}
      >
        <div 
          className="absolute finance-case-inner-our-solution" 
          style={{
            left: '4.95%',
            top: '0%',
            width: '98.0%',
            height: '100%',
          }}
        >
          {/* Заголовок " Our Solution :" */}
          <p
            className="absolute text-white finance-our-solution-title"
            style={{
              left: '46%',
              top: '0%',
              width: 'auto',
              minWidth: '34.8em',
              height: '5.7em',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.421875em',
              color: '#F1FFFF',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
            }}
          >
            Our Solution :
          </p>

          {/* Подзаголовок " We developed a Financial Bot that :" */}
          <p
            className="absolute text-white finance-our-solution-subtitle"
            style={{
              left: '46%',
              top: '5.5%',
              width: 'auto',
              maxWidth: '52.3em',
              height: '4em',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: '3.2em',
              lineHeight: '1.25em',
              color: '#B8F65B',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
            }}
          >
            We developed a Financial Bot that :
          </p>




          {/* Cube - декоративный элемент */}
          <OptimizedImage
            src="/images/finance-case/cube.png"
            alt="Our Solution Cube"
            className="absolute finance-our-solution-cube finance-our-solution-cube-desktop"
            style={{
              left: '46%',
              top: '30%',
              width: '180em',
              height: 'auto',
              transform: 'translate(-50%, -50%)',
              objectFit: 'contain',
            }}
            sizes="(min-width: 768px) 180em, 0px"
          />
          
          {/* Cube для мобильной версии */}
          <OptimizedImage
            src="/images/finance-case/cubeanalog.png"
            alt="Our Solution Cube Mobile"
            className="absolute finance-our-solution-cube finance-our-solution-cube-mobile"
            style={{
              left: '46%',
              top: '30%',
              width: '70em',
              height: 'auto',
              transform: 'translate(-50%, -50%)',
              objectFit: 'contain',
            }}
            sizes="(max-width: 768px) 70em, 0px"
          />



          {/* Untitled 14 - монетка */}
          <OptimizedImage
            src="/images/finance-case/our-solution-coin-2.png"
            alt="Our Solution coin 2"
            className="absolute finance-our-solution-coin-2"
            style={{
              left: '9.8%',
              top: '85.7%',
              width: '15.7%',
              height: '14.3%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 16vw, 301px"
          />

          {/* Group 112 - декоративный элемент (изображение) */}
          <OptimizedImage
            src="/images/finance-case/Group 112.png"
            alt="Our Solution Group 112"
            className="absolute finance-our-solution-group-112"
            style={{
              left: '27.1%',
              top: '56.9%',
              width: '78.9%',
              height: '33.1%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 79vw, 1515px"
          />

          {/* Vector 3 (id: 0:59) - декоративный элемент с blur (нужен inline SVG) */}
          <div
            className="absolute finance-our-solution-vector-3"
            style={{
              left: '0%',
              top: '70.9%',
              width: '27.5%',
              height: '26.0%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 399 431" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2497" y="-22.2497" width="443.499" height="475.476"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_0_59_clip_path_oursolution);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M259.08 427.788C225.443 434.035 178.354 430.487 142.96 405.451C109.555 381.821 85.1543 331.938 60.8511 293.211C25.8237 237.394 8.20816 264.179 1.82224 201.814C-5.31863 132.077 16.4948 123.598 67.1716 112.642C115.957 102.095 174.901 -28.2286 227.246 6.31013C273.488 36.8222 333.737 8.31435 350.936 79.3847C357.626 210.317 446.856 233.357 362.336 297.332C275.375 363.155 304.537 419.346 259.08 427.788Z" fill="url(#paint0_radial_0_59_oursolution)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_0_59_clip_path_oursolution" transform="translate(22.2497 22.2497)"><path fill-rule="evenodd" clip-rule="evenodd" d="M259.08 427.788C225.443 434.035 178.354 430.487 142.96 405.451C109.555 381.821 85.1543 331.938 60.8511 293.211C25.8237 237.394 8.20816 264.179 1.82224 201.814C-5.31863 132.077 16.4948 123.598 67.1716 112.642C115.957 102.095 174.901 -28.2286 227.246 6.31013C273.488 36.8222 333.737 8.31435 350.936 79.3847C357.626 210.317 446.856 233.357 362.336 297.332C275.375 363.155 304.537 419.346 259.08 427.788Z"/>
</clipPath>
<radialGradient id="paint0_radial_0_59_oursolution" cx="0" cy="0" r="1" gradientTransform="matrix(-208.036 -627.219 587.288 -161.397 212.241 223.148)" gradientUnits="userSpaceOnUse">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />

        </div>
      </div>

      {/* Result - пятая часть */}
      <div 
        className="relative mx-auto finance-case-container-result"
        style={{
          width: '100%',
          maxWidth: '192em',
          aspectRatio: '2135.56 / 2296.02',
          marginTop: '-25em',
        }}
      >
        <div 
          className="absolute finance-case-inner-result" 
          style={{
            left: '0%',
            top: '0%',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Group 115 1 - фоновое изображение */}
          <OptimizedImage
            src="/images/finance-case/result-group-115.png"
            alt="Result background"
            className="absolute finance-result-bg"
            style={{
              left: '0%',
              top: '17.5%',
              width: '100%',
              height: '58.9%',
              objectFit: 'cover',
            }}
            sizes="100vw"
          />

          {/* Vector (1:14) - декоративный элемент */}
          <div
            className="absolute finance-result-vector-1"
            style={{
              left: '16.22%',
              top: '0%',
              width: '63.48%',
              height: '15.16%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 1339 278" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<path d="M0.257881 51.7764C32.9073 32.1206 65.5567 12.4647 96.6921 4.5265C127.827 -3.41052 157.451 0.37162 185.541 16.0061C213.63 31.6417 240.189 59.1288 269.328 66.6386C298.468 74.1483 330.189 61.6784 362.149 47.3545C394.11 33.0307 426.312 16.853 455.695 22.4783C485.078 28.1036 511.643 55.5344 539.844 70.3134C568.044 85.0936 597.879 87.221 627.245 92.98C656.61 98.7379 685.51 108.125 713.564 124.036C741.618 139.946 768.83 162.377 799.158 160.685C829.486 158.992 862.932 133.175 893.063 133.011C977.406 133.011 1010.95 279.259 1041.41 276.6C1071.86 273.94 1084.12 145.844 1109.41 124.036C1145.41 92.98 1167.78 129.384 1195.41 148.6C1223.03 167.816 1218.58 177.103 1247.37 187.318C1276.16 197.535 1307.45 188.379 1338.74 179.222" stroke="#F1FFFF"/>
</svg>`
            }}
          />

          {/* Vector (1:16) - декоративный элемент */}
          <div
            className="absolute finance-result-vector-2"
            style={{
              left: '5.15%',
              top: '4.23%',
              width: '93.45%',
              height: '54.99%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 1699 1056" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<path d="M16.0909 0.0346592C-1.27631 249.797 -18.6435 499.559 50.1892 514.848C119.019 530.135 364.338 139.822 457.469 89.0044C550.603 38.1875 586.507 249.397 582.977 408.12C578.564 606.522 706.756 465.539 743.82 511.609C809.388 731.22 901.558 612.427 998.572 542.517C1049.5 505.814 1134.55 399.626 1137.17 519.53C1142.82 778.971 1079.64 822.086 1110.97 939.398C1142.29 1056.71 1328.89 1086.91 1427.51 1021.17C1526.13 955.438 1649.46 822.47 1772.79 689.502" stroke="#F1FFFF" stroke-opacity="0.6"/>
</svg>`
            }}
          />

          {/* Заголовок "Result :" */}
          <p
            className="absolute text-white finance-result-title"
            style={{
              left: '50%',
              top: '9.19%',
              width: 'auto',
              minWidth: '19.1em',
              height: '5.7em',
              fontFamily: "'Michroma', sans-serif",
              fontWeight: 400,
              fontSize: '4em',
              lineHeight: '1.421875em',
              color: '#F1FFFF',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
            }}
          >
            Result :
          </p>

          {/* Frame 427321539 (1:22) - первый фрейм с blur */}
          <div
            className="absolute finance-result-frame-1"
            style={{
              left: 'calc(50% - 20.57% - 1.86% / 2)',
              top: '15.16%',
              width: '20.57%',
              height: '35.46%',
              backgroundColor: 'rgba(1, 2, 48, 0.48)',
              border: '3px solid rgba(255, 255, 255, 0.39)',
              borderRadius: '3.5em',
              backdropFilter: 'blur(2.88em)',
              overflow: 'hidden',
            }}
          >
            <OptimizedImage
              src="/images/finance-case/result-image-7.png"
              alt="Result frame 1"
              className="absolute"
              style={{
                left: '5.47%',
                top: '2.95%',
                width: '89.07%',
                height: '94.1%',
                objectFit: 'cover',
                borderRadius: '1.6em',
              }}
              sizes="(max-width: 768px) 89vw, 394px"
            />
          </div>

          {/* Frame 427321540 (1:24) - второй фрейм */}
          <div
            className="absolute finance-result-frame-2"
            style={{
              left: 'calc(50% + 1.86% / 2)',
              top: '15.16%',
              width: '20.57%',
              height: '24.52%',
              backgroundColor: 'rgba(1, 2, 48, 0.48)',
              border: '3px solid rgba(255, 255, 255, 0.39)',
              borderRadius: '3.5em',
              backdropFilter: 'blur(2.88em)',
              overflow: 'hidden',
            }}
          >
            <OptimizedImage
              src="/images/finance-case/result-image-8.png"
              alt="Result frame 2"
              className="absolute"
              style={{
                left: '5.47%',
                top: '4.26%',
                width: '89.07%',
                height: '91.48%',
                objectFit: 'cover',
                borderRadius: '1.6em',
              }}
              sizes="(max-width: 768px) 89vw, 394px"
            />
          </div>

          {/* Frame 427321538 (1:20) - третий фрейм с blur */}
          <div
            className="absolute finance-result-frame-3"
            style={{
              left: 'calc(50% + 1.86% / 2)',
              top: '41.08%',
              width: '20.57%',
              height: '37.94%',
              backgroundColor: 'rgba(1, 2, 48, 0.48)',
              border: '3px solid rgba(255, 255, 255, 0.39)',
              borderRadius: '3.5em',
              backdropFilter: 'blur(1.88em)',
              overflow: 'hidden',
              zIndex: 2,
            }}
          >
            <OptimizedImage
              src="/images/finance-case/result-image-9-5c62ca.png"
              alt="Result frame 3"
              className="absolute"
              style={{
                left: '5.47%',
                top: '2.4%',
                width: '89.07%',
                height: '95.2%',
                objectFit: 'cover',
                borderRadius: '1.6em',
              }}
              sizes="(max-width: 768px) 89vw, 394px"
            />
          </div>

          {/* Frame 427321541 (1:26) - четвертый фрейм */}
          <div
            className="absolute finance-result-frame-4"
            style={{
              left: 'calc(50% - 20.57% - 1.86% / 2)',
              top: '52.02%',
              width: '20.57%',
              height: '27.0%',
              backgroundColor: 'rgba(1, 2, 48, 0.48)',
              border: '3px solid rgba(255, 255, 255, 0.39)',
              borderRadius: '3.5em',
              backdropFilter: 'blur(2.88em)',
              overflow: 'hidden',
              zIndex: 2,
            }}
          >
            <OptimizedImage
              src="/images/finance-case/result-image-10.png"
              alt="Result frame 4"
              className="absolute"
              style={{
                left: '9.57%',
                top: '3.87%',
                width: '80.87%',
                height: '92.26%',
                objectFit: 'cover',
                borderRadius: '1.6em',
              }}
              sizes="(max-width: 768px) 81vw, 363px"
            />
          </div>

          {/* Untitled 16 (1:28) - монетка */}
          <OptimizedImage
            src="/images/finance-case/m22.png"
            alt="Result coin 1"
            className="absolute finance-result-coin-1"
            style={{
              left: '4.05%',
              top: '27.24%',
              width: '27.77%',
              height: '25.82%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 28vw, 533px"
          />

          {/* Untitled 18 (1:18) - монетка */}
          <OptimizedImage
            src="/images/finance-case/m3.png"
            alt="Result coin 2"
            className="absolute finance-result-coin-2"
            style={{
              left: '30.46%',
              top: '69.28%',
              width: '20.64%',
              height: '17.92%',
              objectFit: 'cover',
              zIndex: 1,
            }}
            sizes="(max-width: 768px) 21vw, 396px"
          />

          {/* Untitled 14 (1:17) - монетка */}
          <OptimizedImage
            src="/images/finance-case/m4.png"
            alt="Result coin 3"
            className="absolute finance-result-coin-3"
            style={{
              left: '64.12%',
              top: '65.45%',
              width: '25.26%',
              height: '23.49%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 25vw, 485px"
          />

          {/* Untitled 17 (1:30) - монетка */}
          <OptimizedImage
            src="/images/finance-case/m11.png"
            alt="Result coin 4"
            className="absolute finance-result-coin-4"
            style={{
              left: '64.02%',
              top: '1.09%',
              width: '24.08%',
              height: '22.41%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 24vw, 462px"
          />

          {/* Vector (1:29) - декоративный элемент с blur и градиентом */}
          <div
            className="absolute finance-result-vector-3"
            style={{
              left: '56.4%',
              top: '64.99%',
              width: '40.77%',
              height: '35.08%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 752 370" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<foreignObject x="-22.2" y="-22.2" width="831.286" height="414.383"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(11.1px);clip-path:url(#bgblur_0_1_29_clip_path);height:100%;width:100%"></div></foreignObject>
<path data-figma-bg-blur-radius="22.2" fill-rule="evenodd" clip-rule="evenodd" d="M479.525 45.0392C509.158 79.0246 759.151 66.4965 753.709 125.671C743.182 240.128 817.328 181.615 771.024 272.942C729.676 354.495 600.392 294.562 532.387 348.087C456.342 407.941 395.741 328.396 349.307 278.339C304.607 230.15 103.527 339.26 108.693 253.589C113.256 177.905 -52.754 183.667 18.1374 111.279C165.383 6.61507 129.234 -26.492 259.629 23.1413C393.792 74.2087 439.478 -0.888832 479.525 45.0392Z" fill="url(#paint0_radial_1_29)" fill-opacity="0.48" stroke="white" stroke-opacity="0.71"/>
<defs>
<clipPath id="bgblur_0_1_29_clip_path" transform="translate(22.2 22.2)"><path fill-rule="evenodd" clip-rule="evenodd" d="M479.525 45.0392C509.158 79.0246 759.151 66.4965 753.709 125.671C743.182 240.128 817.328 181.615 771.024 272.942C729.676 354.495 600.392 294.562 532.387 348.087C456.342 407.941 395.741 328.396 349.307 278.339C304.607 230.15 103.527 339.26 108.693 253.589C113.256 177.905 -52.754 183.667 18.1374 111.279C165.383 6.61507 129.234 -26.492 259.629 23.1413C393.792 74.2087 439.478 -0.888832 479.525 45.0392Z"/></clipPath>
<radialGradient id="paint0_radial_1_29" cx="0" cy="0" r="1" gradientTransform="matrix(-550.64 771.905 -1106.17 -854.894 404.795 175.381)" gradientUnits="userSpaceOnUse">
<stop stop-color="#010230"/>
<stop offset="1" stop-color="#030696"/>
</radialGradient>
</defs>
</svg>`
            }}
          />
        </div>
      </div>

      {/* End - шестая часть */}
      <div 
        className="relative mx-auto finance-case-container-end"
        style={{
          width: '100%',
          maxWidth: '192em',
          aspectRatio: '2529.3 / 1618.3',
          marginTop: '-50em',
        }}
      >
        <div 
          className="absolute finance-case-inner-end" 
          style={{
            left: '0%',
            top: '0%',
            width: '100%',
            height: '100%',
          }}
        >
          {/* Vector (1:4) - декоративный элемент */}
          <div
            className="absolute finance-end-vector-1"
            style={{
              left: '0%',
              top: '0%',
              width: '60.61%',
              height: '63.11%',
              zIndex: 1,
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 1149 785" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<path d="M-237.496 311.904C-82.8276 562.638 71.8405 813.371 145.555 780.776C219.266 748.182 178.108 206.699 228.994 94.2263C279.885 -18.247 457.18 159.083 562.371 313.275C693.858 506.012 715.375 283.276 780.917 301.905C991.219 466.922 994.783 290.111 1036.2 156.72C1057.94 86.6898 1063.57 -73.1833 1147.89 39.6747" stroke="#F1FFFF" stroke-opacity="0.6"/>
</svg>`
            }}
          />

          {/* Vector (1:6) - декоративный элемент */}
          <div
            className="absolute finance-end-vector-2"
            style={{
              left: '25.21%',
              top: '15.59%',
              width: '74.78%',
              height: '76.66%',
            }}
            dangerouslySetInnerHTML={{
              __html: `<svg width="100%" height="100%" viewBox="0 0 1520 978" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
<path d="M0.349917 760.073C140.924 897.79 281.499 1035.51 340.627 999.776C399.752 964.045 337.779 610.978 373.941 526.348C410.106 441.716 565.55 526.211 660.311 608.988C778.76 712.457 784.986 559.919 840.023 559.88C1022.06 629.896 1015.85 511.378 1043.12 414.606C1057.43 363.801 1053.8 256.179 1129.2 315.373C1292.36 443.455 1273.12 505.254 1367.69 544.992C1462.25 584.731 1615.65 482.158 1646.63 386.492C1677.61 290.826 1685.24 145.426 1692.86 0.0261353" stroke="#F1FFFF" stroke-opacity="0.6"/>
</svg>`
            }}
          />

          {/* Adobe Express - file (2) 1 (1:10) */}
          <OptimizedImage
            src="/images/finance-case/end-adobe-express-file-2.png"
            alt="End Adobe Express file"
            className="absolute finance-end-adobe"
            style={{
              left: '21.94%',
              top: '38.28%',
              width: '23.31%',
              height: '80.01%',
              objectFit: 'fill',
            }}
            sizes="(max-width: 768px) 23vw, 447px"
          />

          {/* Untitled 19 (1:5) - монетка */}
          <OptimizedImage
            src="/images/finance-case/m5.png"
            alt="End coin"
            className="absolute finance-end-coin"
            style={{
              left: '51.75%',
              top: '47.19%',
              width: '33.79%',
              height: '52.82%',
              objectFit: 'cover',
            }}
            sizes="(max-width: 768px) 34vw, 649px"
          />

          {/* Текст (1:11) */}
          <p
            className="absolute text-white finance-end-text"
            style={{
              left: '43.99%',
              top: '39.93%',
              width: '25.70%',
              height: 'auto',
              fontFamily: "'Bai Jamjuree', sans-serif",
              fontWeight: 400,
              fontSize: 'clamp(1.8em, 1.88vw, 3.6em)',
              lineHeight: '1.25em',
              color: '#F1FFFF',
              textAlign: 'left',
              margin: 0,
              padding: 0,
            }}
          >
            The financial bot became a reliable tool for managing finances efficiently, without errors or wasted time
          </p>
        </div>
      </div>

      <style>{`
        /* Базовые стили для предотвращения горизонтального скролла */
        .finance-case-container,
        .finance-case-container-second,
        .finance-case-container-before-us,
        .finance-case-container-our-solution,
        .finance-case-container-result,
        .finance-case-container-end {
          overflow-x: hidden;
        }

        /* Убираем вертикальный скролл для всех секций на десктопе */
        .finance-case-container,
        .finance-case-container-result,
        .finance-case-container-end {
          overflow-y: hidden !important;
          overflow: hidden !important;
        }

        .finance-case-inner,
        .finance-case-inner-result,
        .finance-case-inner-end {
          overflow: hidden !important;
        }

        /* Базовые стили для кубов - на десктопе показываем desktop, скрываем mobile */
        .finance-our-solution-cube-desktop {
          display: block;
        }

        .finance-our-solution-cube-mobile {
          display: none;
        }


        /* ========== МОБИЛЬНЫЕ (до 768px) - VERTICAL STACK ========== */
        @media (max-width: 768px) {
          /* Общие стили для всех контейнеров */
          .finance-case-container,
          .finance-case-container-second,
          .finance-case-container-before-us,
          .finance-case-container-our-solution,
          .finance-case-container-result,
          .finance-case-container-end {
            position: relative !important;
            display: flex !important;
            flex-direction: column !important;
            min-height: auto !important;
            aspect-ratio: auto !important;
            padding: 40px 20px !important;
            margin-top: 0 !important;
          }

          /* Скрываем или делаем полупрозрачными фоновые декоративные элементы */
          .finance-vector-1,
          .finance-vector-2,
          .finance-vector-3,
          .finance-vector-4,
          .finance-before-us-vector-1,
          .finance-before-us-vector-2,
          .finance-our-solution-vector-3,
          .finance-result-vector-1,
          .finance-result-vector-2,
          .finance-result-vector-3,
          .finance-end-vector-1,
          .finance-end-vector-2 {
            opacity: 0.3 !important;
          }

          .finance-decor-1,
          .finance-decor-2,
          .finance-decor-3,
          .finance-decor-4,
          .finance-decor-5,
          .finance-before-us-coin-1,
          .finance-our-solution-coin-2,
          .finance-result-coin-1,
          .finance-result-coin-2,
          .finance-result-coin-3,
          .finance-result-coin-4,
          .finance-end-coin {
            opacity: 0.3 !important;
          }

          /* Скрываем конкретные монетки для мобильной версии */
          .finance-result-coin-2,
          .finance-result-coin-3 {
            display: none !important;
          }

          /* ========== ПЕРВАЯ СЕКЦИЯ - First Screen ========== */
          .finance-case-container {
            padding-top: 60px !important;
          }

          .finance-case-inner {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 30px !important;
          }

          /* Главный робот - скрываем неправильный элемент */
          .finance-decor-3 {
            display: none !important;
          }

          /* Правильные элементы - Group 101 и Group 99 */
          .finance-group-101 {
        position: relative !important;
        left: 0 !important;
        top: 30px !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        order: 1 !important;
        /* margin-bottom: 20px !important; */
        opacity: 1 !important;
        z-index: 10 !important;
        /* filter: brightness(1.3) drop-shadow(0 0 30px rgba(184, 246, 91, 0.5)) !important; */
        display: block !important;
          }

          .finance-group-99 {
        position: relative !important;
        left: 107px !important;
        top: 22px !important;
        width: 45% !important;
        max-width: 100% !important;
        height: auto !important;
        order: 2 !important;
        margin-bottom: 30px !important;
        opacity: 1 !important;
        z-index: 10 !important;
        /* filter: brightness(1.3) drop-shadow(0 0 30px rgba(184, 246, 91, 0.5)) !important; */
        display: block !important;
          }

          /* Фоновое изображение - затемняем */
          .finance-bg-image {
            position: absolute !important;
        left: -120px !important;
        top: -110px !important;
        width: 100% !important;
        height: 100% !important;
        opacity: 0.2 !important;
        z-index: 0 !important;
        transform: rotate(19deg);
          }

          /* Описательный текст - на чистом фоне */
          .finance-text-desc {
                    position: relative !important;
        left: 10px !important;
        top: 90px !important;
        width: 100% !important;
        max-width: 100% !important;
        font-size: 16px !important;
        line-height: 1.6 !important;
        color: #F1FFFF !important;
        text-align: left !important;
        order: 3 !important;
        padding: 20px !important;
        background: rgba(1, 2, 48, 0.8) !important;
        border-radius: 40px !important;
        margin: 20px 0 !important;
        z-index: 2 !important;
          }

          /* Основной текст */
          .finance-text-main {
            position: relative !important;
            left: 10px !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            font-size: 14px !important;
            line-height: 1.6 !important;
            color: #B8F65B !important;
            text-align: left !important;
            order: 4 !important;
            padding: 20px !important;
            background: rgba(1, 2, 48, 0.8) !important;
            border-radius: 12px !important;
            margin: 20px 0 !important;
            z-index: 2 !important;
          }

          /* Скрываем лишние декоративные элементы */
          .finance-decor-1,
          .finance-decor-2,
          .finance-decor-4,
          .finance-decor-5,
          .finance-snake,
          .finance-line {
            display: none !important;
          }

          /* ========== ВТОРАЯ СЕКЦИЯ - Client's Task ========== */
          .finance-case-container-second {
            padding: 10px 20px !important;
          }

          .finance-case-inner-second {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 30px !important;
          }

          /* Заголовок */
          .finance-client-task-title {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            font-size: clamp(24px, 5vw, 32px) !important;
            line-height: 1.4 !important;
            text-align: center !important;
            transform: none !important;
            order: 1 !important;
            margin-bottom: 40px !important;
          }

          /* Робот - отдельно */
          .finance-client-task-adobe {
            position: relative !important;
            left: 0 !important;
            top: -50px !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            object-fit: contain !important;
            order: 2 !important;
            margin: 20px 0 !important;
            transform: none !important;
            opacity: 0.7;
          }

          /* Текст - отдельно, на чистом фоне */
          .finance-client-task-text {
            position: relative !important;
        left: 0 !important;
        top: -80px !important;
        width: 100% !important;
        max-width: 100% !important;
        font-size: 16px !important;
        line-height: 1.6 !important;
        text-align: left !important;
        transform: none !important;
        order: 3 !important;
        padding: 20px !important;
        background: rgba(1, 2, 48, 0.9) !important;
        border-radius: 12px !important;
        margin: 20px 0 !important;
          }

          /* Скрываем лишние элементы */
          .finance-client-task-img-45,
          .finance-client-task-img-44,
          .finance-client-task-img-46,
          .finance-client-task-decor {
            display: none !important;
          }

          /* ========== ТРЕТЬЯ СЕКЦИЯ - Before Us ========== */
          .finance-case-container-before-us {
            padding: 60px 20px !important;
          }

          .finance-case-inner-before-us {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 30px !important;
          }

          /* Заголовок */
          .finance-before-us-title {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            font-size: clamp(24px, 5vw, 32px) !important;
            line-height: 1.4 !important;
            text-align: center !important;
            transform: none !important;
            order: 1 !important;
            margin-bottom: 40px !important;
          }

          /* Бухгалтер (3D-персонаж) - отдельно, над текстом */
          .finance-before-us-befcube {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            object-fit: contain !important;
            order: 2 !important;
            // margin: 20px 0 30px 0 !important;
            transform: none !important;
            z-index: 5 !important;
            opacity: 1 !important;
            display: block !important;
            visibility: visible !important;
          }

          /* Фоновое изображение - скрываем на мобильной версии */
          .finance-before-us-bg {
            display: none !important;
          }

          /* ========== ЧЕТВЕРТАЯ СЕКЦИЯ - Our Solution ========== */
          .finance-case-container-our-solution {
            padding: 60px 20px !important;
          }

          .finance-case-inner-our-solution {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 30px !important;
          }

          /* Заголовок */
          .finance-our-solution-title {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            font-size: clamp(24px, 5vw, 32px) !important;
            line-height: 1.4 !important;
            text-align: center !important;
            transform: none !important;
            order: 1 !important;
            // margin-bottom: 40px !important;
          }

          /* Подзаголовок */
          .finance-our-solution-subtitle {
            position: relative !important;
            left: 0 !important;
            top: -20px !important;
            width: 100% !important;
            font-size: 18px !important;
            line-height: 1.6 !important;
            text-align: center !important;
            transform: none !important;
            order: 2 !important;
            // padding: 20px !important;
            background: rgba(1, 2, 48, 0.9) !important;
            border-radius: 12px !important;
            // margin: 0 0 40px 0 !important;
          }

          /* Куб - по центру, ширина 90-100%, с отступом от текста */
          .finance-our-solution-cube {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            object-fit: contain !important;
            order: 3 !important;
            margin: 40px 0 !important;
            transform: none !important;
          }

          /* Скрываем desktop куб на мобильной версии */
          .finance-our-solution-cube-desktop {
            display: none !important;
          }

          /* Показываем mobile куб на мобильной версии */
          .finance-our-solution-cube-mobile {
            display: block !important;
          }

          /* Скрываем лишние элементы */
          .finance-our-solution-group-112 {
            display: none !important;
          }

          /* ========== ПЯТАЯ СЕКЦИЯ - Result ========== */
          .finance-case-container-result {
            padding: 60px 20px !important;
          }

          .finance-case-inner-result {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 30px !important;
          }

          /* Заголовок */
          .finance-result-title {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            font-size: clamp(24px, 5vw, 32px) !important;
            line-height: 1.4 !important;
            text-align: center !important;
            transform: none !important;
            order: 1 !important;
            margin-bottom: 40px !important;
          }

          /* Фреймы - в колонку */
          .finance-result-frame-1,
          .finance-result-frame-2,
          .finance-result-frame-3,
          .finance-result-frame-4 {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            min-height: 200px !important;
            height: auto !important;
            transform: none !important;
            order: 2 !important;
            margin-bottom: 20px !important;
            padding: 0 !important;
            overflow: visible !important;
            background: transparent !important;
            border: none !important;
            backdrop-filter: none !important;
            border-radius: 0 !important;
          }

          .finance-result-frame-1 { order: 2 !important; }
          .finance-result-frame-2 { order: 3 !important; }
          .finance-result-frame-3 { order: 4 !important; }
          .finance-result-frame-4 { order: 5 !important; }

          /* Изображения внутри фреймов - делаем видимыми */
          .finance-result-frame-1 img,
          .finance-result-frame-2 img,
          .finance-result-frame-3 img,
          .finance-result-frame-4 img {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: auto !important;
            display: block !important;
            object-fit: contain !important;
            border-radius: 16px !important;
          }

          /* Фоновое изображение */
          .finance-result-bg {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: 100% !important;
            opacity: 0.2 !important;
            z-index: 0 !important;
          }

          /* ========== ШЕСТАЯ СЕКЦИЯ - End ========== */
          .finance-case-container-end {
            padding: 60px 20px 0 20px !important;
            height: 500px !important;
            overflow: hidden !important;
            position: relative !important;
          }

          .finance-case-inner-end {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 30px !important;
            overflow: hidden !important;
          }

          /* Текст - сверху, по центру */
          .finance-end-text {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            font-size: 16px !important;
            line-height: 1.6 !important;
            text-align: center !important;
            transform: none !important;
            order: 1 !important;
            padding: 20px !important;
            background: transparent !important;
            border-radius: 0 !important;
            margin: 0 0 40px 0 !important;
            color: #F1FFFF !important;
          }

          /* Робот - снизу, обрезан наполовину */
          .finance-end-adobe {
            position: absolute !important;
            left: 50% !important;
            bottom: -200px !important;
            transform: translateX(-50%) !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            object-fit: contain !important;
            order: 2 !important;
            margin: 0 !important;
            z-index: 1 !important;
          }

          /* Скрываем монетку и векторы на мобильной версии */
          .finance-end-coin,
          .finance-end-vector-1,
          .finance-end-vector-2 {
            display: none !important;
          }
        }

        /* Дополнительные стили для предотвращения горизонтального скролла */
        @media (max-width: 768px) {
          body {
            overflow-x: hidden;
          }

          .finance-case-container,
          .finance-case-container-second,
          .finance-case-container-before-us,
          .finance-case-container-our-solution,
          .finance-case-container-result,
          .finance-case-container-end {
            max-width: 100vw;
            overflow-x: hidden;
          }

          /* Убеждаемся, что все абсолютно позиционированные элементы не выходят за границы */
          * {
            max-width: 100%;
          }
        }

        /* Глобальные стили для запрета выделения и перетаскивания */
        .finance-case-container,
        .finance-case-container-second,
        .finance-case-container-before-us,
        .finance-case-container-our-solution,
        .finance-case-container-result,
        .finance-case-container-end,
        .finance-case-container *,
        .finance-case-container-second *,
        .finance-case-container-before-us *,
        .finance-case-container-our-solution *,
        .finance-case-container-result *,
        .finance-case-container-end * {
          user-select: none !important;
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
          -webkit-touch-callout: none !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        
        .finance-case-container img,
        .finance-case-container-second img,
        .finance-case-container-before-us img,
        .finance-case-container-our-solution img,
        .finance-case-container-result img,
        .finance-case-container-end img {
          pointer-events: none !important;
          -webkit-user-drag: none !important;
          -khtml-user-drag: none !important;
          -moz-user-drag: none !important;
          -o-user-drag: none !important;
          user-drag: none !important;
        }
      `}</style>
    </div>
  );
};

export default FinanceCase;


