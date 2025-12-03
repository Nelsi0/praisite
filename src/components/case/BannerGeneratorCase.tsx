import React from 'react';
import OptimizedImage from '../ui/optimized-image';

const BannerGeneratorCase: React.FC = () => {
  // baseScale для макета 1280px: (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';

  return (
    <div 
      className="w-full bg-[#F1FFFF] overflow-hidden banner-generator-main-container" 
      style={{ 
        fontSize: baseScale, 
        width: '100%',
        height: '660em',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
        WebkitTouchCallout: 'none',
      }}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* ========== ПЕРВЫЙ ЭКРАН ========== */}
      {/* First screen: x:0, y:0, width:1280, height:916 */}
      <div 
        className="relative mx-auto banner-generator-container-first"
        style={{
          width: '100%',
          maxWidth: '128em',
          height: '91.6em',
        }}
      >
        {/* MacBook #13 - фоновое изображение: x:0, y:0, width:1280, height:916 */}
        <OptimizedImage
          src="/images/banner-generator/first-screen-bg.png"
          alt="Banner Generator first screen background"
          className="absolute"
          style={{
            left: '0em',
            top: '0em',
            width: '128em',
            height: '91.6em',
            objectFit: 'cover',
          }}
          priority={true}
          sizes="(max-width: 768px) 100vw, 1280px"
        />

        {/* image 56 - иконка: x:40, y:40, width:215, height:215 */}
        <OptimizedImage
          src="/images/banner-generator/first-screen-icon.png"
          alt="Banner Generator icon"
          className="absolute"
          style={{
            left: '4em',
            top: '4em',
            width: '21.5em',
            height: '21.5em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 21.5em, 21.5em"
        />

        {/* Текст: x:86, y:716, width:1120, height:136 */}
        <p 
          className="absolute"
          style={{
            left: '3.6em',
            top: '29.6em',
            width: '48em',
            height: 'auto',
            fontFamily: 'Michroma',
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.421875em',
            margin: 0,
          }}
        >
          <span style={{ color: '#B8F65B' }}>Social Media Banner Generator</span> — a tool that creates high-quality social media banners in minutes, <span style={{ color: '#B8F65B' }}>without Photoshop or designers</span>. It saves time, cuts costs, and provides flexibility for any campaign. With just a <span style={{ color: '#B8F65B' }}>few clicks</span>, anyone can launch professional visuals ready for promotion.
        </p>
      </div>

      {/* ========== СЕКЦИЯ CLIENT'S TASK ========== */}
      {/* Client's task: x:0, y:806.37, width:1280, height:979.63 */}
      <div 
        className="relative mx-auto banner-generator-container-client-task"
        style={{
          width: '100%',
          maxWidth: '128em',
          height: '97.96em',
          zIndex: 2,
        }}
      >
        {/* Subtract - декоративный элемент: x:0, y:0, width:840.3, height:375.4 */}
        <img
          src="/images/banner-generator/client-task-subtract.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '0em',
            width: '84.03em',
            height: '37.54em',
          }}
        />

        {/* Vector - SVG: x:92.69, y:280.99, width:1177.75, height:657.04 */}
        <img
          src="/images/banner-generator/client-task-vector.svg"
          alt=""
          className="absolute"
          style={{
            left: '9.27em',
            top: '28.1em',
            width: '117.78em',
            height: '65.7em',
          }}
        />

        {/* image 57: x:0, y:482.63, width:489, height:497 */}
        <OptimizedImage
          src="/images/banner-generator/client-task-image-1.png"
          alt="Client task image 1"
          className="absolute"
          style={{
            left: '0em',
            top: '48.26em',
            width: '48.9em',
            height: '49.7em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 48.9em, 48.9em"
        />

        {/* image 44: x:680, y:109.63, width:600, height:600 */}
        <OptimizedImage
          src="/images/banner-generator/client-task-image-2.png"
          alt="Client task image 2"
          className="absolute"
          style={{
            left: '68em',
            top: '0em',
            width: '60em',
            height: '60em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 60em, 60em"
        />

        {/* Group 178 - текстовая группа: x:95, y:173.63, width:454, height:287 */}
        <div 
          className="absolute"
          style={{
            left: '9.5em',
            top: '17.36em',
            width: '45.4em',
            height: '28.7em',
          }}
        >
          {/* Client's Task: x:0, y:0, width:296, height:51 */}
          <h2 
            className="absolute"
            style={{
              left: '0em',
              top: '0em',
              width: 'auto',
              height: 'auto',
              fontFamily: 'Michroma',
              fontWeight: 400,
              fontSize: '3.6em',
              lineHeight: '1.421875em',
              color: '#010230',
              margin: 0,
            }}
          >
            Client's Task
          </h2>

          {/* Group 137: x:0, y:83, width:454, height:204 */}
          <div 
            className="absolute"
            style={{
              left: '0em',
              top: '8.3em',
              width: '45.4em',
              height: '20.4em',
            }}
          >
            {/* Line 3: x:0, y:0, width:0, height:204 */}
            <div 
              className="absolute"
              style={{
                left: '0em',
                top: '0em',
                width: '0px',
                height: '20.4em',
                borderLeft: '2px solid #010230',
              }}
            />

            {/* TEXT: x:12, y:12, width:442, height:180 */}
            <p 
              className="absolute"
              style={{
                left: '1.2em',
                top: '0.6em',
                width: '19em',
                height: 'auto',
                fontFamily: 'Bai Jamjuree',
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#010230',
                margin: 0,
              }}
            >
              The client wanted a tool to quickly create high-quality banners for video content on social media. Previously, creating banners took hours in Photoshop or required hiring designers, which was costly and time-consuming.
            </p>
          </div>
        </div>
      </div>

      {/* ========== СЕКЦИЯ BEFORE US ========== */}
      {/* Before us: x:0, y:1242, width:1290, height:1277.07 */}
      <div 
        className="relative mx-auto banner-generator-container-before-us"
        style={{
          bottom: '54em',
          width: '100%',
          maxWidth: '129em',
          height: '125.71em',
          zIndex: 1,
        }}
      >
        {/* image 58 - фоновое изображение: x:0, y:0, width:1280, height:949 */}
        <OptimizedImage
          src="/images/banner-generator/before-us-bg.png"
          alt="Before us background"
          className="absolute"
          style={{
            left: '0em',
            top: '0em',
            width: '128em',
            height: '94.9em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 100vw, 1280px"
        />

        {/* gemini-edit-1764015608501: x:915, y:364, width:375, height:585 */}
        <OptimizedImage
          src="/images/banner-generator/before-us-person-1-151a02.png"
          alt="Before us person 1"
          className="absolute"
          style={{
            left: '91.5em',
            top: '36.4em',
            width: '37.5em',
            height: '58.5em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 37.5em, 37.5em"
        />

        {/* gemini-edit-1764015825408: x:41, y:456, width:490, height:493 */}
        <OptimizedImage
          src="/images/banner-generator/before-us-person-2-1dfb37.png"
          alt="Before us person 2"
          className="absolute"
          style={{
            left: '4.1em',
            top: '45.6em',
            width: '49em',
            height: '49.3em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 49em, 49em"
        />

        {/* Group 67 - SVG: x:709.65, y:775, width:49.76, height:122 */}
        <img
          src="/images/banner-generator/before-us-group-67.svg"
          alt=""
          className="absolute"
          style={{
            left: '70.97em',
            top: '77.5em',
            width: '4.98em',
            height: '12.2em',
          }}
        />

        {/* Before Us : x:704, y:285.89, width:486.42, height:81.03 */}
        <h2 
          className="absolute"
          style={{
            right: '0em',
            top: '3.59em',
            width: 'auto',
            height: 'auto',
            fontFamily: 'Michroma',
            fontWeight: 400,
            fontSize: '6.4em',
            lineHeight: '1.421875em',
            color: '#B8F65B',
            margin: 0,
            textAlign: 'right',
          }}
        >
          Before Us :
        </h2>

        {/* Group 136 - текстовая группа: x:581, y:411, width:349, height:324 */}
        <div 
          className="absolute"
          style={{
            right: '38em',
            top: '41.1em',
            width: '34.9em',
            height: '32.4em',
          }}
        >
          {/* Line 4: x:349, y:0, width:0, height:324 */}
          <div 
            className="absolute"
            style={{
              right: '0em',
              top: '0em',
              width: '0px',
              height: '32.4em',
              borderRight: '2px solid #B8F65B',
            }}
          />

          {/* TEXT: x:0, y:12, width:337, height:300 */}
          <p 
            className="absolute"
            style={{
              right: '0.8em',
              top: '-0.25em',
              width: 'auto',
              height: 'auto',
              fontFamily: 'Bai Jamjuree',
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              margin: 0,
              textAlign: 'right',
            }}
          >
            Prior to our solution, creating visual content for social media demanded either specialized design expertise or recurring costs for external design services. This process was not only slow and labor-intensive but also significantly restricted the pace at which campaigns could be launched.
          </p>
        </div>

        {/* Subtract - радиальный градиент с блюром: x:965.52, y:879.55, width:314.48, height:397.52 */}
        <img
          src="/images/banner-generator/before-us-subtract.svg"
          alt=""
          className="absolute"
          style={{
            left: '96.55em',
            top: '87.96em',
            width: '31.45em',
            height: '39.75em',
            filter: 'blur(22.2px)',
            opacity: 0.8,
          }}
        />
      </div>

      {/* ========== СЕКЦИЯ OUR SOLUTION ========== */}
      {/* Our solution: x:0, y:1947.4, width:1281.22, height:959.99 */}
      <div 
        className="relative mx-auto banner-generator-container-our-solution"
        style={{
          bottom: '109em',
          width: '100%',
          maxWidth: '128.12em',
          height: '96em',
        }}
      >
        {/* Vector - SVG: x:171.14, y:0, width:1110.08, height:649.85 */}
        <img
          src="/images/banner-generator/our-solution-vector.svg"
          alt=""
          className="absolute"
          style={{
            left: '17.11em',
            top: '0em',
            width: '111.01em',
            height: '64.99em',
          }}
        />

        {/* Subtract: x:0, y:603.16, width:739.61, height:356.84 */}
        <img
          src="/images/banner-generator/our-solution-subtract.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '60.32em',
            width: '73.96em',
            height: '35.68em',
          }}
        />

        {/* image 59: x:501, y:465.6, width:712.5, height:419 */}
        <OptimizedImage
          src="/images/banner-generator/our-solution-image.png"
          alt="Our solution image"
          className="absolute"
          style={{
            left: '50.1em',
            top: '46.56em',
            width: '71.25em',
            height: '41.9em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 71.25em, 71.25em"
        />

        {/* Group 180 - текстовая группа: x:80, y:513.6, width:404, height:264 */}
        <div 
          className="absolute"
          style={{
            left: '8em',
            top: '51.36em',
            width: '40.4em',
            height: '26.4em',
          }}
        >
          {/* Line 4: x:0, y:0, width:0, height:264 */}
          <div 
            className="absolute"
            style={{
              left: '0em',
              top: '0em',
              width: '0px',
              height: '26.4em',
              borderLeft: '2px solid #010230',
            }}
          />

          {/* TEXT: x:12, y:12, width:392, height:240 */}
          <p 
            className="absolute"
            style={{
              left: '0.6em',
              top: 'auto',
              width: 'auto',
              height: 'auto',
              fontFamily: 'Bai Jamjuree',
              fontWeight: 400,
              fontSize: '2.4em',
              lineHeight: '1.25em',
              color: '#010230',
              margin: 0,
            }}
          >
            We developed a web-based banner generator that creates professional visual content with just a few clicks. The tool enables users to quickly produce banners for various social media platforms without requiring design skills or incurring additional costs.
          </p>
        </div>

        {/* Group 179 - заголовок: x:0, y:267.6, width:1280, height:116 */}
        <div 
          className="absolute"
          style={{
            left: '0em',
            top: '26.76em',
            width: '128em',
            height: '11.6em',
            background: 'linear-gradient(177deg, rgba(2, 3, 27, 1) 50%, rgba(98, 100, 129, 1) 100%)',
          }}
        >
          {/* Our Solution: x:450, y:24, width:380, height:68 */}
          <h2 
            className="absolute"
            style={{
              left: '9.5em',
              top: '0.5em',
              width: 'auto',
              height: 'auto',
              fontFamily: 'Michroma',
              fontWeight: 400,
              fontSize: '4.8em',
              lineHeight: '1.421875em',
              color: '#B8F65B',
              margin: 0,
            }}
          >
            Our Solution
          </h2>
        </div>
      </div>

      {/* ========== СЕКЦИЯ RESULT ========== */}
      {/* Result: x:0, y:2885, width:1281, height:3509 */}
      <div 
        className="relative mx-auto banner-generator-container-result"
        style={{
          width: '100%',
          maxWidth: '128.1em',
          minHeight: '350.9em',
          bottom: '105em',
        }}
      >
        {/* Vector - SVG: x:286, y:708, width:656.43, height:996.67 */}
        <img
          src="/images/banner-generator/result-vector.svg"
          alt=""
          className="absolute"
          style={{
            left: '28.6em',
            top: '70.8em',
            width: '65.64em',
            height: '99.67em',
          }}
        />

        {/* Group 182 - заголовок RESULT: x:0, y:0, width:1281, height:341 */}
        <img
          src="/images/banner-generator/result-group-182.svg"
          alt="Result title"
          className="absolute"
          style={{
            left: '0em',
            top: '0em',
            width: '128.1em',
            height: '34.1em',
            zIndex: 1,
          }}
        />

        {/* Subtract элементы - декоративные */}
        {/* Subtract 1: x:0, y:1169.31, width:258.09, height:246.88 */}
        <img
          src="/images/banner-generator/result-subtract-1.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '116.93em',
            width: '25.81em',
            height: '24.69em',
          }}
        />

        {/* Subtract 2: x:0, y:1547, width:1280, height:691 */}
        <img
          src="/images/banner-generator/result-subtract-3.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '154.7em',
            width: '128em',
            height: '69.1em',
          }}
        />

        {/* Subtract 3: x:0, y:2383, width:1280, height:695 */}
        <img
          src="/images/banner-generator/result-subtract-2.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '238.3em',
            width: '128em',
            height: '69.5em',
          }}
        />

        {/* Subtract 4: x:871.77, y:67.46, width:408.23, height:608.95 */}
        <img
          src="/images/banner-generator/result-subtract-4.svg"
          alt=""
          className="absolute"
          style={{
            left: '87.18em',
            top: '6.75em',
            width: '40.82em',
            height: '60.9em',
          }}
        />

        {/* image 61 - фоновое изображение: x:0, y:2725, width:1280, height:638 */}
        <OptimizedImage
          src="/images/banner-generator/result-bg.png"
          alt="Result background"
          className="absolute"
          style={{
            left: '0em',
            top: '272.5em',
            width: '128em',
            height: '63.8em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 100vw, 1280px"
        />

        {/* Group 185 - RESULT badge: x:0, y:2479, width:431, height:372 */}
        <img
          src="/images/banner-generator/result-group-185.svg"
          alt="RESULT badge"
          className="absolute"
          style={{
            left: '0em',
            top: '247.9em',
            width: '43.1em',
            height: '37.2em',
          }}
        />

        {/* image 48: x:100, y:2026, width:1080, height:628 */}
        <OptimizedImage
          src="/images/banner-generator/result-image-1.png"
          alt="Result image 1"
          className="absolute"
          style={{
            left: '10em',
            top: '202.6em',
            width: '108em',
            height: '62.8em',
            objectFit: 'cover',
            borderRadius: '1.6em',
          }}
          sizes="(max-width: 768px) 100vw, 1080px"
        />

        {/* Group 184 - RESULT badge: x:0, y:1593, width:573, height:471 */}
        <img
          src="/images/banner-generator/result-group-184.svg"
          alt="RESULT badge"
          className="absolute"
          style={{
            left: '0em',
            top: '159.3em',
            width: '57.3em',
            height: '47.1em',
          }}
        />

        {/* image 47: x:100, y:1358, width:1080, height:628 */}
        <OptimizedImage
          src="/images/banner-generator/result-image-2.png"
          alt="Result image 2"
          className="absolute"
          style={{
            left: '10em',
            top: '135.8em',
            width: '108em',
            height: '62.8em',
            objectFit: 'cover',
            borderRadius: '1.6em',
          }}
          sizes="(max-width: 768px) 100vw, 1080px"
        />

        {/* Group 183 - RESULT badge: x:775, y:1122, width:505, height:471 */}
        <img
          src="/images/banner-generator/result-group-183.svg"
          alt="RESULT badge"
          className="absolute"
          style={{
            right: '0em',
            top: '112.2em',
            width: '50.5em',
            height: '47.1em',
          }}
        />

        {/* image 46: x:100, y:689, width:1080, height:629 */}
        <OptimizedImage
          src="/images/banner-generator/result-image-3-352e82.png"
          alt="Result image 3"
          className="absolute"
          style={{
            left: '10em',
            top: '68.9em',
            width: '108em',
            height: '62.9em',
            objectFit: 'cover',
            borderRadius: '1.6em',
          }}
          sizes="(max-width: 768px) 100vw, 1080px"
        />

        {/* Subtract - радиальные градиенты */}
        {/* Subtract 1: x:1210, y:1891, width:70, height:608 */}
        <img
          src="/images/banner-generator/result-subtract-green-1.svg"
          alt=""
          className="absolute"
          style={{
            right: '0em',
            top: '189.1em',
            width: '7em',
            height: '60.8em',
          }}
        />

        {/* Subtract 2: x:1216, y:662, width:64, height:381 */}
        <img
          src="/images/banner-generator/result-subtract-green-2.svg"
          alt=""
          className="absolute"
          style={{
            right: '0em',
            top: '66.2em',
            width: '6.4em',
            height: '38.1em',
          }}
        />

        {/* Subtract 3: x:0, y:780, width:53, height:353 */}
        <img
          src="/images/banner-generator/result-subtract-green-3.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '78em',
            width: '5.3em',
            height: '35.3em',
          }}
        />

        {/* Текстовые блоки с преимуществами */}
        {/* Flexibility: x:100, y:603, width:809, height:30 */}
        <p 
          className="absolute"
          style={{
            left: '3.5em',
            top: '25em',
            width: '80.9em',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#010230',
            margin: 0,
          }}
        >
          Flexibility: easily test and change visual concepts for different campaigns
        </p>

        {/* Time savings: x:674, y:541, width:506, height:30 */}
        <p 
          className="absolute"
          style={{
            left: '28.4em',
            top: '22.4em',
            width: '50.6em',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#010230',
            margin: 0,
          }}
        >
          Time savings: banners are generated instantly
        </p>

        {/* Cost reduction: x:100, y:407, width:844, height:30 */}
        <p 
          className="absolute"
          style={{
            left: '3.7em',
            top: '16.8em',
            width: 'auto',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#010230',
            margin: 0,
          }}
        >
          Cost reduction: no need to pay for Photoshop subscriptions or designer fees
        </p>

        {/* Rectangle 228 - градиентная линия: x:0, y:549, width:666, height:14 */}
        <img
          src="/images/banner-generator/result-rectangle-228.svg"
          alt=""
          className="absolute"
          style={{
            left: '0em',
            top: '54.9em',
            width: '66.6em',
            height: '1.4em',
          }}
        />

        {/* IMG_2339-removebg-preview: x:0, y:396, width:202, height:256 */}
        <OptimizedImage
          src="/images/banner-generator/result-person-1-65da35.png"
          alt="Result person 1"
          className="absolute"
          style={{
            left: '0em',
            top: '39.6em',
            width: '20.2em',
            height: '25.6em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 20.2em, 20.2em"
        />

        {/* Subtract - градиентная линия: x:952.03, y:415.19, width:327.97, height:14 */}
        <img
          src="/images/banner-generator/result-subtract-gradient-2.svg"
          alt=""
          className="absolute"
          style={{
            left: '95.2em',
            top: '41.52em',
            width: '32.8em',
            height: '1.4em',
          }}
        />

        {/* IMG_2338-removebg-preview: x:966, y:310, width:315, height:231 */}
        <OptimizedImage
          src="/images/banner-generator/result-person-2-645cd3.png"
          alt="Result person 2"
          className="absolute"
          style={{
            left: '96.6em',
            top: '31em',
            width: '31.5em',
            height: '23.1em',
            objectFit: 'cover',
          }}
          sizes="(max-width: 768px) 31.5em, 31.5em"
        />

        {/* Subtract - градиентная линия: x:917, y:611, width:363, height:14 */}
        <img
          src="/images/banner-generator/result-subtract-gradient.svg"
          alt=""
          className="absolute"
          style={{
            left: '91.7em',
            top: '61.1em',
            width: '36.3em',
            height: '1.4em',
          }}
        />

        {/* Subtract - размытый градиент: x:967.05, y:3295.71, width:312.94, height:213.3 */}
        <img
          src="/images/banner-generator/result-subtract-5.svg"
          alt=""
          className="absolute"
          style={{
            left: '96.71em',
            top: '329.57em',
            width: '31.29em',
            height: '21.33em',
            filter: 'blur(493.34px)',
            opacity: 0.6,
          }}
        />

        {/* Финальная цитата: x:80, y:3379, width:1115, height:30 */}
        <p 
          className="absolute"
          style={{
            left: '2.5em',
            top: '141.9em',
            width: 'auto',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#010230',
            margin: 0,
            textAlign: 'center',
          }}
        >
          The tool became a reliable marketing assistant, enabling faster and more efficient campaign launches
        </p>
      </div>

    </div>
  );
};

export default BannerGeneratorCase;
