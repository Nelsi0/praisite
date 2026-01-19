import React from 'react';
import OptimizedImage from '../ui/optimized-image';

/**
 * Empty placeholder case study page for "ADS Creator".
 * User will fill in the content later.
 */
const AdsCreatorCase: React.FC = () => {
  // Frame width in Figma: 1280px => baseScale = (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';
  const em = (px: number) => `${px / 10}em`;

  return (
    <div
      className="w-full bg-[#010230] overflow-hidden"
      style={{
        fontSize: baseScale,
        width: '100%',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
        WebkitTouchCallout: 'none',
        pointerEvents: 'auto',
      }}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Desktop / Tablet: Fluid responsive "auto-scale" */}
      <main id="main-content">
        <div
          className="relative mx-auto"
          style={{
            width: '100%',
            maxWidth: '128em',
            height: em(6342),
            backgroundColor: '#010230',
            overflow: 'hidden',
          }}
        >
          {/* =========================
              Group 195 (y: 0)
              ========================= */}
          <div
            className="absolute"
            style={{
              left: 0,
              top: 0,
              width: '128em',
              height: em(1321),
            }}
          >
            <OptimizedImage
              src="/images/ads-creator/subtract-11.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                bottom: em(0.5),
                left: 0,
                width: em(1278.19),
                height: em(388.13),
              }}
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/hero-image-85-2aecb2.png"
              alt="ADS Creator hero"
              className="absolute"
              style={{
                left: 0,
                top: 0,
                width: '128em',
                height: em(913),
                objectFit: 'cover',
              }}
              priority
              sizes="(min-width: 1024px) 1280px, 100vw"
              disableTransitionClasses
            />

            {/* image 86 */}
            <OptimizedImage
              src="/images/ads-creator/image-86.png"
              alt="ADS Creator screen 1"
              className="absolute"
              style={{
                left: em(152),
                top: em(80),
                width: em(456),
                height: em(596),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 456px, 40vw"
              disableTransitionClasses
            />

            {/* image 87 */}
            <OptimizedImage
              src="/images/ads-creator/image-87.png"
              alt="ADS Creator screen 2"
              className="absolute"
              style={{
                left: em(672),
                top: em(80),
                width: em(456),
                height: em(596),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 456px, 40vw"
              disableTransitionClasses
            />

            {/* image 88 */}
            <OptimizedImage
              src="/images/ads-creator/image-88.png"
              alt="ADS Creator screen 3"
              className="absolute"
              style={{
                left: em(152),
                top: em(740),
                width: em(976),
                height: em(576),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 976px, 90vw"
              disableTransitionClasses
            />

            {/* image 89 */}
            <OptimizedImage
              src="/images/ads-creator/image-89.png"
              alt="ADS Creator badge"
              className="absolute"
              style={{
                left: em(1025),
                top: em(40),
                width: em(215),
                height: em(215),
                objectFit: 'cover',
              }}
              sizes="215px"
              disableTransitionClasses
            />
          </div>

          {/* =========================
              Group 198 (y: 1332.44)
              ========================= */}
          <div
            className="absolute"
            style={{
              left: 0,
              top: em(1332.44),
              width: '128em',
              height: em(2651.24),
            }}
          >
            {/* image 95 */}
            <OptimizedImage
              src="/images/ads-creator/image-95.png"
              alt="ADS Creator background section"
              className="absolute"
              style={{
                left: 0,
                top: em(748.56),
                width: '128em',
                height: em(1298),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 1280px, 100vw"
              disableTransitionClasses
            />

            {/* Decorative subtracts (files will be downloaded when Figma API key is updated) */}
            <OptimizedImage
              src="/images/ads-creator/subtract-6.png"
              alt=""
              className="absolute"
              style={{
                left: em(879.87),
                top: em(2093.71),
                width: em(400.13),
                height: em(557.53),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-7.png"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(2195.42),
                width: em(410.12),
                height: em(447.03),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* image 92 */}
            <OptimizedImage
              src="/images/ads-creator/image-92.png"
              alt="ADS Creator collage"
              className="absolute"
              style={{
                left: em(80),
                top: em(2178.56),
                width: em(1120),
                height: em(350.5),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 1120px, 90vw"
              disableTransitionClasses
            />

            {/* Group 199: Our Solution heading + text */}
            <div
              className="absolute"
              style={{
                left: em(337.11),
                top: em(1813.56),
                width: em(863),
                height: em(308),
              }}
            >
              <div
                className="absolute"
                style={{
                  left: '5em',
                  top: '0px',
                  width: '8em',
                  height: '2em',
                  color: 'rgb(241, 255, 255)',
                  fontFamily: 'Michroma, system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '4.8em',
                  lineHeight: 1.42188,
                }}
              >
                Our Solution
              </div>
              <div
                className="absolute"
                style={{
                  left: '0px',
                  top: '3.8em',
                  width: '100%',
                  color: 'rgb(241, 255, 255)',
                  fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: 1.25,
                }}
              >
                We introduced <span style={{ color: '#B8F65B' }}>Adds Creator</span> — a generator for ad posts and videos
                that lets users create visual content in just a <span style={{ color: '#B8F65B' }}>few clicks</span>. With
                smart automation and a library of ready-made templates, the
                client could generate creatives independently, without any
                design skills.
              </div>
            </div>

            {/* Vector 101 / 102 */}
            <OptimizedImage
              src="/images/ads-creator/vector-101.svg"
              alt=""
              className="absolute"
              style={{
                left: em(290.11),
                top: em(1579.56),
                width: em(690),
                height: em(100.71),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/vector-102.svg"
              alt=""
              className="absolute"
              style={{
                left: em(287.86),
                top: em(1464.13),
                width: em(720.57),
                height: em(275.46),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* image 91 */}
            <OptimizedImage
              src="/images/ads-creator/image-91-5282fe.png"
              alt="ADS Creator screenshot"
              className="absolute"
              style={{
                left: 0,
                top: em(1352.56),
                width: em(317),
                height: em(496),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 317px, 40vw"
              disableTransitionClasses
            />

            {/* subtract 8 + 9 */}
            <OptimizedImage
              src="/images/ads-creator/subtract-8.png"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(1746.37),
                width: em(381.39),
                height: em(294.4),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-9.svg"
              alt=""
              className="absolute"
              style={{
                left: em(976.79),
                top: em(1585.53),
                width: em(303.22),
                height: em(388.47),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* image 90 */}
            <OptimizedImage
              src="/images/ads-creator/image-90-482a42.png"
              alt="ADS Creator screenshot"
              className="absolute"
              style={{
                left: em(933),
                top: em(1268.56),
                width: em(347),
                height: em(497),
                objectFit: 'cover',
              }}
              sizes="(min-width: 1024px) 347px, 40vw"
              disableTransitionClasses
            />

            {/* Adobe Express tiles */}
            <OptimizedImage
              src="/images/ads-creator/adobe-express-25-5ba5fc.png"
              alt="Adobe Express tile"
              className="absolute"
              style={{
                left: em(381.81),
                top: em(1307.68),
                width: em(353.26),
                height: em(264.73),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/adobe-express-24-756e00.png"
              alt="Adobe Express tile"
              className="absolute"
              style={{
                left: em(810),
                top: em(958.56),
                width: em(358),
                height: em(265),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Vector blob (missing until key updated) */}
            <OptimizedImage
              src="/images/ads-creator/vector-blob.png"
              alt=""
              className="absolute"
              style={{
                left: em(650.3),
                top: em(1168.49),
                width: em(440.81),
                height: em(280.8),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* Group 197: Before Us */}
            <div
              className="absolute"
              style={{
                left: em(80.11),
                top: em(928.56),
                width: em(674),
                height: em(340),
                color: '#F1FFFF',
              }}
            >
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: 0,
                  width: em(309),
                  height: em(68),
                  fontFamily: 'Michroma, system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: em(48),
                  lineHeight: 1.421875,
                }}
              >
                Before Us
              </div>
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: em(100),
                  width: 0,
                  height: em(240),
                  borderLeft: `${em(2)} solid #B8F65B`,
                }}
                aria-hidden="true"
              />
              <div
                className="absolute"
                style={{
                  left: '1em',
                  top: '4em',
                  width: '20.4em',
                  fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: 1.25,
                }}
              >
                Creating ad posts and videos was a <span style={{ color: '#B8F65B' }}>tedious</span> and <span style={{ color: '#B8F65B' }}>costly</span> task. Each
                asset required either advanced design skills or outsourcing
                costs. The workflow <span style={{ color: '#B8F65B' }}>didn't allow quick adaptation</span> to new
                campaigns or trends.
              </div>
            </div>

            {/* Large divider subtract (missing until key updated) */}
            <OptimizedImage
              src="/images/ads-creator/subtract-10.svg"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(656.17),
                width: '128em',
                height: em(343.88),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* Group 196: Client’s Task */}
            <div
              className="absolute"
              style={{
                left: em(80.11),
                top: em(556.56),
                width: em(1120),
                height: em(308),
                color: '#F1FFFF',
              }}
            >
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: 0,
                  width: em(394),
                  height: em(68),
                  fontFamily: 'Michroma, system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: em(48),
                  lineHeight: 1.421875,
                }}
              >
                Client’s Task
              </div>
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: em(108),
                  width: 0,
                  height: em(200),
                  borderLeft: `${em(2)} solid #B8F65B`,
                }}
                aria-hidden="true"
              />
              <div
                className="absolute"
                style={{
                  left: '1em',
                  top: '3.8em',
                  width: '35em',
                  fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: 1.25,
                }}
              >
                Our client needed a <span style={{ color: '#B8F65B' }}>fast</span> and <span style={{ color: '#B8F65B' }}>efficient</span> way to create advertising
                materials for social media. Previously, they had to spend hours
                working in Photoshop or pay $10–15 per image to designers. This
                process was time-consuming and expensive, especially when
                producing content at scale.
              </div>
            </div>

            {/* Top highlight block (missing until key updated) */}
            <OptimizedImage
              src="/images/ads-creator/subtract-11.svg"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: 0,
                width: em(1278.19),
                height: em(388.13),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-12.png"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(112.83),
                width: em(166.62),
                height: em(340.41),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-13.png"
              alt=""
              className="absolute"
              style={{
                left: em(124.93),
                top: em(80.83),
                width: em(1155.07),
                height: em(409.66),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* Adobe Express (22) */}
            <OptimizedImage
              src="/images/ads-creator/adobe-express-22-7b40c1.png"
              alt="Adobe Express preview"
              className="absolute"
              style={{
                left: em(824),
                top: em(380.56),
                width: em(456),
                height: em(254),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Summary text */}
            <div
              className="absolute"
              style={{
                left: '6.6211em',
                top: '5.5056em',
                width: '32.16em',
                height: '6.7em',
                color: 'rgb(241, 255, 255)',
                fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                fontWeight: 400,
                fontSize: '3.2em',
                lineHeight: 1.25,
                textAlign: 'left',
              }}
            >
              The client needed a faster, cheaper way to create{' '}
              <span style={{ color: '#B8F65B' }}>social media ads.</span> Before, they spent hours in Photoshop or $10–15 per image. We
              built <span style={{ color: '#B8F65B' }}>Adds Creator</span> — a tool that generates posts and videos in
              minutes using templates and automation. It saves time, reduces
              costs, and helps quickly adapt visuals for any campaign.
            </div>
          </div>

          {/* =========================
              Group 200 (y: 3937)
              ========================= */}
          <div
            className="absolute"
            style={{
              left: 0,
              top: em(3937),
              width: '128em',
              height: em(2405),
            }}
          >
            {/* Background / decorative shapes */}
            <OptimizedImage
              src="/images/ads-creator/subtract-1.svg"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(2123.08),
                width: '128em',
                height: em(281.92),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-2.png"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(1504.57),
                width: em(1251.88),
                height: em(610.45),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-3.png"
              alt=""
              className="absolute"
              style={{
                left: 0,
                top: em(908.05),
                width: em(470.14),
                height: em(653.34),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/subtract-4.png"
              alt=""
              className="absolute"
              style={{
                left: em(409.04),
                top: em(969.67),
                width: em(870.96),
                height: em(580.76),
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* image 97 */}
            <OptimizedImage
              src="/images/ads-creator/image-97-70346a.png"
              alt="Marketing content"
              className="absolute"
              style={{
                left: em(52),
                top: em(1454),
                width: em(1148),
                height: em(661),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* iPhone */}
            <OptimizedImage
              src="/images/ads-creator/iphone-15-pro-630155.png"
              alt="iPhone preview"
              className="absolute"
              style={{
                left: em(92),
                top: em(908),
                width: em(752),
                height: em(496),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 98 */}
            <OptimizedImage
              src="/images/ads-creator/image-98-214d4d.png"
              alt="Content preview"
              className="absolute"
              style={{
                left: em(727),
                top: em(1046),
                width: em(531),
                height: em(426),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Adobe Express (31) */}
            <OptimizedImage
              src="/images/ads-creator/adobe-express-31-24f1a8.png"
              alt="Adobe Express asset"
              className="absolute"
              style={{
                left: em(967),
                top: em(664),
                width: em(313),
                height: em(317),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Bullet groups */}
            <div
              className="absolute"
              style={{
                left: em(100.11),
                top: em(755),
                width: em(824),
                height: em(80),
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  left: 0,
                  top: em(28),
                  width: em(24),
                  height: em(24),
                  backgroundColor: '#B8F65B',
                }}
              />
              <div
                className="absolute"
                style={{
                  left: '1.4em',
                  top: '0px',
                  width: '24em',
                  height: '3em',
                  color: 'rgb(241, 255, 255)',
                  fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: 1.25,
                }}
              >
                <span style={{ color: '#B8F65B' }}>Increase marketing efficiency:</span> quickly test different visual
                concepts and adapt content for campaigns.
              </div>
            </div>

            <div
              className="absolute"
              style={{
                left: em(391.11),
                top: em(535),
                width: em(544),
                height: em(80),
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  left: 0,
                  top: em(28),
                  width: em(24),
                  height: em(24),
                  backgroundColor: '#B8F65B',
                }}
              />
              <div
                className="absolute"
                style={{
                  left: '1.4em',
                  top: '0px',
                  width: '14em',
                  height: '3em',
                  color: 'rgb(241, 255, 255)',
                  fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: 1.25,
                }}
              >
                <span style={{ color: '#B8F65B' }}>Reduce costs:</span> no need to pay $10–15 per image or video.
              </div>
            </div>

            <div
              className="absolute"
              style={{
                left: em(112.11),
                top: em(315),
                width: em(787),
                height: em(80),
              }}
            >
              <div
                className="absolute rounded-full"
                style={{
                  left: 0,
                  top: em(28),
                  width: em(24),
                  height: em(24),
                  backgroundColor: '#B8F65B',
                }}
              />
              <div
                className="absolute"
                style={{
                  left: '1.4em',
                  top: '0px',
                  width: '22.3em',
                  height: '3em',
                  color: 'rgb(241, 255, 255)',
                  fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: 1.25,
                }}
              >
                <span style={{ color: '#B8F65B' }}>Save time:</span> generating a post or video now takes minutes instead
                of hours.
              </div>
            </div>

            {/* Label */}
            <div
              className="absolute"
              style={{
                left: '10.511em',
                top: '5.9em',
                width: '60em',
                height: '4em',
                color: 'rgb(241, 255, 255)',
                fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                fontWeight: 400,
                fontSize: '3.2em',
                lineHeight: 1.25,
              }}
            >
              With Adds Creator, the client was able to:
            </div>

            {/* image 96 */}
            <OptimizedImage
              src="/images/ads-creator/image-96-1a7583.png"
              alt=""
              className="absolute"
              style={{
                left: em(109),
                top: 0,
                width: em(1171),
                height: em(161),
                objectFit: 'cover',
              }}
              aria-hidden="true"
              disableTransitionClasses
            />

            {/* Adobe Express tiles */}
            <OptimizedImage
              src="/images/ads-creator/adobe-express-30-3eca6c.png"
              alt="Adobe Express sample"
              className="absolute"
              style={{
                left: 0,
                top: em(440),
                width: em(329),
                height: em(290),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />
            <OptimizedImage
              src="/images/ads-creator/adobe-express-29-1bd5f9.png"
              alt="Adobe Express sample"
              className="absolute"
              style={{
                left: em(921),
                top: em(221),
                width: em(359),
                height: em(404),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Closing paragraph */}
            <div
              className="absolute"
              style={{
                left: '3.5em',
                top: '67.2em',
                width: '34em',
                height: '4em',
                color: 'rgb(241, 255, 255)',
                fontFamily: '"Bai Jamjuree", system-ui, sans-serif',
                fontWeight: 400,
                fontSize: '3.2em',
                lineHeight: 1.25,
                textAlign: 'center',
              }}
            >
              <span style={{ color: '#B8F65B' }}>Adds Creator</span> became a reliable tool for speeding up marketing
              processes and scaling advertising efforts. The client now fully
              controls content creation, saves resources, and achieves better
              results with less effort.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdsCreatorCase;


