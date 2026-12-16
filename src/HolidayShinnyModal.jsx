import {
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import "./HolidayShinnyModal.css";
import { measureVisibleArea } from "./visibleArea.js";

const SHINNY_DAYS = [
  "Mon Dec 21",
  "Tue Dec 22",
  "Wed Dec 23",
];

// `times` line up with SHINNY_DAYS.
const SHINNY_GROUPS = [
  {
    name: "U8 Mites",
    ages: "Ages 6, 7 & 8",
    times: [
      "9:30–10:30 AM",
      "8:45–9:45 AM",
      "9:30–10:30 AM",
    ],
  },
  {
    name: "U10 Squirts",
    ages: "Ages 9 & 10",
    times: [
      "10:45–11:45 AM",
      "11:00 AM–Noon",
      "10:45–11:45 AM",
    ],
  },
  {
    name: "U12 Pee Wees",
    ages: "Ages 11 & 12",
    times: [
      "Noon–1:00 PM",
      "12:10–1:10 PM",
      "Noon–1:00 PM",
    ],
  },
];

const FLAKE_ANGLES = [0, 60, 120];

function Flake({ x, y, size, color }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    >
      {FLAKE_ANGLES.map((angle) => (
        <path
          key={angle}
          d={`M0 ${-size}V${size}`}
          transform={`rotate(${angle})`}
        />
      ))}
    </g>
  );
}

// Parent + child sticks crossed over a puck, after the flyer artwork.
function CrossedSticks() {
  return (
    <svg
      className="shinny-art"
      viewBox="0 0 200 190"
      aria-hidden="true"
    >
      <ellipse
        cx="100"
        cy="166"
        rx="96"
        ry="18"
        fill="#e9eef5"
      />

      <g
        fill="none"
        strokeLinecap="round"
      >
        {/* child's stick */}
        <path
          d="M114 150 68 138"
          stroke="#d6002f"
          strokeWidth="10"
        />
        <path
          d="M96 145.3 88 143.2"
          stroke="#ffffff"
          strokeWidth="10"
          strokeLinecap="butt"
        />
        <path
          d="M150 62 114 150"
          stroke="#d6002f"
          strokeWidth="8"
        />
        <path
          d="M150 62 145.9 72"
          stroke="#0b2c5c"
          strokeWidth="8"
        />

        {/* parent's stick */}
        <path
          d="M116 152 178 140"
          stroke="#0b2c5c"
          strokeWidth="14"
        />
        <path
          d="M138 147.7 146 146.2M154 144.6 162 143.1"
          stroke="#ffffff"
          strokeWidth="14"
          strokeLinecap="butt"
        />
        <path
          d="M74 14 116 150"
          stroke="#0b2c5c"
          strokeWidth="11"
        />
        <path
          d="M74 14 79 30"
          stroke="#d6002f"
          strokeWidth="11"
        />
      </g>

      {/* puck */}
      <path
        d="M88 158v6a16 5.5 0 0 0 32 0v-6Z"
        fill="#071d3d"
      />
      <ellipse
        cx="104"
        cy="158"
        rx="16"
        ry="5.5"
        fill="#2b4a75"
      />

      <Flake
        x={28}
        y={58}
        size={9}
        color="#8fa6c4"
      />
      <Flake
        x={176}
        y={34}
        size={10}
        color="#d6002f"
      />
      <Flake
        x={186}
        y={104}
        size={7}
        color="#8fa6c4"
      />

      <g fill="#d6002f">
        <circle cx="46" cy="96" r="2.5" />
        <circle cx="134" cy="18" r="2.5" />
      </g>
    </svg>
  );
}

