import { useState } from 'react'

const features = [
  {
    title: 'Fresh new layout',
    description:
      "With Bootstrap 5, we've created a fresh new layout for this template!",
    icon: 'layout',
  },
  {
    title: 'Free to download',
    description:
      'As always, Start Bootstrap has a powerful collection of free templates.',
    icon: 'download',
  },
  {
    title: 'Jumbotron hero header',
    description: 'The heroic part of this template is the jumbotron hero header!',
    icon: 'header',
  },
  {
    title: 'Feature boxes',
    description:
      "We've created some custom feature boxes using Bootstrap icons!",
    icon: 'bootstrap',
  },
  {
    title: 'Simple clean code',
    description:
      'We keep our dependencies up to date and squash bugs as they come!',
    icon: 'code',
  },
  {
    title: 'A name you trust',
    description:
      'Start Bootstrap has been the leader in free Bootstrap templates since 2013!',
    icon: 'badge',
  },
]

const previewWidths = {
  desktop: '100%',
  tablet: '768px',
  mobile: '375px',
}

function DeviceIcon({ device }) {
  const shapes = {
    desktop: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="1" />
        <path d="M8 21h8m-4-4v4" />
      </>
    ),
    tablet: (
      <>
        <rect x="5" y="2" width="14" height="20" rx="1.5" />
        <path d="M11 19h2" />
      </>
    ),
    mobile: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="1.5" />
        <path d="M11 19h2" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      {shapes[device]}
    </svg>
  )
}

function PreviewToolbar({ device, onDeviceChange, onClose }) {
  const deviceLabels = {
    desktop: 'Desktop preview',
    tablet: 'Tablet preview',
    mobile: 'Mobile preview',
  }

  return (
    <div
      aria-label="Preview controls"
      className="relative flex h-[69px] items-center justify-between border-b-2 border-[#dc392d] bg-white px-3 text-[#69707a] sm:px-[22px]"
      role="toolbar"
    >
      <a
        className="flex items-center gap-1 text-xs sm:text-sm"
        href="https://startbootstrap.com/templates/heroic-features/"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="m15 18-6-6 6-6M9 12h12" />
        </svg>
        <span>Overview Page</span>
      </a>

      <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 sm:gap-4">
        {Object.keys(previewWidths).map((option) => (
          <button
            key={option}
            aria-label={deviceLabels[option]}
            aria-pressed={device === option}
            className={
              device === option
                ? 'flex h-[52px] w-[52px] items-center justify-center rounded-full border-4 border-[#d4dae3] bg-[#e0e5ec] text-[#69707a]'
                : 'flex h-10 w-10 items-center justify-center rounded-full text-[#a7aeb8] transition hover:bg-[#f2f6fc]'
            }
            onClick={() => onDeviceChange(option)}
            type="button"
          >
            <DeviceIcon device={option} />
          </button>
        ))}
      </div>

      <div className="ml-auto flex items-center gap-3 sm:gap-6">
        <a
          aria-label="View source on GitHub"
          className="text-[#212529] hover:text-[#dc392d]"
          href="https://github.com/StartBootstrap/startbootstrap-heroic-features"
          rel="noreferrer"
          target="_blank"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.7-1.49-2.47-.28-5.06-1.24-5.06-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.28-2.59 5.22-5.07 5.5.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
          </svg>
        </a>
        <a
          className="flex h-8 items-center gap-1 rounded bg-[#f8e7e8] px-2 text-xs text-[#dc392d] transition hover:bg-[#f1d5d8] sm:px-3 sm:text-sm"
          href="https://github.com/StartBootstrap/startbootstrap-heroic-features/archive/refs/heads/master.zip"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4" />
          </svg>
          <span className="hidden sm:inline">Free Download</span>
        </a>
        <button
          aria-label="Close preview toolbar"
          className="text-[#a7aeb8] transition hover:text-[#212529]"
          onClick={onClose}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>
  )
}

