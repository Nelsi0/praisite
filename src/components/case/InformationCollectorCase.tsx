import React from 'react';
import OptimizedImage from '../ui/optimized-image';

/**
 * Information Collector case study page.
 * Fluid responsive layout based on Figma design.
 */
const InformationCollectorCase: React.FC = () => {
  // Frame width in Figma: 1280px => baseScale = (10 / 1280) * 100 = 0.78125vw
  const baseScale = '0.78125vw';
  const em = (px: number) => `${px / 10}em`;

  return (
    <div
      className="w-full bg-[#F1FFFF] overflow-hidden"
      style={{
        fontSize: baseScale,
        width: '100%',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
        WebkitTouchCallout: 'none',
        pointerEvents: 'auto', //fsd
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
            height: em(5240),
            backgroundColor: '#F1FFFF',
            overflow: 'hidden',
          }}
        >
          {/* =========================
              W - Top Section (y: 0, height: 1370)
              ========================= */}
          <div
            className="absolute"
            style={{
              left: 0,
              top: 0,
              width: '128em',
              height: em(1370),
            }}
          >
            {/* image 101 - Background */}
            <OptimizedImage
              src="/images/information-collector/image-101-53277a.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: 0,
                width: '128em',
                height: em(1000),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Group 206 - Title section */}
            <div
              className="absolute"
              style={{
                left: 0,
                top: em(680),
                width: '128em',
                height: em(466.5),
              }}
            >
              {/* image 104 - Background */}
              <OptimizedImage
                src="/images/information-collector/image-104.png"
                alt=""
                className="absolute"
                aria-hidden="true"
                style={{
                  left: 0,
                  top: 0,
                  width: '128em',
                  height: '46.65em',
                  objectFit: 'cover',
                  zIndex: 1,
                }}
                disableTransitionClasses
              />

              {/* Text: "Information Collector is an automation tool..." */}
              <p
                className="absolute text-[#F1FFFF]"
                style={{
                  left: '2.4em',
                  top: '4.585em',
                  width: '36.3em',
                  height: '6.4em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                  zIndex: 1,
                }}
              >
                <span style={{ fontFamily: 'Michroma', fontSize: '1em', color: '#90E115' }}>Information Collector</span>{' '}
                is an automation tool that streamlines the research of potential clients by gathering detailed company information and generating personalized email proposals, saving time, increasing sales efficiency, and enabling scalable outreach.
              </p>
            </div>

            {/* Group 205 - Icon */}
            <OptimizedImage
              src="/images/information-collector/group-205.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: '2.7em',
                top: '3.9em',
                width: '24em',
                height: '17.9em',
              }}
              disableTransitionClasses
            />

            {/* Adobe Express - file (34) 1 */}
            <OptimizedImage
              src="/images/information-collector/adobe-express-file-34-1-419eba.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: '63.2em',
                top: '54.8em',
                width: '61.6em',
                height: '24.4em',
                objectFit: 'cover',
                zIndex: 1,
              }}
              disableTransitionClasses
            />

            {/* image 103 */}
            <OptimizedImage
              src="/images/information-collector/image-103-33ad56.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: '58.3em',
                width: '14.3em',
                height: '24.4em',
                objectFit: 'cover',
                zIndex: 1,
              }}
              disableTransitionClasses
            />

            {/* image 105 */}
            <OptimizedImage
              src="/images/information-collector/image-105-1f8cf5.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(1096),
                top: em(911),
                width: em(184),
                height: em(202),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 102 */}
            <OptimizedImage
              src="/images/information-collector/image-102-3dce5d.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(1097),
                top: em(0),
                width: em(183),
                height: em(219),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Group 207 - Client's Task */}
            <div
              className="absolute"
              style={{
                left: em(80),
                top: em(1110),
                width: em(1072),
                height: em(260),
              }}
            >
              {/* Line 9 */}
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: em(100),
                  width: 0,
                  height: em(160),
                  borderLeft: `${em(2)} solid #010230`,
                }}
              />

              {/* Text: "The client sought to automate..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1em',
                  top: '4em',
                  width: '33.2em',
                  height: '4em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                The client sought to automate both the collection of potential customer information and the creation of personalized email proposals, aiming to save time and enhance sales efficiency.
              </p>

              {/* Title: "Client's Task" */}
              <h2
                className="absolute text-[#90E115]"
                style={{
                  left: 0,
                  top: 0,
                  width: '8.4em',
                  height: '1.8em',
                  fontFamily: 'Michroma',
                  fontWeight: 400,
                  fontSize: '4.8em',
                  lineHeight: '1.42188em',
                }}
              >
                Client's Task
              </h2>
            </div>
          </div>

          {/* =========================
              S - Middle Section (y: 1128.41, height: 2374.33)
              ========================= */}
          <div
            className="absolute"
            style={{
              left: 0,
              top: em(1128.41),
              width: '128.2em',
              height: em(2374.33),
            }}
          >
            {/* Subtract - Top background */}
            <OptimizedImage
              src="/images/information-collector/subtract-5.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: 0,
                width: '128em',
                height: em(354.87),
              }}
              disableTransitionClasses
            />

            {/* Adobe Express - file (41) 1 */}
            <OptimizedImage
              src="/images/information-collector/adobe-express-file-41-1-303456.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(737),
                top: em(129.59),
                width: em(545),
                height: em(260),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Group 209 - Before Us */}
            <div
              className="absolute"
              style={{
                left: em(80),
                top: em(321.59),
                width: em(718),
                height: em(368),
              }}
            >
              {/* Line 10 */}
              <div
                className="absolute"
                style={{
                  left: 0,
                  top: em(88),
                  width: 0,
                  height: em(280),
                  borderLeft: `${em(2)} solid #010230`,
                }}
              />

              {/* Text: "Employees were required..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1em',
                  top: '3.4em',
                  width: '21.8em',
                  height: '8em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                Employees were required to manually research company information, conduct analyses, and craft individual emails to prospects. This process proved time-consuming, required significant manual effort, and couldn't effectively scale with business growth.
              </p>

              {/* Title: "Before Us" */}
              <h2
                className="absolute text-[#90E115]"
                style={{
                  left: 0,
                  top: 0,
                  width: '6.9em',
                  height: '1.8em',
                  fontFamily: 'Michroma',
                  fontWeight: 400,
                  fontSize: '4.8em',
                  lineHeight: '1.42188em',
                }}
              >
                Before Us
              </h2>
            </div>

            {/* Group 210 - Background image */}
            <OptimizedImage
              src="/images/information-collector/group-210.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: '67.459em',
                width: '128em',
                height: '57.35em',
                zIndex: 1,
              }}
              disableTransitionClasses
            />

            {/* Adobe Express - file (39) 1 */}
            <OptimizedImage
              src="/images/information-collector/adobe-express-file-39-1-374842.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(686),
                top: em(376.59),
                width: em(594),
                height: em(602),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 109 */}
            <OptimizedImage
              src="/images/information-collector/image-109.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(1162),
                top: em(391.59),
                width: em(118),
                height: em(154),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Adobe Express - file (40) 1 */}
            <OptimizedImage
              src="/images/information-collector/adobe-express-file-40-1-1a0cbf.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(693.59),
                width: em(475),
                height: em(483),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Vector 104 - Line */}
            <OptimizedImage
              src="/images/information-collector/vector-104.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(251.5),
                top: em(444.59),
                width: em(690.5),
                height: em(745.79),
              }}
              disableTransitionClasses
            />

            {/* image 110 */}
            <OptimizedImage
              src="/images/information-collector/image-110-49ede4.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(712),
                top: em(1058.59),
                width: em(537),
                height: em(317),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Group 211 - We developed */}
            <div
              className="absolute"
              style={{
                left: em(80),
                top: em(1228.59),
                width: em(587),
                height: em(512),
              }}
            >
              {/* Title: "We developed:" */}
              <h2
                className="absolute text-[#90E115]"
                style={{
                  left: 0,
                  top: 0,
                  width: '7.1em',
                  height: '1em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 600,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                We developed:
              </h2>

              {/* Ellipse 48 */}
              <div
                className="absolute bg-[#010230] rounded-full"
                style={{
                  left: 0,
                  top: em(111),
                  width: em(26),
                  height: em(26),
                }}
              />

              {/* Text 1: "Accepts data about your company..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1.5em',
                  top: '1.9em',
                  width: '17.1em',
                  height: '4em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                <span style={{ fontWeight: 700 }}>Accepts data</span> about your company and a link to the potential client's website.
              </p>

              {/* Ellipse 49 */}
              <div
                className="absolute bg-[#010230] rounded-full"
                style={{
                  left: 0,
                  top: em(275),
                  width: em(26),
                  height: em(26),
                }}
              />

              {/* Text 2: "Automatically gathers all available information..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1.5em',
                  top: '6.5em',
                  width: '15.2em',
                  height: '5em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                <span style={{ fontWeight: 700 }}>Automatically gathers</span> all available information about the company, including additional insights and analytics.
              </p>

              {/* Ellipse 50 */}
              <div
                className="absolute bg-[#010230] rounded-full"
                style={{
                  left: 0,
                  top: em(440),
                  width: em(26),
                  height: em(26),
                }}
              />

              {/* Text 3: "Generates a personalized email..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1.5em',
                  top: '12.2em',
                  width: '15.1em',
                  height: '4em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                <span style={{ fontWeight: 700 }}>Generates</span> a personalized email to the potential client with a business proposal.
              </p>
            </div>

            {/* image 61 - Large screen */}
            <OptimizedImage
              src="/images/information-collector/image-61.png"
              alt="Information Collector interface"
              className="absolute"
              style={{
                left: '8em',
                top: '180.459em',
                width: '112em',
                height: '41em',
                objectFit: 'cover',
                borderRadius: '1.6em',
                zIndex: 1,
              }}
              sizes="(min-width: 1024px) 1120px, 90vw"
              disableTransitionClasses
            />

            {/* Adobe Express - file (51) 7 */}
            <OptimizedImage
              src="/images/information-collector/adobe-express-file-51-7-424ea3.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: '1.2em',
                top: '215.359em',
                width: '14.215em',
                height: '12.256em',
                objectFit: 'cover',
                zIndex: 1,
              }}
              disableTransitionClasses
            />

            {/* image 107 */}
            <OptimizedImage
              src="/images/information-collector/image-107.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(607),
                top: em(1314.59),
                width: em(672.5),
                height: em(588),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Subtract - Bottom background */}
            <OptimizedImage
              src="/images/information-collector/subtract-3.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(1958.92),
                width: '128em',
                height: em(415.41),
              }}
              disableTransitionClasses
            />

            {/* Subtract - Side background */}
            <OptimizedImage
              src="/images/information-collector/subtract-4.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(1556.77),
                width: em(170.03),
                height: em(386.81),
              }}
              disableTransitionClasses
            />
          </div>

          {/* =========================
              D - Bottom Section (y: 3393.22, height: 1846.78)
              ========================= */}
          <div
            className="absolute"
            style={{
              left: 0,
              top: em(3393.22),
              width: '128.15em',
              height: em(1846.78),
            }}
          >
            {/* image 115 - Background */}
            <OptimizedImage
              src="/images/information-collector/image-115.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: '8.7em',
                top: '71.078em',
                width: '110.6em',
                height: '103.6em',
                objectFit: 'cover',
                zIndex: 1,
              }}
              disableTransitionClasses
            />

            {/* Subtract - Top curve */}
            <OptimizedImage
              src="/images/information-collector/subtract-2.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(744.28),
                width: '128em',
                height: em(431.29),
              }}
              disableTransitionClasses
            />

            {/* Subtract - Bottom curve */}
            <OptimizedImage
              src="/images/information-collector/subtract-1.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(1343.75),
                width: '128em',
                height: em(503.03),
              }}
              disableTransitionClasses
            />

            {/* Vector - Yellow accent */}
            <OptimizedImage
              src="/images/information-collector/vector.svg"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(225),
                top: 0,
                width: em(912.88),
                height: em(181.78),
              }}
              disableTransitionClasses
            />

            {/* image 111 */}
            <OptimizedImage
              src="/images/information-collector/image-111.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(76.78),
                width: em(338.5),
                height: em(408.5),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 116 */}
            <OptimizedImage
              src="/images/information-collector/image-116-395b2a.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(593),
                top: em(1271.78),
                width: em(687),
                height: em(575),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 113 */}
            <OptimizedImage
              src="/images/information-collector/image-113-74249c.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: 0,
                top: em(470.78),
                width: em(378),
                height: em(449),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 114 */}
            <OptimizedImage
              src="/images/information-collector/image-114.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(909),
                top: em(269.78),
                width: em(372.5),
                height: em(449),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* image 112 */}
            <OptimizedImage
              src="/images/information-collector/image-112.png"
              alt=""
              className="absolute"
              aria-hidden="true"
              style={{
                left: em(1102),
                top: em(152.78),
                width: em(178),
                height: em(158),
                objectFit: 'cover',
              }}
              disableTransitionClasses
            />

            {/* Group 187 - Scalability */}
            <div
              className="absolute"
              style={{
                left: em(346),
                top: em(254.78),
                width: em(596),
                height: em(120),
              }}
            >
              {/* Ellipse 51 */}
              <div
                className="absolute bg-[#010230] rounded-full"
                style={{
                  left: 0,
                  top: em(48),
                  width: em(24),
                  height: em(24),
                }}
              />

              {/* Text: "Scalability: easily handle..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1.5em',
                  top: 0,
                  width: '17.2em',
                  height: '4em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                <span style={{ fontWeight: 700 }}>Scalability:</span> easily handle large numbers of potential clients without extra workload.
              </p>
            </div>

            {/* Group 188 - Sales efficiency */}
            <div
              className="absolute"
              style={{
                left: em(346),
                top: em(449.78),
                width: em(554),
                height: em(80),
              }}
            >
              {/* Ellipse 54 */}
              <div
                className="absolute bg-[#010230] rounded-full"
                style={{
                  left: 0,
                  top: em(28),
                  width: em(24),
                  height: em(24),
                }}
              />

              {/* Text: "Sales efficiency: personalized emails..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1.5em',
                  top: 0,
                  width: '16em',
                  height: '3em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                <span style={{ fontWeight: 700 }}>Sales efficiency:</span> personalized emails increase response rates.
              </p>
            </div>

            {/* Group 189 - Time savings */}
            <div
              className="absolute"
              style={{
                left: em(346),
                top: em(604.61),
                width: em(596),
                height: em(80),
              }}
            >
              {/* Ellipse 53 */}
              <div
                className="absolute bg-[#010230] rounded-full"
                style={{
                  left: 0,
                  top: em(28),
                  width: em(24),
                  height: em(24),
                }}
              />

              {/* Text: "Time savings: no manual data collection..." */}
              <p
                className="absolute text-[#010230]"
                style={{
                  left: '1.5em',
                  top: 0,
                  width: '17.2em',
                  height: '3em',
                  fontFamily: 'Bai Jamjuree',
                  fontWeight: 400,
                  fontSize: '3.2em',
                  lineHeight: '1.25em',
                }}
              >
                <span style={{ fontWeight: 700 }}>Time savings:</span> no manual data collection or email drafting required.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InformationCollectorCase;
