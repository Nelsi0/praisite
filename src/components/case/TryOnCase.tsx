import React from 'react';
import { useIsMobile } from '../../hooks/use-mobile';

const TryOnCase: React.FC = () => {
  // baseScale для макета 1280px: (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';
  const isMobile = useIsMobile();

  return (
    <div 
      className="w-full bg-[#BAF269] overflow-hidden" 
      style={{ 
        fontSize: baseScale, 
        width: '100%', 
        height: isMobile ? '1210em' : '953em',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
        pointerEvents: 'auto'
      }}
      onDragStart={(e) => e.preventDefault()}
      onSelectStart={(e) => e.preventDefault()}
    >
      
      {/* ========== ПЕРВЫЙ ЭКРАН ========== */}
      {/* Секция first screen: x:0, y:0, width:1280, height:1391 */}
      <div 
        className="relative mx-auto try-on-container-first"
        style={{
          width: '100%',
          maxWidth: '128em',
          aspectRatio: isMobile ? '1280 / 2380' : '1280 / 1430',
        //   minHeight: '100vh',
        //   backgroundColor: '#BAF269',
          zIndex:1,
        }}
      >
        {/* Group 158 - фоновое изображение: x:0, y:0, width:1280, height:1208 */}
        <img
          src={isMobile ? "/images/try-on/ad1.png" : "/images/try-on/first-screen-group-158.png"}
          alt="Try-On first screen background"
          className="absolute try-on-first-bg"
          style={{
            left: '0em',
            top: '0em',
            width: '128em',
            height: isMobile ? '238.34em' : '143.126em',
            objectFit: 'cover',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/try-on/first-screen-adobe-express-c6e2c8.png';
          }}
        />

        {/* изображение 1: x:1025, y:40, width:215, height:215 */}
        <img
          src="/images/try-on/first-screen-image-1.png"
          alt="Try-On"
          className="absolute try-on-first-image"
          style={{
            left: '102.5em',
            top: '4em',
            width: isMobile ? '14em' : '21.5em',
            height: isMobile ? '14em' : '21.5em',
            objectFit: 'cover',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 139 - текстовая группа: x:193, y:1048, width:895, height:114 */}
        <div className="absolute try-on-first-text" style={{
          left: '19.3em',
          top: isMobile ? '155em' : '107em',
          width: '89.5em',
          height: isMobile ? '37.4em' : '11.4em',
        }}>
          {/* Line 3: x:-0.0, y:0, width:0, height:114 */}
          <div className="absolute" style={{
            left: isMobile ? '3em' : '0em',
            top: '0em',
            width: '0px',
            height: isMobile ? '37.4em' : '11.4em',
            borderLeft: '2px solid #010230',
          }} />

          {/* TEXT: x:16, y:12, width:879, height:90 */}
          <p className="absolute" style={{
            left: '1.6em',
            top: '0.5em',
            width: isMobile ? '17em' : '37em',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 600,
            fontSize: isMobile ? '4.5em' : '2.4em',
            lineHeight: '1.25em',
            letterSpacing: '0.02em',
            color: '#000000',
            margin: 0,
          }}>
            Our Try-On website automatically fits garments onto AI models, generates multiple poses, and offers customizable backgrounds-delivering fast, cost-effective visuals for catalogs and ads
          </p>
        </div>
      </div>

      {/* ========== СЕКЦИЯ CLIENT'S TASK ========== */}
      {/* Секция Client's Task: x:0, y:1142, width:1280.12, height:2122 */}
      <div 
        className="relative mx-auto try-on-container-client-task"
        style={{
          width: '100%',
          maxWidth: '128.01em',
          aspectRatio: '1280.12 / 2122',
          backgroundColor: '#BAF269',
        }}
      >
        {/* Group 131: x:0, y:0, width:1280, height:1227 */}
        {isMobile ? (
          <img
            src="/images/try-on/ad2.png"
            alt="Client task mobile"
            className="absolute try-on-client-task-main"
            style={{
              left: '0em',
              top: '0em',
              width: '128em',
              height: 'auto',
              objectFit: 'cover',
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="absolute try-on-client-task-main" style={{
            left: '0em',
            top: '0em',
            width: '128em',
            height: '94.7em',
          }}>
            {/* Vector: x:0, y:0, width:1280, height:354.87 */}
            <svg 
              className="absolute" 
              style={{
                left: '0em',
                top: '-27em',
                width: '128em',
                height: '35.49em',
              }}
              width="1280" 
              height="355" 
              viewBox="0 0 1280 355" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M1007.66 27.1278C1032.99 3.74798 1068.98 -3.29562 1104.65 1.3505C1140.33 5.9969 1175.77 22.341 1200.07 45.8436C1226.9 71.7943 1253.5 108.246 1280 149.371V151.219C1253.25 109.601 1226.42 72.7234 1199.37 46.5624C1175.24 23.2226 1140 6.96293 1104.52 2.34171C1069.04 -2.27961 1033.38 4.74516 1008.34 27.8632C983.256 51.0166 975.253 76.0547 967.257 99.3104C959.261 122.564 951.261 144.065 926.071 159.796C900.855 175.543 876.026 172.553 851.455 161.844C826.929 151.154 802.531 132.707 778.2 117.473C753.919 102.268 712.983 92.4445 671.488 91.2596C629.987 90.0747 588.071 97.5346 561.784 116.756C529.256 140.541 504.393 142.399 481.435 141.915C458.495 141.431 437.62 138.641 412.765 152.945C406.605 156.49 400.585 162.81 394.671 171.135C388.761 179.453 382.983 189.737 377.292 201.165C365.907 224.027 354.909 251.396 343.937 276.686C332.976 301.948 322.032 325.154 310.771 339.588C305.142 346.802 299.385 351.89 293.448 353.909C287.464 355.944 281.373 354.838 275.187 349.843C262.972 339.98 250.223 323.052 237.217 303.18C224.206 283.3 210.898 260.408 197.587 238.601C184.267 216.782 170.941 196.044 157.875 180.419C151.343 172.607 144.887 166.087 138.542 161.352C132.195 156.616 125.986 153.686 119.944 153.009C107.569 151.621 95.085 149.363 82.3906 148.525C69.725 147.69 56.9414 148.28 44.0928 152.577C29.4902 157.461 14.7536 167.153 0 185.081V183.515C14.5923 166.062 29.2151 156.498 43.7754 151.629C56.7915 147.276 69.7178 146.688 82.457 147.528C95.1674 148.367 107.784 150.639 120.056 152.015C126.336 152.719 132.711 155.753 139.14 160.55C145.57 165.348 152.083 171.931 158.643 179.776C171.761 195.465 185.12 216.26 198.439 238.08C211.767 259.913 225.055 282.769 238.054 302.631C251.058 322.5 263.734 339.309 275.814 349.064C281.775 353.877 287.514 354.871 293.127 352.962C298.787 351.036 304.395 346.134 309.982 338.973C321.153 324.655 332.05 301.569 343.019 276.289C353.975 251.037 364.996 223.613 376.396 200.72C382.098 189.27 387.903 178.934 393.855 170.556C399.803 162.183 405.924 155.728 412.266 152.078C437.415 137.605 458.615 140.433 481.455 140.915C504.276 141.396 528.898 139.563 561.193 115.948C587.746 96.5325 629.933 89.0722 671.518 90.2596C713.107 91.4473 754.241 101.29 778.73 116.625C803.174 131.93 827.418 150.276 851.854 160.927C876.247 171.558 900.702 174.46 925.542 158.948C950.409 143.419 958.318 122.231 966.311 98.9862C974.303 75.7434 982.371 50.4725 1007.66 27.1278Z" fill="#010230"/>
            </svg>

            {/* Vector: x:985, y:492, width:295, height:205 */}
            <svg 
              className="absolute" 
              style={{
                left: '98.5em',
                top: '25.2em',
                width: '29.5em',
                height: '20.5em',
              }}
              width="295" 
              height="205" 
              viewBox="0 0 295 205" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M114.364 2.21368C118.191 0.000266988 121.754 -0.642866 124.933 0.69264C128.08 2.01525 130.717 5.22712 132.977 9.77193C135.245 14.3316 137.175 20.3183 138.863 27.3201C142.24 41.3256 144.671 59.4917 146.866 78.6579C149.064 97.8382 151.026 118.019 153.463 136.102C155.903 154.193 158.813 170.123 162.888 180.801C166.962 191.471 172.16 196.8 178.058 198.572C183.978 200.349 190.767 198.599 198.135 194.717C205.493 190.84 213.335 184.889 221.32 178.418C229.289 171.959 237.41 164.975 245.271 159.09C253.199 153.156 259.749 151.354 265.792 151.391C271.786 151.427 277.283 153.287 282.97 154.577C286.759 155.436 290.679 156.059 295 155.789V156.792C290.574 157.061 286.573 156.422 282.749 155.554C276.93 154.234 271.635 152.429 265.786 152.393C259.987 152.357 253.646 154.073 245.87 159.892C238.028 165.762 229.953 172.71 221.95 179.196C213.962 185.669 206.053 191.676 198.601 195.603C191.157 199.524 184.071 201.423 177.77 199.53C171.448 197.631 166.08 191.968 161.954 181.159C157.831 170.36 154.91 154.325 152.472 136.237C150.032 118.141 148.067 97.926 145.872 78.7714C143.677 59.6031 141.251 41.4927 137.89 27.5539C136.209 20.5837 134.301 14.6804 132.082 10.218C129.855 5.74103 127.356 2.79745 124.546 1.61602C121.765 0.448025 118.544 0.951921 114.864 3.08033C111.182 5.21048 107.111 8.93043 102.704 14.0504C93.8926 24.2865 83.8305 40.0037 72.9271 59.4009C51.1242 98.1885 26.0199 151.582 0.904883 205L0 204.572C25.1093 151.167 50.2307 97.7362 72.0555 58.9099C82.9655 39.5007 93.0668 23.7126 101.946 13.398C106.384 8.24299 110.541 4.42568 114.364 2.21368Z" fill="#010230"/>
            </svg>

            {/* изображение 3: x:0, y:243, width:1280, height:889 */}
            <img
              src="/images/try-on/client-task-image-3.png"
              alt="Client task main image"
              className="absolute try-on-client-task-main-img"
              style={{
                left: '0em',
                top: '0em',
                width: '128em',
                height: '88.9em',
                objectFit: 'cover',
                zIndex: 1,
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />

            {/* Group 159: x:374, y:640, width:589, height:234 */}
            <div className="absolute try-on-client-task-main-text" style={{
              left: '35em',
              top: '40em',
              width: '58.9em',
              height: '23.4em',
            }}>
              {/* Line 4: x:0, y:0, width:0, height:234 */}
              <div className="absolute" style={{
                left: '0em',
                top: '0em',
                width: '0px',
                height: '23.4em',
                borderLeft: '2px solid #000330',
              }} />

              {/* TEXT: x:12, y:12, width:577, height:210 */}
              <p className="absolute" style={{
                left: '1em',
                top: '0.5em',
                width: '23.9em',
                height: 'auto',
                fontFamily: 'Bai Jamjuree',
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#000000',
                margin: 0,
              }}>
                The client wanted a website that could quickly and realistically try on one or multiple clothing items on AI-generated models. The solution needed to generate different poses and allow customizable backgrounds, helping to speed up catalog production and launch ad campaigns without the need for expensive photo shoots.
              </p>
            </div>

            {/* изображение 4: x:0, y:915, width:250, height:312 */}
            <img
              src="/images/try-on/client-task-image-4.png"
              alt="Client task image 4"
              className="absolute try-on-client-task-img-4"
              style={{
                left: '0em',
                top: '66.5em',
                width: '25em',
                height: '31.2em',
                objectFit: 'cover',
                zIndex: 1,
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        )}

        {/* Client's Task : x:466, y:146, width:349, height:57 */}
        <h2 className="absolute try-on-client-task-title" style={{
          left: isMobile ? '2.5em' : '11.85em',
          top: isMobile ? '-1.7em' : '-3em',
          width: 'auto',
          height: 'auto',
          fontFamily: 'Michroma',
          fontWeight: 400,
          fontSize: isMobile ? '10em' : '4em',
          lineHeight: '1.421875em',
          color: '#000000',
          margin: 0,
          zIndex:1,
        }}>
          Client's Task :
        </h2>

        {/* Generated Image: x:63, y:989, width:1152.81, height:1133 */}
        <img
          src="/images/try-on/client-task-main-2ce3b1.png"
          alt="Client task background"
          className="absolute try-on-client-task-bg"
          style={{
            left: '6em',
            top: '75em',
            width: '115.28em',
            height: '113.3em',
            objectFit: 'cover',
            zIndex: 0,
            display: isMobile ? 'none' : 'block',
          }}
        />

        {/* Group 141: x:80, y:1236, width:371, height:467 */}
        <img
          src="/images/try-on/client-task-group-141.png"
          alt="Client task decorative 1"
          className="absolute try-on-client-task-decor-1"
          style={{
            left: '4em',
            top: '99.6em',
            width: '41em',
            height: '46.7em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 142: x:478, y:1222.19, width:324, height:372.81 */}
        <img
          src="/images/try-on/client-task-group-142.png"
          alt="Client task decorative 2"
          className="absolute try-on-client-task-decor-2"
          style={{
            left: '49.2em',
            top: '98em',
            width: '34.4em',
            height: '37.28em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 143: x:829, y:1288.42, width:371, height:414.58 */}
        <img
          src="/images/try-on/client-task-group-143.png"
          alt="Client task decorative 3"
          className="absolute try-on-client-task-decor-3"
          style={{
            left: '84.9em',
            top: '104.85em',
            width: '42.1em',
            height: '41.46em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Subtract (Before us): x:0, y:1098.04, width:1280.12, height:249.41 */}
        <img
          src="/images/try-on/Subtract.png"
          alt="Before us"
          className="absolute try-on-client-task-before-us"
          style={{
            left: '0em',
            top: '86em',
            width: '128.01em',
            height: '24.94em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
        />

        {/* Group 140: x:80, y:1772, width:1120, height:144 */}
        <div className="absolute try-on-client-task-text-group" style={{
          left: '6.9em',
          top: '154em',
          width: '112em',
          height: '14.4em',
          display: isMobile ? 'none' : 'block',
        }}>
          {/* Line 4: x:0, y:-0.0, width:0.83, height:144 */}
          <div className="absolute" style={{
            left: '0em',
            top: '0em',
            width: '0.083em',
            height: '14.4em',
            backgroundColor: '#010230',
          }} />

          {/* TEXT: x:21, y:12, width:1099, height:120 */}
          <p className="absolute" style={{
            left: '1em',
            top: '0.5em',
            width: '47em',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 600,
            fontSize: '2.4em',
            lineHeight: '1.25em',
            color: '#000330',
            margin: 0,
          }}>
            Previously, the process required organizing professional photo sessions with models, changing backgrounds, retouching images, and shooting multiple poses. This was costly, time-consuming, and limited how quickly the client could refresh their catalog or adapt visuals for marketing campaigns.
          </p>
        </div>

        {/* Subtract: x:944.95, y:1877.95, width:335.05, height:244.05 */}
        <svg 
          className="absolute try-on-client-task-subtract-1" 
          style={{
            left: '94.5em',
            top: '163.8em',
            width: '33.5em',
            height: '24.4em',
          }}
          width="336" 
          height="245" 
          viewBox="0 0 336 245" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M335.048 1.16602C319.17 10.6826 303.793 21.2293 284.108 25.2725C273.079 27.5383 260.662 27.7677 248.851 28.7246C236.997 29.6849 225.731 31.3769 216.813 36.5146C207.906 41.6464 201.28 50.2546 195.689 60.5234C190.097 70.7952 185.573 82.6638 180.829 94.2891C176.092 105.898 171.142 117.245 165.007 126.843C158.87 136.443 151.526 144.327 141.986 148.975C132.461 153.615 120.798 155.002 108.784 155.733C96.7337 156.467 84.3452 156.543 73.209 158.519C50.9998 162.46 33.8648 173.961 21.7217 192.955C12.7977 206.915 6.56574 224.922 1.04102 244.051H0C5.55368 224.787 11.84 206.556 20.8789 192.416C33.1717 173.188 50.5484 161.525 73.0342 157.534C84.2459 155.545 96.7527 155.464 108.724 154.735C120.732 154.004 132.218 152.622 141.549 148.076C150.865 143.538 158.084 135.816 164.164 126.305C170.246 116.79 175.168 105.518 179.904 93.9121C184.634 82.3225 189.185 70.3797 194.812 60.0449C200.44 49.7075 207.176 40.9137 216.314 35.6484C225.443 30.3894 236.909 28.6884 248.771 27.7275C260.674 26.7633 272.957 26.5424 283.907 24.293C303.624 20.2431 318.914 9.6346 335.048 0V1.16602Z" fill="#010230"/>
        </svg>

        {/* Subtract: x:0, y:1946, width:359.64, height:176 */}
        <svg 
          className="absolute try-on-client-task-subtract-2" 
          style={{
            left: '0em',
            top: '170.6em',
            width: '36em',
            height: '17.6em',
          }}
          width="360" 
          height="176" 
          viewBox="0 0 360 176" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M2.08008 0.248047C37.9024 4.70552 69.1086 17.3984 87.1592 46.2354C104.188 73.439 133.842 86.5147 166.218 94.0518C182.4 97.8189 199.238 100.197 215.485 102.271C231.723 104.342 247.385 106.112 261.173 108.66C288.763 113.76 312.155 122.727 330.018 136.809C342.988 147.034 353.029 159.946 359.643 176H358.56C352.008 160.278 342.128 147.629 329.398 137.594C311.706 123.646 288.484 114.724 260.991 109.643C247.239 107.101 231.62 105.338 215.358 103.263C199.107 101.189 182.226 98.8048 165.991 95.0254C133.532 87.469 103.552 74.3087 86.3105 46.7646C68.4898 18.2954 37.6425 5.68171 1.95703 1.24121C1.30638 1.16025 0.653748 1.0824 0 1.00684V0C0.694977 0.0799759 1.38856 0.162 2.08008 0.248047Z" fill="#010230"/>
        </svg>

        {/* изображение 5: x:38, y:1943, width:190, height:139 */}
        <img
          src="/images/try-on/client-task-image-5.png"
          alt="Client task image 5"
          className="absolute try-on-client-task-img-5"
          style={{
            left: '3.8em',
            top: '171.3em',
            width: '19em',
            height: '13.9em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* ========== СЕКЦИЯ OUR SOLUTION ========== */}
      {/* Секция Our solution: x:0, y:3264, width:1280, height:724 */}
      <div 
        className="relative mx-auto try-on-container-our-solution"
        style={{
          bottom: isMobile ? '14em' : '24em',
          width: '100%',
          maxWidth: '128em',
          aspectRatio: isMobile ? '1280 / 1703' : '1280 / 724',
          backgroundColor: '#BAF269',
        }}
      >
        {/* Group 138: x:0, y:0, width:1280, height:723 */}
        <div className="absolute try-on-our-solution-inner" style={{
          left: '0em',
          top: '0em',
          width: '128em',
          height: '72.3em',
        }}>
          {isMobile ? (
            <img
              src="/images/try-on/ad3.png"
              alt="Our solution mobile"
              className="absolute"
              style={{
                left: '0em',
                top: '0em',
                width: '128em',
                height: 'auto',
                objectFit: 'cover',
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <>
              {/* Rectangle 174: x:0, y:0, width:1280, height:100 */}
              <div className="absolute" style={{
                left: '0em',
                top: '0em',
                width: '128em',
                height: '10em',
                backgroundColor: '#010230',
              }} />

              {/* Vector 31: x:424, y:88, width:459, height:635 */}
              <div className="absolute try-on-our-solution-vector" style={{
                left: '42.4em',
                top: '8.8em',
                width: '45.9em',
                height: '63.5em',
                backgroundColor: '#010230',
              }} />
            </>
          )}

          {/* Our Solution : x:467, y:21, width:347, height:57 */}
          <h2 className="absolute try-on-our-solution-title" style={{
            left: isMobile ? '3.5em' : '11.6em',
            top: '0.6em',
            width: 'auto',
            height: 'auto',
            fontFamily: 'Michroma',
            fontWeight: 400,
            fontSize: isMobile ? '8em' : '4em',
            lineHeight: '1.421875em',
            letterSpacing: '0.02em',
            color: '#F1FFFF',
            margin: 0,
          }}>
            Our Solution :
          </h2>

          {/* We developed a Try-On website that:: x:477, y:127, width:353, height:60 */}
          <h3 className="absolute try-on-our-solution-subtitle" style={{
            left: isMobile ? '7em' : '20em',
            top: isMobile ? '3.5em' : '4.7em',
            width: '14em',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: isMobile ? '5.4em' : '2.4em',
            lineHeight: '1.25em',
            color: '#F1FFFF',
            margin: 0,
          }}>
            {isMobile ? 'With Try-On you can:' : 'We developed a Try-On website that:'}
          </h3>

          {/* Текст с пунктами: x:459, y:211, width:389, height:480 */}
          <div className="absolute try-on-our-solution-text" style={{
            left: isMobile ? '1em' : '19em',
            top: isMobile ? '6.5em' : '8.5em',
            width: '15.9em',
            height: 'auto',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: isMobile ? '7.4em' : '2.4em',
            lineHeight: '1.25em',
            color: '#F1FFFF',
          }}>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {isMobile ? (
                <>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Automatic clothing adjustment for the AI ​​model.</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Natural poses.</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Customizable backgrounds.</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>High quality.</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Batch processing of visuals.</p>
                  </li>
                </>
              ) : (
                <>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Uploads clothing items and automatically fits them onto AI models</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Generates multiple natural poses for each model</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Offers customizable backgrounds — from studio-style to lifestyle and outdoor scenes</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Delivers high-quality renders ready for product cards and advertising posts</p>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5em' }}>
                    <span style={{ flexShrink: 0, minWidth: '0.5em' }}>•</span>
                    <p style={{ flex: 1, margin: 0 }}>Supports batch processing, allowing the creation of hundreds of visuals quickly for catalogs and A/B testing</p>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Group 144: x:0, y:39, width:445, height:682 */}
        <img
          src="/images/try-on/our-solution-group-144.png"
          alt="Our solution decorative 1"
          className="absolute try-on-our-solution-decor-1"
          style={{
            left: '0em',
            top: '-2.7em',
            width: '49.062em',
            height: '75.191em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 145: x:883, y:41, width:397, height:683 */}
        <img
          src="/images/try-on/our-solution-group-145.png"
          alt="Our solution decorative 2"
          className="absolute try-on-our-solution-decor-2"
          style={{
            left: '88.3em',
            top: '2.1em',
            width: '39.7em',
            height: '69.191em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* ========== СЕКЦИЯ RESULT ========== */}
      {/* Секция Result: x:-1, y:3971, width:1282, height:1628 */}
      <div 
        className="relative mx-auto try-on-container-result"
        style={{
          width: '100%',
          bottom: '24.02em',
          maxWidth: '128.2em',
          aspectRatio: '1282 / 1628',
          backgroundColor: '#BAF269',
        }}
      >
        {/* Group 146: x:1, y:0, width:1281, height:977 */}
        <img
          src="/images/try-on/listva.png"
          alt="Result title group"
          className="absolute try-on-result-title-group"
          style={{
            left: '0em',
            top: '-1.3em',
            width: '128.1em',
            height: '97.7em',
            objectFit: 'cover',
            display: isMobile ? 'none' : 'block',
          }}
        />

        {/* Group 147: x:0, y:146.95, width:1281, height:1481.05 */}
        <div className="absolute try-on-result-content" style={{
          left: '0em',
          top: isMobile ? '-81.3em' : '14.7em',
          width: '128.1em',
          height: '148.1em',
        }}>
          {/* изображение 8: x:1, y:830.05, width:1280, height:651 */}
          <img
            src={isMobile ? "/images/try-on/ad4.png" : "/images/try-on/result-image-8.png"}
            alt="Result background"
            className="absolute try-on-result-bg"
            style={{
              top: isMobile ? '39.8em' : '75em',
              width: '128em',
              height: isMobile ? '227.6em' : '71.6em',
              objectFit: 'cover',
              zIndex: isMobile ? 1 : undefined,
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />

          {/* Subtract: x:1, y:0, width:582.26, height:690.67 */}
          <svg 
            className="absolute" 
            style={{
              left: '0.1em',
              top: '0em',
              width: '58.23em',
              height: '69.07em',
            }}
            width="583" 
            height="691" 
            viewBox="0 0 583 691" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 463.579C9.19768 479.092 20.3074 493.351 28.0273 502.43C33.3951 508.743 41.5984 516.808 50.6113 526.443C59.6072 536.06 69.3726 547.203 77.792 559.605C94.6278 584.406 106.129 614.313 95.2715 647.165C91.7069 657.949 82.5607 666.109 70.5889 672.341C58.6116 678.575 43.738 682.917 28.5957 686.035C18.9591 688.019 9.20291 689.508 0 690.674V689.667C9.14751 688.505 18.8324 687.024 28.3945 685.055C43.497 681.946 58.2678 677.627 70.127 671.454C81.9916 665.278 90.8747 657.282 94.3223 646.851C105.04 614.425 93.7202 584.851 76.9639 560.168C68.5872 547.828 58.8629 536.728 49.8809 527.126C40.916 517.542 32.6508 509.411 27.2656 503.078C19.7708 494.263 9.06703 480.55 0 465.521V463.579Z" fill="white"/>
            <path d="M0 215.646C10.5725 216.802 21.8051 218.162 33.3428 219.856C66.7559 224.764 102.836 232.471 133.153 246.086C163.468 259.699 188.093 279.25 198.471 307.883C205.999 328.656 206.699 346.373 203.134 361.33C199.569 376.284 191.751 388.443 182.301 398.119C163.416 417.455 137.973 426.914 126.722 428.986C92.1891 435.347 70.1223 420.545 51.7207 406.897C42.5027 400.061 34.2577 393.559 25.7988 390.058C17.7143 386.712 9.45609 386.12 0 390.689V389.584C9.56255 385.102 17.9882 385.743 26.1807 389.133C34.7841 392.694 43.1536 399.298 52.3164 406.093C70.6773 419.711 92.4437 434.283 126.541 428.003C137.629 425.96 162.87 416.582 181.585 397.421C190.935 387.847 198.646 375.842 202.16 361.096C205.674 346.354 205.001 328.836 197.53 308.223C187.283 279.952 162.939 260.557 132.744 246.998C102.552 233.44 66.5779 225.748 33.1963 220.845C21.6997 219.157 10.5223 217.804 0 216.652V215.646Z" fill="white"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M316.019 0.00945797C318.121 0.0916731 321.273 0.712397 325.285 1.7702C333.325 3.89012 344.963 7.81048 358.892 12.9118C386.755 23.1169 423.84 38.0687 459.755 52.8561C462.786 54.1041 465.808 55.3536 468.816 56.5964C500.955 64.7851 537.458 78.6341 578.236 100.402C579.524 101.09 580.48 101.625 581.114 102.018C581.429 102.213 581.678 102.381 581.853 102.519C581.938 102.587 582.022 102.661 582.088 102.737C582.121 102.775 582.161 102.825 582.194 102.887C582.225 102.946 582.269 103.052 582.264 103.187C582.257 103.345 582.184 103.484 582.071 103.58C581.975 103.661 581.871 103.693 581.811 103.706C581.691 103.732 581.568 103.723 581.479 103.714C581.287 103.692 581.031 103.633 580.732 103.55C580.125 103.382 579.24 103.088 578.106 102.679C573.566 101.045 564.841 97.5288 553.243 92.7516C541.641 87.9728 527.151 81.9256 511.074 75.2263C497.729 69.6652 483.288 63.6573 468.496 57.5466C418.095 44.7159 378.512 45.8565 350.081 52.1589C326.81 57.3176 311.023 65.93 302.878 73.154C300.843 74.9587 299.294 76.6698 298.226 78.2087C297.152 79.7542 296.586 81.0944 296.466 82.1638C296.349 83.2079 296.655 83.9723 297.328 84.487C298.034 85.0267 299.224 85.3524 300.985 85.2985L301.017 86.2985C299.151 86.3556 297.691 86.0214 296.722 85.2809C295.72 84.5152 295.323 83.3787 295.472 82.0524C295.617 80.7515 296.284 79.2518 297.404 77.6384C298.53 76.0179 300.138 74.2493 302.215 72.4069C310.518 65.0423 326.473 56.3686 349.864 51.1833C377.251 45.1124 414.849 43.8181 462.357 55.0124C461.364 54.6029 460.37 54.1908 459.375 53.7809C423.461 38.9936 386.391 24.048 358.548 13.8503C344.624 8.75037 333.021 4.84423 325.029 2.737C321.025 1.68129 317.964 1.08708 315.979 1.00946C314.973 0.970113 314.325 1.06893 313.975 1.24286C313.812 1.32353 313.746 1.4042 313.717 1.46551C313.688 1.5265 313.666 1.63006 313.709 1.81219C313.814 2.26033 313.666 2.68546 313.404 3.05145C313.146 3.41209 312.749 3.75922 312.255 4.09735C311.264 4.77562 309.762 5.49644 307.814 6.26239C303.911 7.7978 298.098 9.55687 290.682 11.5212C275.842 15.4516 254.511 20.2241 229.036 25.6979C178.077 36.6475 110.504 50.4082 44.9697 65.8659C29.7913 69.4461 14.7241 73.1185 0 76.8659V75.8347C14.6546 72.1068 29.6442 68.454 44.7402 64.8932C110.288 49.4325 177.881 35.6668 228.826 24.7204C254.303 19.2462 275.611 14.4789 290.425 10.5554C297.834 8.59281 303.601 6.84494 307.448 5.33172C309.376 4.57336 310.794 3.88456 311.69 3.27118C312.14 2.9638 312.429 2.69464 312.591 2.46942C312.748 2.24965 312.753 2.11761 312.735 2.04071C312.655 1.69871 312.664 1.3533 312.813 1.03778C312.963 0.722638 313.223 0.498666 313.529 0.346372C314.118 0.0543421 314.982 -0.0310364 316.019 0.00945797ZM475.8 59.4831C488.168 64.604 500.203 69.6141 511.459 74.3044C527.537 81.0042 542.025 87.049 553.625 91.8268C565.228 96.6061 573.93 100.113 578.444 101.738C578.603 101.795 578.757 101.85 578.904 101.902C578.561 101.713 578.182 101.505 577.766 101.283C540.082 81.1667 506.07 67.8324 475.8 59.4831Z" fill="white"/>
          </svg>

          {/* Group 148: x:71, y:956.05, width:1120, height:467 */}
          <div className="absolute try-on-result-benefits" style={{
            left: '7.1em',
            top: '95.6em',
            width: '112em',
            height: '46.7em',
          }}>
            {/* Group 160: x:0, y:84, width:301, height:90 */}
            <div className="absolute" style={{
              left: '0em',
              top: '8.4em',
              width: '30.1em',
              height: '9em',
            }}>
              {/* Ellipse 40: x:0, y:33, width:24, height:24 */}
              <div className="absolute" style={{
                left: '0em',
                top: '3.3em',
                width: '2.4em',
                height: '2.4em',
                borderRadius: '50%',
                backgroundColor: '#010230',
              }} />
              {/* TEXT: x:36, y:0, width:265, height:90 */}
              <p style={{
                left: '1.6em',
                top: '0em',
                width: '13.5em',
                height: 'auto',
                fontFamily: 'Bai Jamjuree',
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#000000',
                margin: 0,
                position: 'absolute',
              }}>
                Faster launch of new collections and ad campaigns
              </p>
            </div>

            {/* Group 161: x:749, y:377, width:355, height:90 */}
            <div className="absolute" style={{
              left: '74.9em',
              top: '37.7em',
              width: '35.5em',
              height: '9em',
            }}>
              {/* Ellipse 41: x:0, y:33, width:24, height:24 */}
              <div className="absolute" style={{
                left: '0em',
                top: '3.3em',
                width: '2.4em',
                height: '2.4em',
                borderRadius: '50%',
                backgroundColor: '#010230',
              }} />
              {/* TEXT: x:36, y:0, width:319, height:90 */}
              <p style={{
                left: '1.6em',
                top: '0em',
                width: '13.6em',
                height: 'auto',
                fontFamily: 'Bai Jamjuree',
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#000000',
                margin: 0,
                position: 'absolute',
              }}>
                Greater flexibility in content creation with unlimited poses and backgrounds
              </p>
            </div>

            {/* Group 163: x:811, y:0, width:309, height:150 */}
            <div className="absolute" style={{
              left: '81.1em',
              top: '0em',
              width: '30.9em',
              height: '15em',
            }}>
              {/* Ellipse 42: x:0, y:63, width:24, height:24 */}
              <div className="absolute" style={{
                left: '0em',
                top: '6.3em',
                width: '2.4em',
                height: '2.4em',
                borderRadius: '50%',
                backgroundColor: '#010230',
              }} />
              {/* TEXT: x:36, y:0, width:273, height:150 */}
              <p style={{
                left: '1.6em',
                top: '0em',
                width: '12.3em',
                height: 'auto',
                fontFamily: 'Bai Jamjuree',
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#000000',
                margin: 0,
                position: 'absolute',
              }}>
                Scalable production of marketing visuals, enabling quick testing of concepts and higher conversion rates
              </p>
            </div>

            {/* Group 162: x:0, y:330, width:265, height:90 */}
            <div className="absolute" style={{
              left: '0em',
              top: '33em',
              width: '26.5em',
              height: '9em',
            }}>
              {/* Ellipse 43: x:0, y:33, width:24, height:24 */}
              <div className="absolute" style={{
                left: '0em',
                top: '3.3em',
                width: '2.4em',
                height: '2.4em',
                borderRadius: '50%',
                backgroundColor: '#010230',
              }} />
              {/* TEXT: x:36, y:0, width:229, height:90 */}
              <p style={{
                left: '1.6em',
                top: '0em',
                width: '10.9em',
                height: 'auto',
                fontFamily: 'Bai Jamjuree',
                fontWeight: 400,
                fontSize: '2.4em',
                lineHeight: '1.25em',
                color: '#000000',
                margin: 0,
                position: 'absolute',
              }}>
                Significantly reduce costs and time for photo shoots
              </p>
            </div>
          </div>

          {/* изображение 9: x:234, y:14, width:780, height:521 */}
          <img
            src="/images/try-on/result-image-9-4f6ffe.png"
            alt="Result image 9"
            className="absolute try-on-result-img-9"
            style={{
              left: '25em',
              bottom: '111em',
              width: '78em',
              height: '52.1em',
              objectFit: 'cover',
              display: isMobile ? 'none' : 'block',
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />

          {/* изображение 7: x:1, y:48, width:279, height:317 */}
          <img
            src="/images/try-on/result-image-7.png"
            alt="Result image 7"
            className="absolute try-on-result-img-7"
            style={{
              left: '0',
              top: '-10.2em',
              width: '27.9em',
              height: '31.7em',
              objectFit: 'cover',
              display: isMobile ? 'none' : 'block',
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      </div>

      {/* ========== СЕКЦИЯ POKAZ ========== */}
      {/* Секция Pokaz: x:-1, y:5639, width:1281, height:2047.08 */}
      <div 
        className="relative mx-auto try-on-container-pokaz"
        style={{
          bottom: isMobile ? '3.4em' : '20em',
          width: '100%',
          maxWidth: '128.1em',
          aspectRatio: '1281 / 2047.08',
          backgroundColor: '#BAF269',
          overflow: 'visible',
        }}
      >
        {/* Group 151: x:1, y:0, width:1280, height:1400.37 */}
        <img
          src={isMobile ? "/images/try-on/ad5.png" : "/images/try-on/pokaz-group-151.png"}
          alt="Pokaz background"
          className="absolute try-on-pokaz-bg"
          style={{
            top: '0em',
            width: '128em',
            height: '140.04em',
            objectFit: 'cover',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 152: x:1, y:1117, width:1280, height:67 */}
        <div className="absolute try-on-pokaz-labels" style={{
          left: '0.1em',
          top: isMobile ? '143.7em' : '111.7em',
          width: '128em',
          height: '6.7em',
        }}>
          {/* Background image: x:0, y:0, width:1280, height:67 */}
          <img
            src="/images/try-on/sourceback.png"
            alt="Source background"
            className="absolute"
            style={{
              left: '0em',
              top: '0em',
              width: '128em',
              height: '6.7em',
              objectFit: 'cover',
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />

          {/* Source material:: x:436, y:0, width:409, height:57 */}
          <span className="absolute" style={{
            left: '10.87em',
            top: '0em',
            width: isMobile ? '11.3em' : '10.3em',
            height: 'auto',
            fontFamily: 'Michroma',
            fontWeight: 400,
            fontSize: '4em',
            lineHeight: '1.421875em',
            color: '#000000',
          }}>
            Source material:
          </span>

          {/* Result:: x:551, y:1833 (относительно Pokaz, но это в другом месте) */}
        </div>

        {/* Group 153: x:69, y:1224, width:1143, height:529 */}
        <img
          src="/images/try-on/pokaz-group-153.png"
          alt="Pokaz main image"
          className="absolute try-on-pokaz-main"
          style={{
            left: '2.3em',
            top: isMobile ? '153em' : '123em',
            width: '114.3em',
            height: '52.9em',
            objectFit: 'cover',
            borderRadius: '1.6em',
            zIndex: 1,
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* изображение 11: x:0, y:108, width:264, height:257 */}
        <img
          src="/images/try-on/pokaz-image-11-7cbf75.png"
          alt="Pokaz image 11"
          className="absolute"
          style={{
            left: '0em',
            top: isMobile ? '197em' : '166em',
            width: '26.4em',
            height: '38.7em',
            objectFit: 'cover',
            zIndex: 1,
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Result:: x:551, y:1833, width:180, height:57 */}
        <h2 className="absolute" style={{
            left: isMobile ? '5.4em' : '13.7em',
            top: isMobile ? '25.6em' : '46.6em',
            width: 'auto',
            height: 'auto',
            fontFamily: 'Michroma',
            fontWeight: 400,
            fontSize: isMobile ? '8em' : '4em',
            lineHeight: '1.421875em',
            letterSpacing: '0.02em',
            color: '#000000',
            margin: 0,
          }}>
            Result :
          </h2>

        {/* Subtract: x:0, y:1630.8, width:1281, height:255.09 */}
        <svg 
          className="absolute" 
          style={{
            left: '0em',
            top: isMobile ? '198.08em' : '163.08em',
            width: '128.1em',
            height: '25.51em',
            zIndex: 0,
          }}
          width="1280" 
          height="256" 
          viewBox="0 0 1280 256" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M142.77 8.53582C193.429 -4.63074 243.048 -4.62111 285.275 23.2888C305.447 36.6213 322.854 58.1099 340.614 81.2946C358.394 104.504 376.54 129.428 398.229 149.76C419.908 170.083 445.097 185.787 476.938 190.571C508.781 195.355 547.344 189.227 595.782 165.757C647.316 140.787 696.564 144.969 739.76 159.299C782.932 173.622 820.111 198.104 847.474 213.746C879.782 232.214 931.467 247.481 986.126 252.412C1040.79 257.343 1098.35 251.928 1142.42 229.118C1190.3 204.344 1222.96 168.242 1253.19 137.486C1262.23 128.289 1271.05 119.565 1280 111.771V113.102C1271.32 120.715 1262.72 129.213 1253.9 138.188C1223.72 168.906 1190.93 205.143 1142.88 230.006C1098.57 252.938 1040.8 258.346 986.037 253.407C931.276 248.467 879.443 233.171 846.978 214.613C819.544 198.931 782.493 174.529 739.444 160.248C696.418 145.974 647.452 141.831 596.218 166.656C547.656 190.186 508.889 196.383 476.79 191.56C444.689 186.737 419.32 170.903 397.545 150.49C375.78 130.087 357.575 105.079 339.82 81.903C322.047 58.7019 304.735 37.3489 284.725 24.1227C242.83 -3.56694 193.543 -3.6281 143.021 9.50262C94.2238 22.1853 44.3484 47.1547 -1 71.3132V70.1804C44.2244 46.099 94.0169 21.2068 142.77 8.53582Z" fill="#010230"/>
        </svg>
      </div>

      {/* ========== ФИНАЛЬНАЯ СЕКЦИЯ С ЦИТАТОЙ ========== */}
      {/* Секция Group 135: x:-0.0, y:7569, width:1280, height:1895 */}
      <div 
        className="relative mx-auto try-on-container-final"
        style={{
          bottom: isMobile ? '-16em' : '31em',
          width: '100%',
          maxWidth: '128em',
          aspectRatio: '1280 / 1895',
          backgroundColor: '#BAF269',
        }}
      >
        {/* Group 156: x:0, y:0, width:1280, height:1695 */}
        <img
          src="/images/try-on/final-group-156.png"
          alt="Final decorative 1"
          className="absolute try-on-final-decor-1"
          style={{
            left: '0em',
            top: '0em',
            width: '128em',
            height: '169.5em',
            objectFit: 'cover',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 157: x:0, y:1320, width:188, height:575 */}
        <img
          src="/images/try-on/final-group-157.png"
          alt="Final decorative 2"
          className="absolute try-on-final-decor-2"
          style={{
            left: '0em',
            top: '132em',
            width: '18.8em',
            height: '57.5em',
            objectFit: 'cover',
            zIndex: 1,
            display: isMobile ? 'none' : 'block',
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />

        {/* Group 134: x:246, y:1735, width:788, height:60 */}
        <div className="absolute try-on-final-quote" style={{
          left: '24.6em',
          top: '173.5em',
          width: '78.8em',
          height: '6em',
        }}>
          {/* Ellipse 44: x:0, y:18, width:24, height:24 */}
          <div className="absolute" style={{
            left: '0em',
            top: '1.8em',
            width: '2.4em',
            height: '2.4em',
            borderRadius: '50%',
            backgroundColor: '#010230',
            display: isMobile ? 'none' : 'block',
          }} />

          {/* TEXT: x:42, y:0, width:746, height:60 */}
          <p className="absolute" style={{
            left: isMobile ? '-3em' : '4.2em',
            top: isMobile ? '1em' : '0em',
            width: isMobile ? '23.6em' : '29.6em', // КРИТИЧНО: ширина из Figma
            height: '6em',
            fontFamily: 'Bai Jamjuree',
            fontWeight: 400,
            fontSize: isMobile ? '5em' : '2.4em',
            lineHeight: '1.25em',
            color: '#000000',
            margin: 0,
          }}>
            The service became a reliable "virtual stylist" that's always ready for a try-on — even when real models are busy
          </p>
        </div>

        {/* Subtract: x:0, y:1759.37, width:1280, height:113.89 */}
        <svg 
          className="absolute" 
          style={{
            left: '0em',
            top: '175.94em',
            width: '128em',
            height: '11.39em',
          }}
          width="1280" 
          height="114" 
          viewBox="0 0 1280 114" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M1159.03 15.052C1199.39 -1.23932 1239.71 -3.44915 1280 4.31857V5.33811C1239.81 -2.44291 1199.61 -0.252419 1159.4 15.9797C1130.37 27.6981 1101.32 46.7331 1072.21 64.8664C1043.12 82.9838 1013.97 100.2 984.816 108.179C955.645 116.163 926.508 114.892 897.418 109.789C868.344 104.689 839.255 95.748 810.242 88.3781C752.184 73.6298 694.119 65.0843 636.045 63.7219C577.969 62.3595 519.885 68.1832 461.786 82.8547C432.764 90.1837 403.622 99.7552 374.535 105.094C345.421 110.438 316.267 111.563 287.115 101.991C258 92.4309 228.905 72.1928 199.919 54.1194C170.884 36.0156 141.96 20.0834 113.053 18.9182C84.1632 17.754 55.1916 31.3396 26.124 52.3987C17.4177 58.7062 8.7105 65.6812 -6.10352e-05 73.1213V71.8069C8.51224 64.5588 17.0237 57.7562 25.5361 51.5891C54.6662 30.4847 83.866 16.7413 113.093 17.9192C142.299 19.0963 171.433 35.1791 200.448 53.2707C229.512 71.3926 258.461 91.5305 287.428 101.042C316.361 110.542 345.33 109.437 374.354 104.11C403.406 98.7773 432.419 89.2393 461.542 81.885C519.735 67.1897 577.909 61.3575 636.069 62.7219C694.226 64.0863 752.366 72.6446 810.488 87.4094C839.568 94.7961 868.565 103.713 897.591 108.804C926.6 113.892 955.576 115.146 984.553 107.215C1013.55 99.2797 1042.58 82.1425 1071.68 64.0178C1100.75 45.9091 1129.89 26.8115 1159.03 15.052Z" fill="#010230"/>
        </svg>
      </div>

      <style>{`
        .try-on-container-first,
        .try-on-container-client-task,
        .try-on-container-our-solution,
        .try-on-container-result,
        .try-on-container-pokaz,
        .try-on-container-final,
        .try-on-container-first *,
        .try-on-container-client-task *,
        .try-on-container-our-solution *,
        .try-on-container-result *,
        .try-on-container-pokaz *,
        .try-on-container-final * {
          user-select: none !important;
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
          -webkit-touch-callout: none !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        
        .try-on-container-first img,
        .try-on-container-client-task img,
        .try-on-container-our-solution img,
        .try-on-container-result img,
        .try-on-container-pokaz img,
        .try-on-container-final img {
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

export default TryOnCase;