function Header() {
  return (
    <header id="top" className="h-[58px] bg-[#212529] text-white">
      <nav
        aria-label="Main navigation"
        className="layout-container flex h-full items-center justify-between pr-2"
      >
        <a href="#top" className="text-xl font-normal leading-[30px]">
          Start Bootstrap
        </a>
        <div className="flex gap-5 text-base text-gray-400">
          <a className="text-white hover:text-white" href="#top">
            Home
          </a>
          <a className="hover:text-white" href="#welcome">
            About
          </a>
          <a className="hover:text-white" href="#footer">
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}

function Banner() {
  return (
    <section
      id="welcome"
      className="mb-[50px] rounded-lg bg-[#f8f9fa] pt-[105px] pb-[106px] text-center"
    >
      <h1 className="mb-2 text-[48.5px] font-bold leading-[60px] text-[#212529]">
        A warm welcome!
      </h1>
      <p className="mx-auto mb-4 max-w-[1116px] px-4 text-[23.2px] leading-9 text-[#212529]">
        Bootstrap utility classes are used to create this jumbotron since the
        old component has been removed from the framework. Why create custom CSS
        when you can use utilities?
      </p>
      <a
        href="#features"
        className="relative top-1 inline-flex h-[51px] w-[158px] items-center justify-center rounded-lg bg-[#0d6efd] text-xl leading-7 text-white transition hover:bg-[#0b5ed7] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Call to action
      </a>
    </section>
  )
}

function FeatureIcon({ name }) {
  const paths = {
    layout: (
      <>
        <rect x="3" y="8" width="18" height="13" rx="1" />
        <path d="M6 5h12M9 2h6" />
      </>
    ),
    download: (
      <>
        <path d="M7 18H6a4 4 0 1 1 1-7.9A5 5 0 0 1 16.7 9 4.5 4.5 0 1 1 18 18h-1" />
        <path d="M12 12v9m-4-4 4 4 4-4" />
      </>
    ),
    header: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M7 8h10M7 12h10M7 16h6" />
      </>
    ),
    bootstrap: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <text
          x="12"
          y="17"
          fill="currentColor"
          stroke="none"
          textAnchor="middle"
          fontSize="16"
          fontWeight="600"
        >
          B
        </text>
      </>
    ),
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5" />,
    badge: (
      <>
        <path d="m12 3 2 2 3-.2.5 2.8 2.5 1.7-1.3 2.7.7 2.8-2.7 1-1 2.7-2.8-.7-2.6 1.3-1.7-2.4-2.9-.5.2-2.9L4 12l2-2 .2-2.9 2.8-.5 1.7-2.4L12 5" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  }

  return (
    <span className="relative z-10 mb-[-42px] flex h-[68px] w-[68px] -translate-x-px items-center justify-center rounded-lg bg-[#0d6efd] text-white">
      <svg
        aria-hidden="true"
        className="h-10 w-10"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        {paths[name]}
      </svg>
    </span>
  )
}

function FeatureItem({ feature }) {
  return (
    <article className="flex flex-col items-center text-center">
      <FeatureIcon name={feature.icon} />
      <div className="flex min-h-[185px] w-full flex-col items-center rounded-md bg-[#f8f9fa] px-4 pb-4 pt-[68px]">
        <h2 className="mb-3 text-2xl font-bold leading-[30px] text-[#212529]">
          {feature.title}
        </h2>
        <p className="text-base leading-6 text-[#212529]">
          {feature.description}
        </p>
      </div>
    </article>
  )
}

function Items() {
  return (
    <section
      id="features"
      aria-label="Features"
      className="grid grid-cols-1 gap-y-8 gap-x-[30px] sm:grid-cols-3 xl:gap-x-[50px]"
    >
      {features.map((feature) => (
        <FeatureItem key={feature.title} feature={feature} />
      ))}
    </section>
  )
}

function Footer() {
  return (
    <footer
      id="footer"
      className="mt-auto bg-[#212529] px-4 py-8 text-center text-sm text-white"
    >
      Copyright © Your Website 2023
    </footer>
  )
}

function BaiTapThucHanhLayout() {
  const [device, setDevice] = useState('desktop')
  const [showToolbar, setShowToolbar] = useState(true)

  return (
    <div className="min-h-screen bg-white">
      {showToolbar && (
        <PreviewToolbar
          device={device}
          onDeviceChange={setDevice}
          onClose={() => setShowToolbar(false)}
        />
      )}
      <div
        className="mx-auto w-full transition-[max-width] duration-300"
        style={{ maxWidth: previewWidths[device] }}
      >
        <div
          className="flex flex-col"
          style={{
            minHeight: showToolbar ? 'calc(100vh - 69px)' : '100vh',
          }}
        >
          <Header />
          <main className="layout-container flex-1 pt-[50px] pb-[50px]">
            <Banner />
            <Items />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default BaiTapThucHanhLayout