// Holiday Shinny flyer as a modal. Mount it to open; `onClose` fires for
// the X, a click outside the panel and Esc. `initialArea` is the visible
// slice to open in (see visibleArea.js); null fills the window.
function HolidayShinnyModal({
  initialArea,
  onClose,
}) {
  const dialogRef = useRef(null);
  const panelRef = useRef(null);

  const [area, setArea] =
    useState(initialArea);

  useEffect(() => {
    // No close() on cleanup: its event would arrive after StrictMode's
    // remount and shut the modal straight away. Unmounting is enough.
    if (!dialogRef.current.open) {
      dialogRef.current.showModal();

      // After showModal, which focuses the close button: if the panel
      // were already off screen, that focus could scroll the page to it.
      panelRef.current.classList.add(
        "shinny-modal-enter",
      );
    }

    const reposition = async () => {
      const next =
        await measureVisibleArea();

      if (next) {
        setArea(next);
      }
    };

    window.addEventListener(
      "resize",
      reposition,
    );

    return () => {
      window.removeEventListener(
        "resize",
        reposition,
      );
    };
  }, []);

  const close = () => {
    dialogRef.current.close();
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      className="shinny-overlay"
      aria-labelledby="shinny-title"
      onClose={onClose}
      onClick={(event) => {
        if (
          !panelRef.current.contains(
            event.target,
          )
        ) {
          close();
        }
      }}
    >
      <div
        className="shinny-stage"
        style={area ?? undefined}
      >
        <div
          ref={panelRef}
          className="shinny-modal"
        >
          <button
            type="button"
            className="shinny-close"
            aria-label="Close"
            onClick={close}
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M6 6 18 18M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="shinny-body">
            <header className="shinny-header">
              <div>
                <h2
                  id="shinny-title"
                  className="shinny-title"
                >
                  Holiday Shinny
                </h2>

                <p className="shinny-subtitle">
                  Parent &amp; Child Pick-Up Hockey
                </p>

                <p className="shinny-intro">
                  There&apos;s nothing like the holidays
                  to play shinny with your kids. It&apos;s
                  not about who wins. It&apos;s about the
                  fun and the memories.
                </p>
              </div>

              <CrossedSticks />
            </header>

            <p className="shinny-banner">
              <span>Bring the kids</span>
              <span>Bring your friends</span>
              <span>Make memories</span>
            </p>

            <div className="shinny-summary">
              <p className="shinny-dates">
                Dec. 21st-23rd
              </p>

              <p className="shinny-price">
                <strong>$20</strong>{" "}
                <span>
                  per person
                  <br />
                  per session
                </span>
              </p>

              <p className="shinny-goalies">
                <span>
                  Goalies
                  <br />
                  play free
                </span>
              </p>
            </div>

            <table className="shinny-times">
              <thead>
                <tr>
                  <td />

                  {SHINNY_DAYS.map((day) => (
                    <th
                      key={day}
                      scope="col"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {SHINNY_GROUPS.map(
                  ({ name, ages, times }) => (
                    <tr key={name}>
                      <th scope="row">
                        {name}{" "}
                        <span>{ages}</span>
                      </th>

                      {times.map((time, index) => (
                        <td key={SHINNY_DAYS[index]}>
                          {time}
                        </td>
                      ))}
                    </tr>
                  ),
                )}
              </tbody>
            </table>

            <p className="shinny-note">
              Kids in different age groups and want to
              play together? Let us know and we&apos;ll
              find the best group for your family &amp;
              friends.
            </p>

            <div className="shinny-lists">
              <section>
                <h3>How it works</h3>

                <ul>
                  <li>
                    3v3, 4v4 or 5v5 depending on who
                    shows up
                  </li>
                  <li>
                    Make up teams on the spot and have
                    fun
                  </li>
                  <li>
                    Parents: play or cheer from the
                    stands
                  </li>
                  <li>
                    <strong>
                      No adult on the ice without a
                      child
                    </strong>
                  </li>
                </ul>
              </section>

              <section>
                <h3>Gear</h3>

                <ul>
                  <li>Full equipment recommended</li>
                  <li>
                    Required: helmet (facemask for
                    kids), gloves, shin &amp; elbow pads
                  </li>
                  <li>
                    Shoulder pads &amp; pants optional
                  </li>
                </ul>
              </section>
            </div>

            <footer className="shinny-footer">
              <span>
                Questions? Email{" "}
                <a
                  href="mailto:info@wingsarena.com"
                  target="_top"
                >
                  info@wingsarena.com
                </a>
              </span>

              <strong>wingsarena.com</strong>
            </footer>
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}

export default HolidayShinnyModal;
